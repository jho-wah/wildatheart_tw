/* 猜猜看：t 省略＝單選；t:"multi"＝複選（a 為陣列）；t:"order"＝排順序（o 依正確順序填寫，畫面上會打亂） */
(function(){
  const st=document.createElement('style');
  st.textContent=`.q .qh{margin:-6px 0 12px;font-size:12.5px;letter-spacing:.08em;opacity:.85}
.opts.ord{flex-direction:column;align-items:stretch}
.opts.ord button{text-align:left;border-radius:12px;display:flex;gap:10px;align-items:center}
.opts.ord button:before{content:attr(data-n);flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(254,254,254,.6);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}
.opts button.sel{background:rgba(254,254,254,.22);border-color:#fefefe}
.opts button.miss{border-style:dashed;border-color:#fefefe}
.q .go{margin-top:12px;background:#fefefe;color:var(--ink);border:0;border-radius:999px;padding:7px 18px;font:inherit;font-weight:700;cursor:pointer}
.q .go:disabled{opacity:.4;cursor:default}
.q .ans .ok{display:block;margin-bottom:4px}
@media print{.q .go,.q .qh{display:none}}`;
  document.head.appendChild(st);
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const shuffle=a=>{let b;do{b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}}while(b.length>1&&b.every((v,i)=>v===a[i]));return b};
  const HINT={multi:'複選：選出所有正確的，再按「看答案」',order:'依序點選，排出正確的先後順序'};
  window.renderQuiz=function(el,Q,prl){
    el.innerHTML=Q.map((x,i)=>{const t=x.t||'one',o=t==='order'?shuffle(x.o):x.o;
      return `<div class="q" data-i="${i}" data-t="${t}"><h3>${x.q}</h3>${HINT[t]?`<p class="qh">${HINT[t]}</p>`:''}<div class="opts${t==='order'?' ord':''}">${o.map(v=>`<button data-v="${esc(v)}" data-n="">${v}</button>`).join('')}</div>${t==='one'?'':'<button class="go" disabled>看答案</button>'}<div class="ans">${t==='order'?`<b>正確順序：</b>${x.o.map((v,k)=>`${k+1}. ${v}`).join('　')}<br>`:''}${x.why}${x.pr&&prl?prl(x.pr):''}</div></div>`}).join('');
    el.querySelectorAll('.q').forEach(q=>{
      const x=Q[q.dataset.i],t=q.dataset.t,bs=[...q.querySelectorAll('.opts button')],go=q.querySelector('.go'),seq=[];
      const finish=ok=>{q.querySelector('.ans').insertAdjacentHTML('afterbegin',`<b class="ok">${ok?'全對！':'差一點！'}</b>`);q.classList.add('done');if(go)go.remove()};
      bs.forEach(b=>b.onclick=()=>{
        if(q.classList.contains('done'))return;
        if(t==='one'){const a=String(x.a);bs.forEach(y=>{if(y.dataset.v===a)y.classList.add('right');else if(y===b)y.classList.add('wrong')});q.classList.add('done');return}
        if(t==='multi'){b.classList.toggle('sel');go.disabled=!q.querySelector('.opts .sel');return}
        const k=seq.indexOf(b);if(k>=0)seq.splice(k,1);else seq.push(b);
        bs.forEach(y=>{const n=seq.indexOf(y);y.classList.toggle('sel',n>=0);y.dataset.n=n>=0?n+1:''});
        go.disabled=seq.length!==bs.length;
      });
      if(go)go.onclick=()=>{
        if(t==='multi'){const A=x.a.map(String);bs.forEach(y=>{const s=y.classList.contains('sel'),r=A.includes(y.dataset.v);y.classList.remove('sel');y.classList.add(r?(s?'right':'miss'):(s?'wrong':'x'))})}
        else seq.forEach((y,n)=>{y.classList.remove('sel');y.classList.add(y.dataset.v===String(x.o[n])?'right':'wrong')});
        finish(!q.querySelector('.wrong,.miss'));
      };
    });
  };
})();
