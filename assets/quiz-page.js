/* 議題猜猜看互動邏輯：各題組框格手動開合、保留作答進度、題組連結分享、作答結果與七大議題雷達證書 JPG 匯出 */
(function(){
  const M=window.QUIZ_META||[];
  const B=(window.QUIZ_BANK||[]).map((item,idx)=>({...item,_id:idx}));
  const catsEl=document.getElementById('qzCats');
  if(!catsEl||!M.length||!B.length)return;

  const STORAGE_KEY='wild_quiz_sessions_v2';
  const ISSUES=['land','ocean','energy','indig','degrowth','wild','lit'];
  // 雷達圖軸上只放一個字
  const SHORT={land:'林',ocean:'海',energy:'能',indig:'原',degrowth:'永',wild:'野',lit:'公'};
  const THEME_HEX={
    mix:{th:'#a26736',thp:'#dfb58c',bg:'#fbf6f0'},
    land:{th:'#42522b',thp:'#8a9c52',bg:'#f4f6ee'},
    ocean:{th:'#224c6a',thp:'#6196b5',bg:'#eff5f9'},
    energy:{th:'#79641d',thp:'#c2a952',bg:'#faf6e8'},
    indig:{th:'#a24c27',thp:'#d88a68',bg:'#fbf0eb'},
    degrowth:{th:'#2f5d52',thp:'#a6c6bb',bg:'#eff5f2'},
    wild:{th:'#5b4a72',thp:'#a594bf',bg:'#f4f1f8'},
    lit:{th:'#572e10',thp:'#b98a64',bg:'#f4f2ef'}
  };
  // 與議題頁最淺底色相同：淺色 10% 混米白
  const tint=(hex,p)=>{
    const a=parseInt(hex.slice(1),16),b=0xfefefe;
    const ch=s=>Math.round(((a>>s)&255)*p+((b>>s)&255)*(1-p));
    return '#'+[16,8,0].map(s=>ch(s).toString(16).padStart(2,'0')).join('');
  };

  const byCat={};
  M.forEach(m=>{
    byCat[m.id]=m.id==='mix'?B:B.filter(q=>q.c===m.id);
  });
  const metaMap=Object.fromEntries(M.map(m=>[m.id,m]));
  const idMap=new Map(B.map(q=>[q._id,q]));

  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const shuffle=arr=>{
    const a=arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };

  const isValidOrder=ord=>Array.isArray(ord)&&ord.length===4&&[0,1,2,3].every(v=>ord.includes(v));

  const sanitizeSession=(catId,raw)=>{
    if(!raw||!Array.isArray(raw.qIds)||!raw.qIds.length)return null;
    const seen=new Set();
    const qIds=[];
    const optOrders=[];
    const ans=[];
    raw.qIds.forEach((id,i)=>{
      const q=idMap.get(Number(id));
      if(!q||seen.has(q._id))return;
      if(catId!=='mix'&&q.c!==catId)return;
      seen.add(q._id);
      qIds.push(q._id);
      const ord=raw.optOrders&&isValidOrder(raw.optOrders[i])?raw.optOrders[i].slice():[0,1,2,3];
      optOrders.push(ord);
      const a=raw.ans&&raw.ans[i];
      ans.push(a===0||a===1||a===2||a===3?a:null);
    });
    // 題庫更新後舊題號可能失效，不足 10 題就重新抽題
    if(qIds.length<Math.min(10,(byCat[catId]||B).length))return null;
    const idx=Math.max(0,Math.min(Number(raw.idx)||0,qIds.length-1));
    const allAnswered=ans.every(v=>v!==null);
    return{qIds,optOrders,ans,idx,done:Boolean(raw.done&&allAnswered)};
  };

  const loadSessions=()=>{
    const out={};
    try{
      const raw=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');
      if(raw&&typeof raw==='object'){
        M.forEach(m=>{
          const clean=sanitizeSession(m.id,raw[m.id]);
          if(clean)out[m.id]=clean;
        });
      }
    }catch{}
    return out;
  };

  const saveSessions=()=>{
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(sessions));}catch{}
  };

  let sessions=loadSessions();
  const openSet=new Set();
  const feedback={};

  const createSessionFromIds=(catId,qIds)=>({
    qIds:qIds.slice(),
    optOrders:qIds.map(()=>shuffle([0,1,2,3])),
    ans:Array(qIds.length).fill(null),
    idx:0,
    done:false
  });

  // 綜合題與七大議題不出同一題：抽題時避開「另一邊」目前題組裡的題目
  const takenBy=ids=>{
    const s=new Set();
    ids.forEach(id=>{const x=sessions[id];if(x)x.qIds.forEach(q=>s.add(q));});
    return s;
  };
  const drawFreshSession=catId=>{
    if(catId==='mix'){
      const taken=takenBy(ISSUES);
      const picked=[];
      const used=new Set();
      ISSUES.forEach(cid=>{
        const all=byCat[cid]||[];
        const free=all.filter(q=>!taken.has(q._id));
        const pool=free.length?free:all;
        if(pool.length){
          const pick=pool[Math.floor(Math.random()*pool.length)];
          picked.push(pick);
          used.add(pick._id);
        }
      });
      const need=Math.max(0,10-picked.length);
      let rest=shuffle(B.filter(q=>!used.has(q._id)&&!taken.has(q._id))).slice(0,need);
      if(rest.length<need)rest=rest.concat(shuffle(B.filter(q=>!used.has(q._id)&&taken.has(q._id))).slice(0,need-rest.length));
      return createSessionFromIds(catId,shuffle(picked.concat(rest)).map(q=>q._id));
    }
    const pool=byCat[catId]||B;
    const taken=takenBy(['mix']);
    const free=shuffle(pool.filter(q=>!taken.has(q._id)));
    const chosen=free.concat(shuffle(pool.filter(q=>taken.has(q._id)))).slice(0,10).map(q=>q._id);
    return createSessionFromIds(catId,chosen);
  };

  const getHydratedQuestions=(catId,sess)=>{
    if(!sess)return[];
    return sess.qIds.map((id,i)=>{
      const raw=idMap.get(id);
      if(!raw)return null;
      const ord=sess.optOrders[i]||[0,1,2,3];
      const opts=ord.map(oi=>raw.o[oi]);
      const corrText=raw.o[raw.a];
      const corrIdx=ord.indexOf(raw.a);
      return{...raw,opts,corrIdx,corrText};
    }).filter(Boolean);
  };

  const buildShareUrl=catId=>{
    const sess=sessions[catId];
    const u=new URL(location.href);
    u.search='';
    u.hash='';
    u.searchParams.set('cat',catId);
    if(sess&&sess.qIds.length)u.searchParams.set('set',sess.qIds.join('-'));
    return u.toString();
  };

  const buildQuizHomeUrl=()=>{
    const u=new URL(location.href);
    u.search='';
    u.hash='';
    return u.toString();
  };

  const itemEl=catId=>catsEl.querySelector(`.qz-item[data-cat="${catId}"]`);
  const fbHTML=catId=>{
    const f=feedback[catId];
    if(!f||!f.msg)return '';
    return `<span class="qz-feedback">${esc(f.msg)}</span>${f.copyUrl?`<input type="text" class="qz-copy-input" readonly value="${esc(f.copyUrl)}" aria-label="分享連結">`:''}`;
  };

  const showInlineFeedback=(catId,msg,copyUrl)=>{
    feedback[catId]={msg,copyUrl:copyUrl||''};
    const el=itemEl(catId);
    if(!el)return;
    el.querySelectorAll('.qz-feedback-row').forEach(row=>{row.innerHTML=fbHTML(catId);});
  };

  const copyTextSafe=async text=>{
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        await navigator.clipboard.writeText(text);
        return true;
      }
    }catch{}
    try{
      const ta=document.createElement('textarea');
      ta.value=text;
      ta.setAttribute('readonly','');
      ta.style.position='fixed';
      ta.style.opacity='0';
      document.body.appendChild(ta);
      ta.select();
      const ok=document.execCommand('copy');
      ta.remove();
      return Boolean(ok);
    }catch{
      return false;
    }
  };

  const triggerDownload=(blob,filename)=>{
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download=filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
  };

  /* ===== Canvas 文字換行與高解析 JPG 產生器 ===== */
  const SANS_FONT='"PingFang TC","Noto Sans TC","Heiti TC",sans-serif';
  const SERIF_FONT='"Songti TC","Noto Serif TC","Source Han Serif TC",serif';
  const NO_START=new Set(['，','。','、','：','；','！','？','）','」','』','》','〉','】','．']);

  const wrapCJK=(ctx,text,maxWidth)=>{
    const lines=[];
    const paras=String(text||'').split('\n');
    for(const para of paras){
      if(!para){lines.push('');continue;}
      let cur='';
      for(const ch of Array.from(para)){
        const next=cur+ch;
        if(cur&&ctx.measureText(next).width>maxWidth){
          if(NO_START.has(ch)&&ctx.measureText(next).width<=maxWidth+24){
            lines.push(next);
            cur='';
            continue;
          }
          lines.push(cur);
          cur=ch;
        }else{
          cur=next;
        }
      }
      if(cur)lines.push(cur);
    }
    return lines;
  };

  const drawRoundRect=(ctx,x,y,w,h,r)=>{
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.lineTo(x+w-r,y);
    ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r);
    ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    ctx.lineTo(x+r,y+h);
    ctx.quadraticCurveTo(x,y+h,x,y+h-r);
    ctx.lineTo(x,y+r);
    ctx.quadraticCurveTo(x,y,x+r,y);
    ctx.closePath();
  };

  const canvasToJpegBlob=canvas=>new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>{
      if(blob)resolve(blob);
      else reject(new Error('JPG 產生失敗'));
    },'image/jpeg',0.95);
  });

  const renderResultBlob=async catId=>{
    const meta=metaMap[catId];
    const sess=sessions[catId];
    const qs=getHydratedQuestions(catId,sess);
    const theme=THEME_HEX[catId]||THEME_HEX.mix;
    const right=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;
    const pct=Math.round((right/qs.length)*100);
    const shareUrl=buildShareUrl(catId);

    const W=1080;
    const PAD=48;
    const CARD_W=W-PAD*2;
    const INNER_W=CARD_W-56;
    const mCanvas=document.createElement('canvas');
    const mCtx=mCanvas.getContext('2d');

    const blocks=qs.map((q,i)=>{
      const ok=sess.ans[i]===q.corrIdx;
      const picked=q.opts[sess.ans[i]]||'未作答';
      const catTag=metaMap[q.c]?metaMap[q.c].name:meta.name;
      mCtx.font=`700 26px ${SERIF_FONT}`;
      const qLines=wrapCJK(mCtx,q.q,INNER_W);
      mCtx.font=`500 20px ${SANS_FONT}`;
      const ansText=ok
        ?`你的選擇與正解：${q.corrText}`
        :`你的選擇：${picked}　｜　正確答案：${q.corrText}`;
      const ansLines=wrapCJK(mCtx,ansText,INNER_W);
      mCtx.font=`400 20px ${SANS_FONT}`;
      const whyLines=wrapCJK(mCtx,q.why,INNER_W);
      const refNames=(q.links||[]).map(l=>l[0]).join('、');
      mCtx.font=`600 17px ${SANS_FONT}`;
      const refLines=refNames?wrapCJK(mCtx,`參考資料：${refNames}`,INNER_W):[];

      const h=24+30+12+qLines.length*36+12+ansLines.length*28+10+whyLines.length*30+(refLines.length?10+refLines.length*24:0)+24;
      return{q,i,ok,catTag,qLines,ansLines,whyLines,refLines,h};
    });

    const HERO_H=230;
    const CARDS_H=blocks.reduce((s,b)=>s+b.h+18,0);
    const FOOT_H=92;
    const H=HERO_H+28+CARDS_H+FOOT_H;

    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const ctx=canvas.getContext('2d');

    // 背景
    ctx.fillStyle=theme.bg;
    ctx.fillRect(0,0,W,H);

    // 頁首色塊
    ctx.fillStyle=theme.th;
    ctx.fillRect(0,0,W,HERO_H);

    ctx.fillStyle='rgba(254,254,254,.84)';
    ctx.font=`700 20px ${SANS_FONT}`;
    ctx.fillText('台灣蠻野心足生態協會 ・ 議題猜猜看',PAD,56);

    ctx.fillStyle='#fefefe';
    ctx.font=`900 44px ${SERIF_FONT}`;
    ctx.fillText(`${meta.name} 測驗結果`,PAD,116);

    ctx.font=`900 54px ${SERIF_FONT}`;
    ctx.fillText(`${right} / ${qs.length} 題（${pct} 分）`,PAD,184);

    // 10 題卡片與完整解說
    let cy=HERO_H+28;
    blocks.forEach(b=>{
      drawRoundRect(ctx,PAD,cy,CARD_W,b.h,16);
      ctx.fillStyle=b.ok?'#fefefe':theme.bg;
      ctx.fill();
      ctx.lineWidth=2;
      ctx.strokeStyle=b.ok?'#dfd3c4':theme.th;
      ctx.stroke();

      let y=cy+24;
      const x=PAD+28;

      // 狀態標籤
      const markTxt=b.ok?'✓ 答對':'✕ 未答對';
      ctx.font=`700 18px ${SANS_FONT}`;
      const mw=ctx.measureText(markTxt).width+22;
      drawRoundRect(ctx,x,y,mw,30,8);
      ctx.fillStyle=b.ok?theme.thp:theme.th;
      ctx.fill();
      ctx.fillStyle=b.ok?'#572e10':'#fefefe';
      ctx.fillText(markTxt,x+11,y+21);

      ctx.fillStyle=theme.th;
      ctx.font=`700 18px ${SANS_FONT}`;
      ctx.fillText(`第 ${b.i+1} 題 ・ ${b.catTag}`,x+mw+12,y+21);
      y+=42;

      // 題幹
      ctx.fillStyle='#3b2210';
      ctx.font=`700 26px ${SERIF_FONT}`;
      b.qLines.forEach(line=>{
        ctx.fillText(line,x,y+24);
        y+=36;
      });
      y+=12;

      // 選擇與正解
      ctx.fillStyle=b.ok?theme.th:'#572e10';
      ctx.font=`700 20px ${SANS_FONT}`;
      b.ansLines.forEach(line=>{
        ctx.fillText(line,x,y+19);
        y+=28;
      });
      y+=10;

      // 完整解說
      ctx.fillStyle='#4a3423';
      ctx.font=`400 20px ${SANS_FONT}`;
      b.whyLines.forEach(line=>{
        ctx.fillText(line,x,y+19);
        y+=30;
      });

      if(b.refLines.length){
        y+=10;
        ctx.fillStyle=theme.th;
        ctx.font=`600 17px ${SANS_FONT}`;
        b.refLines.forEach(line=>{
          ctx.fillText(line,x,y+16);
          y+=24;
        });
      }

      cy+=b.h+18;
    });

    ctx.fillStyle='#8c7666';
    ctx.font=`500 18px ${SANS_FONT}`;
    ctx.fillText('題庫資料整理自台灣蠻野心足生態協會新聞稿、議題專案與月報',PAD,H-36);

    return canvasToJpegBlob(canvas);
  };

  // 文字最多 n 行，超出以「…」收尾
  const clampLines=(ctx,text,maxW,n)=>{
    const ls=wrapCJK(ctx,text,maxW);
    if(ls.length<=n)return ls;
    const out=ls.slice(0,n);
    let last=Array.from(out[n-1]);
    while(last.length&&ctx.measureText(last.join('')+'…').width>maxW)last.pop();
    out[n-1]=last.join('')+'…';
    return out;
  };

  // 白色無字 Logo，給分享圖右上角用
  let logoImgP=null;
  const loadLogo=()=>logoImgP||(logoImgP=new Promise(res=>{
    const im=new Image();
    im.onload=()=>res(im);
    im.onerror=()=>res(null);
    im.src=new URL('img/logo/logo-white.png',location.href).href;
  }));

  /* 分享用結果圖：手機直式 9:16，題目 2×5 排列，左上角圓圈標對錯，不公布答案與網址 */
  const renderShareCardBlob=async catId=>{
    const meta=metaMap[catId];
    const sess=sessions[catId];
    const qs=getHydratedQuestions(catId,sess);
    const theme=THEME_HEX[catId]||THEME_HEX.mix;
    const right=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;
    const comment=right>=9?'環境現場與法政脈絡都很熟練':right>=7?'對台灣環境議題有紮實認識':right>=4?'已掌握議題的核心輪廓':'一起來認識更多環境現場';
    const logo=await loadLogo();

    const W=1080,H=1920,PAD=64,HERO=430;
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const ctx=canvas.getContext('2d');

    ctx.fillStyle=theme.bg;
    ctx.fillRect(0,0,W,H);
    ctx.fillStyle=theme.th;
    ctx.fillRect(0,0,W,HERO);

    const LG=250;
    if(logo)ctx.drawImage(logo,W-PAD-LG,(HERO-LG)/2,LG,LG);

    ctx.fillStyle='rgba(254,254,254,.84)';
    ctx.font=`700 26px ${SANS_FONT}`;
    ctx.fillText('台灣蠻野心足生態協會 ・ 議題猜猜看',PAD,108);

    ctx.fillStyle='#fefefe';
    ctx.font=`900 58px ${SERIF_FONT}`;
    ctx.fillText(meta.name,PAD,200);

    ctx.font=`900 112px ${SERIF_FONT}`;
    ctx.fillText(String(right),PAD,336);
    const sw=ctx.measureText(String(right)).width;
    ctx.font=`700 38px ${SANS_FONT}`;
    ctx.fillText(`/ ${qs.length} 題`,PAD+sw+14,336);

    ctx.fillStyle='rgba(254,254,254,.9)';
    ctx.font=`500 27px ${SANS_FONT}`;
    ctx.fillText(comment,PAD,390);

    // 題目框格 2 欄 × 5 列，只放題目關鍵詞
    const gap=24,colW=(W-PAD*2-gap)/2,top=HERO+56,rowH=222,IP=26,CR=22;
    qs.forEach((q,i)=>{
      const ok=sess.ans[i]===q.corrIdx;
      const x=PAD+(i%2)*(colW+gap);
      const y=top+Math.floor(i/2)*(rowH+gap);
      drawRoundRect(ctx,x,y,colW,rowH,18);
      ctx.fillStyle=ok?'#fefefe':tint(theme.thp,.24);
      ctx.fill();
      ctx.lineWidth=2;
      ctx.strokeStyle=ok?tint(theme.thp,.6):theme.th;
      ctx.stroke();

      const ccx=x+IP+CR,ccy=y+IP+CR;
      ctx.beginPath();
      ctx.arc(ccx,ccy,CR,0,Math.PI*2);
      ctx.fillStyle=ok?theme.thp:theme.th;
      ctx.fill();
      ctx.fillStyle=ok?theme.th:'#fefefe';
      ctx.font=`900 24px ${SANS_FONT}`;
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      ctx.fillText(ok?'✓':'✕',ccx,ccy+1);

      const tag=catId==='mix'&&metaMap[q.c]?`第 ${i+1} 題 ・ ${metaMap[q.c].name}`:`第 ${i+1} 題`;
      ctx.textAlign='left';
      ctx.fillStyle=theme.th;
      ctx.font=`700 21px ${SANS_FONT}`;
      ctx.fillText(tag,x+IP+CR*2+14,ccy+1);
      ctx.textBaseline='alphabetic';

      ctx.fillStyle='#3b2210';
      ctx.font=`900 36px ${SERIF_FONT}`;
      const kw=q.k||q.q;
      const kl=clampLines(ctx,kw,colW-IP*2,2);
      const ky=y+IP+CR*2+(rowH-IP*2-CR*2)/2+(kl.length===1?14:-8);
      kl.forEach((line,k)=>ctx.fillText(line,x+IP,ky+k*48));
    });

    // 頁尾兩行置中，固定在框格下方的空間
    const fy=1786;
    ctx.textAlign="center";
    ctx.fillStyle=theme.th;
    ctx.font=`900 40px ${SERIF_FONT}`;
    ctx.fillText('來挑戰同一組題目吧！',W/2,fy);
    ctx.fillStyle='#8c7666';
    ctx.font=`500 24px ${SANS_FONT}`;
    ctx.fillText('題庫整理自台灣蠻野心足生態協會新聞稿、議題專案與月報',W/2,fy+52);

    ctx.textAlign='left';
    return canvasToJpegBlob(canvas);
  };

  /* ===== 全題組完成判定與七大議題雷達：各議題只算自己的 10 題，綜合題另計 bonus ===== */
  const isAllDone=()=>M.every(m=>sessions[m.id]&&sessions[m.id].done);
  const countRight=catId=>{
    const sess=sessions[catId];
    const qs=getHydratedQuestions(catId,sess);
    return{right:qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length,total:qs.length||10};
  };

  const computeCompletionStats=()=>{
    const mix=countRight('mix');
    const issueStats=ISSUES.map(cid=>{
      const meta=metaMap[cid];
      const r=countRight(cid);
      return{
        cid,
        name:meta.name,
        short:SHORT[cid],
        badge:meta.badge||meta.name,
        right:r.right,
        total:r.total,
        ratio:r.total?r.right/r.total:0,
        hex:(THEME_HEX[cid]||THEME_HEX.mix).th,
        thp:(THEME_HEX[cid]||THEME_HEX.mix).thp
      };
    });

    const best=Math.max(...issueStats.map(s=>s.right));
    const winners=issueStats.filter(s=>s.right===best);
    const top=winners[0];

    // 只給一個稱號；並列時改用總稱，並列的議題用單字圓圈標示
    let titleLine=top.badge;
    if(winners.length===ISSUES.length)titleLine='全領域環境守護者';
    else if(winners.length===2)titleLine=winners.map(w=>w.badge).join('・');
    else if(winners.length>2)titleLine='多領域環境守護者';
    if(winners.length===2&&titleLine.length>14)titleLine='多領域環境守護者';

    const issueRight=issueStats.reduce((s,x)=>s+x.right,0);
    const issueTotal=issueStats.reduce((s,x)=>s+x.total,0);
    return{issueStats,winners,titleLine,issueRight,issueTotal,mixRight:mix.right,mixTotal:mix.total};
  };

  const radarPt=(cx,cy,R,n)=>(i,ratio)=>{
    const a=-Math.PI/2+(2*Math.PI*i)/n;
    return[cx+R*ratio*Math.cos(a),cy+R*ratio*Math.sin(a)];
  };

  const renderRadarSVG=stats=>{
    const svg=document.getElementById('qzRadarSvg');
    if(!svg)return;
    const cx=220,cy=205,R=125,n=stats.issueStats.length;
    const pt=radarPt(cx,cy,R,n);

    const rings=[0.2,0.4,0.6,0.8,1].map(r=>{
      const pts=stats.issueStats.map((_,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="${r===1?'#fbf6f0':'none'}" stroke="#dfd1bf" stroke-width="${r===1?1.5:1}"/>`;
    }).reverse().join('');

    const axes=stats.issueStats.map((_,i)=>{
      const [x,y]=pt(i,1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#dfd1bf" stroke-width="1"/>`;
    }).join('');

    const val=s=>Math.max(0.04,s.ratio);
    const polyPts=stats.issueStats.map((s,i)=>pt(i,val(s)).map(v=>v.toFixed(1)).join(',')).join(' ');

    const dots=stats.issueStats.map((s,i)=>{
      const [x,y]=pt(i,val(s));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${s.hex}" stroke="#fefefe" stroke-width="1.6"/>`;
    }).join('');

    // 議題單字放進最淺議題色圓圈，旁邊標正確率
    const labels=stats.issueStats.map((s,i)=>{
      const [x,y]=pt(i,1+32/R);
      const right=x>=cx-1;
      const px=right?x+21:x-21;
      // 用同一字型實測字形邊界，把字的正中心放在圓心
      measureCtx.font=`900 17px ${SERIF_FONT}`;
      const [dx,dy]=inkOffset(measureCtx,s.short);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${tint(s.thp,.1)}" stroke="${s.thp}" stroke-width="1.5"/>
        <text x="${(x+dx).toFixed(2)}" y="${(y+dy).toFixed(2)}" text-anchor="middle" font-family='${SERIF_FONT}' font-size="17" font-weight="900" fill="${s.hex}">${esc(s.short)}</text>
        <text x="${px.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${right?'start':'end'}" dominant-baseline="central" font-size="14" font-weight="700" fill="${s.hex}">${Math.round(s.ratio*100)}%</text>`;
    }).join('');

    svg.setAttribute('viewBox','0 0 440 400');
    svg.innerHTML=`${rings}${axes}
      <polygon points="${polyPts}" fill="rgba(162,103,54,.22)" stroke="#a26736" stroke-width="2.5" stroke-linejoin="round"/>
      ${dots}${labels}`;
  };

  const NICK_KEY='wild_quiz_nick_v1';
  const getNick=()=>{
    const el=document.getElementById('qzNick');
    return (el?el.value:'').trim().slice(0,16);
  };

  // 彩色無字 Logo，給證書當淡色浮水印
  let logoColorP=null;
  const loadLogoColor=()=>logoColorP||(logoColorP=new Promise(res=>{
    const im=new Image();
    im.onload=()=>res(im);
    im.onerror=()=>res(null);
    im.src=new URL('img/logo/logo-color.png',location.href).href;
  }));

  // 字形墨跡的中心點相對於「置中錨點＋字母基線」的位移，讓字落在圓圈正中央
  const inkOffset=(ctx,text)=>{
    ctx.textAlign='center';
    ctx.textBaseline='alphabetic';
    const m=ctx.measureText(text);
    const a=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent;
    const l=m.actualBoundingBoxLeft,r=m.actualBoundingBoxRight;
    return [(l-r)/2,(a||d)?(a-d)/2:ctx.measureText('M').width*.37];
  };
  const fillTextMid=(ctx,text,x,y)=>{
    const [dx,dy]=inkOffset(ctx,text);
    ctx.fillText(text,x+dx,y+dy);
  };
  const measureCtx=document.createElement('canvas').getContext('2d');

  // 總答對率（滿分 110%）＝七大議題答對率（70 題為分母，滿分 100%）＋綜合題 bonus 每答對一題加 1%（最多 +10%）
  const pctOf=(r,t)=>t?Math.round(r/t*100):0;
  const totalPct=s=>Math.round((s.issueTotal?s.issueRight/s.issueTotal*100:0)+s.mixRight);
  const scoreParts=s=>[`七大議題答對 ${s.issueRight}/${s.issueTotal}題（${pctOf(s.issueRight,s.issueTotal)}%）`,`綜合題 bonus ${s.mixRight}/${s.mixTotal}題（+${s.mixRight}%）`];

  const renderCertificateBlob=async stats=>{
    const nick=getNick();
    // 上部區塊：左頭銜（每個最高分議題一行，前面放單字圓圈）、中頒給暱稱、右總答對率
    const ws=stats.winners;
    const TR=ws.length>4?50:62;
    const bandTop=290,bandH=Math.max(ws.length*TR,150);
    // 雷達圖（含單字圓圈）放在上部區塊與答對題數區塊的正中間
    const RG=70,rz=radarPt(0,0,175,stats.issueStats.length),rys=stats.issueStats.map((_,i)=>rz(i,1+50/175)[1]);
    const RTOP=-Math.min(...rys)+28,RBOT=Math.max(...rys)+28;
    const RCY=bandTop+bandH+RG+RTOP;
    const GY=RCY+RBOT+RG;
    const W=1080,H=GY+460;
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const ctx=canvas.getContext('2d');
    const INK='#572e10',ACC='#a26736';

    // 暖紙背景與雙線外框
    ctx.fillStyle='#f8f1e9';
    ctx.fillRect(0,0,W,H);
    drawRoundRect(ctx,28,28,W-56,H-56,22);
    ctx.fillStyle='#fefefe';
    ctx.fill();
    ctx.lineWidth=4;
    ctx.strokeStyle=ACC;
    ctx.stroke();
    drawRoundRect(ctx,42,42,W-84,H-84,16);
    ctx.lineWidth=1.5;
    ctx.strokeStyle='#e8dccd';
    ctx.stroke();

    // 大型淡色 Logo 浮水印，偏右上、部分出框
    const logo=await loadLogoColor();
    if(logo&&logo.naturalWidth){
      const lw=560,lh=lw*logo.naturalHeight/logo.naturalWidth;
      ctx.save();
      drawRoundRect(ctx,42,42,W-84,H-84,16);
      ctx.clip();
      ctx.globalAlpha=.07;
      ctx.drawImage(logo,W-lw+90,10,lw,lh);
      ctx.restore();
    }

    ctx.textAlign='center';
    ctx.textBaseline='alphabetic';

    // 抬頭：協會名稱（字距拉開）、證書名稱、細線中間菱形
    ctx.fillStyle=ACC;
    ctx.font=`700 22px ${SANS_FONT}`;
    if('letterSpacing' in ctx)ctx.letterSpacing='8px';
    ctx.fillText('台灣蠻野心足生態協會',W/2+4,128);
    if('letterSpacing' in ctx)ctx.letterSpacing='0px';

    ctx.fillStyle=INK;
    ctx.font=`900 52px ${SERIF_FONT}`;
    ctx.fillText('全題組議題完賽證書',W/2,208);

    ctx.strokeStyle=ACC;
    ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(W/2-150,250);ctx.lineTo(W/2-14,250);ctx.moveTo(W/2+14,250);ctx.lineTo(W/2+150,250);ctx.stroke();
    ctx.save();ctx.translate(W/2,250);ctx.rotate(Math.PI/4);ctx.fillStyle=ACC;ctx.fillRect(-5,-5,10,10);ctx.restore();

    const bandMid=bandTop+bandH/2;

    // 左：頭銜，靠左；圓圈與該行文字水平置中對齊
    const LX=120,CR=ws.length>4?18:21,TF=ws.length>4?28:34;
    const rowsTop=bandMid-ws.length*TR/2;
    let leftEnd=LX;
    ws.forEach((w,i)=>{
      const ym=rowsTop+i*TR+TR/2;
      ctx.beginPath();ctx.arc(LX+CR,ym,CR,0,Math.PI*2);
      ctx.fillStyle=tint(w.thp,.1);ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle=w.thp;ctx.stroke();
      ctx.fillStyle=w.hex;
      ctx.font=`900 ${Math.round(CR*1.05)}px ${SERIF_FONT}`;
      fillTextMid(ctx,w.short,LX+CR,ym);
      ctx.fillStyle=INK;
      ctx.font=`900 ${TF}px ${SERIF_FONT}`;
      const [,dy]=inkOffset(ctx,w.badge);
      ctx.textAlign='left';
      ctx.fillText(w.badge,LX+CR*2+14,ym+dy);
      leftEnd=Math.max(leftEnd,LX+CR*2+14+ctx.measureText(w.badge).width);
    });

    // 右：總答對率。標籤與數字靠左對齊；% 縮放到和數字同高、上下緣對齊
    const RX=W-120,PF=78;
    ctx.textAlign='left';
    ctx.font=`900 ${PF}px ${SERIF_FONT}`;
    const numTxt=String(totalPct(stats));
    const nm=ctx.measureText(numTxt),numW=nm.width;
    const pm0=ctx.measureText('%');
    const pScale=(nm.actualBoundingBoxAscent+nm.actualBoundingBoxDescent)/((pm0.actualBoundingBoxAscent+pm0.actualBoundingBoxDescent)||1);
    const pF=PF*pScale;
    ctx.font=`900 ${pF}px ${SERIF_FONT}`;
    const pm=ctx.measureText('%');
    const blockW=numW+4+pm.width;
    const BX=RX-blockW,numY=bandMid+44;
    ctx.fillStyle=ACC;
    ctx.font=`700 20px ${SANS_FONT}`;
    ctx.textAlign='center';
    ctx.fillText('總答對率',BX+blockW/2,bandMid-34);
    ctx.textAlign='left';
    ctx.fillStyle=INK;
    ctx.font=`900 ${PF}px ${SERIF_FONT}`;
    ctx.fillText(numTxt,BX,numY);
    ctx.font=`900 ${pF}px ${SERIF_FONT}`;
    ctx.fillText('%',BX+numW+4,numY+nm.actualBoundingBoxDescent-pm.actualBoundingBoxDescent);
    const rightStart=BX;

    // 中：頒給與暱稱，對齊頁面中線
    if(nick){
      ctx.textAlign='center';
      ctx.fillStyle=ACC;
      ctx.font=`700 20px ${SANS_FONT}`;
      ctx.fillText('頒給',W/2,bandMid-34);
      const maxW=2*Math.min(W/2-leftEnd-30,rightStart-W/2-30);
      let nf=54;
      ctx.font=`900 ${nf}px ${SERIF_FONT}`;
      while(nf>22&&ctx.measureText(nick).width>maxW){nf-=2;ctx.font=`900 ${nf}px ${SERIF_FONT}`;}
      ctx.fillStyle=INK;
      ctx.fillText(nick,W/2,bandMid+32);
    }
    ctx.textAlign='center';

    // 七大議題雷達圖
    const cx=W/2,cy=RCY,R=175,n=stats.issueStats.length;
    const pt=radarPt(cx,cy,R,n);

    [1,0.8,0.6,0.4,0.2].forEach(r=>{
      ctx.beginPath();
      stats.issueStats.forEach((_,i)=>{
        const [x,y]=pt(i,r);
        if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      });
      ctx.closePath();
      if(r===1){ctx.fillStyle='#fbf6f0';ctx.fill();}
      ctx.lineWidth=r===1?2:1.2;
      ctx.strokeStyle='#dfd1bf';
      ctx.stroke();
    });

    stats.issueStats.forEach((_,i)=>{
      const [x,y]=pt(i,1);
      ctx.beginPath();
      ctx.moveTo(cx,cy);
      ctx.lineTo(x,y);
      ctx.lineWidth=1.2;
      ctx.strokeStyle='#dfd1bf';
      ctx.stroke();
    });

    const val=s=>Math.max(0.04,s.ratio);
    ctx.beginPath();
    stats.issueStats.forEach((s,i)=>{
      const [x,y]=pt(i,val(s));
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    });
    ctx.closePath();
    ctx.fillStyle='rgba(162,103,54,.22)';
    ctx.fill();
    ctx.lineWidth=3.5;
    ctx.strokeStyle='#a26736';
    ctx.stroke();

    stats.issueStats.forEach((s,i)=>{
      const [x,y]=pt(i,val(s));
      ctx.beginPath();
      ctx.arc(x,y,7,0,Math.PI*2);
      ctx.fillStyle=s.hex;
      ctx.fill();
      ctx.lineWidth=2.5;
      ctx.strokeStyle='#fefefe';
      ctx.stroke();
    });

    // 議題單字放進最淺議題色圓圈，旁邊標正確率
    ctx.textBaseline='middle';
    stats.issueStats.forEach((s,i)=>{
      const [x,y]=pt(i,1+50/R);
      ctx.beginPath();
      ctx.arc(x,y,28,0,Math.PI*2);
      ctx.fillStyle=tint(s.thp,.1);
      ctx.fill();
      ctx.lineWidth=2.5;
      ctx.strokeStyle=s.thp;
      ctx.stroke();
      ctx.fillStyle=s.hex;
      ctx.textAlign='center';
      ctx.font=`900 29px ${SERIF_FONT}`;
      fillTextMid(ctx,s.short,x,y);
      ctx.textBaseline="middle";
      const right=x>=cx-1;
      ctx.textAlign=right?'left':'right';
      ctx.font=`700 24px ${SANS_FONT}`;
      ctx.fillText(`${Math.round(s.ratio*100)}%`,right?x+36:x-36,y+1);
    });

    // 分項成績：整圈外框用次淺議題色，數字膠囊為最淺議題色底＋深色議題色字，議題名稱蠻野深色
    ctx.textAlign='left';
    const gx=84,gy=GY,colW=(W-168-20)/2,rowH=52,gap=14,pw=108;
    const cells=[
      ...stats.issueStats.map(s=>({label:s.name,val:`${s.right}/${s.total}`,th:s.hex,thp:s.thp})),
      {label:'綜合題 bonus',val:`${stats.mixRight}/${stats.mixTotal}`,th:THEME_HEX.mix.th,thp:THEME_HEX.mix.thp}
    ];
    cells.forEach((cell,idx)=>{
      const col=idx%2;
      const row=Math.floor(idx/2);
      const x=gx+col*(colW+20);
      const y=gy+row*(rowH+gap);
      drawRoundRect(ctx,x,y,colW,rowH,rowH/2);
      ctx.fillStyle="#fefefe";
      ctx.fill();
      drawRoundRect(ctx,x,y,pw,rowH,rowH/2);
      ctx.fillStyle=tint(cell.thp,.1);
      ctx.fill();
      drawRoundRect(ctx,x,y,colW,rowH,rowH/2);
      ctx.lineWidth=2;
      ctx.strokeStyle=cell.thp;
      ctx.stroke();

      ctx.fillStyle=cell.th;
      ctx.textAlign='center';
      ctx.font=`800 23px ${SANS_FONT}`;
      ctx.fillText(cell.val,x+pw/2,y+rowH/2+1);

      ctx.fillStyle=INK;
      ctx.textAlign='left';
      ctx.font=`700 22px ${SANS_FONT}`;
      ctx.fillText(cell.label,x+pw+16,y+rowH/2+1);
    });
    ctx.textBaseline='alphabetic';

    // 答對題數與日期：一行放不下時，從「綜合題 bonus」換行
    const d=new Date();
    const dateStr=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
    ctx.textAlign='center';
    ctx.fillStyle=ACC;
    ctx.font=`500 20px ${SANS_FONT}`;
    const [sl1,sl2]=scoreParts(stats);
    let ty=gy+320;
    if(ctx.measureText(sl1+sl2).width<=W-168)ctx.fillText(sl1+sl2,W/2,ty);
    else{ctx.fillText(sl1,W/2,ty);ty+=32;ctx.fillText(sl2,W/2,ty);}

    ctx.fillStyle='#8c7666';
    ctx.font=`500 18px ${SANS_FONT}`;
    ctx.fillText(`完賽日期：${dateStr}`,W/2,ty+38);
    ctx.textAlign='left';

    return canvasToJpegBlob(canvas);
  };

  const updateCompletionBlock=()=>{
    const compEl=document.getElementById('qzComplete');
    if(!compEl)return;
    if(!isAllDone()){
      compEl.hidden=true;
      return;
    }
    const stats=computeCompletionStats();
    const titleEl=document.getElementById('qzCompTitle');
    const subEl=document.getElementById('qzCompSub');
    const totalEl=document.getElementById('qzCompTotal');
    const listEl=document.getElementById('qzCompList');

    // 頭銜：每個最高分議題一行，前面放該議題的單字圓圈
    if(titleEl)titleEl.innerHTML=stats.winners.map(w=>
      `<span class="qz-tline"><i style="--th:${w.hex};--thp:${w.thp};--tt:${tint(w.thp,.1)}" title="${esc(w.name)}">${esc(w.short)}</i>${esc(w.badge)}</span>`
    ).join('');
    // 與頭銜同一個區塊的右側：總答對率
    if(subEl){
      subEl.innerHTML=`<span>總答對率</span><b>${totalPct(stats)}<i>%</i></b>`;
      // % 縮放到和數字同高，下緣對齊數字底部（依字形實際邊界）
      const fitPct=()=>{
        const b=subEl.querySelector('b'),p=b&&b.querySelector('i');
        if(!p)return;
        const cs=getComputedStyle(b),px=parseFloat(cs.fontSize);
        measureCtx.font=`${cs.fontWeight} ${px}px ${cs.fontFamily}`;
        const n=measureCtx.measureText(String(totalPct(stats))),q=measureCtx.measureText('%');
        const nh=n.actualBoundingBoxAscent+n.actualBoundingBoxDescent,qh=q.actualBoundingBoxAscent+q.actualBoundingBoxDescent;
        if(!nh||!qh)return;
        const s=nh/qh;
        p.style.fontSize=(px*s)+'px';
        p.style.top=(n.actualBoundingBoxDescent-q.actualBoundingBoxDescent*s)+'px';
      };
      fitPct();
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitPct);
    }
    if(totalEl)totalEl.innerHTML=scoreParts(stats).map(t=>`<span>${t}</span>`).join("");
    if(listEl){
      listEl.innerHTML=stats.issueStats.map(s=>
        `<li class="th-${s.cid}"><b>${s.right}/${s.total}</b><span>${esc(s.name)}</span></li>`
      ).join('')+`<li class="th-mix is-mix"><b>${stats.mixRight}/${stats.mixTotal}</b><span>綜合題 bonus</span></li>`;
    }
    renderRadarSVG(stats);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>renderRadarSVG(stats));
    compEl.hidden=false;
  };

  /* ===== 作答卡片與結果視圖 ===== */
  const renderLinks=links=>(links||[]).map(([label,href,ext])=>{
    const isExt=ext||/^https?:/.test(href);
    return `<a class="qz-ref" href="${esc(href)}"${isExt?' target="_blank" rel="noopener"':''}>${esc(label)}${isExt?' ↗':' →'}</a>`;
  }).join('');

  const buildCardHTML=(catId,qs,sess,i)=>{
    const q=qs[i];
    const catMeta=metaMap[q.c]||metaMap[catId];
    const sel=sess.ans[i];
    const keys=['A','B','C','D'];
    return `<div class="qz-qmeta">${esc(catMeta.name)} ・ 第 ${i+1} / ${qs.length} 題</div>
      <h4 class="qz-qtitle">${esc(q.q)}</h4>
      <div class="qz-opts" role="radiogroup" aria-label="第 ${i+1} 題選項">${q.opts.map((opt,oi)=>`
        <button type="button" class="qz-opt${sel===oi?' on':''}" data-oi="${oi}" role="radio" aria-checked="${sel===oi}">
          <span class="qz-opt-key">${keys[oi]||oi+1}</span>
          <span>${esc(opt)}</span>
        </button>`).join('')}
      </div>
      <div class="qz-foot">
        <div class="qz-nav">
          <button type="button" class="qz-btn" data-nav="prev"${i===0?' disabled':''}>← 上一題</button>
          <button type="button" class="qz-btn pri" data-nav="next"${sel===null?' disabled':''}>${i+1===qs.length?'送出看分數與解說 →':'下一題 →'}</button>
        </div>
      </div>`;
  };

  const updateSegs=catId=>{
    const el=itemEl(catId);
    const sess=sessions[catId];
    if(!el||!sess)return;
    const answeredMax=sess.ans.findIndex(v=>v===null);
    const limit=answeredMax<0?sess.qIds.length-1:answeredMax;
    el.querySelectorAll('.qz-seg').forEach((seg,i)=>{
      seg.classList.toggle('is-cur',i===sess.idx);
      seg.classList.toggle('is-done',sess.ans[i]!==null);
      seg.disabled=i>limit;
    });
    const metaEl=el.querySelector('.qz-step-meta');
    if(metaEl)metaEl.textContent=`第 ${sess.idx+1} / ${sess.qIds.length} 題`;
  };

  const pickOption=(catId,card,oi)=>{
    const sess=sessions[catId];
    if(!sess)return;
    sess.ans[sess.idx]=oi;
    saveSessions();
    card.querySelectorAll('.qz-opt').forEach((b,k)=>{
      const isOn=k===oi;
      b.classList.toggle('on',isOn);
      b.setAttribute('aria-checked',String(isOn));
    });
    const nextBtn=card.querySelector('[data-nav="next"]');
    if(nextBtn)nextBtn.disabled=false;
    updateSegs(catId);
  };

  const goTo=(catId,newIdx,dir)=>{
    const sess=sessions[catId];
    if(!sess)return;
    const qs=getHydratedQuestions(catId,sess);
    const el=itemEl(catId);
    const vp=el&&el.querySelector('.qz-viewport');
    const oldCard=vp&&vp.querySelector('.qz-card:not(.is-out)');
    sess.idx=newIdx;
    saveSessions();
    updateSegs(catId);
    if(!vp||!oldCard){renderItem(catId);return;}

    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    vp.querySelectorAll('.qz-card.is-out').forEach(c=>c.remove());

    if(reduced){
      oldCard.innerHTML=buildCardHTML(catId,qs,sess,newIdx);
      return;
    }

    oldCard.classList.add('is-out',dir>=0?'anim-next-out':'anim-prev-out');
    const newCard=document.createElement('div');
    newCard.className=`qz-card ${dir>=0?'anim-next-in':'anim-prev-in'}`;
    newCard.innerHTML=buildCardHTML(catId,qs,sess,newIdx);
    vp.appendChild(newCard);

    const cleanup=()=>{
      if(oldCard.parentNode)oldCard.remove();
      newCard.classList.remove('anim-next-in','anim-prev-in');
    };
    oldCard.addEventListener('animationend',cleanup,{once:true});
    setTimeout(cleanup,340);
  };

  const finishQuiz=catId=>{
    if(!sessions[catId])return;
    sessions[catId].done=true;
    saveSessions();
    renderItem(catId);
    updateCompletionBlock();
  };

  const handleShareSet=async catId=>{
    const meta=metaMap[catId];
    const url=buildShareUrl(catId);
    const shareText=`我在台灣蠻野心足生態協會「議題猜猜看」挑戰【${meta.name}】，用這個連結挑戰同一組 10 題！`;
    if(navigator.share){
      try{
        await navigator.share({title:`議題猜猜看｜${meta.name}`,text:shareText,url});
        showInlineFeedback(catId,'已分享 ✓','');
        return;
      }catch(err){
        if(err&&err.name==='AbortError')return;
      }
    }
    const copied=await copyTextSafe(url);
    showInlineFeedback(catId,copied?'已複製連結 ✓':'連結：',copied?'':url);
  };

  const handleDownloadResult=async catId=>{
    const meta=metaMap[catId];
    showInlineFeedback(catId,'正在產生結果圖檔…','');
    try{
      const blob=await renderResultBlob(catId);
      triggerDownload(blob,`議題猜猜看-${meta.name}-結果.jpg`);
      showInlineFeedback(catId,'已下載作答結果與解說 JPG ✓','');
    }catch{
      showInlineFeedback(catId,'抱歉，瀏覽器目前無法產生圖片。','');
    }
  };

  const handleShareResult=async catId=>{
    const meta=metaMap[catId];
    const {right,total}=countRight(catId);
    const shareUrl=buildShareUrl(catId);
    const shareText=`我在台灣蠻野心足生態協會「議題猜猜看」完成【${meta.name}】，答對 ${right} / ${total} 題！\n挑戰同一組題目：${shareUrl}`;

    showInlineFeedback(catId,'產生圖片中…','');
    try{
      const blob=await renderShareCardBlob(catId);
      const fname=`議題猜猜看-${meta.name}-結果.jpg`;
      const file=typeof File!=='undefined'?new File([blob],fname,{type:'image/jpeg'}):null;
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
        try{
          await navigator.share({title:`議題猜猜看｜${meta.name}`,text:shareText,files:[file]});
          showInlineFeedback(catId,'已分享 ✓','');
          return;
        }catch(err){
          if(err&&err.name==='AbortError'){showInlineFeedback(catId,'','');return;}
        }
      }
      triggerDownload(blob,fname);
      const copied=await copyTextSafe(shareText);
      showInlineFeedback(catId,copied?'已存圖並複製連結 ✓':'已存圖，連結：',copied?'':shareUrl);
    }catch{
      const copied=await copyTextSafe(shareText);
      showInlineFeedback(catId,copied?'已複製連結 ✓':'連結：',copied?'':shareUrl);
    }
  };

  const buildInlineBody=(catId,meta,sess)=>{
    const qs=getHydratedQuestions(catId,sess);
    const top=`<div class="qz-top">
      <div class="qz-badge-line">
        <span class="qz-step-meta">${sess.done?'成績與解說':`第 ${sess.idx+1} / ${qs.length} 題`}</span>
      </div>
      <div class="qz-top-acts">
        ${sess.done?'':'<button type="button" class="qz-ghost" data-act="shareSet">分享題目</button>'}
        <button type="button" class="qz-ghost" data-act="redo">換一換</button>
      </div>
    </div>
    <div class="qz-feedback-row" aria-live="polite">${sess.done?'':fbHTML(catId)}</div>`;

    if(!sess.done){
      const segs=`<div class="qz-segs" aria-label="題目進度">${qs.map((_,i)=>`<button type="button" class="qz-seg" data-seg="${i}">${i+1}</button>`).join('')}</div>`;
      return `<div class="qz-inline-body">${top}${segs}<div class="qz-viewport"><div class="qz-card">${buildCardHTML(catId,qs,sess,sess.idx)}</div></div></div>`;
    }

    const right=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;
    const comment=right>=9?'現場細節與法政脈絡都掌握得非常熟練。':right>=7?'對台灣環境現場與爭議背景已有相當紮實的認識。':right>=4?'已經掌握核心輪廓，下方解說與連結能補齊關鍵細節。':'許多環境現場確實藏在日常視野之外，每題都附有延伸閱讀。';

    return `<div class="qz-inline-body">${top}
      <div class="qz-res-head">
        <div class="qz-score-box">
          <div class="qz-score-num">${right}<small>/ ${qs.length} 題</small></div>
          <div class="qz-score-text">
            <b>${esc(meta.name)} 挑戰結果</b>
            <span>${esc(comment)}</span>
          </div>
        </div>
        <div class="qz-res-acts">
          <button type="button" class="qz-btn pri" data-act="again">再玩一次</button>
        </div>
      </div>
      <ol class="qz-sol">${qs.map((q,i)=>{
        const ok=sess.ans[i]===q.corrIdx;
        const picked=q.opts[sess.ans[i]];
        const catTag=metaMap[q.c]?metaMap[q.c].name:meta.name;
        return `<li class="qz-sol-item${ok?'':' is-wrong'}">
          <div class="qz-sol-top">
            <span class="qz-sol-mark">${ok?'✓ 答對':'✕ 未答對'}</span>
            <span>第 ${i+1} 題 ・ ${esc(catTag)}</span>
          </div>
          <h4>${esc(q.q)}</h4>
          <p class="qz-sol-ans">${ok?`你的選擇與正解：<b>${esc(q.corrText)}</b>`:`你的選擇：${esc(picked||'未作答')} ／ 正解：<b>${esc(q.corrText)}</b>`}</p>
          <p class="qz-sol-why">${esc(q.why)}</p>
          <div class="qz-refs">${renderLinks(q.links)}</div>
        </li>`;
      }).join('')}</ol>
      <div class="qz-end">
        <div class="qz-feedback-row" aria-live="polite">${fbHTML(catId)}</div>
        <button type="button" class="qz-btn" data-act="shareSet">分享題目</button>
        <button type="button" class="qz-btn pri" data-act="shareRes">分享結果 <svg class="shr" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path transform="rotate(-28 12 12)" d="M14 4l8.5 7.5L14 19v-4.6c-5.6-.2-9.3 1.6-12 5.6.8-6.3 4.4-10.6 12-11.6z"/></svg></button>
      </div>
    </div>`;
  };

  const itemHTML=m=>{
    const sess=sessions[m.id];
    const isOpen=openSet.has(m.id);
    const isDone=Boolean(sess&&sess.done);
    const btnText=isOpen?'收合 ↑':(isDone?'看結果 ↓':'開始作答 ↓');
    return `<article class="qz-item ${m.th}${isOpen?' is-open':''}${isDone?' is-done':''}" data-cat="${m.id}">
        <button type="button" class="qz-cat-head" aria-expanded="${isOpen}">
          <div class="qz-cat-main">
            <div class="qz-cat-k">${esc(m.k)}</div>
            <h3>${esc(m.name)}</h3>
            <p>${esc(m.desc)}</p>
          </div>
          <span class="qz-cat-go">${btnText}</span>
        </button>
        ${isOpen&&sess?buildInlineBody(m.id,m,sess):''}
      </article>`;
  };

  // 所有題組標頭等高：量出最高的一個，其餘補到同高
  const equalizeHeads=()=>{
    catsEl.style.removeProperty('--qh');
    const hs=[...catsEl.querySelectorAll('.qz-cat-head')].map(h=>h.offsetHeight);
    if(hs.length)catsEl.style.setProperty('--qh',Math.max(...hs)+'px');
  };

  const renderItem=catId=>{
    const el=itemEl(catId);
    const m=metaMap[catId];
    if(!el||!m)return;
    el.outerHTML=itemHTML(m);
    const sess=sessions[catId];
    if(openSet.has(catId)&&sess&&!sess.done)updateSegs(catId);
  };

  const renderGrid=()=>{
    catsEl.innerHTML=M.map(itemHTML).join('');
    openSet.forEach(id=>{const s=sessions[id];if(s&&!s.done)updateSegs(id);});
    equalizeHeads();
  };

  const toggleCat=catId=>{
    if(openSet.has(catId)){
      openSet.delete(catId);
    }else{
      if(!sessions[catId]){
        sessions[catId]=drawFreshSession(catId);
        saveSessions();
      }
      openSet.add(catId);
    }
    renderItem(catId);
  };

  // 換一換：重新抽題；再玩一次：同一組題目，只打亂選項
  const redrawCat=catId=>{
    sessions[catId]=drawFreshSession(catId);
    saveSessions();
    feedback[catId]=null;
    renderItem(catId);
    updateCompletionBlock();
  };
  const replayCat=catId=>{
    const old=sessions[catId];
    if(!old)return redrawCat(catId);
    sessions[catId]=createSessionFromIds(catId,old.qIds);
    saveSessions();
    feedback[catId]=null;
    renderItem(catId);
    updateCompletionBlock();
    const el=itemEl(catId);
    if(el){
      const r=el.getBoundingClientRect();
      if(r.top<0)el.scrollIntoView({behavior:'smooth',block:'start'});
    }
  };

  catsEl.addEventListener('click',e=>{
    const item=e.target.closest('.qz-item');
    if(!item)return;
    const catId=item.dataset.cat;

    if(e.target.closest('.qz-cat-head')){toggleCat(catId);return;}

    const opt=e.target.closest('.qz-opt');
    if(opt){pickOption(catId,opt.closest('.qz-card'),Number(opt.dataset.oi));return;}

    const nav=e.target.closest('[data-nav]');
    if(nav&&!nav.disabled){
      const sess=sessions[catId];
      if(!sess)return;
      const qs=getHydratedQuestions(catId,sess);
      if(nav.dataset.nav==='prev'){if(sess.idx>0)goTo(catId,sess.idx-1,-1);}
      else if(sess.ans[sess.idx]!==null){
        if(sess.idx+1<qs.length)goTo(catId,sess.idx+1,1);
        else finishQuiz(catId);
      }
      return;
    }

    const seg=e.target.closest('.qz-seg');
    if(seg&&!seg.disabled){
      const sess=sessions[catId];
      const target=Number(seg.dataset.seg);
      if(sess&&target!==sess.idx)goTo(catId,target,target>sess.idx?1:-1);
      return;
    }

    const act=e.target.closest('[data-act]');
    if(!act)return;
    const a=act.dataset.act;
    if(a==='shareSet')handleShareSet(catId);
    else if(a==='download'){if(sessions[catId]&&sessions[catId].done)handleDownloadResult(catId);}
    else if(a==='redo')redrawCat(catId);
    else if(a==='again')replayCat(catId);
    else if(a==='shareRes')handleShareResult(catId);
  });

  catsEl.addEventListener('click',e=>{
    const inp=e.target.closest('.qz-copy-input');
    if(inp)inp.select();
  });

  let rsT=0;
  window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(equalizeHeads,120);});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(equalizeHeads);

  const certBtn=document.getElementById('qzCertBtn');
  if(certBtn){
    certBtn.onclick=async()=>{
      if(!isAllDone())return;
      const statusEl=document.getElementById('qzCertStatus');
      const stats=computeCompletionStats();
      const homeUrl=buildQuizHomeUrl();
      const shareText=`我完成了台灣蠻野心足生態協會「議題猜猜看」全部 8 個題組：七大議題答對 ${stats.issueRight} / ${stats.issueTotal} 題，綜合題 bonus ${stats.mixRight} / ${stats.mixTotal} 題，獲得稱號「${stats.titleLine}」！\n一起來挑戰：${homeUrl}`;
      if(statusEl)statusEl.textContent='正在產生議題證書…';
      try{
        const blob=await renderCertificateBlob(stats);
        const fname='台灣蠻野心足生態協會-議題猜猜看證書.jpg';
        const file=typeof File!=='undefined'?new File([blob],fname,{type:'image/jpeg'}):null;
        if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
          try{
            await navigator.share({title:'議題猜猜看｜全題組完賽證書',text:shareText,files:[file]});
            if(statusEl)statusEl.textContent='已分享議題證書 ✓';
            return;
          }catch(err){
            if(err&&err.name==='AbortError'){if(statusEl)statusEl.textContent='';return;}
          }
        }
        triggerDownload(blob,fname);
        const copied=await copyTextSafe(shareText);
        if(statusEl)statusEl.textContent=copied?'已下載議題證書 JPG，並複製分享文字 ✓':'已下載議題證書 JPG ✓';
      }catch{
        const copied=await copyTextSafe(shareText);
        if(statusEl)statusEl.textContent=copied?'已複製完賽分享文字 ✓':'目前無法產生圖片，請稍後再試';
      }
    };
  }

  // 分享整個猜猜看頁面
  const pageShare=document.getElementById('qzSharePage');
  if(pageShare){
    pageShare.onclick=async e=>{
      e.preventDefault();
      const u=buildQuizHomeUrl();
      if(navigator.share){try{await navigator.share({title:document.title,url:u});}catch(_){}}
      else{const ok=await copyTextSafe(u);alert(ok?'已複製連結':u);}
    };
  }

  // 證書暱稱：記在本機，下次自動帶入
  const nickEl=document.getElementById('qzNick');
  if(nickEl){
    try{nickEl.value=localStorage.getItem(NICK_KEY)||'';}catch{}
    nickEl.addEventListener('input',()=>{try{localStorage.setItem(NICK_KEY,nickEl.value.trim().slice(0,16));}catch{}});
  }

  // 證書旁的分享連結
  const certLink=document.getElementById('qzCertLink');
  if(certLink){
    certLink.onclick=async()=>{
      const statusEl=document.getElementById('qzCertStatus');
      const u=buildQuizHomeUrl();
      if(navigator.share){
        try{
          await navigator.share({title:document.title,text:'一起來玩台灣蠻野心足生態協會「議題猜猜看」！',url:u});
          if(statusEl)statusEl.textContent='已開啟系統分享 ✓';
          return;
        }catch(err){if(err&&err.name==='AbortError')return;}
      }
      const ok=await copyTextSafe(u);
      if(statusEl)statusEl.textContent=ok?'已複製猜猜看連結 ✓':u;
    };
  }

  // 題組左右切換
  document.querySelectorAll('.qz-arrows button').forEach(b=>{
    b.onclick=()=>{
      const first=catsEl.querySelector('.qz-item');
      const step=first?first.getBoundingClientRect().width+14:320;
      catsEl.scrollBy({left:step*Number(b.dataset.dir),behavior:'smooth'});
    };
  });

  /* 解析網址 ?cat=...&set=... */
  const params=new URLSearchParams(location.search);
  const urlCat=params.get('cat');
  const urlSet=params.get('set');
  if(urlCat&&metaMap[urlCat]){
    if(urlSet){
      const seen=new Set();
      const validIds=[];
      urlSet.split('-').forEach(tok=>{
        const id=Number(tok);
        if(!Number.isInteger(id))return;
        const q=idMap.get(id);
        if(!q||seen.has(id))return;
        if(urlCat!=='mix'&&q.c!==urlCat)return;
        seen.add(id);
        validIds.push(id);
      });
      if(validIds.length>=Math.min(10,(byCat[urlCat]||B).length)){
        const cur=sessions[urlCat];
        if(!cur||cur.qIds.join('-')!==validIds.join('-')){
          sessions[urlCat]=createSessionFromIds(urlCat,validIds.slice(0,10));
          saveSessions();
        }
      }
    }
    if(!sessions[urlCat]){sessions[urlCat]=drawFreshSession(urlCat);saveSessions();}
    openSet.add(urlCat);
  }
  renderGrid();
  updateCompletionBlock();
  if(urlCat&&metaMap[urlCat]){
    const el=itemEl(urlCat);
    if(el)catsEl.scrollLeft=el.offsetLeft-catsEl.firstElementChild.offsetLeft;
  }
})();
