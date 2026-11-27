/* Rizo Market - Asosiy Ilova va AI Maslahatchi */
var IC={
1:'<path d="M20 58V50a30 30 0 0160 0v8" fill="none" stroke="#123e8a" stroke-width="7" stroke-linecap="round"/><rect x="14" y="54" width="18" height="28" rx="9" fill="#19b5b0"/><rect x="68" y="54" width="18" height="28" rx="9" fill="#19b5b0"/>',
2:'<rect x="34" y="8" width="32" height="20" rx="4" fill="#123e8a"/><rect x="34" y="72" width="32" height="20" rx="4" fill="#123e8a"/><rect x="26" y="24" width="48" height="52" rx="14" fill="#0e1a2b"/><rect x="31" y="29" width="38" height="42" rx="10" fill="#19b5b0"/><path d="M38 52h8l4-9 5 16 3-7h5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
3:'<rect x="22" y="22" width="56" height="56" rx="16" fill="#123e8a"/><circle cx="50" cy="42" r="12" fill="#19b5b0"/><circle cx="50" cy="42" r="4" fill="#fff"/><circle cx="50" cy="64" r="5" fill="#f5a524"/>',
4:'<rect x="30" y="12" width="40" height="76" rx="10" fill="#123e8a"/><rect x="36" y="20" width="28" height="8" rx="3" fill="#19b5b0"/><path d="M52 40l-8 14h8l-4 14 12-18h-8z" fill="#f5a524"/>',
5:'<path d="M26 44h40v34a8 8 0 01-8 8H34a8 8 0 01-8-8z" fill="#123e8a"/><path d="M26 44l6-14h28l6 14z" fill="#19b5b0"/><path d="M66 50h8a8 8 0 010 18h-8" fill="none" stroke="#123e8a" stroke-width="6"/><circle cx="46" cy="22" r="5" fill="#f5a524"/>',
6:'<path d="M18 40h44v14a22 22 0 01-44 0z" fill="#fff" stroke="#123e8a" stroke-width="5"/><path d="M62 44h6a8 8 0 010 16h-8" fill="none" stroke="#123e8a" stroke-width="5"/><path d="M24 50h32" stroke="#19b5b0" stroke-width="5"/><rect x="14" y="82" width="52" height="5" rx="2.5" fill="#f5a524"/>',
7:'<rect x="12" y="26" width="76" height="50" rx="8" fill="#123e8a"/><rect x="20" y="34" width="42" height="34" rx="5" fill="#19b5b0"/><circle cx="76" cy="40" r="5" fill="#f5a524"/><rect x="70" y="52" width="12" height="4" rx="2" fill="#fff"/><rect x="70" y="60" width="12" height="4" rx="2" fill="#fff"/>',
8:'<rect x="12" y="52" width="76" height="26" rx="6" fill="#123e8a"/><rect x="12" y="40" width="22" height="16" rx="6" fill="#19b5b0"/><rect x="12" y="62" width="76" height="9" fill="#f5a524"/><rect x="16" y="78" width="6" height="10" fill="#0e1a2b"/><rect x="78" y="78" width="6" height="10" fill="#0e1a2b"/>',
9:'<path d="M22 22c18 12 38 12 56 0v16c-18 12-38 12-56 0z" fill="#d7263d"/><path d="M36 44h16l-4 42H30zM56 44h16l4 42H58z" fill="#f5a524"/><path d="M33 70h19M57 70h19" stroke="#fff" stroke-width="3"/>',
10:'<rect x="12" y="26" width="76" height="52" rx="10" fill="#7a4a2b"/><rect x="58" y="44" width="30" height="18" rx="9" fill="#c98a4b"/><circle cx="70" cy="53" r="3.5" fill="#fff"/><path d="M20 26l50-12v12" fill="#a8693a"/>',
11:'<rect x="24" y="22" width="52" height="66" rx="18" fill="#123e8a"/><path d="M36 22a14 14 0 0128 0" fill="none" stroke="#0e1a2b" stroke-width="6"/><rect x="34" y="52" width="32" height="22" rx="7" fill="#19b5b0"/><rect x="40" y="38" width="20" height="5" rx="2.5" fill="#f5a524"/>',
12:'<rect x="18" y="40" width="64" height="46" rx="6" fill="#d7263d"/><rect x="14" y="30" width="72" height="16" rx="5" fill="#f5a524"/><rect x="44" y="30" width="12" height="56" fill="#fff"/><path d="M50 30c-14-18-26-4-12 0zM50 30c14-18 26-4 12 0z" fill="none" stroke="#123e8a" stroke-width="5"/>',
13:'<rect x="22" y="48" width="22" height="38" rx="5" fill="#19b5b0"/><rect x="52" y="38" width="26" height="48" rx="5" fill="#123e8a"/><path d="M33 22c6 8 6 12 0 16-6-4-6-8 0-16zM65 12c7 9 7 14 0 18-7-4-7-9 0-18z" fill="#f5a524"/>',
14:'<rect x="14" y="18" width="72" height="64" rx="6" fill="#d7263d"/><circle cx="50" cy="50" r="20" fill="#f5a524"/><circle cx="50" cy="50" r="10" fill="#123e8a"/><circle cx="50" cy="50" r="4" fill="#fff"/><circle cx="26" cy="32" r="5" fill="#19b5b0"/><circle cx="74" cy="32" r="5" fill="#19b5b0"/><circle cx="26" cy="68" r="5" fill="#19b5b0"/><circle cx="74" cy="68" r="5" fill="#19b5b0"/>'};
var I2={home:'<path d="M3 11l9-8 9 8v10H3z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',moon:'<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',check:'<path d="M5 12l5 5 9-10"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I2[n]+'</svg>'}
function artSvg(p,h){return '<svg viewBox="0 0 100 100" role="img" aria-label="'+esc(p.n)+'"'+(h?' style="display:none"':'')+'>'+(IC[p.id]||IC[0])+'</svg>'}
function cem(c){return /^Elek/.test(c)?"🎧":/^Uy/.test(c)?"🏠":/^Kiy/.test(c)?"👕":/^Sov/.test(c)?"🎁":/^Sport/.test(c)?"⚽":/^Kitob/.test(c)?"📚":/^Go/.test(c)?"💄":/^Zar/.test(c)?"💍":/^Aks/.test(c)?"🎒":/^Ozi/.test(c)?"🍯":/^Oʻyin/.test(c)?"🧸":/^Meva/.test(c)?"🍇":/^Poy/.test(c)?"👞":/^Kan/.test(c)?"✏️":"🛍️"}
function sk(p){return '<div class="skel" style="background:linear-gradient(150deg,'+esc(p.k||"#eef")+',#fff);animation:none" role="img" aria-label="'+esc(p.n)+'">'+(p.e||cem(p.c))+'</div>'}
function art(p){if(!p||!p.img)return sk(p||{});return '<img class="ph" src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy" onerror="this.outerHTML=sk(byId('+p.id+'))">';}
var FREE=500000,FEE=25000,SL=["Qabul qilindi","Yigʻilmoqda","Yoʻlda","Yetkazildi"];
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var $=function(i){return document.getElementById(i)};
var cart=ld("bz_cart",{}),fav=ld("bz_fav",[]),orders=ld("bz_ord",[]),users=ld("bz_users",{}),sess=ld("bz_sess",null),reviews=ld("bz_rev",{}),seen=ld("bz_seen",[]);
var promo="",ship="deliv",V="home",PID=0,NEXT="",NOTE="",LAST=0,ERR={};
var S={q:"",cat:"Hammasi",sort:"def",max:12000000,minr:0,inst:false};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" soʻm"}
function byId(i){return P.find(function(x){return x.id===i})}
function revs(id){return reviews[id]||[]}
function rating(p){var r=revs(p.id);if(!r.length)return p.r;return (r.reduce(function(a,x){return a+x.r},0)+p.r*3)/(r.length+3)}
function disc(p){return Math.round((1-p.p/p.o)*100)}
function cur(){return sess&&users[sess]?users[sess]:null}
function count(){return Object.keys(cart).reduce(function(a,k){return a+cart[k]},0)}
function sub(){return Object.keys(cart).reduce(function(a,k){return a+byId(+k).p*cart[k]},0)}
function dsc(){var x=PROMOS[promo];if(!x)return 0;return x[0]>0?Math.round(sub()*x[0]):Math.min(sub(),-x[0])}
function fee(){var s=sub();return !s||ship==="pick"||s>=FREE?0:FEE}
function total(){return sub()-dsc()+fee()}
function toast(t){var d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2000)}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
function norm(l){l=l.trim().toLowerCase();return l.indexOf("@")>-1?l:l.replace(/\D/g,"").slice(-9)}
function okLogin(l){l=l.trim();return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l)||/^\+?\d[\d\s()-]{8,16}$/.test(l)}
function nav(v){if(location.hash.slice(1)===v)route();else location.hash=v}
/* routing */
function route(){
  var h=location.hash.slice(1)||"home",m=h.match(/^product-(\d+)$/);
  PID=m?+m[1]:0;V=m?"product":h;
  if(V==="product"&&!byId(PID))V="home";
  if(["home","catalog","product","cart","checkout","favs","orders","profile","login","register","done","compare","sell"].indexOf(V)<0)V="home";
  if((V==="checkout"||V==="orders"||V==="profile"||V==="sell")&&!cur()){NEXT=V;NOTE=V==="checkout"?"Buyurtma berish uchun avval tizimga kiring yoki roʻyxatdan oʻting.":"Bu sahifani koʻrish uchun tizimga kiring.";V="login"}
  if((V==="login"||V==="register")&&cur()){V="profile"}
  if(V==="product"){DQ=1;seen=[PID].concat(seen.filter(function(x){return x!==PID})).slice(0,6);sv("bz_seen",seen)}
  ERR={};draw();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);
function card(p){
  var out=p.s===0,mo=Math.round(p.p/12);
  return '<article class="pc">'
    +'<a class="pt" href="#product-'+p.id+'" style="--k:'+esc(p.k)+'" aria-label="'+esc(p.n)+'">'
    +art(p)
    +(p.o?'<b class="tg">−'+disc(p)+'%</b>':'')
    +(out?'<b class="tg out">Tugagan</b>':'<span class="tg-fast">⚡ 1 kunda</span>')
    +'</a>'
    +'<button class="fv'+(fav.indexOf(p.id)>-1?' on':'')+'" data-fav="'+p.id+'" aria-label="Sevimlilarga qoʻshish">'+ic("heart")+'</button>'
    +'<div class="pb">'
    +'<span class="mu cat-badge">'+esc(p.c)+'</span>'
    +'<a class="nm" href="#product-'+p.id+'">'+esc(p.n)+'</a>'
    +'<span class="sd">'+esc(p.d)+'</span>'
    +'<div class="rr"><span class="star">★</span> '+rating(p).toFixed(1)+' <span class="mu">('+revs(p.id).length+' sharh)</span></div>'
    +'<div class="mo-pill">'+fmt(mo)+' soʻm/oy</div>'
    +'<div class="pr"><b>'+fmt(p.p)+'</b>'+(p.o?'<s>'+fmt(p.o)+'</s>':'')+'</div>'
    +'<button class="bn btn-cart" data-add="'+p.id+'"'+(out?' disabled':'')+'>'+(out?'Mavjud emas':'🛒 Savatchaga')+'</button>'
    +'</div>'
    +'<button class="cmp'+(CMP.indexOf(p.id)>-1?' on':'')+'" data-cmp="'+p.id+'">⇄ Taqqoslash</button>'
    +'</article>'
}
function filt(){
  var q=S.q.trim().toLowerCase();
  var r=P.filter(function(p){return (S.cat==="Hammasi"||p.c===S.cat)&&(S.max>=12000000||p.p<=S.max)&&rating(p)>=S.minr&&(!S.inst||p.s>0)&&(!q||(p.n+" "+p.c+" "+p.d).toLowerCase().indexOf(q)>-1)});
  if(S.sort==="asc")r.sort(function(a,b){return a.p-b.p});
  else if(S.sort==="desc")r.sort(function(a,b){return b.p-a.p});
  else if(S.sort==="rt")r.sort(function(a,b){return rating(b)-rating(a)});
  return r}
