var menu=document.getElementById('menu'),shade=document.getElementById('shade'),burger=document.getElementById('burger');
function toggle(o){menu.hidden=!o;shade.hidden=!o;burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';(o?document.getElementById('close'):burger).focus({preventScroll:true})}
burger.onclick=function(){toggle(true)};document.getElementById('close').onclick=shade.onclick=function(){toggle(false)};
menu.addEventListener('click',function(e){if(e.target.closest('a'))toggle(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden)toggle(false)});
function route(){var h=location.hash.slice(1),s=h==='uslugi';if(h==='content')return;document.getElementById('home').hidden=s;document.getElementById('services').hidden=!s;if(s)scrollTo({top:0,behavior:'instant'});else if(h){var e=document.getElementById(h);if(e)e.scrollIntoView()}}
addEventListener('hashchange',route);route();
var dlg=document.getElementById('privacy');document.querySelectorAll('[data-privacy]').forEach(function(b){b.onclick=function(){dlg.showModal();dlg.scrollTop=0}});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').hidden=false});
if('IntersectionObserver' in window){var nl=document.querySelectorAll('.links a'),io=new IntersectionObserver(function(es){es.forEach(function(e){nl.forEach(function(a){if(a.hash==='#'+e.target.id){e.isIntersecting?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}})})},{rootMargin:'-40% 0px -55% 0px'});['kak','srokove','vaprosi','kontakt'].forEach(function(i){io.observe(document.getElementById(i))})}
(function(){
var M=['яну','фев','мар','апр','май','юни','юли','авг','сеп','окт','ное','дек'],n=new Date(),y=n.getFullYear(),t=Date.UTC(y,n.getMonth(),n.getDate());
function next(m,d){var x=Date.UTC(y,m,d);return x<t?null:x}
function monthly(d){return next(n.getMonth(),d)||Date.UTC(y,n.getMonth()+1,d)}
function yearly(m,d){return next(m,d)||Date.UTC(y+1,m,d)}
var list=[[monthly(14),'ДДС декларация'],[monthly(25),'Осигурителни декларации'],[yearly(3,30),'Декларация по чл. 50'],[yearly(5,30),'Декларация по чл. 92 ЗКПО'],[yearly(8,30),'Публикуване на годишния отчет']];
list.sort(function(a,b){return a[0]-b[0]});
document.getElementById('next').innerHTML=list.slice(0,3).map(function(i){var x=new Date(i[0]),k=Math.round((i[0]-t)/864e5);return '<li><time datetime="'+x.toISOString().slice(0,10)+'"><b>'+x.getUTCDate()+'</b>'+M[x.getUTCMonth()]+'</time><div><strong>'+i[1]+'</strong><span>'+(k===0?'днес':k===1?'утре':'след '+k+' дни')+'</span></div></li>'}).join('');
})();
