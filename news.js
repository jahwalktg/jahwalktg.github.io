/* 새 도구 알림 — 「2027, 뭐가 달라지지?」 (2027-01-01 태균님: 사무실 자리 대신 알림 창으로, 3월 말까지)
   자활 도구 모음(jahwalktg.github.io/)과 사회복지 업무 도구 모음(/welfare/)이 이 파일 하나를 함께 부른다.
   · 2027-04-01부터는 저절로 안 뜬다. 그 뒤 이 파일과 두 index.html의 news.js script 줄을 지우면 끝.
   · 「닫기」 = 그 탭에서만 기억, 「다시 보지 않기」 = 그 브라우저에 기억(jt.news = ID). 목록 위 한 줄 안내는 기간 동안 남는다.
   · 주소 끝에 ?news 를 붙이면 언제나 뜬다(확인용). ?news=welfare 는 사회복지 글로.
   · #s1 처럼 한 자리로 바로 가는 주소에서는 창을 띄우지 않는다. */
(function(){
  var ID='whatsnew-2027', END=new Date(2027,3,1), URL='https://jahwalktg.github.io/jahwal-whatsnew/';
  var force=/[?&]news\b/.test(location.search);
  if(window.self!==window.top) return;
  if(!force && new Date()>=END) return;
  var welfare=/^\/welfare(\/|$)/.test(location.pathname)||/[?&]news=welfare/.test(location.search);
  var seen=false;
  try{ seen=localStorage.getItem('jt.news')===ID||sessionStorage.getItem('jt.news')===ID; }catch(e){}
  var ART='<svg class="jtn-art" viewBox="0 0 340 252" aria-hidden="true" focusable="false"><defs><filter id="jtnRough" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#jtnRough)"><path d="M118 132c-6-62 40-112 104-108 58 4 98 50 92 110-6 58-52 100-110 96-50-4-82-46-86-98z" fill="#FFD24A"/><g transform="rotate(7 214 120)"><rect x="152" y="34" width="134" height="180" rx="9" fill="#2B2A3A"/><rect x="144" y="26" width="134" height="180" rx="9" fill="#fff" stroke="#2B2A3A" stroke-width="3.2"/><path d="M144 62V35a9 9 0 0 1 9-9h116a9 9 0 0 1 9 9v27z" fill="#F0654A" stroke="#2B2A3A" stroke-width="3.2" stroke-linejoin="round"/><text x="211" y="53" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" font-family="Malgun Gothic,Apple SD Gothic Neo,sans-serif" letter-spacing="3">알림장</text><path d="M164 17v16" stroke="#2B2A3A" stroke-width="5" stroke-linecap="round"/><circle cx="164" cy="36" r="3.4" fill="#2B2A3A"/><path d="M188 17v16" stroke="#2B2A3A" stroke-width="5" stroke-linecap="round"/><circle cx="188" cy="36" r="3.4" fill="#2B2A3A"/><path d="M212 17v16" stroke="#2B2A3A" stroke-width="5" stroke-linecap="round"/><circle cx="212" cy="36" r="3.4" fill="#2B2A3A"/><path d="M236 17v16" stroke="#2B2A3A" stroke-width="5" stroke-linecap="round"/><circle cx="236" cy="36" r="3.4" fill="#2B2A3A"/><path d="M260 17v16" stroke="#2B2A3A" stroke-width="5" stroke-linecap="round"/><circle cx="260" cy="36" r="3.4" fill="#2B2A3A"/><rect x="158" y="75" width="16" height="16" rx="3" fill="#fff" stroke="#2B2A3A" stroke-width="2.6"/><path d="M160 83 l5 6 10 -13" fill="none" stroke="#F0654A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M186 82 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#2B2A3A" stroke-width="2.6" stroke-linecap="round"/><path d="M186 93 q6 -4 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#B9B4C6" stroke-width="2.6" stroke-linecap="round"/><rect x="158" y="109" width="16" height="16" rx="3" fill="#fff" stroke="#2B2A3A" stroke-width="2.6"/><path d="M160 117 l5 6 10 -13" fill="none" stroke="#0B7148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M186 116 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#2B2A3A" stroke-width="2.6" stroke-linecap="round"/><path d="M186 127 q6 -4 12 0 t12 0 t12 0 t6 0" fill="none" stroke="#B9B4C6" stroke-width="2.6" stroke-linecap="round"/><rect x="158" y="143" width="16" height="16" rx="3" fill="#fff" stroke="#2B2A3A" stroke-width="2.6"/><path d="M160 151 l5 6 10 -13" fill="none" stroke="#F0654A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M186 150 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#2B2A3A" stroke-width="2.6" stroke-linecap="round"/><path d="M186 161 q6 -4 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#B9B4C6" stroke-width="2.6" stroke-linecap="round"/><rect x="158" y="177" width="16" height="16" rx="3" fill="#fff" stroke="#2B2A3A" stroke-width="2.6"/><path d="M186 184 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#2B2A3A" stroke-width="2.6" stroke-linecap="round"/></g><g transform="rotate(-16 80 150)"><path d="M44 132h20l50-27v86l-50-27H44z" fill="#4FBF8B" stroke="#2B2A3A" stroke-width="3.2" stroke-linejoin="round"/><rect x="30" y="132" width="16" height="32" rx="5" fill="#fff" stroke="#2B2A3A" stroke-width="3.2"/><path d="M58 164l7 32h17l-7-29" fill="#fff" stroke="#2B2A3A" stroke-width="3.2" stroke-linejoin="round"/><path d="M114 128c11 5 11 35 0 40" fill="none" stroke="#2B2A3A" stroke-width="3.2" stroke-linecap="round"/></g><path d="M116 74l-7-17M133 92l13-15M142 114l20-5" fill="none" stroke="#F0654A" stroke-width="4.5" stroke-linecap="round"/><g transform="rotate(-38 286 206)"><rect x="246" y="198" width="66" height="17" fill="#2B5FDB" stroke="#2B2A3A" stroke-width="3"/><path d="M312 198l19 8.5-19 8.5z" fill="#FFE9B8" stroke="#2B2A3A" stroke-width="3" stroke-linejoin="round"/><rect x="234" y="198" width="13" height="17" rx="3" fill="#FFB9A8" stroke="#2B2A3A" stroke-width="3"/></g><path transform="translate(40 62) scale(1.25)" d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z" fill="#fff" stroke="#2B2A3A" stroke-width="1.92" stroke-linejoin="round"/><path transform="translate(318 40) scale(0.9)" d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z" fill="#F0654A" stroke="#2B2A3A" stroke-width="2.67" stroke-linejoin="round"/><path transform="translate(96 232) scale(0.8)" d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z" fill="#4FBF8B" stroke="#2B2A3A" stroke-width="3.0" stroke-linejoin="round"/></g></svg>';
  var who=welfare?'우리 기관과 이용자':'자활센터와 참여자';
  var css=''
  +'.jtn-strip{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:18px 0 4px;padding:10px 14px;border:2px solid #2B2A3A;border-radius:10px 14px 9px 13px;background:#FBF5E8;color:#2B2A3A;text-decoration:none;font-size:15.5px;line-height:1.45;box-shadow:3px 3px 0 #FFD24A}'
  +'.jtn-strip:hover{background:#FFF3BF}'
  +'.jtn-strip i{font-style:normal;font-weight:900;font-size:13px;color:#fff;background:#F0654A;border-radius:6px;padding:2px 8px;flex:none}'
  +'.jtn-strip b{font-weight:900}.jtn-strip span{color:#66627A}.jtn-strip em{font-style:normal;font-weight:900;color:#B8331A;margin-left:auto}'
  +'.jtn-bg{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:16px;background:rgba(27,26,40,.52);opacity:0;transition:opacity .25s}'
  +'.jtn-bg.on{opacity:1}'
  +'.jtn{position:relative;width:min(560px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;background:#FBF5E8;color:#2B2A3A;border:2.5px solid #2B2A3A;border-radius:14px 18px 13px 17px;box-shadow:7px 8px 0 rgba(27,26,40,.45);padding:26px 26px 18px;text-align:left;word-break:keep-all;transform:translateY(14px) rotate(-.6deg);transition:transform .3s cubic-bezier(.2,.8,.2,1)}'
  +'.jtn-bg.on .jtn{transform:none}'
  +'.jtn::before{content:"";position:absolute;top:-14px;left:50%;margin-left:-58px;width:116px;height:27px;background:rgba(255,210,74,.85);transform:rotate(-2.5deg);border-left:2px dotted rgba(43,42,58,.25);border-right:2px dotted rgba(43,42,58,.25)}'
  +'.jtn-top{display:grid;grid-template-columns:1fr 172px;gap:8px;align-items:center}'
  +'.jtn-art{width:100%;height:auto;display:block;overflow:visible}'
  +'.jtn-new{display:inline-block;margin:0 0 8px;font-size:13.5px;font-weight:900;color:#fff;background:#F0654A;border-radius:6px;padding:3px 10px}'
  +'.jtn h2{margin:0;font-size:clamp(25px,6.4vw,33px);line-height:1.22;letter-spacing:-.02em;color:#2B2A3A}'
  +'.jtn h2 span{background:linear-gradient(transparent 58%,#FFD24A 58%,#FFD24A 92%,transparent 92%);white-space:nowrap}'
  +'.jtn-sub{margin:4px 0 0;font-size:15.5px;font-weight:800;color:#B8331A}'
  +'.jtn-lead{margin:14px 0 10px;font-size:16.5px;line-height:1.6;color:#2B2A3A}'
  +'.jtn ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:5px}'
  +'.jtn li{position:relative;padding-left:26px;font-size:15.5px;line-height:1.5;color:#2B2A3A}'
  +'.jtn li::before{content:"";position:absolute;left:3px;top:.28em;width:13px;height:7px;border-left:3.5px solid #0B7148;border-bottom:3.5px solid #0B7148;transform:rotate(-48deg)}'
  +'.jtn-src{margin:0 0 14px;font-size:13.5px;line-height:1.5;color:#66627A}'
  +'.jtn-acts{display:flex;flex-wrap:wrap;gap:9px}'
  +'.jtn-acts a{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:8px 16px;border:2px solid #2B2A3A;border-radius:10px;background:#fff;color:#2B2A3A;font-size:16px;font-weight:900;text-decoration:none;box-shadow:2px 3px 0 #2B2A3A}'
  +'.jtn-acts a.pri{background:#FFD24A}.jtn-acts a:hover{filter:brightness(.97)}'
  +'.jtn-foot{display:flex;justify-content:space-between;gap:8px;margin-top:12px;padding-top:10px;border-top:2px dashed #E4D9C2}'
  +'.jtn-foot button{font:inherit;font-size:14.5px;font-weight:800;min-height:44px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:#66627A;cursor:pointer}'
  +'.jtn-foot button:hover{background:#F6EFDF;color:#2B2A3A}'
  +'.jtn a:focus-visible,.jtn button:focus-visible,.jtn-strip:focus-visible{outline:3px solid #2B5FDB;outline-offset:2px}'
  +'@media (max-width:520px){.jtn{padding:24px 18px 14px}.jtn-top{grid-template-columns:1fr 104px}.jtn-acts a{flex:1 1 100%}}'
  +'@media (prefers-reduced-motion:reduce){.jtn-bg,.jtn{transition:none}.jtn{transform:none}}'
  +'.jtn-open #jtUpdToast{visibility:hidden}'   /* 의견 창(contact.js)의 첫 방문 알림과 겹치지 않게 — 이 창을 닫으면 나타남 */
  +'@media print{.jtn-bg,.jtn-strip{display:none!important}}';
  function ready(f){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); }
  ready(function(){
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    /* 목록 위 한 줄 */
    var pick=document.querySelector('main .pick');
    if(pick){
      var a=document.createElement('a'); a.className='jtn-strip'; a.href=URL; a.target='_blank'; a.rel='noopener';
      a.innerHTML='<i>새 도구</i><b>2027, 뭐가 달라지지?</b><span>올해 달라지는 제도, '+who+'에게 해당하는 것부터</span><em>열어 보기 →</em>';
      pick.parentNode.insertBefore(a,pick);
    }
    if(!force && (seen || /^#s\d/.test(location.hash))) return;
    setTimeout(open, 700);
  });
  function open(){
    var last=document.activeElement, bg=document.createElement('div'); bg.className='jtn-bg';
    bg.innerHTML='<div class="jtn" role="dialog" aria-modal="true" aria-labelledby="jtnT">'
      +'<div class="jtn-top"><div><p class="jtn-new">새로 나왔어요</p><h2 id="jtnT">2027,<br><span>뭐가 달라지지?</span></h2><p class="jtn-sub">복지 현장 알림장</p></div>'+ART+'</div>'
      +'<p class="jtn-lead">올해 바뀌거나 새로 생기는 제도 <b>350가지</b> 가운데 <b>'+who+'</b>에게 해당하는 것부터 찾아보세요.</p>'
      +'<ul><li>수급·차상위, 청년, 어르신, 한부모 … 대상별로 찾기</li><li>문자·카톡에 붙일 안내 문구 복사, 안내지 인쇄</li><li>직원 회의·교육 때 큰 화면으로 넘겨 보기</li></ul>'
      +'<p class="jtn-src">자료: 재정경제부 「2027년부터 이렇게 달라집니다」. 참고용이에요. 신청 전에는 항목에 적힌 문의처에 꼭 확인해 주세요.</p>'
      +'<div class="jtn-acts"><a class="pri" href="'+URL+'" target="_blank" rel="noopener">열어 보기 →</a>'
      +(welfare?'':'<a href="'+URL+'#a=jahwal&amp;s=1" target="_blank" rel="noopener">자활센터가 먼저 볼 것만</a>')+'</div>'
      +'<div class="jtn-foot"><button type="button" data-x="never">다시 보지 않기</button><button type="button" data-x="tab">닫기 ✕</button></div></div>';
    document.body.appendChild(bg);
    var box=bg.firstChild, prevOv=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    document.documentElement.classList.add('jtn-open');
    function close(how){
      try{ (how==='never'?localStorage:sessionStorage).setItem('jt.news',ID); }catch(e){}
      document.removeEventListener('keydown',key,true);
      document.documentElement.style.overflow=prevOv;
      document.documentElement.classList.remove('jtn-open');
      bg.classList.remove('on'); setTimeout(function(){ bg.remove(); },260);
      if(last&&last.focus) try{ last.focus({preventScroll:true}); }catch(e){}
    }
    function key(e){
      if(e.key==='Escape'){ e.preventDefault(); close('tab'); return; }
      if(e.key!=='Tab') return;
      var f=box.querySelectorAll('a,button'), a=f[0], z=f[f.length-1];
      if(!box.contains(document.activeElement)){ e.preventDefault(); a.focus(); }
      else if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); }
      else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
    }
    document.addEventListener('keydown',key,true);
    bg.addEventListener('click',function(e){
      if(e.target===bg){ close('tab'); return; }
      var b=e.target.closest('button[data-x]'); if(b){ close(b.dataset.x); return; }
      if(e.target.closest('.jtn-acts a')) close('tab');
    });
    void bg.offsetWidth; bg.classList.add('on');   /* 화면이 가려진 탭에서도 바로 보이게(그림 그리기 기다리지 않음) */
    var p=box.querySelector('.pri'); if(p) try{ p.focus({preventScroll:true}); }catch(e){}
  }
})();
