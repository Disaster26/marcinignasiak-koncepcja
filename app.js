// menu, przyklejony naglowek, galeria przeciagana mysza, formularz (podglad: mailto)
(function(){
var b=document.getElementById('burger'),m=document.getElementById('menu');
function zamknij(){m.classList.remove('otwarte');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Otwórz menu');document.body.style.overflow=''}
b.addEventListener('click',function(){var o=m.classList.toggle('otwarte');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');document.body.style.overflow=o?'hidden':''});
m.addEventListener('click',function(e){if(e.target.tagName==='A')zamknij()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')zamknij()});
var n=document.getElementById('naglowek'),hero=document.querySelector('.hero'),p=document.getElementById('pasek');
if('IntersectionObserver' in window){new IntersectionObserver(function(w){var poza=!w[0].isIntersecting;n.classList.toggle('przyklejony',poza);p.classList.toggle('widoczny',poza)},{rootMargin:'-120px 0px 0px 0px'}).observe(hero)}
var g=document.getElementById('galeria'),x0=0,s0=0,ciag=false,ruch=0;
g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ciag=true;ruch=0;x0=e.clientX;s0=g.scrollLeft;g.classList.add('ciagnie')});
window.addEventListener('pointermove',function(e){if(!ciag)return;ruch=Math.abs(e.clientX-x0);g.scrollLeft=s0-(e.clientX-x0)});
window.addEventListener('pointerup',function(){if(!ciag)return;ciag=false;g.classList.remove('ciagnie')});
g.addEventListener('click',function(e){if(ruch>5){e.preventDefault()}},true);
var f=document.getElementById('formularz');
f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var t='Imię: '+d.get('imie')+'\nKontakt: '+d.get('kontakt')+'\nRodzaj sesji: '+d.get('sesja')+'\n\n'+d.get('wiadomosc');
location.href='mailto:marcin.ignasiak@hotmail.com?subject='+encodeURIComponent('Zapytanie o sesję: '+d.get('sesja'))+'&body='+encodeURIComponent(t)});
})();
