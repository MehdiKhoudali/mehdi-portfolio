import json,glob,os,re,collections
D=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(D,'../../src/app/ugc-hooks/hooks.json')
cat={'Tokomi':'AI companions','Sumone':'Couples','Astroscope':'Astrology','Poof':'Photo & video','Babbel':'Language','BeReal':'Social','Brainly':'Study','Brainy':'Study','Bumble':'Dating','Busuu':'Language','Cal AI':'Health & fitness','Calm':'Wellness','Clue':'Health & fitness','Widgetable':'Couples','Duolingo':'Language','Facetune':'Photo & video','Finch':'Wellness','Imprint':'Study','Hallow':'Faith','Headspace':'Wellness','Hevy':'Health & fitness','Hily':'Dating','Hyperpolyglot':'Language','App lists':'App discovery','Knowunity':'Study','Lemon8':'Social','Lensa':'Photo & video','Lifesum':'Health & fitness','Locket':'Social','Holiscan':'Health & fitness','App discovery':'App discovery','MyFitnessPal':'Health & fitness','Opal':'Productivity','Partiful':'Social','Photomath':'Study','Photoroom':'Photo & video','Picsart':'Photo & video','Bragi':'Language','Vibehouse':'Dating','Pray.com':'Faith','Quizlet':'Study','Remini':'Photo & video','Sizzle AI':'Study','Strava':'Health & fitness','Structured':'Productivity','Studley AI':'Study','StudyFetch':'Study','YouVersion':'Faith'}
items={i['id']:i for f in ('sheet-items.json','extra-items.json') for i in json.load(open(os.path.join(D,f)))}
rows=[]
for p in sorted(glob.glob(os.path.join(D,'hooks','*.json'))):
    for h in json.load(open(p)):
        it=items.get(str(h.get('id')))
        if not it: continue
        hook=re.sub(r'\s+',' ',(h.get('hook') or '')).strip().strip('"')
        if not hook or len(hook.split())<3 or not h.get('english',True) or h.get('score',0)<2: continue
        rows.append({'id':it['id'],'hook':hook,'app':it['app'],'handle':it['handle'],'category':cat[it['app']],'format':h.get('format','Text on screen'),'angle':h.get('angle',''),'views':it['views'],'likes':it['likes'],'posted':it['posted'],'score':h['score']})
seen=set();tpl=collections.Counter();uniq=[]
for r in sorted(rows,key=lambda r:-r['views']):
    k=re.sub(r'part|[^a-z]','',r['hook'].lower())[:48]
    t=re.sub(r'[^a-z]','',r['hook'].lower())[:20]
    if k in seen or tpl[t]>=2: continue
    seen.add(k);tpl[t]+=1;uniq.append(r)
by=collections.defaultdict(list)
for r in uniq: by[r['handle']].append(r)
TARGET=int(os.environ.get('TARGET','1000'))
pick=[];extra=[]
for h,rs in by.items():
    rs.sort(key=lambda r:-r['views'])
    pick+=rs[:20];extra+=rs[20:]
extra.sort(key=lambda r:(-r['score'],-r['views']))
if len(pick)<TARGET: pick+=extra[:TARGET-len(pick)]
elif len(pick)>TARGET:
    pick.sort(key=lambda r:(r['score'],r['views']));pick=pick[len(pick)-TARGET:]
pick.sort(key=lambda r:-r['views'])
accts=[a for a in json.load(open(os.path.join(D,'accounts.json'))) if a['handle'] in {r['handle'] for r in pick}]
apps=[{'handle':a['handle'],'app':a['app'],'category':cat[a['app']],'followers':a['followers']} for a in accts]
json.dump({'hooks':pick,'apps':apps},open(OUT,'w'),separators=(',',':'),ensure_ascii=False)
c=collections.Counter(r['handle'] for r in pick)
print('rows',len(rows),'uniq',len(uniq),'picked',len(pick),'apps',len(apps),'min/acct',min(c.values()) if c else 0)
print(sorted(c.items(),key=lambda x:x[1])[:8])
