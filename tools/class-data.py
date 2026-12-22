#!/usr/bin/env python3
"""Writes guides/classes/data/<class>.js: talents, glyphs, gear and tooltips for the class guides.

Source: https://github.com/wowsims/wotlk (MIT). Clone it, then run
    python3 tools/class-data.py <path to the clone> [--icons]
from the root of this repo. The files are rebuilt from scratch every time, so never edit them by hand.

SPECS says which build and which gear list in WowSims belong to which spec. The names of spells and consumables are read
from the texts in guides/classes/<class>.js, so run this again when a text mentions a new one. It stops at a name it cannot
find, and at a talent under raid:[...] that the build does not have. Needs node. --icons fetches the icons that are missing.
"""
import importlib.util, json, os, re, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

spec = importlib.util.spec_from_file_location('guide_items', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'guide-items.py'))
GI = importlib.util.module_from_spec(spec)
spec.loader.exec_module(GI)

# class -> one row per spec, in the order of CLASSES in index.html:
#   (folder with the talents, [(name of the build in WowSims, name on the page)], [(gear list, name on the page or '')])
SPECS = {
    'deathknight': [('tank_deathknight', [('Blood', 'Blood')], [('tank_deathknight/{}_blood', '')]),
                    ('deathknight', [('Frost BL', 'Blood sub'), ('Frost UH', 'Unholy sub')], [('deathknight/{}_frost', 'Blood sub'), ('deathknight/{}_frost_subUh', 'Unholy sub')]),
                    ('deathknight', [('Unholy DW SS', 'Dual wield'), ('Unholy 2H', 'Two-hander')], [('deathknight/{}_uh_dw', 'Dual wield'), ('deathknight/{}_uh_2h', 'Two-hander')])],
    'druid': [('balance_druid', [('Phase 1', 'Balance')], [('balance_druid/{}', '')]),
              ('feral_tank_druid', [('Standard', 'Bear')], [('feral_tank_druid/{}', '')]),
              ('feral_druid', [('Standard', 'Cat')], [('feral_druid/{}', '')]),
              ('restoration_druid', [('Celestial Focus', 'Celestial Focus'), ('Thicc Resto', 'Deep Restoration')], [('restoration_druid/{}', '')])],
    'hunter': [('hunter', [('Beast Mastery', 'Beast Mastery')], [('hunter/{}_mm', '')]),
               ('hunter', [('Marksman', 'Marksmanship')], [('hunter/{}_mm', '')]),
               ('hunter', [('Survival', 'Survival')], [('hunter/{}_sv', '')])],
    'mage': [('mage', [('Arcane', 'Arcane')], [('mage/{}_arcane', '')]),
             ('mage', [('Fire', 'Fireball'), ('Frostfire', 'Frostfire Bolt')], [('mage/{}_fire', '')]),
             ('mage', [('Frost', 'Frost')], [('mage/{}_frost', '')])],
    'paladin': [('holy_paladin', [('Standard', 'Holy')], [('holy_paladin/{}', '')]),
                ('protection_paladin', [('Baseline Example', 'Protection')], [('protection_paladin/{}', '')]),
                ('retribution_paladin', [('Aura Mastery', 'Aura Mastery'), ('Divine Sacrifice & Guardian', 'Divine Sacrifice')], [('retribution_paladin/{}', '')])],
    'priest': [('healing_priest', [('Disc', 'Discipline')], [('healing_priest/{}_disc', '')]),
               ('healing_priest', [('Holy', 'Holy')], [('healing_priest/{}_holy', '')]),
               ('shadow_priest', [('Standard', 'Shadow')], [('shadow_priest/{}', '')])],
    'rogue': [('rogue', [('Assassination 13/7', 'Mutilate')], [('rogue/{}_assassination', '')]),
              ('rogue', [('Combat Axes/Swords', 'Swords and axes'), ('Combat Fists', 'Fist weapons')], [('rogue/{}_combat', '')]),
              ('rogue', [('Subtlety', 'Shadow Dance'), ('Hemo Sub', 'Hemorrhage')], [('rogue/{}_hemosub', '')])],
    'shaman': [('elemental_shaman', [('Standard', 'Elemental')], [('elemental_shaman/{}', '')]),
               ('enhancement_shaman', [('Standard', 'Enhancement')], [('enhancement_shaman/{}', '')]),
               ('restoration_shaman', [('Raid Healing', 'Raid healing'), ('Tank Healing', 'Tank healing')], [('restoration_shaman/{}', '')])],
    'warlock': [('warlock', [('Affliction', 'Affliction')], [('warlock/{}_affliction', '')]),
                ('warlock', [('Demonology', 'Demonology')], [('warlock/{}_demodestro', '')]),
                ('warlock', [('Destruction', 'Destruction')], [('warlock/{}_demodestro', '')])],
    'warrior': [('warrior', [('Arms', 'Arms')], [('warrior/{}_arms', '')]),
                ('warrior', [('Fury', 'Fury')], [('warrior/{}_fury', '')]),
                ('protection_warrior', [('Standard', 'Protection')], [('protection_warrior/{}_balanced', '')])],
}
NAME = {v: k for k, v in GI.CLASS.items()}
SLOTS = ['Head', 'Neck', 'Shoulder', 'Back', 'Chest', 'Wrist', 'Hands', 'Waist', 'Legs', 'Feet', 'Finger', 'Finger', 'Trinket', 'Trinket', 'Main Hand', 'Off Hand', 'Ranged']
PROF = ['', 'Alchemy', 'Blacksmithing', 'Enchanting', 'Engineering', 'Herbalism', 'Inscription', 'Jewelcrafting', 'Leatherworking', 'Mining', 'Skinning', 'Tailoring']
SIZE = {1: '', 2: 'Heroic', 3: '10', 5: '25'}
# spells whose name on the page is not the one with "Requires <class>" in the tooltip, or where several are
FIXED = {'Heroism': 32182, 'Rampage': 29801}