function grid(){var r=filt();return '<p class="mu" style="margin:0 0 12px">'+r.length+' ta mahsulot topildi</p>'+(r.length?'<div class="grid">'+r.map(card).join("")+'</div>':'<div class="empty">'+ic("grid")+'<p>Hech narsa topilmadi. Qidiruv soʻzini oʻzgartiring yoki filtrni tozalang.</p><button class="bn w" data-reset="1">Filtrni tozalash</button></div>')}
/* views */
function vHome(){
  var rv=seen.map(byId).filter(Boolean),hot=P.filter(function(p){return p.o&&p.s>0}),
  top=P.filter(function(p){return p.img&&p.id<100&&p.s>0}).sort(function(a,b){return rating(b)-rating(a)}).slice(0,3),
  cc=["#ff7a59","#6c8cff","#f5c542","#34d399","#e879f9","#22d3ee"],
  tk=["🚚 500 000 soʻmdan yuqorisi bepul yetkazamiz","🎁 Birinchi buyurtmaga RIZO10: −10%","↩️ 14 kun ichida qaytarish","🛡️ Elektronikaga 12 oy kafolat","✨ AI maslahatchi savollaringizga javob beradi","💳 Click · Payme · Uzcard/Humo"].map(function(t){return '<span>'+t+'</span>'}).join(""),
  sg=["500 ming soʻmgacha sovgʻa","Sayohat uchun nima olay?","Oʻyin uchun jihozlar"].map(function(s){return '<button type="button" data-hq="'+esc(s)+'">'+esc(s)+'</button>'}).join("");
  return '<div class="bento"><section class="bx b1"><div class="hc0"><span class="eyb"><i></i>AI maslahatchi bilan xarid qiling</span><h1>Kerakli narsa <em>bir joyda</em></h1><p>Elektronika, kiyim, zargarlik va aksessuarlar. Nimani tanlashni bilmasangiz, AI ga yozing: u faqat bizdagi mahsulotlardan tanlab beradi.</p></div>'
  +'<div><form class="ask" id="hask"><input id="hq" placeholder="Nima qidiryapsiz?" aria-label="AI ga savol"><button type="submit">Soʻrash ✨</button></form><div class="sugr">'+sg+'</div></div>'
  +'<div class="hf" aria-hidden="true">'+top.map(function(p,i){return '<a class="hc c'+(i+1)+'" href="#product-'+p.id+'" tabindex="-1">'+art(p)+'<b>'+fmt(p.p)+'</b></a>'}).join("")+'</div></section>'
  +'<section class="bx b2"><span class="mu">Birinchi buyurtmaga</span><div class="big">−10%</div><span class="code">RIZO10</span><div class="gl">'+art(byId(1)||P[0])+'</div></section>'
  +'<section class="bx b3"><span class="mu">Yetkazib berish</span><div class="big">1 kun</div><span class="mu">Toshkent boʻylab. 500 000 soʻmdan yuqorisi bepul</span></section></div>'
  +'<div class="mq" aria-hidden="true"><div class="mqi">'+tk+tk+'</div></div>'
  +'<div class="stat"><div class="bx"><b>'+P.length+'</b><span class="mu">mahsulot</span></div><div class="bx"><b>'+CATS.length+'</b><span class="mu">kategoriya</span></div><div class="bx"><b>12 oy</b><span class="mu">elektronikaga kafolat</span></div><div class="bx"><b>14 kun</b><span class="mu">qaytarish muddati</span></div></div>'
  +'<h2>Kategoriyalar</h2><div class="cats">'+CATS.map(function(c,i){return '<button class="cat" data-cat="'+esc(c)+'" style="--c:'+cc[i%cc.length]+'"><span class="em">'+cem(c)+'</span><b>'+esc(c)+'</b><span>'+P.filter(function(p){return p.c===c}).length+' ta mahsulot</span></button>'}).join("")+'</div>'
  +'<div class="flash"><span>⚡ Flash sotuv tugashiga</span><b id="cd">--:--:--</b></div><h2>Tavsiya etilgan takliflar <a href="#catalog">Barchasi →</a></h2><div class="row-h">'+hot.map(card).join("")+'</div>'
  +'<h2>Eng yuqori baholanganlar <a href="#catalog">Katalog →</a></h2><div class="row-h">'+P.slice().sort(function(a,b){return rating(b)-rating(a)}).slice(0,6).map(card).join("")+'</div>'
  +'<h2>Mahsulotlar <a href="#catalog">Barchasi →</a></h2><div class="grid">'+P.slice(0,8).map(card).join("")+'</div>'
  +'<section class="sellb"><div><h2 style="margin:0">Oʻz mahsulotingizni soting</h2><p class="mu" style="margin:6px 0 0">Rasm, narx va tavsif qoʻshing: mahsulot katalogga darhol chiqadi.</p></div><button class="bn" data-go="sell">Sotishni boshlash</button></section>'
  +(rv.length?'<h2>Yaqinda koʻrganlaringiz</h2><div class="row-h">'+rv.map(card).join("")+'</div>':'')}
