#!/usr/bin/env python3
"""Writes guides/items.js: everything the guides know about an item, and the BiS lists.

Source: https://github.com/wowsims/wotlk (MIT). Clone it, then run
    python3 tools/guide-items.py <path to the clone> [--icons]
from the root of this repo. The file is rebuilt from scratch every time, so never edit it by hand.

Included: every item id that a guide lists in loot:{n:[...],h:[...]}, every phase 1 drop in the zones in ZONES,
and the tier pieces that a tier token turns into. --icons fetches the icons that are missing in guides/icons/.
"""
import glob, html, json, os, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

ZONES = {206, 3456, 4493, 4500,  # Utgarde Keep, Naxxramas, The Obsidian Sanctum, The Eye of Eternity
         4265, 4277, 4494, 4196,  # The Nexus, Azjol-Nerub, Ahn'kahet, Drak'Tharon Keep
         4415, 4416, 4264, 4272,  # The Violet Hold, Gundrak, Halls of Stone, Halls of Lightning
         4228, 4100, 1196}  # The Oculus, The Culling of Stratholme, Utgarde Pinnacle
CLASS = {'Death Knight': 'deathknight', 'Druid': 'druid', 'Hunter': 'hunter', 'Mage': 'mage', 'Paladin': 'paladin',
         'Priest': 'priest', 'Rogue': 'rogue', 'Shaman': 'shaman', 'Warlock': 'warlock', 'Warrior': 'warrior'}
# list in WowSims -> class, the specs it is for (index in CLASSES in index.html), role
BIS = {
    'tank_deathknight/{}_blood': ('deathknight', [0], 'T'),
    'deathknight/{}_frost': ('deathknight', [1], 'M'), 'deathknight/{}_frost_subUh': ('deathknight', [1], 'M'),
    'deathknight/{}_uh_2h': ('deathknight', [2], 'M'), 'deathknight/{}_uh_dw': ('deathknight', [2], 'M'),
    'balance_druid/{}': ('druid', [0], 'R'), 'feral_tank_druid/{}': ('druid', [1], 'T'),
    'feral_druid/{}': ('druid', [2], 'M'), 'restoration_druid/{}': ('druid', [3], 'H'),
    'hunter/{}_mm': ('hunter', [1], 'R'), 'hunter/{}_sv': ('hunter', [2], 'R'),
    'mage/{}_arcane': ('mage', [0], 'R'), 'mage/{}_fire': ('mage', [1], 'R'), 'mage/{}_frost': ('mage', [2], 'R'),
    'holy_paladin/{}': ('paladin', [0], 'H'), 'protection_paladin/{}': ('paladin', [1], 'T'),
    'retribution_paladin/{}': ('paladin', [2], 'M'),
    'healing_priest/{}_disc': ('priest', [0], 'H'), 'healing_priest/{}_holy': ('priest', [1], 'H'),
    'shadow_priest/{}': ('priest', [2], 'R'),
    'rogue/{}_assassination': ('rogue', [0], 'M'), 'rogue/{}_combat': ('rogue', [1], 'M'),
    'rogue/{}_hemosub': ('rogue', [2], 'M'),
    'elemental_shaman/{}': ('shaman', [0], 'R'), 'enhancement_shaman/{}': ('shaman', [1], 'M'),
    'restoration_shaman/{}': ('shaman', [2], 'H'),
    'warlock/{}_affliction': ('warlock', [0], 'R'), 'warlock/{}_demodestro': ('warlock', [1, 2], 'R'),
    'warrior/{}_arms': ('warrior', [0], 'M'), 'warrior/{}_fury': ('warrior', [1], 'M'),
    'protection_warrior/{}_balanced': ('warrior', [2], 'T'),
}
SLOTS = {'Head', 'Neck', 'Shoulder', 'Back', 'Chest', 'Wrist', 'Hands', 'Waist', 'Legs', 'Feet', 'Finger', 'Trinket',
         'Relic', 'Ranged', 'Thrown', 'Two-Hand', 'One-Hand', 'Main Hand', 'Off Hand', 'Held In Off-hand'}
