(function(){"use strict";
var S=window.SITE,SP=window.SPOTS,$=function(q,r){return (r||document).querySelector(q)},$$=function(q,r){return Array.prototype.slice.call((r||document).querySelectorAll(q))};
var CATS=S.cats,byId={};SP.forEach(function(s){byId[s.id]=s});
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var saved=load(S.savedKey,[]);
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove("show")},2200)}
function catOf(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];return CATS[0]}
function gdir(s){return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(S.address)+"&destination="+encodeURIComponent(s.name+", "+s.address)+"&travelmode="+(s.mode==="walk"?"walking":"driving")}
function adir(s){return "https://maps.apple.com/?saddr="+encodeURIComponent(S.address)+"&daddr="+s.lat+","+s.lng+"&dirflg="+(s.mode==="walk"?"w":"d")}
function card(s,opt){opt=opt||{};var c=catOf(s.primary),on=saved.indexOf(s.id)>-1;
 return '<article class="card spot" data-id="'+s.id+'"><div class="ph"><img src="images/spots/'+s.id+'.jpg" alt="'+esc(s.name)+'" loading="lazy" width="640" height="400"><span class="chip"><i class="dot" style="background:'+c.color+'"></i>'+esc(c.label)+'</span>'+(s.fav?'<span class="favb">★ Host Favorite</span>':s.secret?'<span class="favb secb">Local Secret</span>':'')+'</div>'
 +'<div class="bd"><h3>'+esc(s.name)+'</h3><div class="meta"><span class="time">'+esc(s.label)+'</span><b>'+esc(s.price)+'</b><span>'+s.miles+' mi</span></div>'
 +(s.note?'<div class="note small">'+esc(s.note)+'</div>':'')
 +'<p>'+esc(s.desc)+'</p>'+(s.rate?'<div class="rate"><b>Greens fees:</b> '+esc(s.rate)+'</div>':'')
 +'<div class="small">🕑 '+esc(s.hours)+'</div><div class="small">📍 '+esc(s.address)+'</div>'
 +'<div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="'+gdir(s)+'">Google Maps</a><a class="btn sm ghost" target="_blank" rel="noopener" href="'+adir(s)+'">Apple Maps</a>'
 +(s.phone?'<a class="btn sm ghost" href="tel:+1'+s.phone.replace(/\D/g,"")+'">Call</a>':'')
 +(s.yelp?'<a class="btn sm ghost" target="_blank" rel="noopener" href="'+s.yelp+'">Yelp</a>':'')
 +(opt.nomap?'':'<button class="btn sm ghost showmap" type="button" data-id="'+s.id+'">Map</button>')
 +'<button class="heart'+(on?' on':'')+'" type="button" data-heart="'+s.id+'" aria-label="Save '+esc(s.name)+'">'+(on?'♥':'♡')+'</button></div></div></article>'}