function vCatalog(){
  return '<div class="hd"><h1>Katalog</h1></div><div class="pills">'+["Hammasi"].concat(CATS).map(function(c){return '<button class="pill'+(S.cat===c?' on':'')+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'</div>'
  +'<div class="fbar"><label>Saralash<select id="so"><option value="def">Odatiy</option><option value="asc">Arzonroq avval</option><option value="desc">Qimmatroq avval</option><option value="rt">Reyting boʻyicha</option></select></label><label>Narx: <span id="mxl">'+(S.max>=12000000?"cheklovsiz":fmt(S.max)+" gacha")+'</span><input type="range" id="mx" min="100000" max="12000000" step="100000" value="'+S.max+'"></label><label>Reyting<select id="mr"><option value="0">Hammasi</option><option value="4.5">4.5 dan yuqori</option><option value="4.8">4.8 dan yuqori</option></select></label><label class="ck"><input type="checkbox" id="in"'+(S.inst?' checked':'')+'> Faqat mavjud</label></div><div id="gr">'+grid()+'</div>'}
function SPEC(p){return [["Kategoriya",esc(p.c)],["Reyting",rating(p).toFixed(1)+" / 5"],["Omborda",p.s?p.s+" ta":"Tugagan"],["Yetkazib berish","Toshkent boʻylab 1 kun"],["Qaytarish","14 kun ichida"]].concat(p.c==="Elektronika"?[["Kafolat","12 oy"]]:[]).concat(p.sn?[["Sotuvchi",esc(p.sn)]]:[]).map(function(x){return '<div><span class="mu">'+x[0]+'</span><span>'+x[1]+'</span></div>'}).join("")}
function vProduct(){
  var p=byId(PID),q=Math.max(1,Math.min(cart[p.id]?1:1,1)),rs=revs(p.id),u=cur();
  var st=p.s===0?'<span class="chip no">Tugagan</span>':p.s<=3?'<span class="chip lo">Oxirgi '+p.s+' ta qoldi</span>':'<span class="chip ok">Omborda bor ('+p.s+' ta)</span>';
  var sim=P.filter(function(x){return x.c===p.c&&x.id!==p.id}).slice(0,4);
  return '<a class="pill" href="#catalog" style="display:inline-block">← Katalog</a><div class="dt" style="margin-top:16px"><div class="pt" style="--k:'+esc(p.k)+'">'+art(p)+(p.o?'<b class="tg">−'+disc(p)+'%</b>':'')+'</div><div class="if"><span class="mu">'+esc(p.c)+'</span><h1>'+esc(p.n)+'</h1><div class="rr">★ '+rating(p).toFixed(1)+' <span class="mu">· '+rs.length+' ta sharh</span></div>'+st+'<p class="mu" style="margin:0;font-size:17px">'+esc(p.d)+'</p><div class="sp">'+SPEC(p)+'</div><div class="big">'+fmt(p.p)+(p.o?'<s>'+fmt(p.o)+'</s>':'')+'</div><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><div class="qt"><button data-dq="-1" aria-label="Kamaytirish">−</button><span id="dq">'+DQ+'</span><button data-dq="1" aria-label="Koʻpaytirish">+</button></div><button class="bn w" data-addq="'+p.id+'"'+(p.s===0?' disabled':'')+'>Savatchaga qoʻshish</button><button class="bn g w" data-fav="'+p.id+'">'+(fav.indexOf(p.id)>-1?'Sevimlilardan olish':'Sevimlilarga')+'</button></div><span class="mu" style="font-size:14px">Toshkent boʻylab 1 kunda yetkazamiz.</span><div class="aib"><button class="bn g w" data-aip="'+p.id+'">✨ AI: kimga mos?</button><button class="bn g w" data-cmp="'+p.id+'">⇄ Taqqoslash</button><button class="bn g w" data-share="1">🔗 Havola</button></div><div class="nt" id="aiout" hidden style="white-space:pre-wrap"></div></div></div>'
  +'<h2>Sharhlar ('+rs.length+')</h2><div class="two"><div>'+(rs.length?rs.map(function(r){return '<div class="rv"><b>'+esc(r.u)+' <span class="rr">'+'★'.repeat(r.r)+'</span></b><span class="mu" style="font-size:13px">'+r.d+'</span><p style="margin:6px 0 0">'+esc(r.t)+'</p></div>'}).join(""):'<div class="empty">Hali sharh yoʻq. Birinchi boʻlib fikringizni yozing.</div>')+'</div>'
  +(u?'<form class="fm" id="vf" novalidate><h3>Sharh qoldiring</h3><label>Baho<select class="f" id="vr"><option value="5">★★★★★ A’lo</option><option value="4">★★★★ Yaxshi</option><option value="3">★★★ Oʻrtacha</option><option value="2">★★ Yomon</option><option value="1">★ Juda yomon</option></select></label><label>Fikringiz<textarea class="f" id="vt" rows="3" placeholder="Mahsulot haqida yozing"></textarea><span class="er">'+(ERR.vt||'')+'</span></label><button class="bn w" type="submit">Yuborish</button></form>':'<div class="fm"><h3>Sharh qoldirish</h3><p class="mu" style="margin:0">Sharh yozish uchun tizimga kiring.</p><a class="bn w" style="text-align:center" href="#login">Kirish</a></div>')+'</div>'
  +(sim.length?'<h2>Oʻxshash mahsulotlar</h2><div class="grid">'+sim.map(card).join("")+'</div>':'')}
var DQ=1;
function summary(btn){var s=sub(),f=fee();return '<aside class="sum"><h3>Buyurtma jamlanmasi</h3><div class="l"><span>Mahsulotlar ('+count()+')</span><span>'+fmt(s)+'</span></div>'+(dsc()?'<div class="l"><span>Promokod '+promo+'</span><span class="free">−'+fmt(dsc())+'</span></div>':'')+'<div class="l"><span>Yetkazib berish</span>'+(f?'<span>'+fmt(f)+'</span>':'<span class="free">Bepul</span>')+'</div>'+(f&&ship!=="pick"?'<span class="mu" style="font-size:13px">Yana '+fmt(FREE-s)+'lik xarid qilsangiz, yetkazish bepul.</span>':'')+'<div class="l t"><span>Jami</span><span>'+fmt(total())+'</span></div>'+(btn?'<div style="display:flex;gap:8px"><input class="f" id="pc" placeholder="Promokod" value="'+esc(promo)+'" style="flex:1;min-width:0" aria-label="Promokod"><button class="bn g" style="margin:0;padding:0 16px" data-promo="1">Qoʻllash</button></div><button class="bn w" data-go="checkout">Buyurtma berish</button>':'')+'</aside>'}
function vCart(){
  var ks=Object.keys(cart);
  if(!ks.length)return '<h1>Savatcha</h1><div class="empty" style="margin-top:18px">'+ic("cart")+'<p>Savatchangiz boʻsh. Katalogdan mahsulot tanlang.</p><button class="bn w" data-go="catalog">Katalogga oʻtish</button></div>';
  return '<h1>Savatcha</h1><div class="two" style="margin-top:18px"><div>'+ks.map(function(k){var p=byId(+k);return '<div class="ln"><a class="pt" href="#product-'+p.id+'" style="--k:'+esc(p.k)+'">'+art(p)+'</a><div><b>'+esc(p.n)+'</b><div class="mu" style="font-size:14px">'+fmt(p.p)+' × '+cart[k]+'</div></div><div class="ac"><b>'+fmt(p.p*cart[k])+'</b><div class="qt"><button data-dec="'+k+'" aria-label="Kamaytirish">−</button><span>'+cart[k]+'</span><button data-inc="'+k+'" aria-label="Koʻpaytirish">+</button></div><button class="del" data-del="'+k+'">Oʻchirish</button></div></div>'}).join("")+'</div>'+summary(true)+'</div>'}
function vCheckout(){
  if(!count())return vCart();
  var u=cur(),f=S.form||{},e=ERR;
  return '<h1>Buyurtmani rasmiylashtirish</h1><div class="two" style="margin-top:18px"><form class="fm" id="cf" novalidate><label>Ism<input class="f" id="fn" value="'+esc(f.name!=null?f.name:u.name)+'" autocomplete="name"><span class="er">'+(e.name||"")+'</span></label><label>Telefon<input class="f" id="fp" value="'+esc(f.phone!=null?f.phone:(u.phone||""))+'" placeholder="+998 90 123 45 67" inputmode="tel" autocomplete="tel"><span class="er">'+(e.phone||"")+'</span></label>'
  +'<div style="display:grid;gap:8px"><b style="font-size:14px">Olish usuli</b><label class="opt"><input type="radio" name="sh" value="deliv"'+(ship==="deliv"?' checked':'')+'> Yetkazib berish</label><label class="opt"><input type="radio" name="sh" value="pick"'+(ship==="pick"?' checked':'')+'> Oʻzim olib ketaman (bepul)</label></div>'
  +(ship==="deliv"?'<label>Manzil<textarea class="f" id="fa" rows="3" placeholder="Shahar, koʻcha, uy">'+esc(f.addr!=null?f.addr:(u.addr||""))+'</textarea><span class="er">'+(e.addr||"")+'</span></label>':'')
  +'<label>Toʻlov usuli<select id="pm" class="f"><option>Naqd pul</option><option>Click</option><option>Payme</option><option>Uzcard / Humo</option></select></label><button class="bn w" type="submit">Buyurtmani tasdiqlash — '+fmt(total())+'</button></form>'+summary(false)+'</div>'}
function vFavs(){var l=fav.map(byId).filter(Boolean);return '<h1>Sevimlilar</h1><div style="margin-top:18px">'+(l.length?'<div class="grid">'+l.map(card).join("")+'</div>':'<div class="empty">'+ic("heart")+'<p>Sevimli mahsulotlar yoʻq. Kartadagi yurakchani bosing.</p><button class="bn w" data-go="catalog">Katalogga oʻtish</button></div>')+'</div>'}
function stIdx(o){var m=(Date.now()-o.ts)/60000;return m<1?0:m<3?1:m<6?2:3}
function vOrders(){
  var l=orders.filter(function(o){return o.uid===sess});
  return '<h1>Buyurtmalarim</h1><div style="margin-top:18px">'+(l.length?l.map(function(o){var i=stIdx(o);return '<div class="ord"><div class="top"><b>#'+o.id+' <span class="mu" style="font-weight:400">· '+o.date+' · '+esc(o.pay)+'</span></b><b>'+fmt(o.total)+'</b></div><div class="mu" style="font-size:14px">'+o.items.map(function(x){return esc(x.n)+' ×'+x.q}).join(", ")+'</div><div class="mu" style="font-size:14px">'+(o.ship==="pick"?'Oʻzi olib ketadi':'Manzil: '+esc(o.addr))+'</div><div class="stp">'+SL.map(function(s,k){return '<div class="'+(k<=i?'on':'')+'">'+(o.ship==="pick"&&k===2?'Tayyor':s)+'</div>'}).join("")+'</div></div>'}).join(""):'<div class="empty">'+ic("box")+'<p>Hali buyurtma bermagansiz.</p><button class="bn w" data-go="catalog">Katalogga oʻtish</button></div>')+'</div>'}
function vProfile(){
  var u=cur(),mine=orders.filter(function(o){return o.uid===sess}),sp=mine.reduce(function(a,o){return a+o.total},0),e=ERR;
  return '<h1>Profil</h1><div class="pf" style="margin-top:18px"><div class="fm ac2"><div class="av">'+esc(u.name.charAt(0).toUpperCase())+'</div><b style="font-size:20px">'+esc(u.name)+'</b><span class="mu">'+esc(u.login)+'</span><div class="stat" style="width:100%;grid-template-columns:1fr 1fr"><div class="bx"><b>'+mine.length+'</b><span class="mu">buyurtma</span></div><div class="bx"><b>'+fav.length+'</b><span class="mu">sevimli</span></div></div><span class="mu" style="font-size:14px">Jami xarid: '+fmt(sp)+'</span><button class="bn g w" data-out="1">Chiqish</button></div>'
  +'<form class="fm" id="pf" novalidate><h3>Maʼlumotlarim</h3><label>Ism<input class="f" id="pn" value="'+esc(u.name)+'"><span class="er">'+(e.name||"")+'</span></label><label>Telefon<input class="f" id="pp" value="'+esc(u.phone||"")+'" placeholder="+998 90 123 45 67"><span class="er">'+(e.phone||"")+'</span></label><label>Yetkazib berish manzili<textarea class="f" id="pa" rows="3">'+esc(u.addr||"")+'</textarea></label><button class="bn w" type="submit">Saqlash</button></form></div>'}
function vAuth(reg){
  var e=ERR;
  return '<div class="auth"><h1>'+(reg?'Roʻyxatdan oʻtish':'Tizimga kirish')+'</h1><p class="mu">'+(reg?'Hisob yarating: buyurtmalar tarixi, sevimlilar va sharhlar sizda saqlanadi.':'Hisobingizga kiring.')+'</p>'+(NOTE&&!reg?'<div class="nt">'+NOTE+'</div>':'')
  +'<form class="fm" id="'+(reg?'rf':'lf')+'" style="margin-top:16px" novalidate>'+(reg?'<label>Ism<input class="f" id="an" autocomplete="name"><span class="er">'+(e.name||"")+'</span></label>':'')+'<label>Telefon yoki elektron pochta<input class="f" id="al" autocomplete="username" placeholder="+998 90 123 45 67 yoki ism@pochta.uz"><span class="er">'+(e.login||"")+'</span></label><label>Parol<input class="f" id="ap" type="password" autocomplete="'+(reg?'new-password':'current-password')+'"><span class="er">'+(e.pass||"")+'</span></label>'+(reg?'<label>Parolni takrorlang<input class="f" id="ap2" type="password" autocomplete="new-password"><span class="er">'+(e.pass2||"")+'</span></label>':'')+'<span class="er">'+(e.form||"")+'</span><button class="bn w" type="submit">'+(reg?'Roʻyxatdan oʻtish':'Kirish')+'</button><span class="mu" style="font-size:14px;text-align:center">'+(reg?'Hisobingiz bormi? <a href="#login" style="color:var(--hl);font-weight:700">Kirish</a>':'Hisobingiz yoʻqmi? <a href="#register" style="color:var(--hl);font-weight:700">Roʻyxatdan oʻtish</a>')+'</span></form></div>'}
function vDone(){var o=orders.find(function(x){return x.id===LAST});if(!o)return vHome();return '<div class="done"><div class="okc">'+ic("check")+'</div><h1>Buyurtmangiz qabul qilindi</h1><p class="mu">Buyurtma raqami: <b style="color:var(--ink)">#'+o.id+'</b>. Jami: '+fmt(o.total)+'. Operator tez orada '+esc(o.phone)+' raqami orqali bogʻlanadi.</p><button class="bn w" data-go="orders">Buyurtmalarim</button><button class="bn g w" data-go="home">Bosh sahifaga</button></div>'}
function draw(){
  var m={home:vHome,catalog:vCatalog,product:vProduct,cart:vCart,checkout:vCheckout,favs:vFavs,orders:vOrders,profile:vProfile,login:function(){return vAuth(false)},register:function(){return vAuth(true)},done:vDone,compare:vCompare,admin:vAdmin,sell:vSell};
  $("view").innerHTML=m[V]();
  if($("so")){$("so").value=S.sort;$("mr").value=String(S.minr)}
  if(V==="product")DQ=1;
  chrome()}
function chrome(){
  var u=cur(),act=V==="product"?"catalog":V==="done"?"orders":V,n=count();
  var items=[["home","home","Bosh sahifa"],["catalog","grid","Katalog"],["favs","heart","Sevimlilar"],["cart","cart","Savatcha"],["orders","box","Buyurtmalar"],["compare","scale","Taqqoslash"],["sell","tag","Sotish"],["profile","user","Profil"]];
  $("sb").innerHTML='<a class="lg" href="#home">Rizo<i>Market</i></a>'+items.map(function(i){var c=i[0]==="cart"?n:i[0]==="favs"?fav.length:0;return '<button class="nv'+(act===i[0]?' on':'')+'" data-go="'+i[0]+'">'+ic(i[1])+i[2]+(c?'<span class="n">'+c+'</span>':'')+'</button>'}).join("")+'<div class="sbf">'+(u?'<b>'+esc(u.name)+'</b><br><span class="mu">Hisobingizga kirgansiz</span>':'<b>Mehmon</b><br><span class="mu">Buyurtma berish uchun hisob oching</span><br><br><button class="bn w" style="width:100%" data-go="register">Roʻyxatdan oʻtish</button>')+'</div>';
  $("tabs").innerHTML=[["home","home","Bosh"],["catalog","grid","Katalog"],["cart","cart","Savat"],["favs","heart","Sevimli"],["sell","tag","Sotish"],["profile","user","Profil"]].map(function(i){var c=i[0]==="cart"?n:i[0]==="favs"?fav.length:0;return '<button class="'+(act===i[0]||(i[0]==="profile"&&(V==="login"||V==="register"))?'on':'')+'" data-go="'+i[0]+'">'+ic(i[1])+i[2]+(c?'<span class="n">'+c+'</span>':'')+'</button>'}).join("");
  $("thb").innerHTML=ic("moon");$("cb").innerHTML=ic("cart")+(n?'<span class="n">'+n+'</span>':'');
  $("us").innerHTML=u?'<button class="usr" data-go="profile"><span class="av">'+esc(u.name.charAt(0).toUpperCase())+'</span><span class="nmx">'+esc(u.name.split(" ")[0])+'</span></button>':'<button class="bn" style="margin:0;padding:11px 18px" data-go="login">Kirish</button>';
  $("fab").innerHTML=ic("spark")+"AI maslahatchi"}
/* events */
function add(id,n){var p=byId(id),have=cart[id]||0;n=n||1;if(p.s===0){toast("Bu mahsulot tugagan");return}if(have+n>p.s){toast("Omborda faqat "+p.s+" ta bor");cart[id]=p.s}else cart[id]=have+n;sv("bz_cart",cart);toast("Savatchaga qoʻshildi: "+p.n);chrome();if(V==="cart")draw()}
function toggleTheme(){var r=document.documentElement,t=r.dataset.theme==="dark"?"light":"dark";r.dataset.theme=t;sv("bz_theme",t)}
function applyPromo(){var v=($("pc").value||"").trim().toUpperCase();if(PROMOS[v]){promo=v;toast("Promokod qoʻllandi: "+v)}else{promo="";toast(v?"Promokod notoʻgʻri":"Promokodni kiriting")}draw()}
document.addEventListener("click",function(ev){
  var t=ev.target.closest("[data-go],[data-add],[data-addq],[data-fav],[data-cat],[data-inc],[data-dec],[data-del],[data-dq],[data-tgl],[data-promo],[data-out],[data-reset]");
  if(!t)return;var d=t.dataset;
  if(d.go)nav(d.go);
  else if(d.add)add(+d.add);
  else if(d.addq)add(+d.addq,DQ);
  else if(d.fav){var i=fav.indexOf(+d.fav);if(i>-1)fav.splice(i,1);else fav.push(+d.fav);sv("bz_fav",fav);toast(i>-1?"Sevimlilardan olib tashlandi":"Sevimlilarga qoʻshildi");if(V==="favs"||V==="product")draw();else{t.classList.toggle("on");chrome()}}
  else if(d.cat){S.cat=d.cat;if(V==="catalog")draw();else nav("catalog")}
  else if(d.inc){var p=byId(+d.inc);if(cart[d.inc]<p.s)cart[d.inc]++;else toast("Omborda faqat "+p.s+" ta bor");sv("bz_cart",cart);draw()}
  else if(d.dec){cart[d.dec]--;if(cart[d.dec]<=0)delete cart[d.dec];sv("bz_cart",cart);draw()}
  else if(d.del){delete cart[d.del];sv("bz_cart",cart);draw()}
  else if(d.dq){var pp=byId(PID);DQ=Math.max(1,Math.min(Math.max(pp.s,1),DQ+(+d.dq)));$("dq").textContent=DQ}
  else if(d.tgl!==undefined)toggleTheme();
  else if(d.promo!==undefined)applyPromo();
  else if(d.out!==undefined){sess=null;SBS={};sv("bz_sb",{});sv("bz_sess",null);toast("Tizimdan chiqdingiz");nav("home")}
  else if(d.reset!==undefined){S.cat="Hammasi";S.max=12000000;S.minr=0;S.inst=false;S.q="";$("q").value="";draw()}
});
document.addEventListener("change",function(ev){
  var t=ev.target;
  if(t.id==="so"){S.sort=t.value;$("gr").innerHTML=grid()}
  else if(t.id==="mx"){S.max=+t.value;$("gr").innerHTML=grid()}
  else if(t.id==="mr"){S.minr=+t.value;$("gr").innerHTML=grid()}
  else if(t.id==="in"){S.inst=t.checked;$("gr").innerHTML=grid()}
  else if(t.name==="sh"){S.form={name:$("fn").value,phone:$("fp").value,addr:$("fa")?$("fa").value:""};ship=t.value;draw()}
});
document.addEventListener("input",function(ev){if(ev.target.id==="mx")$("mxl").textContent=+ev.target.value>=12000000?"cheklovsiz":fmt(+ev.target.value)+" gacha"});
$("q").addEventListener("input",function(e){S.q=e.target.value;if(V!=="catalog")nav("catalog");else $("gr").innerHTML=grid()});
function login(key,u){sess=key;sv("bz_sess",key);var n=NEXT||"home";NEXT="";NOTE="";toast("Xush kelibsiz, "+u.name.split(" ")[0]+"!");nav(n)}
document.addEventListener("submit",function(ev){
  var id=ev.target.id;if(!id)return;ev.preventDefault();
  if(id==="hask"){openChat($("hq").value.trim());return}
  if(id==="rf"){
    var nm=$("an").value.trim(),lg=$("al").value.trim(),pw=$("ap").value,p2=$("ap2").value,e={};
    if(nm.length<2)e.name="Ismingizni kiriting (kamida 2 ta harf).";
    if(!okLogin(lg))e.login="Telefon raqami yoki elektron pochtani toʻgʻri kiriting.";
    else if(users[norm(lg)])e.login="Bu telefon yoki pochta bilan hisob allaqachon bor. Kirish sahifasiga oʻting.";
    if(pw.length<6)e.pass="Parol kamida 6 ta belgidan iborat boʻlsin.";
    if(pw!==p2)e.pass2="Parollar bir xil emas.";
    if(Object.keys(e).length){ERR=e;draw();$("an").value=nm;$("al").value=lg;toast(e.name||e.login||e.pass||e.pass2);return}
    var k=norm(lg);users[k]={name:nm,login:lg,ph:hash(pw+k),phone:lg.indexOf("@")>-1?"":lg,addr:""};sv("bz_users",users);sbAuth(k,pw,nm);login(k,users[k]);return}
  if(id==="lf"){
    var l2=$("al").value.trim(),pw2=$("ap").value,e2={},k2=norm(l2);
    if(!l2)e2.login="Telefon yoki pochtani kiriting.";
    if(!pw2)e2.pass="Parolni kiriting.";
    if(!Object.keys(e2).length&&(!users[k2]||users[k2].ph!==hash(pw2+k2)))e2.form="Telefon/pochta yoki parol notoʻgʻri.";
    if(Object.keys(e2).length){ERR=e2;draw();$("al").value=l2;toast(e2.form||e2.login||e2.pass);return}
    sbAuth(k2,pw2,users[k2].name);login(k2,users[k2]);return}
  if(id==="pf"){
    var n3=$("pn").value.trim(),ph=$("pp").value.trim(),e3={};
    if(n3.length<2)e3.name="Ism kamida 2 ta harf boʻlsin.";
    if(ph&&!/^\+?\d[\d\s()-]{8,16}$/.test(ph))e3.phone="Telefon raqamini toʻgʻri kiriting.";
    if(Object.keys(e3).length){ERR=e3;draw();return}
    var u=cur();u.name=n3;u.phone=ph;u.addr=$("pa").value.trim();sv("bz_users",users);toast("Maʼlumotlar saqlandi");draw();return}
  if(id==="vf"){
    var tx=$("vt").value.trim();if(tx.length<3){ERR={vt:"Sharhni yozing (kamida 3 ta belgi)."};draw();return}
    (reviews[PID]=reviews[PID]||[]).unshift({u:cur().name,r:+$("vr").value,t:tx,d:new Date().toLocaleDateString("ru-RU")});sv("bz_rev",reviews);toast("Sharhingiz uchun rahmat!");draw();return}
  if(id==="cf"){
    var f={name:$("fn").value.trim(),phone:$("fp").value.trim(),addr:$("fa")?$("fa").value.trim():""},e4={},dg=f.phone.replace(/\D/g,"");
    S.form=f;
    if(f.name.length<2)e4.name="Ismingizni kiriting (kamida 2 ta harf).";
    if(!(dg.length===9||(dg.length===12&&dg.indexOf("998")===0)))e4.phone="Telefon raqamini toʻgʻri kiriting, masalan: +998 90 123 45 67.";
    if(ship==="deliv"&&f.addr.length<5)e4.addr="Yetkazib berish manzilini kiriting.";
    if(Object.keys(e4).length){ERR=e4;draw();return}
    var bad=Object.keys(cart).filter(function(k){return cart[k]>byId(+k).s});
    if(bad.length){toast("Ayrim mahsulotlar omborda yetarli emas");return}
    var oid=Math.floor(10000+Math.random()*89999),pm=$("pm").value;
    sb("orders",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({name:f.name,phone:f.phone,address:ship==="deliv"?f.addr:null,shipping:ship,payment:pm,total:total(),items:Object.keys(cart).map(function(k){return {n:byId(+k).n,q:cart[k]}})})}).then(function(r){if(!r.ok)toast("Buyurtma serverga saqlanmadi")}).catch(function(){toast("Internet yoʻq: buyurtma faqat shu qurilmada saqlandi")});
    orders.unshift({id:oid,uid:sess,ts:Date.now(),date:new Date().toLocaleDateString("ru-RU"),pay:pm,ship:ship,addr:f.addr,phone:f.phone,total:total(),items:Object.keys(cart).map(function(k){return {n:byId(+k).n,q:cart[k]}})});
    sv("bz_ord",orders.slice(0,50));LAST=oid;cart={};sv("bz_cart",cart);promo="";S.form=null;nav("done")}
});
/* v2 */
var CMP=ld("bz_cmp",[]),ovr=ld("bz_ovr",{}),xs=ld("bz_x",[]),ADM=false;
var PROMOS={RIZO10:[0.1],YANGI15:[0.15],SOVGA50:[-50000]};
IC[0]='<rect x="18" y="30" width="64" height="50" rx="10" fill="#123e8a"/><path d="M18 46h64" stroke="#19b5b0" stroke-width="6"/><circle cx="50" cy="64" r="8" fill="#f5a524"/>';
I2.scale='<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>';
I2.shield='<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>';
I2.tag='<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>';
xs.forEach(function(p){P.push(p)});
P.forEach(function(p){var o=ovr[p.id];if(o){if(o.p)p.p=o.p;if(o.s!=null)p.s=o.s}});
function cmpT(id){var i=CMP.indexOf(id);if(i>-1)CMP.splice(i,1);else if(CMP.length>=3){toast("Eng koʻpi 3 ta mahsulot");return}else CMP.push(id);sv("bz_cmp",CMP);toast(i>-1?"Taqqoslashdan olindi":"Taqqoslashga qoʻshildi ("+CMP.length+"/3)");if(V==="compare")draw();else document.querySelectorAll('[data-cmp="'+id+'"]').forEach(function(b){b.classList.toggle("on",i<0)})}
function vCompare(){var l=CMP.map(byId).filter(Boolean);
if(l.length<2)return '<h1>Taqqoslash</h1><div class="empty" style="margin-top:18px">'+ic("scale")+'<p>Kamida 2 ta mahsulot tanlang (kartadagi “⇄ Taqqoslash” tugmasi).</p><button class="bn w" data-go="catalog">Katalogga oʻtish</button></div>'+(l.length?'<div class="grid" style="margin-top:16px">'+l.map(card).join("")+'</div>':'');
var rows=[["Narx",function(p){return fmt(p.p)}],["Kategoriya",function(p){return p.c}],["Reyting",function(p){return "★ "+rating(p).toFixed(1)}],["Omborda",function(p){return p.s?p.s+" ta":"Tugagan"}],["Chegirma",function(p){return p.o?"−"+disc(p)+"%":"—"}],["Tavsif",function(p){return p.d}]];
var best=l.slice().sort(function(a,b){return a.p-b.p})[0].id;
return '<h1>Taqqoslash</h1><div class="cw"><table class="ct"><tr><th></th>'+l.map(function(p){return '<th><div class="pt" style="--k:'+esc(p.k)+'">'+art(p)+'</div><a href="#product-'+p.id+'">'+esc(p.n)+'</a><br><button class="del" data-cmp="'+p.id+'">Olib tashlash</button></th>'}).join("")+'</tr>'+rows.map(function(r){return '<tr><td class="mu">'+r[0]+'</td>'+l.map(function(p){return '<td'+(r[0]==="Narx"&&p.id===best?' class="bst"':'')+'>'+esc(r[1](p))+'</td>'}).join("")+'</tr>'}).join("")+'<tr><td></td>'+l.map(function(p){return '<td><button class="bn" data-add="'+p.id+'">Savatchaga</button></td>'}).join("")+'</tr></table></div><button class="bn w" data-cai="1" style="margin-top:16px">✨ AI: qaysi biri yaxshi?</button><div class="nt" id="cmpai" hidden style="margin-top:12px;white-space:pre-wrap"></div>'}
function vAdmin(){
if(!ADM)return '<div class="auth"><h1>Admin panel</h1><p class="mu">Demo parol: admin123</p><div class="fm" style="margin-top:16px"><label>Parol<input class="f" id="apw" type="password"></label><button class="bn w" data-alogin="1">Kirish</button></div></div>';
var rev=orders.reduce(function(a,o){return a+o.total},0);
return '<div class="hd"><h1>Admin panel</h1><button class="bn g w" data-alogout="1">Chiqish</button></div><div class="stat"><div class="bx"><b>'+orders.length+'</b><span class="mu">buyurtma</span></div><div class="bx"><b>'+fmt(rev)+'</b><span class="mu">tushum</span></div><div class="bx"><b>'+P.length+'</b><span class="mu">mahsulot</span></div><div class="bx"><b>'+P.filter(function(p){return p.s<=3}).length+'</b><span class="mu">kam qolgan</span></div></div>'
+'<h2>Yangi mahsulot</h2><div class="fm afm"><input class="f" id="an1" placeholder="Nomi"><select class="f" id="ac1">'+CATS.map(function(c){return '<option>'+c+'</option>'}).join("")+'</select><input class="f" id="ap1" type="number" placeholder="Narx"><input class="f" id="ao1" type="number" placeholder="Eski narx (ixtiyoriy)"><input class="f" id="as1" type="number" placeholder="Ombor" value="10"><textarea class="f" id="ad1" rows="2" placeholder="Tavsif"></textarea><button class="bn w" data-aadd="1">Qoʻshish</button></div>'
+'<h2>Mahsulotlar</h2><div class="cw"><table class="ct"><tr><th>Nomi</th><th>Narx</th><th>Ombor</th><th></th></tr>'+P.map(function(p){return '<tr><td>'+esc(p.n)+'</td><td><input class="f" type="number" data-aid="'+p.id+'" data-f="p" value="'+p.p+'"></td><td><input class="f" type="number" data-aid="'+p.id+'" data-f="s" value="'+p.s+'"></td><td>'+(xs.some(function(x){return x.id===p.id})?'<button class="del" data-adel="'+p.id+'">Oʻchirish</button>':'')+'</td></tr>'}).join("")+'</table></div>'
+'<h2>Buyurtmalar</h2>'+(orders.length?orders.slice(0,20).map(function(o){return '<div class="ord"><div class="top"><b>#'+o.id+' <span class="mu" style="font-weight:400">· '+o.date+' · '+esc(o.phone)+' · '+esc(o.pay)+'</span></b><b>'+fmt(o.total)+'</b></div><div class="mu" style="font-size:14px">'+o.items.map(function(x){return esc(x.n)+' ×'+x.q}).join(", ")+'</div></div>'}).join(""):'<div class="empty">Hali buyurtma yoʻq.</div>')}
function pinfo(p){return p.n+" ("+p.c+", "+fmt(p.p)+", reyting "+rating(p).toFixed(1)+"): "+p.d}
async function aiText(prompt,out,fb){out.hidden=false;out.textContent="Oʻylayapman…";try{var r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:[{role:"user",text:prompt}],cart:[]})});if(!r.ok)throw 0;var j=await r.json();out.textContent=j.text||fb}catch(e){out.textContent=fb}}
function addProd(){var n=$("an1").value.trim(),pr=+$("ap1").value,st=+$("as1").value,o=+$("ao1").value;if(n.length<2||!(pr>0)){toast("Nom va narxni toʻgʻri kiriting");return}var id=Math.max.apply(null,P.map(function(x){return x.id}))+1,p={id:id,n:n,c:$("ac1").value,p:pr,r:4.5,s:st>0?st:0,k:["#cfe6ef","#d6e9d2","#f0dcc8","#e2dcf0","#f3d9dd"][id%5],d:$("ad1").value.trim()||"Yangi mahsulot."};if(o>pr)p.o=o;P.push(p);xs.push(p);sv("bz_x",xs);toast("Mahsulot qoʻshildi");draw()}
document.addEventListener("click",function(ev){var t=ev.target.closest("[data-cmp],[data-aip],[data-share],[data-cai],[data-alogin],[data-alogout],[data-aadd],[data-adel]");if(!t)return;var d=t.dataset;
if(d.cmp)cmpT(+d.cmp);
else if(d.aip){var p=byId(+d.aip);aiText("Sen Rizo Market AI maslahatchisisan. Oʻzbek tilida 3 ta qisqa gapda yoz: bu mahsulot kimga va qachon mos, va 1 ta kamchiligi. Faqat quyidagi maʼlumotga tayan, hech narsa oʻylab topma.\n"+pinfo(p),$("aiout"),p.d)}
else if(d.share!==undefined){var u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){toast("Havola nusxalandi")},function(){toast(u)})}
else if(d.cai!==undefined){var l=CMP.map(byId).filter(Boolean),ch=l.slice().sort(function(a,b){return a.p-b.p})[0];aiText("Sen Rizo Market AI maslahatchisisan. Oʻzbek tilida qisqa taqqosla: har biri kimga mos, oxirida bitta aniq tavsiya ber. Faqat maʼlumotga tayan.\n"+l.map(pinfo).join("\n"),$("cmpai"),"Eng arzon variant: "+ch.n+" — "+fmt(ch.p))}
else if(d.alogin!==undefined){if($("apw").value==="admin123"){ADM=true;draw()}else toast("Parol notoʻgʻri")}
else if(d.alogout!==undefined){ADM=false;draw()}
else if(d.aadd!==undefined)addProd();
else if(d.adel){var id=+d.adel;xs=xs.filter(function(p){return p.id!==id});P.splice(P.findIndex(function(p){return p.id===id}),1);sv("bz_x",xs);draw();toast("Oʻchirildi")}});
document.addEventListener("change",function(ev){var t=ev.target,id=+t.dataset.aid;if(!id)return;var p=byId(id),f=t.dataset.f,v=+t.value;if(!(v>=0))return;p[f]=v;ovr[id]=ovr[id]||{};ovr[id][f]=v;sv("bz_ovr",ovr);var x=xs.find(function(q){return q.id===id});if(x){x[f]=v;sv("bz_x",xs)}toast("Saqlandi")});
setInterval(function(){var e=$("cd");if(!e)return;var n=new Date(),m=new Date(n);m.setHours(24,0,0,0);var s=Math.floor((m-n)/1000),z=function(x){return String(x).padStart(2,"0")};e.textContent=z(Math.floor(s/3600))+":"+z(Math.floor(s%3600/60))+":"+z(s%60)},1000);
document.addEventListener("click",function(ev){var b=ev.target.closest("[data-hq]");if(b)openChat(b.dataset.hq)});