# items in the lists that never could be had in the game -> what stands there instead (Raiments of Faith -> the tier 7 chest)
SWAP = {43792: {'id': 39523, 'enchant': 3832, 'gems': [39998, 40051]}}

# where WowSims only knows the Titan Rune dungeons of phase 2
SOURCE = {
    44657: {'k': 'quest', 'z': 'Judgment at the Eye of Eternity'},
    39401: {'k': 'drop', 'm': '10', 'z': 'Naxxramas'},  # no source names the boss
}

# tooltips that are formulas in the source, told in plain words
PLAIN = {
    'Plague Strike': 'A vicious strike that deals weapon damage and infects the target with Blood Plague, a disease dealing Shadow damage over time.',
    'Renew': 'Heals the target over 15 sec.',
    'Conflagrate': 'Consumes an Immolate or Shadowflame effect on the enemy target to instantly deal damage equal to 60% of your Immolate or Shadowflame, and causes an additional 40% damage over 6 sec.',
    'Siphon Life': 'When you deal damage with your Corruption spell, you are instantly healed for a part of the damage done. In addition, the damage done by your Corruption, Seed of Corruption and Unstable Affliction damage over time effects is increased by 5%.',
    'Anti-Magic Zone': 'Places a large, stationary Anti-Magic Zone that reduces spell damage done to party or raid members inside it by 75%. It lasts for 10 sec or until it has absorbed its fill, which grows with your attack power.',
    'Ferocious Bite': 'Finishing move that causes damage per combo point and converts up to 30 extra energy into more damage. Damage is increased by your attack power.',
    'Rake': 'Rakes the target for bleed damage, and for more damage over 9 sec. Awards 1 combo point.',
    'Steady Shot': 'A steady shot that causes unmodified weapon damage plus ammo, and more with your attack power. Causes extra damage against Dazed targets.',
    'Kill Shot': 'A long range attack that deals 200% weapon damage and more with your attack power. Can only be used on enemies that have 20% or less health.',
    'Life Tap': 'Converts health into mana. Spirit raises the health it costs, and spell power raises the mana you get.',
    'Bloodthirst': 'Instantly attacks the target, with damage based on your attack power. The next 3 successful melee attacks also restore 1% of max health. This effect lasts 8 sec.',
    'Execute': 'Attempts to finish off a wounded foe. Each extra point of rage is turned into more damage, up to a maximum cost of 30 rage. Only usable on enemies that have less than 20% health.',
    'Rip': 'Finishing move that causes bleed damage over 12 sec. The damage grows with every combo point and with your attack power.',
    'Rejuvenation': 'Heals the target over 15 sec.',
    'Lifebloom': 'Heals the target over 7 sec. When it ends or is dispelled, the target is healed at once and you get back half the cost of the spell. Stacks up to 3 times on the same target.',
    'Regrowth': 'Heals a friendly target at once and then over 21 sec.',
    'Consecration': 'Consecrates the land beneath you, doing Holy damage over 8 sec to enemies who enter the area.',
    'Seal of Vengeance': 'Your attacks apply Holy Vengeance, which deals Holy damage over 15 sec and stacks up to 5 times. Each attack also deals up to 33% weapon damage as extra Holy damage, based on the number of stacks. Unleashing the Seal with a Judgement deals Holy damage, increased by 10% for each stack on the target. Only one Seal can be active at a time.',
    'Slice and Dice': 'Finishing move that increases melee attack speed by 40%. Lasts longer per combo point: from 9 sec with 1 point to 21 sec with 5, before talents.',
    'Rupture': 'Finishing move that causes bleed damage over time, increased by your attack power. Lasts longer per combo point: from 8 sec with 1 point to 16 sec with 5.',
    'Envenom': 'Finishing move that consumes your Deadly Poison doses on the target and deals instant poison damage, one dose for each combo point. Afterwards you have an extra 15% chance to apply Deadly Poison and a 75% higher frequency of applying Instant Poison, for 1 sec plus 1 sec per combo point.',
    'Eviscerate': 'Finishing move that causes damage per combo point, increased by your attack power.',
    'Rend': 'Wounds the target, causing them to bleed over 15 sec, based on your weapon damage. If used while the target is above 75% health, Rend does 35% more damage.',
}

