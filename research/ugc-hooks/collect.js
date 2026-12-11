(async()=>{try{
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const mute=()=>document.querySelectorAll('video,audio').forEach(m=>{m.muted=true;m.pause()});
if(!window.__m)window.__m=setInterval(mute,300);
mute();
const ud=document.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__');
let user=null;
try{const u=JSON.parse(ud.textContent).__DEFAULT_SCOPE__['webapp.user-detail'];const x=u.userInfo;user={handle:x.user.uniqueId,nick:x.user.nickname,followers:x.stats.followerCount,videos:x.stats.videoCount,likes:x.stats.heartCount,bio:(x.user.signature||'').slice(0,200),link:x.user.bioLink&&x.user.bioLink.link,verified:!!x.user.verified,private:!!x.user.privateAccount,avatar:x.user.avatarMedium,status:u.statusCode}}catch(e){user={err:String(e)}}
if(!user||!user.handle)return 'NO USER '+JSON.stringify(user).slice(0,200);
window.__cap=[];
if(!window.__hooked){window.__hooked=1;const of=window.fetch;window.fetch=async function(...a){const r=await of.apply(this,a);try{const url=(a[0]&&a[0].url)||String(a[0]);if(url.includes('/api/post/item_list')){r.clone().text().then(t=>window.__cap.push(t))}}catch(e){}return r};const oo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){if(String(u).includes('/api/post/item_list'))this.addEventListener('load',()=>window.__cap.push(this.responseText));return oo.apply(this,arguments)}}
const b=[...document.querySelectorAll('button,div,span,p')].find(e=>e.textContent.trim()==='Popular'&&e.children.length===0);
if(b){b.click();await sleep(3000);for(let i=0;i<2;i++){window.scrollTo(0,document.body.scrollHeight);await sleep(1800);mute()}}
const seen=new Map();
for(const t of window.__cap){try{for(const it of (JSON.parse(t).itemList||[]))seen.set(it.id,it)}catch(e){}}
const items=[...seen.values()].filter(i=>i.author&&i.author.uniqueId===user.handle).sort((a,b)=>b.stats.playCount-a.stats.playCount).slice(0,40);
const out=await Promise.all(items.map(async it=>{
  let spoken='';
  const ci=it.video&&it.video.claInfo&&it.video.claInfo.captionInfos;
  const c=ci&&(ci.find(x=>x.languageCode==='en')||ci.find(x=>x.isOriginalCaption));
  if(c){try{const vtt=await (await fetch(c.url)).text();const cues=vtt.split(/\n\n+/).filter(s=>s.includes('-->')).map(s=>s.split('\n').slice(1).join(' ').trim());spoken=cues.slice(0,3).join(' ').slice(0,300)}catch(e){}}
  const v=it.video||{};
  return {id:it.id,views:+it.stats.playCount,likes:+it.stats.diggCount,saves:+it.stats.collectCount,comments:+it.stats.commentCount,shares:+it.stats.shareCount,posted:new Date(it.createTime*1000).toISOString().slice(0,10),desc:(it.desc||'').slice(0,240),dur:v.duration||0,imgs:it.imagePost?it.imagePost.images.length:0,cover:it.imagePost?(it.imagePost.images[0].imageURL.urlList[0]):((v.zoomCover&&v.zoomCover['720'])||v.originCover||v.cover),lang:c?c.languageCode:(it.textLanguage||''),ad:!!it.isAd,spoken};
}));
const res={user,popular:!!b,items:out};
window.__res=res;
const v=out.map(o=>o.views).sort((x,y)=>y-x);
return user.handle+' f='+user.followers+' n='+out.length+' pop='+!!b+' top='+(v[0]||0)+' med='+(v[Math.floor(v.length/2)]||0)+' spoken='+out.filter(o=>o.spoken).length+' bio='+user.bio.slice(0,60).replace(/\n/g,' ');
}catch(e){return 'ERR '+e}})()