/* === SMART RIZO AI ENGINE === */
var hist = [], busy = false, greeted = false;

function bubble(htmlContent, sender) {
  var d = document.createElement("div");
  d.className = "m " + sender;
  d.innerHTML = htmlContent;
  $("msgs").appendChild(d);
  $("msgs").scrollTop = 1e9;
  return d;
}

function minis(ids, box) {
  if (!ids || !ids.length) return;
  var wrap = document.createElement("div");
  wrap.className = "mini-wrap";
  ids.slice(0, 5).forEach(function(i) {
    var p = byId(i);
    if (!p) return;
    var mo = Math.round(p.p / 12);
    var m = document.createElement("div");
    m.className = "mini";
    m.innerHTML = '<span class="th">' + art(p) + '</span>'
      + '<div class="g">'
      + '<a href="#product-' + p.id + '" class="mini-title" onclick="$(\'chat\').classList.remove(\'open\')">' + esc(p.n) + '</a>'
      + '<div class="mini-price"><b>' + fmt(p.p) + '</b>' + (p.o ? ' <del class="mu">' + fmt(p.o) + '</del>' : '') + '</div>'
      + '<div class="mini-mo">' + fmt(mo) + ' soʻm/oy</div>'
      + '</div>';
    var b = document.createElement("button");
    b.className = "mini-btn";
    b.innerHTML = '🛒 Savatga';
    b.onclick = function(ev) {
      ev.stopPropagation();
      add(p.id);
      b.textContent = "✓ Qoʻshildi";
      b.classList.add("added");
      setTimeout(function(){ b.innerHTML = "🛒 Savatga"; b.classList.remove("added"); }, 1800);
    };
    m.appendChild(b);
    wrap.appendChild(m);
  });
  box.appendChild(wrap);
  $("msgs").scrollTop = 1e9;
}