# prints {spells:[...],raid:[[...] per spec],cons:[...]} for one text file
READ = r'''
const fs=require('fs');global.L=(a,b)=>a;let d;global.LankClasses={add:(id,x)=>d=x};(0,eval)(fs.readFileSync(process.argv[1],'utf8'));
const n=x=>typeof x==='string'?x:x[0],sp=new Set,c=new Set;
for(const s of d.specs){for(const k of['open','rot','aoe','cd','raid'])for(const x of s[k])sp.add(n(x));for(const x of s.cons)c.add(x)}
console.log(JSON.stringify({spells:[...sp],raid:d.specs.map(s=>s.raid.map(n)),cons:[...c]}))'''


def spell(raw):
    """name, icon, the short facts and the description of a spell or talent"""
    h = raw['tooltip']
    m = re.search(r'<div class="q">(.*)</div>', h, re.S)
    head, desc = (h[:m.start()], m[1]) if m else (h, '')
    desc = re.sub(r'<br\s*/?><br\s*/?>.*?<br\s*/?><br\s*/?>', ' ', desc, flags=re.S)  # the glyph's own number, in the middle of a sentence
    lines = [GI.text(x) for x in re.split(r'<(?:br|/?table|/?tr|/?td|/?th|/?div)[^>]*>', head)]
    rank = [x for x in lines if re.match(r'Rank \d+$', x)]
    facts = [x for x in lines if x and x != raw['name'] and not re.match(r'(Rank \d+|Level \d+|Talent|Requires .*|Unlimited range|Reagents:.*|Tools:.*|, .*|Instant cast|Instant)$', x) and 'Seed' not in x and 'Soul Shard' not in x]
    if re.search(r'>\s*Instant( cast)?\s*<', head) and not any('cast' in x for x in facts):
        facts.append('Instant')
    d = re.sub(r'(?<=[a-z%])\.(?=[A-Z])', '. ', re.sub(r'\s+([.,])', r'\1', re.sub(r'\s+', ' ', GI.text(desc))))
    x = r'\([^()]*(?:\*|\+|/)[^()]*\)'  # a formula: "dealing (0.2 * Attack power + 48) damage" -> "dealing damage"
    d = re.sub(rf' (?:for |plus )?{x}(?:(?: to |-){x})?(?= over| spell damage)', '', d)
    d = re.sub(rf' {x}(?:(?: to |-){x})?', '', d)
    return {'n': raw['name'], 'ic': raw['icon'].lower(), 'd': PLAIN.get(raw['name'], d), 'f': facts}, int(rank[0][5:]) if rank else 0


