import json, pathlib
def patch(dirname, lineno, fn):
    base = pathlib.Path('videos')/dirname/'assets'
    seg = json.loads((base/'story-segments.json').read_text(encoding='utf8'))
    ids = [s['id'] for s in seg[lineno-1]['surfaces']]
    for fname in ['word-timings-slow.json','plan.json']:
        p = base/fname; d = json.loads(p.read_text(encoding='utf8'))
        arr = d['lines'] if fname=='word-timings-slow.json' else d['story']
        fn(arr[lineno-1]['words'], ids)
        p.write_text(json.dumps(d, indent=2), encoding='utf8')
    print(dirname,'L',lineno,'ok',ids)

def mark(w, ids, idxs):
    for i in idxs: w[i]['chunk']=ids[0]

def c1(w, ids):
    assert [x['text'] for x in w]==['The','bus','comes','to','the','old','street']
    w[3]['text']='through'; mark(w,ids,(2,3))
def c2a(w, ids):
    assert [x['text'] for x in w]==['Marta','comes','to','the','glass','door','smile']
    w[2]['text']='through'; w[6]['text']='smiling.'; mark(w,ids,(1,2))
def c2b(w, ids):
    assert [x['text'] for x in w]==['Leo','comes','over','to','a','new','idea.']
    w[2]['text']='up'; mark(w,ids,(1,2))
def c2c(w, ids):
    assert [x['text'] for x in w]==["C'mon",'Leo,','you','can','do','it,','Mardisette.']
    # script line 9: verify printed plain before patch; expected chunk tokens mark 2 words present
    w[0]['text']='Come'; w[1]['text']='on,'; w[6]['text']='Marta says.'
    mark(w,ids,(0,1))

patch('come-historia-1',6,c1)
patch('come-historia-2',6,c2a)
patch('come-historia-2',8,c2b)