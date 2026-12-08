# Phase 0: 국내 서비스 27곳 DESIGN.md에서 비교 값을 뽑는다.
# 저장소 루트에서 실행: python3 docs/research/extract.py  (oh-my-design 프로젝트 설치 필요, pip install pyyaml)
import yaml,os,re,json,statistics as st,sys
base=sys.argv[1] if len(sys.argv)>1 else ".claude/data/references"
def px(v):
    if v is None: return None
    if isinstance(v,(int,float)): return float(v)
    m=re.match(r'\s*([\d.]+)\s*(px)?\s*$',str(v))
    return float(m.group(1)) if m else None
def lh(size,l):
    if l is None or size is None: return None
    if isinstance(l,(int,float)) and l<4: return float(l)
    p=px(l)
    if p and p>4: return round(p/size,2)
    try:
        f=float(str(l)); return f if f<4 else None
    except: return None
rows=[]
IDS="toss tossbank kakaobank banksalad naverpay hyundaicard upbit 29cm musinsa oliveyoung kurly ohouse coupang kream kakao naver baemin karrot socar yeogiotte hyundai yanolja wanted class101 kyobobook samsung krds".split()
for d in sorted(IDS):
    y=yaml.safe_load(open(f'{base}/{d}/DESIGN.md').read().split('---')[1])
    ty={k:v for k,v in y['typography'].items() if isinstance(v,dict) and px(v.get('fontSize'))}
    sizes=sorted({px(v['fontSize']) for v in ty.values()})
    bkeys=[k for k in ty if re.search(r'body',k,re.I)]
    pref=[k for k in bkeys if re.fullmatch(r'body(-md|-m|1|-1|-base|-regular)?',k,re.I)] or bkeys
    body=ty[pref[0]] if pref else None
    bs=px(body['fontSize']) if body else None
    blh=lh(bs,body.get('lineHeight')) if body else None
    rad=sorted({px(v) for v in (y.get('rounded') or {}).values() if px(v) is not None and px(v)<100})
    comps=y.get('components') or {}
    def pick(pat,field):
        out=[]
        for k,v in comps.items():
            if isinstance(v,dict) and re.search(pat,k,re.I):
                p=px(v.get(field)); 
                if p is not None and p<500: out.append(p)
        return out
    btn_h=pick(r'button|cta|btn',"height"); btn_r=[r for r in pick(r'button|cta|btn',"rounded") if r<100]
    card_r=[r for r in pick(r'card|tile|panel|sheet',"rounded") if r<100]
    inp_h=pick(r'input|field|search|text-?box',"height")
    sp=sorted({px(v) for v in (y.get('spacing') or {}).values() if px(v)})
    grays=[k for k in (y.get('colors') or {}) if re.match(r'gr[ae]y[-_]?\d+',k,re.I)]
    fonts=y.get('fonts') or {}
    fam=None
    if isinstance(fonts,dict):
        r=fonts.get('roles') if isinstance(fonts.get('roles'),dict) else fonts
        for v in (r or {}).values():
            if isinstance(v,str): fam=v;break
            if isinstance(v,dict) and v.get('family'): fam=v['family'];break
    if not fam:
        for v in ty.values():
            if v.get('fontFamily'): fam=str(v['fontFamily']).split(',')[0];break
    rows.append(dict(id=d,body=bs,body_lh=blh,type_n=len(sizes),min=sizes[0] if sizes else None,max=sizes[-1] if sizes else None,
        radius=rad,btn_h=btn_h,btn_r=btn_r,card_r=card_r,input_h=inp_h,spacing=sp,gray_n=len(grays),font=fam))
json.dump(rows,open('docs/research/rows.json','w'),ensure_ascii=False,indent=1)
for r in rows: print(json.dumps(r,ensure_ascii=False))
