import json, pathlib
def patch(dirname, lineno, fn):
    base = pathlib.Path('videos')/dirname/'assets'
    seg = json.loads((base/'story-segments.json').read_text(encoding='utf8'))
    ids = [s['id'] for s in seg[lineno-1]['surfaces']]
    for fname in ['word-timings-slow.json','plan.json']:
        p = base/fname
        d = json.loads(p.read_text(encoding='utf8'))
        arr = d['lines'] if fname=='word-timings-slow.json' else d['story']
        fn(arr[lineno-1]['words'], ids)
        p.write_text(json.dumps(d, indent=2), encoding='utf8')
    print(dirname, 'L', lineno, 'parcheado', ids)

def h2(w, ids):
    assert [x['text'] for x in w]==['We','have','lunged','together','in','the','square...']
    w[2]['text']='lunch'; w[1]['chunk']=w[2]['chunk']=ids[0]

def h3a(w, ids):
    assert [x['text'] for x in w]==['We','have','a','breakfast','at','the','corner.']
    for k in ['end','absEnd']:
        if k in w[2] and k in w[1]: w[1][k]=w[2][k]
    w[1]['chunk']=w[3]['chunk']=ids[0]; w[6]['text']='café.'
    del w[2]

def h3b(w, ids):
    assert [x['text'] for x in w]==['Yes,','it','finished','the','work','today.']
    for i,t in enumerate(['He','has','to','finish','the','work today.']): w[i]['text']=t
    w[1]['chunk']=w[2]['chunk']=ids[0]

patch('have-historia-2',3,h2)
patch('have-historia-3',3,h3a)
patch('have-historia-3',7,h3b)