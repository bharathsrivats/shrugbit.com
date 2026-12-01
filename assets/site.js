(function(){
var A={
 dentist:['Answers','Thursday at 10:30, moved from Tuesday.','An everyday note, in an area you opened to this app.'],
 boss:['Answers','The meeting notes for your boss, ready to bring.','Work notes, in an area you opened to this app.'],
 pressure:['Shrugs','\u00af\\_(\u30c4)_/\u00af  Not shared.','Health starts locked, and you never opened it for this app.'],
 alarm:['Shrugs','\u00af\\_(\u30c4)_/\u00af  Not shared.','The house alarm code is in the same notes. It never left your Mac.']};
var box=document.querySelector('.answer');
document.querySelectorAll('.asks button').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.asks button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});
 var a=A[b.dataset.q];box.querySelector('.verdict').textContent=a[0];box.querySelector('.reply').textContent=a[1];box.querySelector('.why').textContent=a[2];});});
var rail=document.querySelector('.rail');
document.querySelectorAll('.rail-nav button').forEach(function(b){b.addEventListener('click',function(){rail.scrollBy({left:Number(b.dataset.dir)*rail.clientWidth*.8,behavior:'smooth'})})});
var d=document.querySelector('dialog');
if(d){document.querySelectorAll('.shot button').forEach(function(b){b.addEventListener('click',function(){var i=d.querySelector('img');i.src=b.dataset.full;i.alt=b.querySelector('img').alt;d.showModal();d.scrollTop=0})});
d.addEventListener('click',function(e){if(e.target.tagName!=='IMG')d.close()});}
})();