/* ---------- map ---------- */
var map=L.map("map",{zoomControl:true,scrollWheelZoom:false,tap:true});
var cartoKey=new URLSearchParams(location.search).get("cartokey")||"";
var esri=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, NPS",maxZoom:19});
if(cartoKey){var carto=L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key="+encodeURIComponent(cartoKey),{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',subdomains:"abcd",maxZoom:20});carto.addTo(map);carto.on("tileerror",function(){if(map.hasLayer(carto)){map.removeLayer(carto);esri.addTo(map)}})}else esri.addTo(map);
L.marker([S.home.lat,S.home.lng],{zIndexOffset:1000,title:S.name,icon:L.divIcon({className:"",iconSize:[52,52],iconAnchor:[26,26],html:'<div class="home-pin"><div class="pulse"></div><div class="core">🏡</div><div class="lbl">'+esc(S.short)+'</div></div>'})}).addTo(map).bindPopup('<div class="pop"><b>'+esc(S.name)+'</b>'+esc(S.address)+'<br><span class="small">Your home base</span></div>');
var markers={};
SP.forEach(function(s){var c=catOf(s.primary);var m=L.marker([s.lat,s.lng],{title:s.name,icon:L.divIcon({className:"",iconSize:[30,30],iconAnchor:[15,30],popupAnchor:[0,-28],html:'<div class="mk" style="background:'+c.color+'"><span>'+c.icon+'</span></div>'})});
 m.bindPopup('<div class="pop"><b>'+esc(s.name)+'</b><span class="small">'+esc(c.label)+' · '+esc(s.price)+' · '+esc(s.label)+'</span><br><button class="btn sm" type="button" data-open="'+s.id+'">Details</button></div>');markers[s.id]=m;m.addTo(map)});
function fitAll(ids){var pts=[[S.home.lat,S.home.lng]];ids.forEach(function(i){pts.push([byId[i].lat,byId[i].lng])});map.fitBounds(L.latLngBounds(pts).pad(.08),{maxZoom:15})}
map.setView([S.home.lat,S.home.lng],13);
/* ---------- filter/search ---------- */
var activeCat="all",q="";
var pills=[{id:"all",label:"All",color:"#1B2A3D"}].concat(CATS).concat([{id:"datenight",label:"Date Night",color:"#8E3B5E"},{id:"fav",label:"Host Favorites",color:"#A68952"},{id:"saved",label:"Saved ♥",color:"#B23A2E"}]);
$("#pills").innerHTML=pills.map(function(p){return '<button type="button" class="pillbtn'+(p.id==="all"?" on":"")+'" data-cat="'+p.id+'"><i class="dot" style="background:'+p.color+'"></i>'+esc(p.label)+'</button>'}).join("");
function inCat(s){if(activeCat==="all")return true;if(activeCat==="fav")return !!s.fav;if(activeCat==="saved")return saved.indexOf(s.id)>-1;return s.cats.indexOf(activeCat)>-1}
function blob(s){return (s.name+" "+s.desc+" "+s.tags.join(" ")+" "+s.address+" "+s.price+" "+s.hours+" "+catOf(s.primary).label+" "+s.cats.join(" ")+" "+(s.cuisine||"")).toLowerCase()}
SP.forEach(function(s){s._b=blob(s)});
function match(s){if(!q)return true;return q.split(/\s+/).every(function(t){return s._b.indexOf(t)>-1})}
function render(){var list=SP.filter(function(s){return inCat(s)&&match(s)});
 $("#list").innerHTML=list.map(function(s){return card(s)}).join("");
 SP.forEach(function(s){var vis=list.indexOf(s)>-1,m=markers[s.id];if(vis&&!map.hasLayer(m))m.addTo(map);if(!vis&&map.hasLayer(m))map.removeLayer(m)});
 $("#matchCount").textContent=list.length+" of "+SP.length+" spots";
 $("#empty").classList.toggle("show",list.length===0);
 $(".search").classList.toggle("has",!!q);
 $$(".pillbtn").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-cat")===activeCat)});
 return list}
function setCat(c,fit){activeCat=c;var l=render();if(fit&&l.length)fitAll(l.map(function(s){return s.id}))}
$("#pills").addEventListener("click",function(e){var b=e.target.closest(".pillbtn");if(b)setCat(b.getAttribute("data-cat"),true)});
var si=$("#search");si.addEventListener("input",function(){q=si.value.trim().toLowerCase();render()});
$("#searchClear").addEventListener("click",function(){si.value="";q="";render();si.focus()});
$("#resetSearch").addEventListener("click",function(){si.value="";q="";activeCat="all";render();map.setView([S.home.lat,S.home.lng],13)});
/* view toggle */
function setView(v){$("#exploreBody").setAttribute("data-view",v);$$("#viewToggle button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)});if(v==="map")setTimeout(function(){map.invalidateSize()},60)}
$("#viewToggle").addEventListener("click",function(e){var b=e.target.closest("button");if(b)setView(b.getAttribute("data-v"))});
function goExplore(){$("#explore").scrollIntoView({behavior:"smooth"})}
function restaurants(){si.value="";q="";setCat("food",true);goExplore()}
$("#qaMap").addEventListener("click",function(){setView("map");goExplore();setTimeout(function(){map.invalidateSize()},400)});
$("#qaRest").addEventListener("click",restaurants);$("#navRest").addEventListener("click",restaurants);
/* modal */
function openModal(h){$("#modalBody").innerHTML=h;$("#modal").classList.add("show");$("#backdrop").classList.add("show")}
function closeAll(){$("#modal").classList.remove("show");$("#emgDrawer").classList.remove("open");$("#backdrop").classList.remove("show")}
$("#modalClose").addEventListener("click",closeAll);$("#backdrop").addEventListener("click",closeAll);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
function openSpot(id){openModal(card(byId[id]))}
function showOnMap(id){closeAll();setView("map");goExplore();setTimeout(function(){var s=byId[id];if(!map.hasLayer(markers[id])){activeCat="all";si.value="";q="";render()}map.invalidateSize();map.setView([s.lat,s.lng],15);markers[id].openPopup()},450)}
document.addEventListener("click",function(e){var o=e.target.closest("[data-open]");if(o){openSpot(o.getAttribute("data-open"));return}
 var sm=e.target.closest(".showmap");if(sm){showOnMap(sm.getAttribute("data-id"));return}
 var h=e.target.closest("[data-heart]");if(h){var id=h.getAttribute("data-heart"),i=saved.indexOf(id);if(i>-1)saved.splice(i,1);else saved.push(id);save(S.savedKey,saved);$$('[data-heart="'+id+'"]').forEach(function(b){var on=saved.indexOf(id)>-1;b.classList.toggle("on",on);b.textContent=on?"♥":"♡"});toast(i>-1?"Removed from Saved":"Saved ♥ — find it under Saved");if(activeCat==="saved")render()}});
$("#qaSurprise").addEventListener("click",function(){var s=SP[Math.floor(Math.random()*SP.length)];openModal('<div class="kicker">Surprise pick</div>'+card(s))});
$("#qaSaved").addEventListener("click",function(){if(!saved.length){toast("Tap ♡ on any spot to save it here");}si.value="";q="";setCat("saved",false);setView("list");goExplore()});
/* plan my day */
function near(cat,excl){return SP.filter(function(s){return s.cats.indexOf(cat)>-1&&excl.indexOf(s.id)<0&&!s.emg}).sort(function(a,b){return a.mins-b.mins})}
function pick(a,n){a=a.slice(0,n||4);return a[Math.floor(Math.random()*a.length)]}
function gmulti(ids){var st=ids.map(function(i){return byId[i].name+", "+byId[i].address});return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(S.address)+"&destination="+encodeURIComponent(S.address)+"&waypoints="+encodeURIComponent(st.join("|"))+"&travelmode=driving"}
$("#qaPlan").addEventListener("click",function(){var u=[];var plan=[["9:00 AM","coffee","Slow coffee & pastry"],["10:30 AM","parks","Sun, sand or a nature walk"],["1:00 PM","food","Long lunch"],["3:00 PM","explore","Afternoon adventure"],["7:00 PM","datenight","Dinner to remember"]].map(function(p){var s=pick(near(p[1],u),p[1]==="food"?8:5);u.push(s.id);return [p[0],s,p[2]]});
 openModal('<div class="kicker">Plan My Day</div><h2 style="font-size:30px;margin:4px 0 12px">Your day, sketched</h2><ul class="steps">'+plan.map(function(p){return '<li><div class="slot">'+p[0]+' · '+esc(p[2])+'</div><b>'+esc(p[1].name)+'</b><br><span class="leg">'+esc(p[1].label)+' from home</span> <button class="btn sm ghost" type="button" data-open="'+p[1].id+'">Details</button></li>'}).join("")+'</ul><div class="acts"><a class="btn gold" target="_blank" rel="noopener" href="'+gmulti(u)+'">Open full route in Google Maps</a><button class="btn ghost" type="button" id="replan">Shuffle again</button></div>');
 $("#replan").addEventListener("click",function(){$("#qaPlan").click()})});
/* favorites & secrets */
$("#favStrip").innerHTML=SP.filter(function(s){return s.fav}).map(function(s){return card(s)}).join("");
$("#secrets").innerHTML=S.secrets.map(function(x,i){var s=byId[x.id];return '<div class="card secret"><div class="n">0'+(i+1)+'</div><div><h3 style="font-size:20px">'+esc(s.name)+'</h3><p class="small" style="margin:4px 0 8px">'+esc(x.tip)+'</p><button class="btn sm ghost" type="button" data-open="'+s.id+'">Details</button></div></div>'}).join("");
/* passport */
var pp=load(S.passportKey,[]);
function renderPP(){var n=S.passport.filter(function(x){return pp.indexOf(x.id)>-1}).length;
 $("#ppStamps").innerHTML=S.passport.map(function(x,i){var s=byId[x.id],d=pp.indexOf(x.id)>-1;return '<div class="stamp'+(d?' done':'')+'"><div class="slot">STOP '+(i+1)+' · '+esc(s.label)+'</div><div class="st">'+esc(s.name)+'</div><div class="small">'+esc(x.tip)+'</div><button class="btn sm'+(d?' ghost':' gold')+'" type="button" data-stamp="'+x.id+'">'+(d?'✓ Stamped':'Check in')+'</button></div>'}).join("");
 $("#ppCount").textContent=n+" / "+S.passport.length;$("#ppBar").style.width=(n/S.passport.length*100)+"%";
 $("#ppCelebrate").classList.toggle("show",n===S.passport.length)}
$("#ppStamps").addEventListener("click",function(e){var b=e.target.closest("[data-stamp]");if(!b)return;var id=b.getAttribute("data-stamp"),i=pp.indexOf(id);if(i>-1)pp.splice(i,1);else pp.push(id);save(S.passportKey,pp);var before=$("#ppCelebrate").classList.contains("show");renderPP();if(!before&&$("#ppCelebrate").classList.contains("show"))toast("🎉 Passport complete!")});
$("#ppReset").addEventListener("click",function(){pp=[];save(S.passportKey,pp);renderPP()});renderPP();
/* date night */
function legHtml(st){return '<span class="leg">'+esc(st.leg)+'</span>'}
function planHtml(p){var ids=p.steps.map(function(x){return x.id});return '<article class="card plan"><div class="kicker">'+esc(p.icon)+' '+esc(p.kicker||"")+'</div><h3>'+esc(p.title)+'</h3><p class="small" style="margin:0">'+esc(p.blurb)+'</p><ul class="steps">'+p.steps.map(function(x){var s=byId[x.id];return '<li>'+(x.slot?'<div class="slot">'+esc(x.slot)+'</div>':'')+'<b>'+esc(s.name)+'</b><br>'+legHtml(x)+'<div class="small">'+esc(x.tip)+'</div></li>'}).join("")+'</ul><div class="acts"><a class="btn sm gold" target="_blank" rel="noopener" href="'+gmulti(ids)+'">Multi-stop route</a>'+ids.map(function(i){return ''}).join("")+'<button class="btn sm ghost" type="button" data-fit="'+ids.join(",")+'">See on map</button></div></article>'}
$("#dates").innerHTML=S.dates.map(planHtml).join("");
$("#adventures").innerHTML=S.adventures.map(planHtml).join("");
document.addEventListener("click",function(e){var f=e.target.closest("[data-fit]");if(f){var ids=f.getAttribute("data-fit").split(",");activeCat="all";si.value="";q="";render();setView("map");if(location.hash==="#emergency")setTimeout(openEmg,300);goExplore();setTimeout(function(){map.invalidateSize();fitAll(ids)},450)}});
$("#spinDate").addEventListener("click",function(){var b=this,o=$("#spinOut"),n=0,pool=S.dates;b.disabled=true;var iv=setInterval(function(){o.textContent=pool[n%pool.length].title;n++;if(n>12){clearInterval(iv);var p=pool[Math.floor(Math.random()*pool.length)];o.textContent="✨ "+p.title;b.disabled=false;openModal('<div class="kicker">Surprise Date Night</div>'+planHtml(p))}},90)});
/* beaches */
var bt=$("#beachTabs");bt.innerHTML=S.beaches.map(function(b,i){return '<button type="button" class="'+(i?'':'on')+'" data-b="'+i+'">'+esc(b.tab)+'</button>'}).join("");
function beach(i){var b=S.beaches[i],s=byId[b.id];$$("#beachTabs button").forEach(function(x){x.classList.toggle("on",x.getAttribute("data-b")==i)});
 $("#beachPanel").innerHTML='<img src="images/spots/'+s.id+'.jpg" alt="'+esc(s.name)+'" loading="lazy"><div><h3 style="font-size:26px">'+esc(s.name)+'</h3><p class="small">'+esc(b.vibe)+'</p><div class="facts"><div><b>From home</b><span>'+esc(s.label)+' · '+s.miles+' mi</span></div><div><b>Parking</b><span>'+esc(b.parking)+'</span></div><div><b>Amenities</b><span>'+esc(b.amen)+'</span></div><div><b>Best for</b><span>'+esc(b.best)+'</span></div></div><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="'+gdir(s)+'">Google Maps</a><a class="btn sm ghost" target="_blank" rel="noopener" href="'+adir(s)+'">Apple Maps</a><button class="btn sm ghost" type="button" data-open="'+s.id+'">Details</button></div></div>'}
bt.addEventListener("click",function(e){var b=e.target.closest("button");if(b)beach(+b.getAttribute("data-b"))});beach(0);
/* events: hide ended */
var today=new Date();today.setHours(0,0,0,0);
var evs=S.events.filter(function(e){return !e.end||new Date(e.end+"T23:59:59")>=today});
$("#events").innerHTML=evs.map(function(e){return '<article class="card event"><div class="date"><b>'+esc(e.d1)+'</b><span>'+esc(e.d2)+'</span></div><div><h3>'+esc(e.title)+'</h3><div class="small" style="margin:3px 0 6px">'+esc(e.when)+' · '+esc(e.where)+'</div><p style="margin:0 0 8px;font-size:14px">'+esc(e.blurb)+'</p><a class="btn sm ghost" target="_blank" rel="noopener" href="'+e.url+'">Official details</a></div></article>'}).join("");
/* upgrades */
function mail(sub){return "mailto:"+S.email+"?subject="+encodeURIComponent(sub+" — "+S.name)}
$("#upgrades").innerHTML=S.upgrades.map(function(u){return '<article class="card up"><div class="ic">'+u.icon+'</div><h3>'+esc(u.title)+'</h3><div class="price">'+esc(u.price)+'</div><p class="small" style="margin:0">'+esc(u.text)+'</p><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="'+S.airbnb+'">Ask on Airbnb</a><a class="btn sm ghost" href="'+mail("Upgrade request: "+u.title)+'">Email</a></div></article>'}).join("");
/* emergency drawer */
$("#emgList").innerHTML=S.emg.map(function(x){var s=byId[x.id];return '<div class="emg-item"><div class="k">'+esc(x.k)+'</div><h3>'+esc(s.name)+'</h3><div class="small">'+esc(s.label)+' · '+s.miles+' mi · '+esc(s.hours)+'</div><div class="small">'+esc(s.address)+'</div><div class="acts"><a class="btn sm" href="tel:+1'+s.phone.replace(/\D/g,"")+'">Call '+esc(s.phone)+'</a><a class="btn sm ghost" target="_blank" rel="noopener" href="'+gdir(s)+'">Directions</a></div></div>'}).join("");
function openEmg(){$("#emgDrawer").classList.add("open");$("#backdrop").classList.add("show")}
$("#emgBtn").addEventListener("click",openEmg);$("#navEmg")&&$("#navEmg").addEventListener("click",openEmg);$("#emgClose").addEventListener("click",closeAll);
render();setView("map");if(location.hash==="#emergency")setTimeout(openEmg,300);
window.__concierge={setCat:setCat,render:render,count:function(){return $$("#list .spot").length}};
})();