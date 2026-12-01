(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function all(s,f){Array.prototype.forEach.call(d.querySelectorAll(s),f)}
/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});all('.rv',function(e){io.observe(e)})}else all('.rv',function(e){e.classList.add('in')});
/* menu */
var m=d.getElementById('menu'),ix=d.getElementById('index');
if(m){m.addEventListener('click',function(){var on=ix.classList.toggle('on');m.setAttribute('aria-expanded',on)});all('#index a',function(a){a.addEventListener('click',function(){ix.classList.remove('on');m.setAttribute('aria-expanded',false)})})}
/* creed: words light as you read */
var creed=d.querySelector('.creed'),words=[];
if(creed){var gold=(creed.dataset.gold||'').split(' ');creed.innerHTML=creed.textContent.trim().split(/\s+/).map(function(w){return '<span class="w'+(gold.indexOf(w.replace(/[.,:]/g,''))>=0?' au':'')+'">'+w+'</span>'}).join(' ');words=creed.querySelectorAll('.w')}
var prog=d.getElementById('prog');
function onScroll(){var h=root.scrollHeight-innerHeight;if(prog)prog.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
 if(creed){var r=creed.getBoundingClientRect(),p=(innerHeight*.82-r.top)/(r.height+innerHeight*.3),n=Math.round(Math.max(0,Math.min(1,p))*words.length);for(var i=0;i<words.length;i++)words[i].classList.toggle('lit',i<n)}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* ask */
var box=d.querySelector('.answer');
all('.asks button',function(b){b.addEventListener('click',function(){all('.asks button',function(o){o.setAttribute('aria-pressed',o===b)});box.querySelector('.verdict').textContent=b.dataset.v;box.querySelector('.reply').textContent=b.dataset.r;box.querySelector('.why').textContent=b.dataset.w})});
/* one life, three apps */
var tally=d.querySelector('.tally b');
all('.apps button',function(b){b.addEventListener('click',function(){all('.apps button',function(o){o.setAttribute('aria-pressed',o===b)});var open=b.dataset.open.split(' '),n=0;
 all('.lines li',function(li){var see=open.indexOf(li.dataset.a)>=0;li.classList.toggle('see',see);li.classList.toggle('hid',!see);if(see)n++});if(tally)tally.textContent=n})});
/* cards follow the pointer */
all('.glow',function(e){e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect();e.style.setProperty('--x',(ev.clientX-r.left)+'px');e.style.setProperty('--y',(ev.clientY-r.top)+'px')})});
/* screens */
var rail=d.querySelector('.rail');
all('.rail-nav button',function(b){b.addEventListener('click',function(){rail.scrollBy({left:Number(b.dataset.dir)*Math.min(660,rail.clientWidth*.86),behavior:'smooth'})})});
var dl=d.querySelector('dialog');
if(dl&&dl.showModal){all('.shot button',function(b){b.addEventListener('click',function(){var i=dl.querySelector('img');i.src=b.dataset.full;i.alt=b.querySelector('img').alt;dl.showModal();dl.scrollTop=0})});dl.addEventListener('click',function(e){if(e.target.tagName!=='IMG')dl.close()})}
/* the seal: a guilloche engraved live */
var cv=d.querySelector('canvas.seal');
if(cv&&cv.getContext){var cx=cv.getContext('2d'),S,D=Math.min(2,devicePixelRatio||1),t=0,mx=0,my=0,tx=0,ty=0,vis=true,last=0;
 function size(){S=cv.clientWidth;cv.width=cv.height=Math.round(S*D)}
 function ring(R,amp,k,copies,ph,a){for(var c=0;c<copies;c++){cx.beginPath();var f=ph+c*6.28318/copies;for(var i=0;i<=540;i++){var th=i*6.28318/540,r=R+amp*Math.sin(k*th+f)*Math.cos(th*2+f*.5+mx);var x=S/2+r*Math.cos(th),y=S/2+r*Math.sin(th);i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.globalAlpha=a;cx.stroke()}}
 function draw(now){if(vis&&now-last>32){last=now;mx+=(tx-mx)*.04;my+=(ty-my)*.04;t+=still?0:.0016;
  cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,S,S);var g=cx.createLinearGradient(0,0,S,S);g.addColorStop(0,'#f0dca8');g.addColorStop(.5,'#c9a94f');g.addColorStop(1,'#8f7633');cx.strokeStyle=g;cx.lineWidth=.8;
  var R=S*.47;ring(R*.83,R*.13,16,9,t*3+my,.6);ring(R*.56,R*.12,11,8,-t*4.2-my,.5);ring(R*.31,R*.09,7,7,t*5.5,.42);
  cx.globalAlpha=.5;cx.beginPath();cx.arc(S/2,S/2,R*.985,0,6.2832);cx.stroke();cx.setLineDash([1,5]);cx.beginPath();cx.arc(S/2,S/2,R,0,6.2832);cx.stroke();cx.setLineDash([])}
  if(!still)requestAnimationFrame(draw)}
 size();addEventListener('resize',function(){size();if(still)draw(1e9)});
 addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*1.6;ty=(e.clientY/innerHeight-.5)*1.6},{passive:true});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(cv);
 still?draw(1e9):requestAnimationFrame(draw)}
})();
