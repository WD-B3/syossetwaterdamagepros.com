(function(){
var t=document.querySelector('.nav-toggle'),n=document.getElementById('mainnav');
if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
var b=document.querySelectorAll('.navbtn');
for(var i=0;i<b.length;i++){b[i].addEventListener('click',function(e){var li=e.currentTarget.parentNode;var o=li.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o?'true':'false');});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelectorAll('.navitem.open');for(var i=0;i<o.length;i++){o[i].classList.remove('open');}if(n){n.classList.remove('open');}}});
})();