def main():
    src = sys.argv[1]
    tips, by = {}, {}
    with open(src + '/assets/db_inputs/wowhead_spell_tooltips.csv', encoding='utf8') as f:
        for line in f:
            i, j = line.split(',', 1)
            if '"tooltip"' in j:
                tips[int(i)] = j
                by.setdefault(json.loads('"' + re.search(r'"name":"((?:[^"\\]|\\.)*)"', j)[1] + '"'), []).append(int(i))
    itips, iname = {}, {}
    with open(src + '/assets/db_inputs/wowhead_item_tooltips.csv', encoding='utf8') as f:
        for line in f:
            i, j = line.split(',', 1)
            if '"tooltip"' in j:
                itips[int(i)] = j
                iname.setdefault(json.loads('"' + re.search(r'"name":"((?:[^"\\]|\\.)*)"', j)[1] + '"'), int(i))
    db = json.load(open(src + '/assets/database/db.json'))
    items = {i['id']: i for i in db['items']}
    gems = {g['id']: g for g in db['gems']}
    zone = {z['id']: z['name'] for z in db['zones']}
    npc = {n['id']: n['name'] for n in db['npcs']}
    tokens = {}  # (25-player?, slot, class) -> the zone and boss of the token, from the guides
    where = guide_loot()
    for i, w in where.items():
        m = i in itips and GI.TOKEN.match(json.loads(itips[i])['name'])
        if m:
            for c in GI.parse(json.loads(itips[i]))['cl']:
                tokens[(m[1] in GI.TOKEN_25, GI.TOKEN_SLOT[m[1]], c)] = w
    bis = bis_lists(src)
    icons, problems = set(), []

    def pick(name, cls):
        if name in FIXED:
            return FIXED[name]
        ok = [i for i in by.get(name, []) if f'Requires {NAME[cls]}' in tips[i] and 'class=\\"q\\"' in tips[i]]
        if not ok:
            ok = [i for i in by.get(name, []) if re.search(r'Requires level', tips[i]) and 'class=\\"q\\"' in tips[i]]
        return max(ok, key=lambda i: (spell(json.loads(tips[i]))[1], 'cooldown' in tips[i] or 'mana' in tips[i], -i)) if ok else None

    os.makedirs('guides/classes/data', exist_ok=True)
    for cls, specs in SPECS.items():
        want = json.loads(subprocess.run(['node', '-e', READ, f'guides/classes/{cls}.js'], capture_output=True, text=True, check=True).stdout)
        trees = json.load(open(f'{src}/ui/core/talents/trees/{cls}.json'))
        out = {'trees': [], 'glyphs': {}, 'spells': {}, 'cons': {}, 'specs': [], 'items': {}, 'sets': {}, 'gems': {}, 'ench': {}}
        flat = []
        for tr in trees:
            row = []
            for t in tr['talents']:
                ranks = [spell(json.loads(tips[i]))[0] for i in t['spellIds']]
                for r in range(len(ranks) + 1, t['maxPoints'] + 1):  # the other ranks: the next id, or the one that says so
                    n = [i for i in [t['spellIds'][-1] + r - len(t['spellIds'])] + by[ranks[0]['n']] if i in tips]
                    n = [x for x in (spell(json.loads(tips[i])) for i in n) if x[0]['n'] == ranks[0]['n'] and x[1] == r]
                    ranks.append(n[0][0])
                top = ranks[-1]
                e = {'n': top['n'], 'ic': top['ic'], 'r': t['location']['rowIdx'], 'c': t['location']['colIdx'], 'm': t['maxPoints'], 'd': [x['d'] for x in ranks]}
                if 'prereqLocation' in t:
                    e['q'] = [t['prereqLocation']['rowIdx'], t['prereqLocation']['colIdx']]
                row.append(e)
                icons.add(top['ic'])
            out['trees'].append({'n': tr['name'], 't': row})
            flat += row
        gl = open(f'{src}/ui/core/talents/{cls}.ts').read()
        gtext = {m[1]: m for m in re.finditer(r"Glyph\.(\w+)\]: \{\s*name: '((?:[^'\\]|\\.)*)',\s*description: '((?:[^'\\]|\\.)*)',\s*iconUrl: '[^']*/(\w[\w-]*)\.jpg'", gl)}
        for si, (folder, builds, lists) in enumerate(specs):
            t = open(f'{src}/ui/{folder}/presets.ts').read()
            s = {'b': [], 'g': []}
            for wname, name in builds:
                m = re.search(r"name: '" + re.escape(wname) + r"',\s*data: SavedTalents\.create\(\{\s*(?://[^\n]*\s*)*talentsString: '([^']+)',\s*glyphs: (?:Glyphs\.create\()?\{(.*?)\}", t, re.S)
                pts = [x for x in (m[1].split('-') + ['', ''])[:3]]
                pts = [x.ljust(len(tr['t']), '0') for x, tr in zip(pts, out['trees'])]
                assert sum(int(x) for x in ''.join(pts)) == 71, (cls, wname)
                g = {'major': [], 'minor': []}
                for kind, _, key in re.findall(r'^\s*(major|minor)(\d): \w+\.(\w+)', m[2], re.M):
                    a = gtext[key]
                    unq = lambda x: x.replace("\\'", "'")
                    out['glyphs'][key] = {'n': unq(a[2]), 'ic': a[4].lower(), 'd': unq(a[3])}
                    icons.add(a[4].lower())
                    g[kind].append(key)
                s['b'].append({'n': name, 'p': pts, 'M': g['major'], 'm': g['minor']})
            have = {x['n'] for x, p in zip(flat, ''.join(s['b'][0]['p'])) if p != '0'}
            names = {x['n'] for x in flat}
            for r in want['raid'][si]:
                if r in names and r not in have:
                    problems.append(f'{cls} {si}: the build has no {r}')
            for key, pre in (('p', 'p1'), ('r', 'preraid')):
                for path, name in lists:
                    a, b = path.format(pre).split('/')
                    f = f'{src}/ui/{a}/gear_sets/{b}.gear.json'
                    if not os.path.exists(f):
                        continue
                    rows = []
                    for slot, x in zip(SLOTS, json.load(open(f))['items']):
                        if not x or not x.get('id'):
                            continue
                        if x['id'] in SWAP:
                            x = SWAP[x['id']]
                        i = x['id']
                        e = {'s': slot, 'i': i}
                        if x.get('enchant'):
                            en = enchant(db, x['enchant'], items[i])
                            e['e'] = en
                        gm = [y for y in x.get('gems', []) if y]
                        if gm:
                            e['g'] = gm
                            for y in gm:
                                out['gems'][y] = {'n': gems[y]['name'], 'ic': gems[y]['icon'].lower(), 'd': gemtext(itips.get(y))}
                                icons.add(gems[y]['icon'].lower())
                        rows.append(e)
                        if i not in out['items']:
                            it = GI.parse(json.loads(itips[i]))
                            if '_set' in it:
                                out['sets'][it['set']] = it.pop('_set')
                            fit = GI.fits(it)
                            it.pop('fe', None)
                            it['f'] = {**fit, **({cls: fit.get(cls, '') or 'THMR'})}
                            if i in bis:
                                it['bis'] = bis[i]
                            it['src'] = source(i, items[i], it, cls, where, tokens, zone, npc)
                            out['items'][i] = it
                            icons.add(it['ic'])
                    s['g'].append({'k': key, 'n': name, 'l': rows})
            out['specs'].append(s)
        for n in want['spells']:
            i = pick(n, cls)
            t = next((x for x in flat if x['n'] == n), None)
            if i is None and t is None and n in iname:  # something you conjure, like Mana Sapphire
                p = GI.parse(json.loads(itips[iname[n]]))
                out['spells'][n] = {'n': n, 'ic': p['ic'], 'd': ' '.join(p.get('eq', [])), 'f': []}
                icons.add(p['ic'])
                continue
            if i is None and t is None:
                problems.append(f'{cls}: no spell named {n}')
                continue
            if t and (i is None or t['m'] > 1):
                out['spells'][n] = {'n': n, 'ic': t['ic'], 'd': t['d'][-1], 'f': []}
            else:
                out['spells'][n] = spell(json.loads(tips[i]))[0]
            icons.add(out['spells'][n]['ic'])
        for n in want['cons']:
            if n not in iname:
                problems.append(f'{cls}: no item named {n}')
                continue
            raw = json.loads(itips[iname[n]])
            p = GI.parse(raw)
            out['cons'][n] = {'n': n, 'ic': p['ic'], 'd': ' '.join(x for x in p.get('eq', []) if x.startswith('Use:'))}
            icons.add(p['ic'])
        for k in ('d', 'f'):
            for x in list(out['spells'].values()) + list(out['cons'].values()):
                if k in x and not x[k]:
                    x.pop(k)
        with open(f'guides/classes/data/{cls}.js', 'w', encoding='utf8') as f:
            f.write('/* Written by tools/class-data.py from https://github.com/wowsims/wotlk (MIT). Do not edit by hand. */\n')
            f.write(f"LankClasses.data('{cls}'," + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ');\n')
        print(cls, len(out['items']), 'items,', len(out['spells']), 'spells,', os.path.getsize(f'guides/classes/data/{cls}.js') // 1024, 'KB')
    missing = [x for x in sorted(icons) if not os.path.exists(f'guides/icons/{x}.jpg')]
    print(len(icons), 'icons,', len(missing), 'missing')
    if '--icons' in sys.argv:
        def get(x):
            data = urllib.request.urlopen(f'https://wow.zamimg.com/images/wow/icons/large/{x}.jpg', timeout=30).read()
            open(f'guides/icons/{x}.jpg', 'wb').write(data)
        with ThreadPoolExecutor(8) as ex:
            list(ex.map(get, missing))
    if problems:
        sys.exit('\n'.join(problems))


def gemtext(raw):
    if not raw:
        return ''
    h = json.loads(raw)['tooltip']
    m = re.search(r'gem(?:s)?-?enchantment[^>]*>(.*?)</', h) or re.search(r'<a[^>]*enchantment[^>]*>(.*?)</a>', h)
    for x in re.split(r'<(?:br|/?table|/?tr|/?td|/?th|/?div)[^>]*>', h):
        t = GI.text(x)
        if re.match(r'[+-]?\d+%? ', t) or 'Chance to' in t:
            return t
    return GI.text(m[1]) if m else ''


def enchant(db, eff, item):
    l = [e for e in db['enchants'] if e['effectId'] == eff] or [e for e in db['enchants'] if eff in (e.get('itemId'), e.get('spellId'))]
    l = [e for e in l if e['type'] == item['type'] or item['type'] in e.get('extraTypes', [])] or l
    return l[0]['name'] if l else str(eff)


def guide_loot():
    """item id -> [slug, stop, boss, '10', '25', 'n' or 'h'], from the guides that are written"""
    js = r'''const fs=require('fs');global.window=global;global.L=(a,b)=>b;const o={};
global.LankGuides={add(g){for(const s of g.stops)if(s.loot)for(const k of['n','h'])for(const e of s.loot[k]||[]){const i=Array.isArray(e)?e[0]:e;(o[i]=o[i]||[]).push([g.slug,s.id,g.raid?(k==='n'?'10':'25'):(k==='n'?'':'Heroic'),s.kind==='loot'?'Trash':s.n])}}};
for(const f of fs.readdirSync('guides'))if(/\.js$/.test(f)&&fs.readFileSync('guides/'+f,'utf8').includes('LankGuides.add('+'{'))try{(0,eval)(fs.readFileSync('guides/'+f,'utf8'))}catch(e){if(!/^(guides|catalog|loot)\.js$/.test(f))throw e}
console.log(JSON.stringify(o))'''
    r = subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout
    return {int(k): v for k, v in json.loads(r).items()}


def bis_lists(src):
    bis = {}
    for key, name in (('p', 'p1'), ('r', 'preraid')):
        for path, (c, specs, _) in GI.BIS.items():
            a, b = path.format(name).split('/')
            f = f'{src}/ui/{a}/gear_sets/{b}.gear.json'
            if os.path.exists(f):
                for x in json.load(open(f))['items']:
                    if x and x.get('id'):
                        for sp in specs:
                            l = bis.setdefault(x['id'], {}).setdefault(key, [])
                            if f'{c}{sp}' not in l:
                                l.append(f'{c}{sp}')
    return bis


def source(i, item, it, cls, where, tokens, zone, npc):
    """where an item comes from: {t:text} and, when we have a guide for the boss, {g:[slug,stop]}"""
    if i in SOURCE:
        return SOURCE[i]
    w = where.get(i)
    if not w and re.match(r"(Heroes'|Valorous) ", it['n']):
        w = tokens.get((it['n'].startswith('V'), it.get('sl'), cls))
        if w:
            return {'k': 'token', 'm': w[0][2], 'g': w[0][:2], 'b': w[0][3]}
        return {'k': 'token', 'm': '25' if it['n'].startswith('V') else '10'}
    if w:
        return {'k': 'drop', 'm': '/'.join(dict.fromkeys(x[2] for x in w if x[2])), 'g': w[0][:2], 'b': w[0][3]}
    for s in item.get('sources', []):
        if 'drop' in s:
            d = s['drop']
            if d.get('difficulty') in (7, 8):  # Titan Rune dungeons came with phase 2
                continue
            return {'k': 'drop', 'm': SIZE.get(d.get('difficulty'), ''), 'z': zone.get(d['zoneId'], ''), 'b': npc.get(d.get('npcId')) or d.get('otherName', '')}
        if 'crafted' in s:
            return {'k': 'craft', 'z': PROF[s['crafted']['profession']]}
        if 'quest' in s:
            return {'k': 'quest', 'z': s['quest'].get('name', '')}
        if s.get('soldBy', {}).get('npcName'):
            return {'k': 'sold', 'z': s['soldBy']['npcName']}
    if re.match(r"(Titan-Forged|Deadly|Hateful|Savage) ", it['n']):
        return {'k': 'pvp'}
    if item.get('sources') and it['il'] in (200, 213):  # the emblem vendors in Dalaran: 200 for Heroism, 213 for Valor
        return {'k': 'emblem', 'z': 'Emblem of Valor' if it['il'] == 213 else 'Emblem of Heroism'}
    return {'k': 'world'} if not item.get('sources') and it.get('b') == 'e' else {}


if __name__ == '__main__':
    main()
