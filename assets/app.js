
document.addEventListener('DOMContentLoaded',function(){
  var v=document.querySelector('video[data-episode]');
  if(v){try{localStorage.setItem('wfe-last',JSON.stringify({url:location.pathname,title:document.title}));}catch(e){}}
  var c=document.getElementById('continue');
  if(c){try{var last=JSON.parse(localStorage.getItem('wfe-last')||'null');
    if(last&&last.url&&last.url!==location.pathname){c.href=last.url;c.style.display='inline-flex';}}catch(e){}}
});