var SYN_MAP = {
  // Laptops / Computers
  "novtubok": "noutbuk", "novtbook": "noutbuk", "noutbook": "noutbuk", "notbuk": "noutbuk", "laptop": "noutbuk", "ultrabuk": "noutbuk", "kompyuter": "noutbuk", "kampyuter": "noutbuk", "komp": "noutbuk", "pk": "noutbuk",
  // Phones
  "telefon": "smartfon", "ayfon": "smartfon", "iphone": "smartfon", "samsung": "smartfon", "redmi": "smartfon", "mobil": "smartfon", "sotka": "smartfon", "tel": "smartfon", "planshet": "planshet", "ipad": "planshet",
  // Headphones & Audio
  "naushnik": "quloqchin", "airpods": "quloqchin", "garnitura": "quloqchin", "kolonka": "kolonka", "dinamik": "kolonka",
  // Watches
  "soat": "soat", "smartwatch": "soat", "treker": "bilaguzuk",
  // Clothes & Shoes
  "krossovka": "krossovka", "krasovka": "krossovka", "keda": "krossovka", "tufli": "poyabzal", "poyabzal": "poyabzal", "botinka": "poyabzal",
  "xudi": "xudi", "hudik": "xudi", "kurtka": "kurtka", "kostyum": "kostyum", "jinsi": "jinsi", "shim": "jinsi", "futbolka": "futbolka", "koylak": "koylak", "kardigan": "kardigan",
  // Books
  "kitob": "kitob", "roman": "kitob", "badiiy": "kitob",
  // Kitchen & Home
  "changyutgich": "changyutgich", "pilesos": "changyutgich", "robot": "changyutgich", "qahva": "qahva", "kofe": "qahva", "choynak": "choynak", "choy": "choy", "asal": "asal", "dazmol": "dazmol", "pech": "aerofrityuritsa", "blender": "blender", "qozon": "qozon", "termos": "termos", "krujka": "krujka", "choyshab": "choyshab",
  // Beauty
  "krem": "krem", "atir": "atir", "parfyum": "atir", "duxi": "atir", "fen": "fen", "zardob": "zardob",
  // Accessories & Sport
  "sumka": "sumka", "ryukzak": "ryukzak", "kozoynak": "kozoynak", "ochki": "kozoynak", "sirga": "sirga", "uzuk": "uzuk", "bilaguzuk": "bilaguzuk", "gantel": "gantel", "top": "top", "futbol": "top", "yoga": "yoga", "klaviatura": "klaviatura", "sichqoncha": "sichqoncha", "mishka": "sichqoncha", "televizor": "televizor", "tv": "televizor"
};