PLATE, CASTERS = ('warrior', 'paladin', 'deathknight'), {'priest': 'HR', 'mage': 'R', 'warlock': 'R', 'druid': 'HR', 'shaman': 'HR', 'paladin': 'H'}
PHYSICAL = {'warrior': 'M', 'paladin': 'M', 'deathknight': 'M', 'rogue': 'M', 'druid': 'M', 'hunter': 'R', 'shaman': 'M'}
WEAR = {'Cloth': ('priest', 'mage', 'warlock'), 'Leather': ('druid', 'rogue'), 'Mail': ('hunter', 'shaman'), 'Plate': PLATE,
        'Shield': ('warrior', 'paladin', 'shaman'), 'Wand': ('priest', 'mage', 'warlock'), 'Idol': ('druid',), 'Libram': ('paladin',),
        'Totem': ('shaman',), 'Sigil': ('deathknight',), 'Bow': ('hunter', 'warrior', 'rogue'), 'Gun': ('hunter', 'warrior', 'rogue'),
        'Crossbow': ('hunter', 'warrior', 'rogue'), 'Thrown': ('warrior', 'rogue'),
        'Dagger': ('rogue', 'hunter', 'shaman', 'warrior', 'druid', 'mage', 'warlock', 'priest'),
        'Fist Weapon': ('rogue', 'shaman', 'warrior', 'hunter', 'druid'), 'Polearm': ('hunter', 'warrior', 'paladin', 'deathknight', 'druid')}
MELEE_WEAPON = {('Sword', 1): ('warrior', 'paladin', 'deathknight', 'rogue', 'hunter', 'mage', 'warlock'), ('Sword', 2): ('warrior', 'paladin', 'deathknight', 'hunter'),
                ('Axe', 1): ('warrior', 'paladin', 'deathknight', 'rogue', 'hunter', 'shaman'), ('Axe', 2): ('warrior', 'paladin', 'deathknight', 'hunter', 'shaman'),
                ('Mace', 1): ('warrior', 'paladin', 'deathknight', 'rogue', 'shaman', 'druid', 'priest'), ('Mace', 2): ('warrior', 'paladin', 'deathknight', 'shaman', 'druid'),
                ('Staff', 2): ('hunter', 'druid', 'shaman', 'priest', 'mage', 'warlock', 'warrior')}
RELIC = [('Healing|Holy Light|Flash of Light|Rejuvenation|Lifebloom|Chain Heal|Nourish|Riptide', 'H'), ('Lightning|Lava|Shock|Starfire|Wrath|Moonfire|Insect', 'R'),
         ('Consecration|Holy Shield|Shield of', 'T'), (r'Storm ?[Ss]trike|Crusader Strike|Divine Storm|Shred|Mangle|\bRip\b|Lava Lash', 'M')]
TOKEN = re.compile(r'^(\w+) of the Lost (Conqueror|Protector|Vanquisher)$')
TOKEN_SLOT = {'Chestguard': 'Chest', 'Breastplate': 'Chest', 'Gloves': 'Hands', 'Gauntlets': 'Hands', 'Helm': 'Head', 'Crown': 'Head',
              'Leggings': 'Legs', 'Legplates': 'Legs', 'Spaulders': 'Shoulder', 'Mantle': 'Shoulder'}
TOKEN_25 = {'Breastplate', 'Gauntlets', 'Crown', 'Legplates', 'Mantle'}


def text(h):
    return html.unescape(re.sub(r'<[^>]+>', '', h)).replace('\xa0', ' ').replace('  ', ' ').strip()


