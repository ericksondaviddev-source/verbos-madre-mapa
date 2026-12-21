import json, pathlib, re, copy

def alpha(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def cap_like(orig, new):
    return new.capitalize() if orig[:1].isupper() else new
def merge_pair(words, a, b, repl):
    for i in range(len(words)-1):
        if alpha(words[i]['text'])==a and alpha(words[i+1]['text'])==b:
            m = dict(words[i]); m['text'] = cap_like(words[i]['text'], repl)
            for k in ('end','absEnd'):
                if k in words[i+1] and words[i+1][k] is not None: m[k] = words[i+1][k]
            return words[:i] + [m] + words[i+2:]
    return words
MERGES = [('want','to','wanna'),('going','to','gonna'),('kind','of','kinda'),('kind','to','kinda'),('lot','of','lotta'),('give','me','gimme'),('let','me','lemme'),("don't",'know','dunno'),('don','t','know','dunno')]
# note: don't is one word token; handled below specially
MERGES = [('want','to','wanna'),('going','to','gonna'),('kind','of','kinda'),('kind','to','kinda'),('lot','of','lotta'),('give','me','gimme'),('let','me','lemme')]

def transform(words, story, lineno):
    w = copy.deepcopy(words)
    for a,b,r in MERGES: w = merge_pair(w, a, b, r)
    # don't know -> dunno (one merged token from 'don't' + 'know')
    w = merge_pair(w, 'dont', 'know', 'dunno')
    for x in w:
        if alpha(x['text'])=='sorter': x['text'] = cap_like(x['text'], 'sorta')
        if alpha(x['text'])=='lewis': x['text'] = 'Luis'
        if alpha(x['text'])=='lewiss': x['text'] = x['text'].replace('Lewis', 'Luis')
    if story==4 and lineno==2:
        # 'I wanna eat it on Luis's first.' -> 'at Don Luis's'
        for x in w:
            if alpha(x['text'])=='it': x['text']='at'
            elif alpha(x['text'])=='on': x['text']='Don'
    if story==5 and lineno==11:
        if alpha(w[0]['text'])=='theres': w[0]['text']='Has'
        for x in w:
            if alpha(x['text'])=='ate': x['text']="ain't"
    return w

def mark(words, surfaces):
    for x in words: x['chunk'] = None
    cursor = 0
    for surf in surfaces:
        target = alpha(surf['text'])
        found = None
        for size in range(1,5):
            for i in range(cursor, len(words)-size+1):
                if ''.join(alpha(x['text']) for x in words[i:i+size]) == target: found = (i, size); break
            if found: break
        if found:
            i, size = found
            for j in range(i, i+size): words[j]['chunk'] = surf['id']
            cursor = i + size
    return words

for story in range(1,6):
    base = pathlib.Path(f'videos/contractions-historia-{story}/assets')
    seg = json.loads((base/'story-segments.json').read_text(encoding='utf8'))
    # retokenize surfaces keeping apostrophe words whole (single tokens)
    for line in seg:
        for s in line['surfaces']:
            s['tokens'] = [alpha(t) for t in re.findall(r"[A-Za-z']+", s['text'])]
    (base/'story-segments.json').write_text(json.dumps(seg, indent=2), encoding='utf8')
    wt = json.loads((base/'word-timings-slow.json').read_text(encoding='utf8'))
    plan = json.loads((base/'plan.json').read_text(encoding='utf8'))
    for idx, sline in enumerate(seg):
        for arr in (wt['lines'], plan['story']):
            arr[idx]['words'] = mark(transform(arr[idx]['words'], story, idx+1), sline['surfaces'])
    (base/'word-timings-slow.json').write_text(json.dumps(wt, indent=2), encoding='utf8')
    (base/'plan.json').write_text(json.dumps(plan, indent=2), encoding='utf8')
    print('contractions', story, 'parcheado')