function parsePriceBudget(t) {
  var m = t.match(/(\d+[\d\s\.,]*)\s*(ming|mln|million|so'?m)?/i);
  if (!m) return 0;
  var val = parseFloat(m[1].replace(/[\s\.,]/g, ""));
  var unit = (m[2] || "").toLowerCase();
  if (unit.indexOf("mln") > -1 || unit.indexOf("million") > -1) return val * 1000000;
  if (unit.indexOf("ming") > -1) return val * 1000;
  if (val < 1000 && val > 0) return val * 1000;
  return val;
}

function cleanQ(raw) {
  return String(raw || "").toLowerCase()
    .replace(/['’`ʼ‘]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePriceBudget(t) {
  var m = t.match(/(\d+[\d\s\.,]*)\s*(ming|mln|million|so'?m)?/i);
  if (!m) return 0;
  var val = parseFloat(m[1].replace(/[\s\.,]/g, ""));
  var unit = (m[2] || "").toLowerCase();
  if (unit.indexOf("mln") > -1 || unit.indexOf("million") > -1) return val * 1000000;
  if (unit.indexOf("ming") > -1) return val * 1000;
  if (val < 1000 && val > 0) return val * 1000;
  return val;
}

function smartAI(query) {
  var raw = String(query || "").trim();
  var q = cleanQ(raw);

  // 1. FAQ & Site Inquiries
  var isContact = /aloqa|kontakt|operator|admin|qayerda|manzil|telegram|call|raqam|nomer/.test(q)
    || (/telefon/.test(q) && /raqam|nomer|qanaqa|qaysi|nechi|bering|qiling/.test(q));
  var isDelivery = /yetkaz|dostavk|yetkiz|kuryer|qachon keladi|necha kun|bepul yetkaz|shahar ichida|viloyat/.test(q);
  var isPayment = /to'lov|tolov|oplata|pul tolash|click|payme|uzum bank|nasiya|kredit|muddatli|naqd/.test(q);
  var isOrder = /qanday buyurtma|qanday sotib|buyurtma berish|zakaz|qanday olsam|xarid qilish|qanaqa sotib/.test(q);
  var isPromo = /promokod|promo|skidka|chegirma|kupon|rizo10|kod/.test(q);
  var isWarranty = /kafolat|garantiya|qaytarish|vozvrat|brak|ishlamasa|almashtirish/.test(q);
  var isCartHelp = /savat|savatcha|korzina|qayerda turibdi/.test(q);
  var isGreeting = /^(salom|assalom|assalomu alaykum|qalaysiz|qalesiz|privet|hello|hi)\b/.test(q) && q.split(/\s+/).length <= 4;
  var isThanks = /rahmat|raxmat|tashakkur|spasibo|thanks|zo'r|zor|yaxshi/.test(q) && q.split(/\s+/).length <= 4;

  // 2. Specific Product Category Inquiries
  var isLaptop = /noutbuk|novtubok|novtbook|notbuk|laptop|ultrabuk|kompyuter|kampyuter|komp\b/.test(q);
  var isPhone = (/smartfon|telefon|ayfon|iphone|samsung|redmi|mobil|sotka|planshet|ipad/.test(q)) && !isContact;
  var isHeadphone = /quloqchin|naushnik|airpods|garnitura|kolonka|dinamik/.test(q);
  var isWatch = /soat|smartwatch|fitnes|bilaguzuk|treker/.test(q);
  var isClothing = /kiyim|kurtka|xudi|kostyum|jinsi|shim|futbolka|koylak|kardigan|palto/.test(q);
  var isShoe = /krossovka|krasovka|poyabzal|tufli|botinka|keda|oyoq kiyim/.test(q);
  var isBook = /kitob|roman|badiiy|asar|mutolaa/.test(q);
  var isAppliance = /changyutgich|pilesos|robot|qahva|kofe|choynak|choy|dazmol|aerofrityuritsa|pech|blender|frityur/.test(q);
  var isBeauty = /krem|atir|parfyum|duxi|fen|zardob|kosmetika|yuz/.test(q);

  if (isGreeting) {
    return {
      html: "Assalomu alaykum! Xush kelibsiz! 👋<br>Men <b>Rizo Market AI maslahatchisi</b>man. Sizga mahsulot tanlashda, narxlarni solishtirishda va sayt boʻyicha barcha savollaringizga yordam beraman.<br><br>💡 Masalan, <i>«noutbuk topib ber»</i>, <i>«telefon kerak»</i> yoki <i>«yetkazib berish qancha?»</i> deb yozishingiz mumkin!",
      ids: [201, 203, 103, 211]
    };
  }
  if (isThanks) {
    return {
      html: "Arzimaydi, mamnuniyat bilan! 😊<br>Sizga yordam bera olganimdan xursandman. Yana biror narsa kerak boʻlsa, bemalol murojaat qiling!",
      ids: []
    };
  }
  if (isOrder && !isDelivery && !isPayment) {
    return {
      html: "📦 <b>Saytimizda xarid qilish juda oson:</b><br>"
        + "1️⃣ Oʻzingizga yoqqan mahsulot ostidagi <b>«Savatga»</b> tugmasini bosing;<br>"
        + "2️⃣ Yuqoridagi <b>🛒 Savatcha</b> boʻlimiga oʻting;<br>"
        + "3️⃣ <b>«Buyurtmani rasmiylashtirish»</b> tugmasini bosing;<br>"
        + "4️⃣ Ism, telefon raqami va yetkazish manzilingizni kiriting;<br>"
        + "5️⃣ Qulay toʻlov turini tanlab, buyurtmani tasdiqlang. Kuryerimiz tez orada siz bilan bogʻlanadi! 🚀",
      ids: []
    };
  }
  if (isDelivery && !isLaptop && !isPhone) {
    return {
      html: "🚚 <b>Yetkazib berish shartlari:</b><br>"
        + "• <b>Toshkent shahri boʻylab:</b> 24 soat ichida eshikkacha yetkaziladi (Yetkazish narxi: 25 000 soʻm; Buyurtmangiz <b>500 000 soʻm</b>dan oshsa — <b>MUTLAQO BEPUL</b>!);<br>"
        + "• <b>Viloyatlar va barcha hududlarga:</b> 1-3 ish kunida xavfsiz va tez yetkazib beriladi;<br>"
        + "• Mahsulot shikastlanmasligi uchun maxsus himoya qutilarida yetkaziladi.",
      ids: []
    };
  }
  if (isPayment) {
    return {
      html: "💳 <b>Toʻlov turlari va qulayliklar:</b><br>"
        + "• <b>Onlayn toʻlov:</b> Click, Payme yoki Uzum Bank orqali xavfsiz toʻlov;<br>"
        + "• <b>Qabul qilganda toʻlov:</b> Mahsulotni koʻrib, tekshirib olgach naqd pul yoki karta orqali;<br>"
        + "• <b>Muddatli toʻlov (Nasiya):</b> 3 oydan 12 oygacha ortiqcha foiz va boshlangʻich toʻlovsiz qulay boʻlib toʻlash imkoniyati bor!",
      ids: []
    };
  }
  if (isPromo) {
    return {
      html: "🎁 <b>Aksiya va promokodlar:</b><br>"
        + "Hozirda faol promokodimiz: <span style=\'background:var(--hl);color:var(--hi);padding:2px 8px;border-radius:6px;font-weight:bold;\'>RIZO10</span><br>"
        + "• Bu kod barcha mahsulotlarga <b>10% chegirma</b> beradi!<br>"
        + "• Savatcha sahifasida promokod maydoniga <b>RIZO10</b> deb yozib qoʻllashingiz mumkin.<br>"
        + "• 500 000 soʻmdan oshiq xaridlarda yetkazib berish ham bepul boʻladi!",
      ids: []
    };
  }
  if (isWarranty) {
    return {
      html: "🛡️ <b>Kafolat va qaytarish:</b><br>"
        + "• Barcha elektronika va texnika mahsulotlariga <b>1 yillik rasmiy kafolat</b> beriladi;<br>"
        + "• Mahsulot sizga maʼqul kelmasa yoki nuqsoni boʻlsa, <b>14 kun ichida</b> bepul almashtirib olishingiz yoki toʻliq pulingizni qaytarib olishingiz mumkin.",
      ids: []
    };
  }
  if (isContact) {
    return {
      html: "📞 <b>Bogʻlanish va maʼlumot:</b><br>"
        + "• <b>Telefon raqam:</b> +998 71 200-00-00 (har kuni 09:00 — 22:00)<br>"
        + "• <b>Telegram:</b> @rizomarket_support (24/7 onlayn yordam)<br>"
        + "• <b>Bosh ofis:</b> Toshkent sh., Amir Temur shoh koʻchasi, 107-uy.<br>"
        + "Har qanday savolingiz boʻyicha bemalol qoʻngʻiroq qilishingiz mumkin!",
      ids: []
    };
  }
  if (isCartHelp) {
    var cKeys = Object.keys(cart);
    var cCount = 0;
    cKeys.forEach(function(k){ cCount += cart[k]; });
    return {
      html: "🛒 <b>Sizning savatchangiz:</b><br>"
        + (cCount > 0 ? "Savatchangizda <b>" + cCount + " ta</b> mahsulot bor. Koʻrish va buyurtma berish uchun yuqoridagi <b>🛒 Savatcha</b> tugmasini bosing." : "Savatchangiz hozircha boʻsh. Yoqqan mahsulotlarni «Savatga» tugmasi orqali qoʻshishingiz mumkin!"),
      ids: cKeys.slice(0, 4).map(Number)
    };
  }

  // --- Category Specific Matches ---
  if (isLaptop) {
    return {
      html: "Siz uchun katalogimizdan mos <b>noutbuklar</b> boʻyicha barcha variantlarni topdim: 💻<br><br>"
        + "• <b>Oʻyin noutbuki (RTX 4060, 16 GB)</b> — 9 800 000 soʻm (kuchli oʻyinlar va 3D dizayn uchun eng aʼlo variant);<br>"
        + "• <b>Ultrabuk 14 dyuym (IPS)</b> — 6 400 000 soʻm (oʻqish, dasturlash va yengil safarlar uchun ideal);<br>"
        + "• <b>Noutbuk 15.6 dyuym</b> — 3 900 000 soʻm (kundalik ofis va uy ishlari uchun optimal).<br><br>"
        + "Quyidagi kartochkalardan toʻgʻridan-toʻgʻri savatga qoʻshishingiz mumkin:",
      ids: [201, 202, 134]
    };
  }

  if (isPhone) {
    return {
      html: "Katalogimizdagi eng sara <b>smartfon va planshetlar</b>: 📱<br><br>"
        + "• <b>Flagman smartfon 256 GB (OLED, 120Hz)</b> — 8 900 000 soʻm (200 MP kamera va yuqori unumdorlik);<br>"
        + "• <b>Hamyonbop smartfon 128 GB</b> — 1 850 000 soʻm (5000 mAh uzoqqa yetuvchi akkumulyator);<br>"
        + "• <b>Planshet 11 dyuym (2K ekran)</b> — 3 200 000 soʻm (oʻqish va kinolar uchun ajoyib);<br>"
        + "• <b>Smartfon (uch kamerali)</b> — 2 400 000 soʻm.<br><br>"
        + "Oʻzingizga mosini tanlang va savatga qoʻshing:",
      ids: [203, 204, 209, 2]
    };
  }

  if (isHeadphone) {
    return {
      html: "Siz uchun sifatli <b>quloqchin va akustika</b> qurilmalari: 🎧<br><br>"
        + "• <b>Shovqinni bekor qiluvchi simsiz quloqchin (ANC)</b> — 750 000 soʻm (shovqinsiz tiniq musiqa);<br>"
        + "• <b>Oʻyin quloqchini (RGB garnitura)</b> — 480 000 soʻm (7.1 fazoviy ovoz va mikrofon);<br>"
        + "• <b>Portativ Bluetooth kolonka</b> — 360 000 soʻm (suvga chidamli, kuchli bass);<br>"
        + "• <b>Simsiz quloqchin</b> — 420 000 soʻm.<br><br>"
        + "Savatga qoʻshish uchun tugmani bosing:",
      ids: [205, 206, 207, 1]
    };
  }

  if (isWatch) {
    return {
      html: "Siz uchun mos <b>aqlli va klassik soatlar</b>: ⌚<br><br>"
        + "• <b>Aqlli soat</b> — 380 000 soʻm (sensorli rangli ekran, sport rejimlari);<br>"
        + "• <b>Aqlli fitnes bilaguzuk (Puls, SpO2)</b> — 280 000 soʻm (14 kunlik batareya va salomatlik nazorati);<br>"
        + "• <b>Qoʻl soati (klassik)</b> — 290 000 soʻm (teri tasmali nafis erkaklar soati).",
      ids: [103, 225, 132]
    };
  }

  if (isAppliance) {
    return {
      html: "Katalogimizdagi zamonaviy <b>maishiy va oshxona texnikalari</b>: 🍳<br><br>"
        + "• <b>Robot changyutgich (Smart LiDAR)</b> — 2 600 000 soʻm (nam va quruq tozalash);<br>"
        + "• <b>Avtomatik qahva mashinasi (Espresso)</b> — 2 950 000 soʻm (kapuchino va latte);<br>"
        + "• <b>Aerofrityuritsa 5L (Yogʻsiz pech)</b> — 890 000 soʻm (qarsildoq mazali taomlar);<br>"
        + "• <b>Vertikal bugʻli dazmol</b> — 450 000 soʻm (tezkor tekislovchi);<br>"
        + "• <b>Elektr choynak 1.7 litr</b> — 180 000 soʻm.",
      ids: [210, 211, 212, 213, 111, 214]
    };
  }

  if (isBook) {
    return {
      html: "Siz uchun eng sara <b>kitoblar va asarlar</b>: 📚<br><br>"
        + "• <b>«Atom odatlar» — James Clear</b> — 85 000 soʻm (bestseller qoʻllanma);<br>"
        + "• <b>«Dunyoning ishlari» — Oʻtkir Hoshimov</b> — 65 000 soʻm (samimiy qalb asari);<br>"
        + "• <b>«Oʻtkan kunlar» — Abdulla Qodiriy</b> — 55 000 soʻm (tarixiy durdona);<br>"
        + "• <b>«Ikki eshik orasi» — Oʻtkir Hoshimov</b> — 60 000 soʻm.",
      ids: [221, 220, 122, 152]
    };
  }

  if (isShoe) {
    return {
      html: "Siz uchun sifatli <b>poyabzallar</b>: 👟<br><br>"
        + "• <b>Sport krossovka</b> — 450 000 soʻm (sport va har kungi qulay yurish uchun);<br>"
        + "• <b>Erkaklar klassik tuflisi</b> — 520 000 soʻm (haqiqiy charmdan nafis poyabzal).",
      ids: [120, 193]
    };
  }

  if (isClothing) {
    return {
      html: "Zamonaviy va qulay <b>kiyim-kechaklar</b>: 👕<br><br>"
        + "• <b>Erkaklar zamonaviy xudi (Oversize)</b> — 240 000 soʻm (100% tabiiy paxta);<br>"
        + "• <b>Erkaklar klassik qora kostyumi</b> — 850 000 soʻm (ofis va bayramlar uchun);<br>"
        + "• <b>Ayollar issiq kardigani</b> — 290 000 soʻm (yumshoq jun toʻqima);<br>"
        + "• <b>Erkaklar jinsi (klassik)</b> — 280 000 soʻm;<br>"
        + "• <b>Ayollar koʻylagi (gulli)</b> — 320 000 soʻm.",
      ids: [215, 216, 217, 107, 108]
    };
  }

  if (isBeauty) {
    return {
      html: "Goʻzallik va parvarish mahsulotlari: ✨<br><br>"
        + "• <b>Erkaklar parfyumi (Dior Sauvage uslubida)</b> — 490 000 soʻm (24 soatlik mustahkam hid);<br>"
        + "• <b>Soch quritgich fen (Ionli, 2200W)</b> — 320 000 soʻm;<br>"
        + "• <b>Terini parvarishlash zardobi (Vitamin C)</b> — 160 000 soʻm;<br>"
        + "• <b>Yuz uchun namlovchi krem</b> — 95 000 soʻm;<br>"
        + "• <b>Atir (50 ml)</b> — 180 000 soʻm.",
      ids: [224, 222, 223, 126, 128]
    };
  }

  // --- Budget Search ---
  var maxBudget = parsePriceBudget(q);
  if (maxBudget > 0) {
    var withinBudget = P.filter(function(p){ return p.s > 0 && p.p <= maxBudget; })
                        .sort(function(a, b){ return a.p - b.p; });
    if (withinBudget.length > 0) {
      var topB = withinBudget.slice(0, 4);
      return {
        html: "Siz koʻrsatgan <b>" + fmt(maxBudget) + "</b> byudjetga toʻliq mos keluvchi eng yaxshi mahsulotlar: 🎯<br><br>"
          + topB.map(function(p){ return "• <b>" + esc(p.n) + "</b> — " + fmt(p.p); }).join("<br>")
          + "<br><br>Savatga qoʻshish uchun quyidagi tugmalardan foydalaning:",
        ids: topB.map(function(p){ return p.id; })
      };
    }
  }

  // General Keyword Matching fallback
  var words = q.split(/\s+/).filter(function(w){ return w.length >= 3; });
  var matched = P.filter(function(p){
    var hay = (p.n + " " + p.c + " " + p.d).toLowerCase().replace(/['’`ʼ‘]/g, "");
    return words.some(function(w){ return hay.indexOf(w) > -1; });
  });

  if (matched.length > 0) {
    var topM = matched.slice(0, 4);
    return {
      html: "Siz qidirgan soʻrov boʻyicha mos mahsulotlarni topdim: 🔍<br><br>"
        + topM.map(function(p){ return "• <b>" + esc(p.n) + "</b> — " + fmt(p.p); }).join("<br>")
        + "<br><br>Quyidagi kartochkalardan toʻgʻridan-toʻgʻri xarid qilishingiz mumkin:",
      ids: topM.map(function(p){ return p.id; })
    };
  }

  // Default Top Rated Recommendations
  var topRated = P.filter(function(p){ return p.s > 0; }).sort(function(a, b){ return rating(b) - rating(a); }).slice(0, 4);
  return {
    html: "Katalogimizdagi eng ommabop va yuqori baholangan mahsulotlarni tavsiya qilaman: ⭐<br><br>"
      + "Shuningdek, menga <i>«noutbuklar»</i>, <i>«telefon»</i>, <i>«yetkazib berish»</i> yoki <i>«promokod»</i> deb yozishingiz mumkin:",
    ids: topRated.map(function(p){ return p.id; })
  };
}

function openChat(q) {
  var c = $("chat");
  c.classList.add("open");
  if (!greeted) {
    greeted = true;
    bubble("Assalomu alaykum! Xush kelibsiz! 👋<br>Men <b>Rizo Market AI maslahatchisi</b>man. Sizga mahsulot tanlashda va sayt boʻyicha barcha savollaringizga yordam beraman. Nima topib beray?", "a");
    var sugs = [
      "💻 Noutbuklar",
      "📱 Smartfonlar",
      "🚚 Yetkazib berish",
      "🎁 Promokodlar",
      "💳 Toʻlov turlari",
      "🎧 Quloqchinlar",
      "500 minggacha sovgʻa"
    ];
    $("sug").innerHTML = "";
    sugs.forEach(function(s) {
      var b = document.createElement("button");
      b.textContent = s;
      b.onclick = function() { ask(s.replace(/^[^\w\s]+/, "").trim()); };
      $("sug").appendChild(b);
    });
  }
  if (q) ask(q);
}

function ask(text) {
  if (busy || !text.trim()) return;
  busy = true;
  bubble(esc(text), "u");
  hist.push({ role: "user", content: text });
  var w = bubble("Oʻylayapman… 💭", "a");
  setTimeout(function() {
    var r = smartAI(text);
    w.innerHTML = r.html;
    hist.push({ role: "assistant", content: r.html });
    if (r.ids && r.ids.length) {
      minis(r.ids, w);
    }
    busy = false;
    $("msgs").scrollTop = 1e9;
  }, 250);
}

$("fab").onclick = function() {
  var c = $("chat");
  if (c.classList.contains("open")) c.classList.remove("open");
  else openChat();
};
$("x").onclick = function() { $("chat").classList.remove("open"); };
$("send").onclick = function() {
  var v = $("ci").value;
  if (!v.trim()) return;
  $("ci").value = "";
  ask(v);
};
$("ci").addEventListener("keydown", function(e) {
  if (e.key === "Enter") $("send").click();
});
var clrBtn = $("clrChat");
if (clrBtn) {
  clrBtn.onclick = function() {
    $("msgs").innerHTML = "";
    hist = [];
    greeted = false;
    openChat();
  };
}

(function(){var t=ld("bz_theme",null);if(!t&&window.matchMedia&&matchMedia("(prefers-color-scheme:light)").matches)t="light";if(t)document.documentElement.dataset.theme=t})();
var SB="https://ulcsxzscqipxpdiuhlwa.supabase.co",SK="sb_publishable_SnCmgXwrC9SpilvqNO4z6A_mojHUyir",SBS=ld("bz_sb",{});
function sb(path,opt){opt=opt||{};opt.headers=Object.assign({apikey:SK,"Content-Type":"application/json"},opt.headers||{});return fetch(SB+"/rest/v1/"+path,opt)}
function loadP0(){return sb("products?select=*&order=id").then(function(r){return r.json()}).then(function(rows){if(Array.isArray(rows)&&rows.length){P.length=0;rows.forEach(function(x){P.push({id:x.id,n:x.name,c:x.category,p:x.price,o:x.old_price||undefined,r:+x.rating,s:x.stock,k:x.color||"#e8e8ee",d:x.description||"",img:x.image_url&&x.image_url.indexOf("img/")===0?(IMG[x.id]||""):(x.image_url&&x.image_url.indexOf("loremflickr")<0?x.image_url:""),sid:x.seller_id,sn:x.seller_name})});CATS=[];P.forEach(function(p){if(CATS.indexOf(p.c)<0)CATS.push(p.c)})}}).catch(function(){})}
function addLocal(){for(var i=P.length-1;i>=0;i--)if(P[i].sid==="local")P.splice(i,1);ld("bz_my",[]).forEach(function(x){P.push(x)});P.forEach(function(p){if(CATS.indexOf(p.c)<0)CATS.push(p.c)})}
function loadP(){return loadP0().then(addExtra).then(addLocal)}
function rsu(f){return new Promise(function(ok,no){var im=new Image();im.onload=function(){var k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.78))};im.onerror=no;im.src=URL.createObjectURL(f)})}
async function authCall(p,b){try{var r=await fetch(SB+"/auth/v1/"+p,{method:"POST",headers:{apikey:SK,"Content-Type":"application/json"},body:JSON.stringify(b)});return r.ok?r.json():null}catch(e){return null}}
function setS(j){SBS={t:j.access_token,r:j.refresh_token,uid:j.user.id,exp:Date.now()+(j.expires_in||3600)*1000-60000};sv("bz_sb",SBS)}
async function sbAuth(key,pw,name){var em=key.indexOf("@")>-1?key:key+"@bozor-uz.app",j=await authCall("token?grant_type=password",{email:em,password:pw});if(!j)j=await authCall("signup",{email:em,password:pw,data:{name:name}});if(j&&j.access_token)setS(j);else{SBS={};sv("bz_sb",{})}}
async function sbTok(){if(SBS.exp&&Date.now()>SBS.exp&&SBS.r){var j=await authCall("token?grant_type=refresh_token",{refresh_token:SBS.r});if(j&&j.access_token)setS(j)}return SBS.t}
function rsz(f){return new Promise(function(ok,no){var im=new Image();im.onload=function(){var k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){b?ok(b):no()},"image/jpeg",.82)};im.onerror=no;im.src=URL.createObjectURL(f)})}
function vSell(){var mine=P.filter(function(p){return p.sid==="local"||(SBS.uid&&p.sid===SBS.uid)}),cs=CATS.slice();["Sport","Kitoblar","Goʻzallik","Uy-roʻzgʻor","Oʻyinchoqlar"].forEach(function(x){if(cs.indexOf(x)<0)cs.push(x)});
var note=SBS.t?"":'<div class="nt">Server bilan ulanish yoʻq: mahsulot faqat shu brauzerda saqlanadi.</div>';
return '<h1>Mahsulot sotish</h1><p class="mu">Rasm, narx va tavsifni kiriting. Mahsulot katalogda darhol paydo boʻladi va AI maslahatchi ham uni tavsiya qila oladi.</p>'+note+'<div class="fm" style="margin-top:16px"><label>Nomi<input class="f" id="sl_n" maxlength="80"></label><label>Kategoriya (yozing yoki tanlang)<input class="f" id="sl_c" list="sl_l" maxlength="30" placeholder="Masalan: Kitoblar"><datalist id="sl_l">'+cs.map(function(c){return '<option value="'+esc(c)+'">'}).join("")+'</datalist></label><label>Narx (soʻm)<input class="f" id="sl_p" type="number" inputmode="numeric"></label><label>Eski narx (ixtiyoriy, chegirma uchun)<input class="f" id="sl_o" type="number" inputmode="numeric"></label><label>Ombordagi soni<input class="f" id="sl_s" type="number" value="1"></label><label>Tavsif<textarea class="f" id="sl_d" rows="3" maxlength="300"></textarea></label><label>Rasm<input class="f" id="sl_f" type="file" accept="image/*"></label><img id="sprev" alt="" style="display:none;max-width:100%;border-radius:14px"><div class="er" id="sl_e"></div><button class="bn w" data-sell="1">Eʼlon qilish</button></div><h2>Mening mahsulotlarim ('+mine.length+')</h2>'+(mine.length?mine.map(function(p){return '<div class="ln2"><a href="#product-'+p.id+'">'+esc(p.n)+'</a><span class="mu">'+fmt(p.p)+' · '+p.s+' ta</span><button class="del" '+(p.sid==="local"?'data-ldel':'data-sdel')+'="'+p.id+'">Oʻchirish</button></div>'}).join(""):'<div class="empty">Hali mahsulot qoʻshmagansiz.</div>')}
document.addEventListener("change",function(ev){var f=ev.target;if(f.id==="sl_f"&&f.files[0]){var im=$("sprev");im.src=URL.createObjectURL(f.files[0]);im.style.display="block"}});
document.addEventListener("click",async function(ev){var t=ev.target.closest("[data-sell],[data-sdel],[data-ldel]");if(!t)return;
if(t.dataset.ldel){sv("bz_my",ld("bz_my",[]).filter(function(x){return x.id!==+t.dataset.ldel}));addLocal();toast("Oʻchirildi");draw();return}
if(t.dataset.sdel){if(!confirm("Mahsulot oʻchirilsinmi?"))return;var tk=await sbTok(),r=await sb("products?id=eq."+t.dataset.sdel,{method:"DELETE",headers:{Authorization:"Bearer "+tk}});toast(r.ok?"Oʻchirildi":"Oʻchirib boʻlmadi");await loadP();draw();return}
var q=function(i){return $("sl_"+i)},n=q("n").value.trim(),pr=+q("p").value,op=+q("o").value,st=Math.floor(+q("s").value),f=q("f").files[0],e=q("e"),er="";
if(n.length<3)er="Mahsulot nomini kiriting (kamida 3 ta harf).";else if(!(pr>=1000))er="Narxni toʻgʻri kiriting (kamida 1 000 soʻm).";else if(op&&op<=pr)er="Eski narx yangi narxdan katta boʻlishi kerak.";else if(!(st>=1))er="Ombordagi soni kamida 1 boʻlsin.";else if(!f)er="Mahsulot rasmini tanlang.";
if(er){e.textContent=er;return}
t.disabled=true;e.textContent="Yuklanmoqda…";
try{if(!SBS.t)throw "LOCAL";var tk2=await sbTok(),b=await rsz(f),path=SBS.uid+"/"+Date.now()+".jpg",u=await fetch(SB+"/storage/v1/object/product-images/"+path,{method:"POST",headers:{apikey:SK,Authorization:"Bearer "+tk2,"Content-Type":"image/jpeg"},body:b});
if(!u.ok)throw "Rasmni yuklab boʻlmadi. Supabase da saqlash (Storage) sozlanganini tekshiring.";
var r2=await sb("products",{method:"POST",headers:{Authorization:"Bearer "+tk2,Prefer:"return=minimal"},body:JSON.stringify({name:n,category:(q("c").value.trim()||"Boshqa"),price:pr,old_price:op||null,stock:st,rating:4.5,color:"#e8e8ee",description:q("d").value.trim()||"Sotuvchi tavsifi kiritilmagan.",image_url:SB+"/storage/v1/object/public/product-images/"+path,seller_id:SBS.uid,seller_name:cur().name})});
if(!r2.ok)throw "Mahsulotni saqlab boʻlmadi. Supabase dagi sotuvchi qoidalari (SQL) ishga tushirilganini tekshiring.";
toast("Mahsulot eʼlon qilindi ✓");await loadP();draw()}
catch(x){try{var du=await rsu(f),L=ld("bz_my",[]),nid=100000+Math.floor(Math.random()*900000);L.push({id:nid,n:n,c:(q("c").value.trim()||"Boshqa"),p:pr,o:op||undefined,r:4.5,s:st,k:"#ffffff",d:q("d").value.trim()||"Sotuvchi tavsifi kiritilmagan.",img:du,sid:"local",sn:cur().name});sv("bz_my",L);addLocal();toast("Mahsulot eʼlon qilindi ✓");location.hash="product-"+nid;draw()}catch(y){e.textContent="Rasmni oʻqib boʻlmadi. Boshqa rasm tanlang.";t.disabled=false}}});
/* ===== JONLI DIZAYN (animatsiyalar) ===== */
var IO=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");IO.unobserve(e.target)}})},{threshold:.1}):null;
function confetti(){var E=["🎉","✨","🎊","⭐","💚","🛍️"];for(var i=0;i<44;i++)(function(i){var d=document.createElement("div");d.className="cf";d.textContent=E[i%E.length];d.style.left=Math.random()*96+"vw";document.body.appendChild(d);var a=d.animate([{transform:"translateY(0) rotate(0)",opacity:1},{transform:"translateY(108vh) rotate("+Math.round(Math.random()*720-360)+"deg)",opacity:.85}],{duration:1800+Math.random()*1800,delay:Math.random()*600,easing:"cubic-bezier(.3,.6,.4,1)"});a.onfinish=function(){d.remove()}})(i)}
function anim(){var v=$("view");v.classList.remove("vin");void v.offsetWidth;v.classList.add("vin");
v.querySelectorAll("h2,.bx,.sellb,.row-h,.fm,.box,.ord").forEach(function(e,i){if(!IO)return;e.classList.add("rvl");e.style.setProperty("--d",(i%4)*.07+"s");IO.observe(e)});
if(V==="done")confetti()}
var _draw=draw;draw=function(){_draw();anim()};
document.addEventListener("click",function(ev){var b=ev.target.closest(".bn");if(!b)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement("span");s.className="rp";s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(ev.clientX-r.left-d/2)+"px;top:"+(ev.clientY-r.top-d/2)+"px";b.appendChild(s);setTimeout(function(){s.remove()},650)},true);
document.addEventListener("click",function(ev){var b=ev.target.closest("[data-add]");if(!b||b.disabled)return;var card=b.closest(".pc")||document.querySelector(".dt"),im=card&&card.querySelector("img.ph,.pt svg,.skel");var tg=[$("cb"),document.querySelector('.tabs [data-go="cart"]')].filter(function(e){return e&&e.offsetParent})[0];if(!im||!tg)return;
var r=im.getBoundingClientRect(),t=tg.getBoundingClientRect(),c=im.cloneNode(true);c.style.cssText="position:fixed;z-index:99;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;border-radius:18px;object-fit:contain;background:#fff;pointer-events:none;margin:0;padding:0;display:block";document.body.appendChild(c);
var dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2),a=c.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+dx*.55+"px,"+(dy*.55-70)+"px) scale(.45)",opacity:.9,offset:.55},{transform:"translate("+dx+"px,"+dy+"px) scale(.04)",opacity:.2}],{duration:800,easing:"cubic-bezier(.5,0,.7,.4)"});
a.onfinish=function(){c.remove();var tt=$("cb");tt.classList.add("bump");setTimeout(function(){tt.classList.remove("bump")},520)}},true);
document.addEventListener("mousemove",function(ev){var c=ev.target.closest&&ev.target.closest(".pc");if(!c)return;var r=c.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;c.style.setProperty("--mx",x+"px");c.style.setProperty("--my",y+"px");c.style.transform="perspective(700px) rotateX("+((.5-y/r.height)*7).toFixed(2)+"deg) rotateY("+((x/r.width-.5)*9).toFixed(2)+"deg) translateY(-4px)"},true);
document.addEventListener("mouseout",function(ev){var c=ev.target.closest&&ev.target.closest(".pc");if(c&&!c.contains(ev.relatedTarget))c.style.transform=""},true);
loadP().then(function(){route()});
(function(){var A=["lime","blue","violet","rose","orange"],C={lime:"#c8f23d",blue:"#4da3ff",violet:"#9b7bff",rose:"#ff6fa5",orange:"#ff9d3d"},st=ld("bz_dz",{a:"lime",t:null});
function ap(){var r=document.documentElement;if(st.a==="lime")r.removeAttribute("data-accent");else r.setAttribute("data-accent",st.a);if(st.t)r.setAttribute("data-theme",st.t)}
ap();var b=document.createElement("button");b.id="dzb";b.setAttribute("aria-label","Dizayn");b.textContent="🎨";var pn=document.createElement("div");pn.id="dzp";pn.hidden=true;
pn.innerHTML='<b>Dizayn</b><div class="dzr">'+A.map(function(a){return '<button class="dzc" data-ac="'+a+'" style="background:'+C[a]+'" aria-label="'+a+'"></button>'}).join("")+'</div><div class="dzr"><button class="bn g" data-th="dark">🌙 Qorongʻi</button><button class="bn g" data-th="light">☀️ Yorugʻ</button></div>';
document.body.appendChild(b);document.body.appendChild(pn);b.onclick=function(){pn.hidden=!pn.hidden};
pn.onclick=function(e){var t=e.target.closest("button");if(!t)return;if(t.dataset.ac)st.a=t.dataset.ac;if(t.dataset.th)st.t=t.dataset.th;sv("bz_dz",st);ap()}})();