def parse(raw):
    """The facts in a tooltip, in the order the game shows them."""
    h = raw['tooltip']
    it = {'n': raw['name'], 'ic': raw['icon'].lower(), 'q': raw['quality']}
    m = re.search(r'<!--ilvl-->(\d+)', h)
    if m and 'whtt-ilvl' not in h:
        it['il'] = int(m[1])
    s = re.search(r'/item-set=(-?\d+)[^>]*>([^<]+)</a> \(0/(\d+)\)(.*)', h, re.S)
    if s:
        it['set'] = s[1]
        pieces = [text(x) for x in re.findall(r'<!--si[^>]*-->(<a.*?</a>)', s[4])]
        bonus = [[int(a), text(b)] for a, b in re.findall(r'\((\d+)\) Set : (.*?)</span>', s[4])]
        it['_set'] = {'n': html.unescape(s[2]), 'p': pieces, 'b': bonus}
        h = h[:h.rfind('<', 0, s.start())]
    m = re.search(r'Classes: (.*?)</div>', h)
    if m:
        it['cl'] = [CLASS[x.strip()] for x in text(m[1]).split(',')]
        h = h.replace(m[0], '')
    h = re.sub(r'<div class="(whtt-extra|whtt-sellprice).*?</div>', '', h)
    h = re.sub(r'<!--.*?-->', '', h).replace('\n', ' ')
    lines = [text(x) for x in re.split(r'<(?:br|/?table|/?tr|/?td|/?th|/?div)[^>]*>', h)]
    lines = [x for x in lines if x]
    for i, l in enumerate(lines):
        if l in (it['n'], ) or l.startswith(('Phase ', 'Item Level', 'Durability')):
            continue
        if l.startswith('Binds when'):
            it['b'] = {'Binds when picked up': 'p', 'Binds when equipped': 'e'}.get(l, 'u')
        elif l.startswith('Unique'):
            it['u'] = l
        elif l in SLOTS and 'sl' not in it:
            it['sl'] = l
        elif l in WEAR or l in ('Sword', 'Axe', 'Mace', 'Staff', 'Fishing Pole'):
            it['ty'] = l
        elif re.match(r'^[\d,]+ Armor$', l):
            it['ar'] = int(l.split()[0].replace(',', ''))
        elif re.match(r'^[\d,]+ Block$', l):
            it['bl'] = int(l.split()[0].replace(',', ''))
        elif re.match(r'^\d.* Damage$', l):
            it['dm'] = l
        elif l.startswith('Speed '):
            it['sp'] = l[6:]
        elif l.startswith('('):
            it['dps'] = l.strip('()').split()[0]
        elif l.endswith(' Socket'):
            it['so'] = it.get('so', '') + l[0].lower()
        elif l.startswith('Socket Bonus: '):
            it['sb'] = l[14:]
        elif l.startswith('Requires Level '):
            it['rl'] = int(l[15:])
        elif 'Moonkin forms only' in l:
            it['fe'] = l  # feral attack power: the game shows it to druids only
        elif re.match(r'^[+-]\d', l):
            it.setdefault('st', []).append(l)
        else:
            it.setdefault('eq', []).append(l)
    return it


def fits(it):
    """Which classes and roles an item is made for, from its type and stats. The BiS lists add to this afterwards."""
    white, green = ' '.join(it.get('st', [])), ' '.join(it.get('eq', []))
    both = (white + ' ' + green).lower()
    if TOKEN.match(it['n']):
        return {c: {'priest': 'HR', 'mage': 'R', 'warlock': 'R', 'rogue': 'M', 'hunter': 'R', 'druid': 'THMR', 'shaman': 'HMR',
                    'paladin': 'THM', 'warrior': 'TM', 'deathknight': 'TM'}[c] for c in it['cl']}
    ty = it.get('ty')
    if not it.get('sl'):
        return {}
    wear = WEAR.get(ty) or MELEE_WEAPON.get((ty, 2 if it['sl'] == 'Two-Hand' else 1)) or tuple(CLASS.values())
    if it.get('cl'):
        wear = [c for c in wear if c in it['cl']] or it['cl']
    if it['sl'] == 'Relic':
        for words, r in RELIC:
            if re.search(words, green):
                return {c: r for c in wear}
        return {c: 'TM' if c == 'deathknight' else 'THMR' for c in wear}
    caster = bool(re.search(r'spell power|intellect|mana|spirit|spells?|heal', both)) and not re.search(r'attack power|agility|strength', both)
    tank = bool(re.search(r'defense|dodge|parry|block', both)) or (it['sl'] == 'Trinket' and not caster and bool(re.search(r'armor by|maximum health|stamina', both)) and 'attack power' not in both)
    out = {}
    if 'fe' in it and 'ar' in it:
        return {'druid': 'TM'}  # weapons with armor are feral weapons
    if caster:
        for c in wear:
            r = CASTERS.get(c, '')
            if 'hit rating' in both or 'periodic damage' in both:
                r = r.replace('H', '')
            if r:
                out[c] = r
    elif tank:
        for c in wear:
            if c in PLATE or (c == 'druid' and not ty and 'defense' not in both and 'parry' not in both and 'block' not in both):
                out[c] = 'T'
    else:
        strength, agility = 'strength' in both, 'agility' in both
        for c in wear:
            r = PHYSICAL.get(c, '')
            if ty not in ('Bow', 'Gun', 'Crossbow', 'Thrown'):
                if strength and not agility and c not in PLATE:
                    r = ''
                if agility and c in PLATE:
                    r = ''
                if c == 'druid' and ty in ('Dagger', 'Fist Weapon', 'Mace') and 'fe' not in it:
                    r = ''
                if c == 'druid' and r and agility and 'haste' not in both and 'penetration' not in both:
                    r = 'TM'
            if r:
                out[c] = r
    return out


