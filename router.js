/* === Rizo Market: Marshrutizator va Navigatsiya (Router) === */
var V = "home", PID = null;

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
