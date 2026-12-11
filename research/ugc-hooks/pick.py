import json,glob,re
excl={'calai','monarchmoney','simplehabit','josh_haines','dumpxkris','alyluvslove','monarch','umaxapp','tiimoapp','storyweaverkate','girlsdating.guide','copilotmoney','fitbodapp'}
appname={'2lovez':'Tokomi','amelia.soulmate':'Sumone','astroscope':'Astroscope','atlasstudio8':'Poof','babbel':'Babbel','bereal':'BeReal','brainly':'Brainly','brainysounds':'Brainy','bumble':'Bumble','busuu':'Busuu','calai.app':'Cal AI','calm':'Calm','clueapp':'Clue','download_widgetable':'Widgetable','duolingo':'Duolingo','facetune':'Facetune','finchcare':'Finch','get_imprint':'Imprint','hallowapp':'Hallow','headspace':'Headspace','hevyapp':'Hevy','hilyapp':'Hily','hyperpolyglot.app':'Hyperpolyglot','iinspogiirly':'App lists','knowunity':'Knowunity','lemon8_us':'Lemon8','lensa':'Lensa','lifesum':'Lifesum','locketcamera':'Locket','lookishapp':'Holiscan','manueltechnology':'App discovery','myfitnesspal':'MyFitnessPal','opal':'Opal','partiful':'Partiful','photomath':'Photomath','photoroom':'Photoroom','picsart':'Picsart','polygstephanie':'Bragi','pomicy':'Vibehouse','pray':'Pray.com','quizlet':'Quizlet','remini':'Remini','somsomwhere':'Sizzle AI','strava':'Strava','structured.app':'Structured','studleyai':'Studley AI','studyfetch':'StudyFetch','sumone.global':'Sumone','widgetable':'Widgetable','youversion':'YouVersion'}
def eng(i):
    if i['lang'] and i['lang'][:2] not in ('en',''): return False
    t=(i['desc']+' '+i['spoken']); letters=[c for c in t if c.isalpha()]
    if letters and sum(c.isascii() for c in letters)/len(letters)<0.9: return False
    w=re.findall(r"[a-z']+",t.lower())
    return sum(x in ('que','el','la','los','por','para','con','una','de','und','der','die','das','ist','pour','les','des','est','não','você') for x in w)<2
items=[];accts=[]
for p in sorted(glob.glob('raw/*.json')):
    d=json.load(open(p));u=d['user'];h=u['handle']
    if h in excl or len(d['items'])<10: continue
    it=[i for i in d['items'] if i['cover'] and eng(i)][:26]
    for i in it: i['handle']=h;i['app']=appname[h]
    items+=it; accts.append({**{k:u.get(k) for k in ('handle','nick','followers','bio','link','verified','avatar','likes','videos')},'app':appname[h]})
print(len(accts),len(items))
json.dump(items,open('selected-items.json','w'));json.dump(accts,open('accounts.json','w'),indent=1)