def main():
    src = sys.argv[1]
    tips = {}
    with open(src + '/assets/db_inputs/wowhead_item_tooltips.csv', encoding='utf8') as f:
        for line in f:
            i, j = line.split(',', 1)
            if '"tooltip"' in j:
                tips[int(i)] = json.loads(j)
    db = json.load(open(src + '/assets/database/db.json'))['items']

    want = set()
    for f in glob.glob('guides/*.js'):
        s = open(f, encoding='utf8').read()
        if f.endswith(('items.js', 'guides.js', 'loot.js')):
            continue
        for block in re.findall(r'\bloot:\{(.*?)\}', s, re.S):
            want |= {int(x) for x in re.findall(r'(?<![\w\'])\d{4,6}(?![\w\'])', block)}
    unknown = sorted(want - set(tips))
    if unknown:
        sys.exit('Unknown item ids in a guide: %s' % unknown)
    want |= {i['id'] for i in db if i.get('phase') == 1 and i['id'] in tips and any(s.get('drop', {}).get('zoneId') in ZONES for s in i.get('sources', []))}
    if ZONES & {3456, 4493, 4500}:
        want |= {i for i, t in tips.items() if TOKEN.match(t['name'])}

    items = {i: parse(tips[i]) for i in want}
    tier = {}
    for i in db:
        if i.get('setName') and i.get('classAllowlist') and i['id'] in tips and re.match(r"(Heroes'|Valorous) ", i['name']):
            p = parse(tips[i['id']])
            for c in p['cl']:
                tier.setdefault((i['name'].startswith('V'), p['sl'], c), []).append(i['id'])
            tier.setdefault('all', {})[i['id']] = p
    for i, it in list(items.items()):
        m = TOKEN.match(it['n'])
        if m:
            it['tk'] = sorted(x for c in it['cl'] for x in tier[(m[1] in TOKEN_25, TOKEN_SLOT[m[1]], c)])
            for x in it['tk']:
                items[x] = tier['all'][x]

    bis, roles = {}, {}
    for key, name in (('p', 'p1'), ('r', 'preraid')):
        for path, (c, specs, role) in BIS.items():
            a, b = path.format(name).split('/')
            f = f'{src}/ui/{a}/gear_sets/{b}.gear.json'
            if not os.path.exists(f):
                continue
            for x in json.load(open(f))['items']:
                if x and x.get('id'):
                    for sp in specs:
                        l = bis.setdefault(x['id'], {}).setdefault(key, [])
                        if f'{c}{sp}' not in l:
                            l.append(f'{c}{sp}')
                    roles.setdefault(x['id'], {}).setdefault(c, set()).add(role)
    sets = {}
    for i, it in items.items():
        if '_set' in it:
            sets[it['set']] = it.pop('_set')
        fit = {c: set(r) for c, r in fits(it).items()}
        for c, r in roles.get(i, {}).items():
            fit.setdefault(c, set()).update(r)
        if 'fe' in it and 'druid' in fit and fit['druid'] & {'T', 'M'}:
            it['eq'] = [it['fe']] + it.get('eq', [])
        it.pop('fe', None)
        it['f'] = {c: ''.join(x for x in 'THMR' if x in r) for c, r in sorted(fit.items())}
        if i in bis:
            it['bis'] = bis[i]
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    with open('guides/items.js', 'w', encoding='utf8') as f:
        f.write('/* Written by tools/guide-items.py from https://github.com/wowsims/wotlk (MIT). Do not edit by hand. */\nLankItems={\nsets:{\n')
        f.write(',\n'.join(f'{dump(k)}:{dump(v)}' for k, v in sorted(sets.items())))
        f.write('},\nitems:{\n' + ',\n'.join(f'{k}:{dump(v)}' for k, v in sorted(items.items())) + '}};\n')
    icons = sorted({it['ic'] for it in items.values()})
    missing = [x for x in icons if not os.path.exists(f'guides/icons/{x}.jpg')]
    print(len(items), 'items,', sum('bis' in i for i in items.values()), 'with BiS,', len(icons), 'icons,', len(missing), 'icons missing')
    if '--icons' in sys.argv:
        def get(x):
            data = urllib.request.urlopen(f'https://wow.zamimg.com/images/wow/icons/large/{x}.jpg', timeout=30).read()
            open(f'guides/icons/{x}.jpg', 'wb').write(data)
        with ThreadPoolExecutor(8) as ex:
            list(ex.map(get, missing))
        print('fetched', len(missing))


if __name__ == '__main__':
    main()
