/* Miove 상세페이지 불러오기 — 아트머그에 넣은 짧은 코드가 이 파일을 불러와요 */
(function(){
  var BASE='https://miove27.github.io/Miove-artmug/';
  var box=document.getElementById('miove-page');
  if(!box || box.getAttribute('data-done')) return;
  box.setAttribute('data-done','1');
  var abs=function(u){ return (!u || /^(https?:|data:|#|mailto:|\/\/)/.test(u)) ? u : BASE+u; };
  var fail=function(msg){ box.innerHTML='상세페이지를 불러오지 못했어요. 새로고침해 주세요.<br><small style="color:#bbb">'+msg+'</small>'; };
  fetch(BASE+'index.html?t='+Date.now(),{cache:'no-store'}).then(function(r){
    if(!r.ok) throw new Error('index.html '+r.status); return r.text();
  }).then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html');
    doc.querySelectorAll('[src]').forEach(function(e){ e.setAttribute('src',abs(e.getAttribute('src'))); });
    doc.querySelectorAll('link[rel=stylesheet]').forEach(function(l){ var n=document.createElement('link'); n.rel='stylesheet'; n.href=abs(l.getAttribute('href')); document.head.appendChild(n); });
    doc.querySelectorAll('style').forEach(function(st){
      if(st.hasAttribute('data-page-only')) return;
      var n=document.createElement('style');
      n.textContent=st.textContent.replace(/url\((['"]?)(?!data:|https?:|\/\/)([^'")]+)\1\)/g,function(m,q,u){ return 'url('+q+BASE+u+q+')'; });
      document.head.appendChild(n);
    });
    box.removeAttribute('style'); box.innerHTML='';
    var codes=[];
    Array.prototype.slice.call(doc.body.childNodes).forEach(function(nd){
      if(nd.nodeName==='SCRIPT'){ codes.push(nd.textContent); return; }
      box.appendChild(document.importNode(nd,true));
    });
    codes.forEach(function(t){ var s=document.createElement('script'); s.textContent=t; document.body.appendChild(s); });
  }).catch(function(e){ fail(String(e && e.message || e)); });
})();
