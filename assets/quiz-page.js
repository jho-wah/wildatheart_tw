/* 議題猜猜看互動邏輯：原地展開、保留作答進度、題組連結分享、作答結果與七大議題雷達證書 JPG 匯出 */
(function(){
  const M=window.QUIZ_META||[];
  const B=(window.QUIZ_BANK||[]).map((item,idx)=>({...item,_id:idx}));
  const catsEl=document.getElementById('qzCats');
  if(!catsEl||!M.length||!B.length)return;

  const STORAGE_KEY='wild_quiz_sessions_v1';
  const ISSUES=['land','ocean','energy','indig','degrowth','wild','lit'];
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
    if(!qIds.length)return null;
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
  let openCatId=null;
  let feedbackState={catId:null,msg:'',copyUrl:''};

  const createSessionFromIds=(catId,qIds)=>({
    qIds:qIds.slice(),
    optOrders:qIds.map(()=>shuffle([0,1,2,3])),
    ans:Array(qIds.length).fill(null),
    idx:0,
    done:false
  });

  const drawFreshSession=catId=>{
    if(catId==='mix'){
      const picked=[];
      const used=new Set();
      ISSUES.forEach(cid=>{
        const pool=byCat[cid]||[];
        if(pool.length){
          const pick=pool[Math.floor(Math.random()*pool.length)];
          picked.push(pick);
          used.add(pick._id);
        }
      });
      const rest=shuffle(B.filter(q=>!used.has(q._id))).slice(0,Math.max(0,10-picked.length));
      return createSessionFromIds(catId,shuffle(picked.concat(rest)).map(q=>q._id));
    }
    const pool=byCat[catId]||B;
    const chosen=shuffle(pool).slice(0,10).map(q=>q._id);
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

  const showInlineFeedback=(catId,msg,copyUrl)=>{
    feedbackState={catId,msg,copyUrl:copyUrl||''};
    const bodyEl=getBodyEl();
    if(!bodyEl||openCatId!==catId)return;
    const row=bodyEl.querySelector('.qz-feedback-row');
    if(!row)return;
    row.innerHTML=msg
      ?`<span class="qz-feedback">${esc(msg)}</span>${copyUrl?`<input type="text" class="qz-copy-input" readonly value="${esc(copyUrl)}" aria-label="分享連結">`:''}`
      :'';
    const inp=row.querySelector('.qz-copy-input');
    if(inp){
      inp.onclick=()=>{inp.select();};
    }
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
    },'image/jpeg',0.92);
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

    mCtx.font=`400 17px ${SANS_FONT}`;
    const linkLines=wrapCJK(mCtx,`同組題目挑戰連結：${shareUrl}`,W-PAD*2);

    const HERO_H=260+linkLines.length*24;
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

    ctx.fillStyle='rgba(254,254,254,.86)';
    ctx.font=`400 17px ${SANS_FONT}`;
    let ly=228;
    linkLines.forEach(line=>{
      ctx.fillText(line,PAD,ly);
      ly+=24;
    });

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
    ctx.fillText('wildatheart.org.tw ・ 題庫資料整理自台灣蠻野心足生態協會新聞稿、議題專案與月報',PAD,H-36);

    return canvasToJpegBlob(canvas);
  };

  /* ===== 全題組完成判定、7 議題加權雷達計算與同分處理 ===== */
  const isAllDone=()=>M.every(m=>sessions[m.id]&&sessions[m.id].done);

  const computeCompletionStats=()=>{
    const mixSess=sessions.mix;
    const mixQs=getHydratedQuestions('mix',mixSess);
    const mixRightTotal=mixQs.filter((q,i)=>mixSess.ans[i]===q.corrIdx).length;

    const issueStats=ISSUES.map(cid=>{
      const meta=metaMap[cid];
      const sess=sessions[cid];
      const qs=getHydratedQuestions(cid,sess);
      const dedTotal=qs.length||10;
      const dedCorrect=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;

      let mixCatTotal=0;
      let mixCatCorrect=0;
      mixQs.forEach((q,i)=>{
        if(q.c===cid){
          mixCatTotal+=1;
          if(mixSess.ans[i]===q.corrIdx)mixCatCorrect+=1;
        }
      });

      const rawAcc=(dedCorrect+mixCatCorrect)/(dedTotal+mixCatTotal);
      const mixAcc=mixCatTotal>0?mixCatCorrect/mixCatTotal:-1;
      const pct=Math.round(rawAcc*100);
      return{
        cid,
        name:meta.name,
        badge:meta.badge||meta.name,
        dedCorrect,
        dedTotal,
        mixCatCorrect,
        mixCatTotal,
        rawAcc,
        mixAcc,
        pct,
        hex:(THEME_HEX[cid]||THEME_HEX.mix).th
      };
    });

    const ranked=issueStats.slice().sort((a,b)=>{
      if(Math.abs(b.rawAcc-a.rawAcc)>1e-9)return b.rawAcc-a.rawAcc;
      if(b.dedCorrect!==a.dedCorrect)return b.dedCorrect-a.dedCorrect;
      if(Math.abs(b.mixAcc-a.mixAcc)>1e-9)return b.mixAcc-a.mixAcc;
      return ISSUES.indexOf(a.cid)-ISSUES.indexOf(b.cid);
    });

    const top=ranked[0];
    const winners=ranked.filter(s=>
      Math.abs(s.rawAcc-top.rawAcc)<=1e-9&&
      s.dedCorrect===top.dedCorrect&&
      Math.abs(s.mixAcc-top.mixAcc)<=1e-9
    );

    let titleLine=top.badge;
    let subLine=`在「${top.name}」表現最突出（綜合掌握度 ${top.pct}%）`;
    if(winners.length===ISSUES.length){
      titleLine='全領域環境守護者';
      subLine=`七大議題同分領先（各題組皆達 ${top.pct}%），獲得全部七項議題稱號`;
    }else if(winners.length>1&&winners.length<=3){
      titleLine=winners.map(w=>w.badge).join('・');
      subLine=`並列最高分議題：${winners.map(w=>`${w.name} ${w.pct}%`).join('、')}`;
    }else if(winners.length>=4){
      titleLine=`${winners[0].badge} 等 ${winners.length} 項稱號`;
      subLine=`並列稱號：${winners.map(w=>w.badge).join('、')}（${top.pct}%）`;
    }

    const totalRight=issueStats.reduce((sum,s)=>sum+s.dedCorrect,0)+mixRightTotal;
    const totalQuestions=issueStats.reduce((sum,s)=>sum+s.dedTotal,0)+mixQs.length;

    return{issueStats,winners,titleLine,subLine,mixRightTotal,mixTotal:mixQs.length,totalRight,totalQuestions};
  };

  const renderRadarSVG=stats=>{
    const svg=document.getElementById('qzRadarSvg');
    if(!svg)return;
    const cx=210,cy=195,R=114,n=stats.issueStats.length;
    const pt=(i,ratio)=>{
      const a=-Math.PI/2+(2*Math.PI*i)/n;
      return[cx+R*ratio*Math.cos(a),cy+R*ratio*Math.sin(a)];
    };

    const rings=[0.25,0.5,0.75,1].map(r=>{
      const pts=stats.issueStats.map((_,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="${r===1?'#fbf6f0':'none'}" stroke="#dfd1bf" stroke-width="${r===1?1.5:1}"/>`;
    }).join('');

    const axes=stats.issueStats.map((_,i)=>{
      const [x,y]=pt(i,1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#dfd1bf" stroke-width="1"/>`;
    }).join('');

    const polyPts=stats.issueStats.map((s,i)=>pt(i,Math.max(0.06,s.pct/100)).map(v=>v.toFixed(1)).join(',')).join(' ');

    const dots=stats.issueStats.map((s,i)=>{
      const [x,y]=pt(i,Math.max(0.06,s.pct/100));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="${s.hex}" stroke="#fefefe" stroke-width="1.6"/>`;
    }).join('');

    const labels=stats.issueStats.map((s,i)=>{
      const a=-Math.PI/2+(2*Math.PI*i)/n;
      const lr=R+22;
      const lx=cx+lr*Math.cos(a);
      const ly=cy+lr*Math.sin(a);
      const cos=Math.cos(a);
      const anchor=Math.abs(cos)<0.22?'middle':cos>0?'start':'end';
      const dy=Math.sin(a)<-0.7?-4:Math.sin(a)>0.7?12:4;
      return `<text x="${lx.toFixed(1)}" y="${(ly+dy).toFixed(1)}" text-anchor="${anchor}" font-size="12.5" font-weight="700" fill="#572e10">${esc(s.name)} <tspan fill="#a26736">${s.pct}%</tspan></text>`;
    }).join('');

    const scaleNotes=[
      `<text x="${cx+4}" y="${(cy-R*0.5-3).toFixed(1)}" font-size="10" fill="#8c7666">50%</text>`,
      `<text x="${cx+4}" y="${(cy-R-4).toFixed(1)}" font-size="10" fill="#8c7666">100%</text>`
    ].join('');

    svg.innerHTML=`${rings}${axes}${scaleNotes}
      <polygon points="${polyPts}" fill="rgba(162,103,54,.24)" stroke="#a26736" stroke-width="2.5" stroke-linejoin="round"/>
      ${dots}${labels}`;
  };

  const renderCertificateBlob=async stats=>{
    const W=1080,H=1420;
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const ctx=canvas.getContext('2d');

    // 暖紙背景與外框
    ctx.fillStyle='#f8f1e9';
    ctx.fillRect(0,0,W,H);
    drawRoundRect(ctx,28,28,W-56,H-56,22);
    ctx.fillStyle='#fefefe';
    ctx.fill();
    ctx.lineWidth=4;
    ctx.strokeStyle='#a26736';
    ctx.stroke();

    drawRoundRect(ctx,42,42,W-84,H-84,16);
    ctx.lineWidth=1.5;
    ctx.strokeStyle='#e8dccd';
    ctx.stroke();

    // 上方標題帶
    ctx.fillStyle='#a26736';
    ctx.font=`700 22px ${SANS_FONT}`;
    ctx.textAlign='center';
    ctx.fillText('台灣蠻野心足生態協會 ・ 議題猜猜看',W/2,102);

    ctx.fillStyle='#572e10';
    ctx.font=`900 46px ${SERIF_FONT}`;
    ctx.fillText('全題組完賽議題證書',W/2,162);

    ctx.fillStyle='#7a4a28';
    ctx.font=`500 21px ${SANS_FONT}`;
    ctx.fillText('你對台灣環境現場的關注與理解令人敬佩',W/2,202);

    // 稱號卡片
    drawRoundRect(ctx,84,234,W-168,148,16);
    ctx.fillStyle='#fbf6f0';
    ctx.fill();
    ctx.lineWidth=2;
    ctx.strokeStyle='#a26736';
    ctx.stroke();

    ctx.fillStyle='#a26736';
    ctx.font=`700 18px ${SANS_FONT}`;
    ctx.fillText('獲頒專屬議題稱號',W/2,272);

    ctx.fillStyle='#572e10';
    ctx.font=`900 ${stats.titleLine.length>14?34:42}px ${SERIF_FONT}`;
    ctx.fillText(stats.titleLine,W/2,324);

    ctx.fillStyle='#7a4a28';
    ctx.font=`500 19px ${SANS_FONT}`;
    ctx.fillText(stats.subLine,W/2,360);

    // 七大議題雷達圖
    const cx=W/2,cy=620,R=176,n=stats.issueStats.length;
    const pt=(i,ratio)=>{
      const a=-Math.PI/2+(2*Math.PI*i)/n;
      return[cx+R*ratio*Math.cos(a),cy+R*ratio*Math.sin(a)];
    };

    [0.25,0.5,0.75,1].forEach(r=>{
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

    ctx.beginPath();
    stats.issueStats.forEach((s,i)=>{
      const [x,y]=pt(i,Math.max(0.06,s.pct/100));
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    });
    ctx.closePath();
    ctx.fillStyle='rgba(162,103,54,.24)';
    ctx.fill();
    ctx.lineWidth=3.5;
    ctx.strokeStyle='#a26736';
    ctx.stroke();

    stats.issueStats.forEach((s,i)=>{
      const [x,y]=pt(i,Math.max(0.06,s.pct/100));
      ctx.beginPath();
      ctx.arc(x,y,7,0,Math.PI*2);
      ctx.fillStyle=s.hex;
      ctx.fill();
      ctx.lineWidth=2.5;
      ctx.strokeStyle='#fefefe';
      ctx.stroke();
    });

    // 雷達標籤
    stats.issueStats.forEach((s,i)=>{
      const a=-Math.PI/2+(2*Math.PI*i)/n;
      const lr=R+30;
      const lx=cx+lr*Math.cos(a);
      const ly=cy+lr*Math.sin(a);
      const cos=Math.cos(a);
      ctx.textAlign=Math.abs(cos)<0.22?'center':cos>0?'left':'right';
      const dy=Math.sin(a)<-0.7?-6:Math.sin(a)>0.7?16:6;
      ctx.fillStyle='#572e10';
      ctx.font=`700 21px ${SANS_FONT}`;
      ctx.fillText(`${s.name} ${s.pct}%`,lx,ly+dy);
    });

    // 分項成績表格
    ctx.textAlign='left';
    const gx=84,gy=884,colW=(W-168-16)/2,rowH=64;
    const cells=[
      ...stats.issueStats.map(s=>({label:s.name,val:`單題組 ${s.dedCorrect}/10 ・ 綜合含括 ${s.pct}%`,hex:s.hex})),
      {label:'綜合題',val:`${stats.mixRightTotal} / ${stats.mixTotal} 題（已加權併入七項雷達）`,hex:'#a26736'}
    ];
    cells.forEach((cell,idx)=>{
      const col=idx%2;
      const row=Math.floor(idx/2);
      const x=gx+col*(colW+16);
      const y=gy+row*(rowH+12);
      drawRoundRect(ctx,x,y,colW,rowH,12);
      ctx.fillStyle='#fbf6f0';
      ctx.fill();
      ctx.lineWidth=1.5;
      ctx.strokeStyle='#e8dccd';
      ctx.stroke();

      ctx.fillStyle=cell.hex;
      ctx.fillRect(x+14,y+18,6,28);

      ctx.fillStyle='#572e10';
      ctx.font=`700 19px ${SANS_FONT}`;
      ctx.fillText(cell.label,x+30,y+28);

      ctx.fillStyle='#7a4a28';
      ctx.font=`600 16px ${SANS_FONT}`;
      ctx.fillText(cell.val,x+30,y+50);
    });

    // 總成績與日期
    const d=new Date();
    const dateStr=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
    ctx.fillStyle='#572e10';
    ctx.font=`900 28px ${SERIF_FONT}`;
    ctx.fillText(`八大題組總成績：${stats.totalRight} / ${stats.totalQuestions} 題（${Math.round((stats.totalRight/stats.totalQuestions)*100)}%）`,84,1260);

    ctx.fillStyle='#8c7666';
    ctx.font=`500 19px ${SANS_FONT}`;
    ctx.fillText(`完賽日期：${dateStr}　｜　來測測看：${buildQuizHomeUrl()}`,84,1304);
    ctx.fillText('說明：雷達圖依「該議題單題組 10 題＋綜合題該議題作答題數」按實作總題數加權計算',84,1338);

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

    if(titleEl)titleEl.textContent=stats.titleLine;
    if(subEl)subEl.textContent=stats.subLine;
    if(totalEl)totalEl.textContent=`八大題組累計答對 ${stats.totalRight} / ${stats.totalQuestions} 題（總正確率 ${Math.round((stats.totalRight/stats.totalQuestions)*100)}%）`;
    if(listEl){
      listEl.innerHTML=stats.issueStats.map(s=>
        `<li><span>${esc(s.name)}</span><b>${s.pct}%（${s.dedCorrect}/10）</b></li>`
      ).join('')+`<li class="is-mix"><span>綜合題（已依作答題數加權併入七大議題雷達圖）</span><b>${stats.mixRightTotal} / ${stats.mixTotal} 題</b></li>`;
    }
    renderRadarSVG(stats);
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

  const getBodyEl=()=>catsEl.querySelector('.qz-item.is-open .qz-inline-body');

  const updateSegs=()=>{
    const bodyEl=getBodyEl();
    if(!bodyEl||!openCatId)return;
    const sess=sessions[openCatId];
    if(!sess)return;
    const answeredMax=sess.ans.findIndex(v=>v===null);
    const limit=answeredMax<0?sess.qIds.length-1:answeredMax;
    bodyEl.querySelectorAll('.qz-seg').forEach((seg,i)=>{
      seg.classList.toggle('is-cur',i===sess.idx);
      seg.classList.toggle('is-done',sess.ans[i]!==null);
      seg.disabled=i>limit;
    });
    const metaEl=bodyEl.querySelector('.qz-step-meta');
    if(metaEl)metaEl.textContent=`第 ${sess.idx+1} / ${sess.qIds.length} 題`;
  };

  const bindCardEvents=card=>{
    const bodyEl=getBodyEl();
    const catId=openCatId;
    const sess=sessions[catId];
    const qs=getHydratedQuestions(catId,sess);
    if(!sess||!qs.length)return;

    card.querySelectorAll('.qz-opt').forEach(btn=>{
      btn.onclick=()=>{
        const oi=Number(btn.dataset.oi);
        sess.ans[sess.idx]=oi;
        saveSessions();
        card.querySelectorAll('.qz-opt').forEach((b,k)=>{
          const isOn=k===oi;
          b.classList.toggle('on',isOn);
          b.setAttribute('aria-checked',String(isOn));
        });
        if(bodyEl){
          const seg=bodyEl.querySelector(`.qz-seg[data-seg="${sess.idx}"]`);
          if(seg)seg.classList.add('is-done');
        }
        const nextBtn=card.querySelector('[data-nav="next"]');
        if(nextBtn)nextBtn.disabled=false;
      };
    });

    const prevBtn=card.querySelector('[data-nav="prev"]');
    const nextBtn=card.querySelector('[data-nav="next"]');
    if(prevBtn)prevBtn.onclick=()=>{if(sess.idx>0)goTo(sess.idx-1,-1);};
    if(nextBtn)nextBtn.onclick=()=>{
      if(sess.ans[sess.idx]===null)return;
      if(sess.idx+1<qs.length)goTo(sess.idx+1,1);
      else finishQuiz();
    };
  };

  const goTo=(newIdx,dir)=>{
    const catId=openCatId;
    const sess=sessions[catId];
    if(!sess)return;
    const qs=getHydratedQuestions(catId,sess);
    const bodyEl=getBodyEl();
    const vp=bodyEl&&bodyEl.querySelector('.qz-viewport');
    const oldCard=vp&&vp.querySelector('.qz-card:not(.is-out)');
    sess.idx=newIdx;
    saveSessions();
    updateSegs();
    if(!vp||!oldCard){renderGrid();return;}

    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    vp.querySelectorAll('.qz-card.is-out').forEach(el=>el.remove());

    if(reduced){
      oldCard.innerHTML=buildCardHTML(catId,qs,sess,newIdx);
      bindCardEvents(oldCard);
      return;
    }

    oldCard.classList.add('is-out',dir>=0?'anim-next-out':'anim-prev-out');
    const newCard=document.createElement('div');
    newCard.className=`qz-card ${dir>=0?'anim-next-in':'anim-prev-in'}`;
    newCard.innerHTML=buildCardHTML(catId,qs,sess,newIdx);
    vp.appendChild(newCard);
    bindCardEvents(newCard);

    const cleanup=()=>{
      if(oldCard.parentNode)oldCard.remove();
      newCard.classList.remove('anim-next-in','anim-prev-in');
    };
    oldCard.addEventListener('animationend',cleanup,{once:true});
    setTimeout(cleanup,340);
  };

  const finishQuiz=()=>{
    if(!openCatId||!sessions[openCatId])return;
    sessions[openCatId].done=true;
    saveSessions();
    renderGrid();
    updateCompletionBlock();
    const openItem=catsEl.querySelector('.qz-item.is-open');
    if(openItem)openItem.scrollIntoView({behavior:'smooth',block:'nearest'});
  };

  const handleShareSet=async catId=>{
    const meta=metaMap[catId];
    const url=buildShareUrl(catId);
    const shareText=`我在台灣蠻野心足生態協會「議題猜猜看」挑戰【${meta.name}】，點這個連結挑戰同一組 10 題！\n${url}`;
    if(navigator.share){
      try{
        await navigator.share({title:`議題猜猜看｜${meta.name}`,text:shareText,url});
        showInlineFeedback(catId,'已開啟系統分享題組連結 ✓','');
        return;
      }catch(err){
        if(err&&err.name==='AbortError')return;
      }
    }
    const copied=await copyTextSafe(url);
    showInlineFeedback(catId,copied?'已複製題組作答連結 ✓':'請複製下方題組作答連結：',copied?'':url);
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
    const sess=sessions[catId];
    const qs=getHydratedQuestions(catId,sess);
    const right=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;
    const pct=Math.round((right/qs.length)*100);
    const shareUrl=buildShareUrl(catId);
    const shareText=`我在台灣蠻野心足生態協會「議題猜猜看」完成【${meta.name}】，答對 ${right} / ${qs.length} 題（${pct} 分）！\n點此挑戰同一組題目：${shareUrl}`;

    showInlineFeedback(catId,'正在產生分享圖檔…','');
    try{
      const blob=await renderResultBlob(catId);
      const fname=`議題猜猜看-${meta.name}-結果.jpg`;
      const file=typeof File!=='undefined'?new File([blob],fname,{type:'image/jpeg'}):null;
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
        try{
          await navigator.share({title:`議題猜猜看｜${meta.name}`,text:shareText,files:[file]});
          showInlineFeedback(catId,'已完成分享結果與題組連結 ✓','');
          return;
        }catch(err){
          if(err&&err.name==='AbortError'){showInlineFeedback(catId,'','');return;}
        }
      }
      triggerDownload(blob,fname);
      const copied=await copyTextSafe(shareText);
      showInlineFeedback(
        catId,
        copied?'已下載結果 JPG 並複製含題組連結的分享文字 ✓':'已下載結果 JPG，題組作答連結如下：',
        copied?'':shareUrl
      );
    }catch{
      const copied=await copyTextSafe(shareText);
      showInlineFeedback(catId,copied?'已複製結果與題組連結 ✓':'請複製下方題組作答連結：',copied?'':shareUrl);
    }
  };

  const buildInlineBody=(catId,meta,sess)=>{
    const qs=getHydratedQuestions(catId,sess);
    const fb=(feedbackState.catId===catId&&feedbackState.msg)
      ?`<span class="qz-feedback">${esc(feedbackState.msg)}</span>${feedbackState.copyUrl?`<input type="text" class="qz-copy-input" readonly value="${esc(feedbackState.copyUrl)}" aria-label="分享連結">`:''}`
      :'';

    const top=`<div class="qz-top">
      <div class="qz-badge-line">
        <span class="qz-step-meta">${sess.done?'測驗完成 · 成績與完整解說':`第 ${sess.idx+1} / ${qs.length} 題`}</span>
      </div>
      <div class="qz-top-acts">
        <button type="button" class="qz-ghost" id="qzShareSetBtn">分享題目</button>
        <button type="button" class="qz-ghost" id="qzDownloadResBtn"${sess.done?'':' disabled title="完成這組 10 題作答後即可下載結果"'}>下載結果</button>
        <button type="button" class="qz-ghost" id="qzRedoBtn">換一換</button>
      </div>
    </div>
    <div class="qz-feedback-row" aria-live="polite">${fb}</div>`;

    if(!sess.done){
      const segs=`<div class="qz-segs" aria-label="題目進度">${qs.map((_,i)=>`<button type="button" class="qz-seg" data-seg="${i}">${i+1}</button>`).join('')}</div>`;
      return `<div class="qz-inline-body">${top}${segs}<div class="qz-viewport"><div class="qz-card">${buildCardHTML(catId,qs,sess,sess.idx)}</div></div></div>`;
    }

    const right=qs.filter((q,i)=>sess.ans[i]===q.corrIdx).length;
    const pct=Math.round((right/qs.length)*100);
    const comment=right>=9?'現場細節與法政脈絡都掌握得非常熟練。':right>=7?'對台灣環境現場與爭議背景已有相當紮實的認識。':right>=4?'已經掌握核心輪廓，點進下方解說與連結能補齊關鍵細節。':'許多環境現場確實藏在日常視野之外，歡迎點開每題連結延伸閱讀。';

    return `<div class="qz-inline-body">${top}
      <div class="qz-res-head">
        <div class="qz-score-box">
          <div class="qz-score-num">${right}<small>/ ${qs.length} 題（${pct} 分）</small></div>
          <div class="qz-score-text">
            <b>${esc(meta.name)} 挑戰結果</b>
            <span>${esc(comment)}</span>
          </div>
        </div>
        <div class="qz-res-acts">
          <button type="button" class="qz-btn pri" id="qzAgainBtn">再玩一次</button>
          <button type="button" class="qz-btn" id="qzShareResBtn">分享結果</button>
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
    </div>`;
  };

  const renderGrid=()=>{
    catsEl.innerHTML=M.map(m=>{
      const sess=sessions[m.id];
      const isOpen=m.id===openCatId;
      const isDone=Boolean(sess&&sess.done);
      const wide=(m.id==='mix'||m.id==='lit')?' is-wide':'';
      const btnText=isOpen?'收合 ↑':(isDone?'展開結果↓':'選這組↓');
      return `<article class="qz-item ${m.th}${wide}${isOpen?' is-open':''}${isDone?' is-done':''}" data-cat="${m.id}">
        <button type="button" class="qz-cat-head" data-cat="${m.id}" aria-expanded="${isOpen}">
          <div class="qz-cat-main">
            <div class="qz-cat-k">${esc(m.k)}</div>
            <h3>${esc(m.name)}</h3>
            <p>${esc(m.desc)}</p>
          </div>
          <span class="qz-cat-go">${btnText}</span>
        </button>
        ${isOpen&&sess?buildInlineBody(m.id,m,sess):''}
      </article>`;
    }).join('');

    const bodyEl=getBodyEl();
    if(!bodyEl||!openCatId)return;
    const sess=sessions[openCatId];
    if(!sess)return;

    const shareSetBtn=document.getElementById('qzShareSetBtn');
    const downloadResBtn=document.getElementById('qzDownloadResBtn');
    const redoBtn=document.getElementById('qzRedoBtn');
    const againBtn=document.getElementById('qzAgainBtn');
    const shareResBtn=document.getElementById('qzShareResBtn');

    if(shareSetBtn)shareSetBtn.onclick=()=>handleShareSet(openCatId);
    if(downloadResBtn)downloadResBtn.onclick=()=>{if(sess.done)handleDownloadResult(openCatId);};
    if(redoBtn)redoBtn.onclick=()=>resetCat(openCatId,false);
    if(againBtn)againBtn.onclick=()=>resetCat(openCatId,true);
    if(shareResBtn)shareResBtn.onclick=()=>handleShareResult(openCatId);

    if(!sess.done){
      const card=bodyEl.querySelector('.qz-card');
      if(card)bindCardEvents(card);
      updateSegs();
      bodyEl.querySelectorAll('.qz-seg').forEach(seg=>{
        seg.onclick=()=>{
          const target=Number(seg.dataset.seg);
          if(target===sess.idx)return;
          goTo(target,target>sess.idx?1:-1);
        };
      });
    }
  };

  const closeCat=()=>{
    openCatId=null;
    feedbackState={catId:null,msg:'',copyUrl:''};
    renderGrid();
  };

  const openCat=(catId,shouldScroll)=>{
    if(!sessions[catId]){
      sessions[catId]=drawFreshSession(catId);
      saveSessions();
    }
    openCatId=catId;
    feedbackState={catId:null,msg:'',copyUrl:''};
    renderGrid();
    updateCompletionBlock();
    if(shouldScroll){
      const openItem=catsEl.querySelector('.qz-item.is-open');
      if(openItem)openItem.scrollIntoView({behavior:'smooth',block:'nearest'});
    }
  };

  const resetCat=(catId,shouldScroll)=>{
    sessions[catId]=drawFreshSession(catId);
    saveSessions();
    openCatId=catId;
    feedbackState={catId:null,msg:'',copyUrl:''};
    renderGrid();
    updateCompletionBlock();
    if(shouldScroll){
      const openItem=catsEl.querySelector('.qz-item.is-open');
      if(openItem)openItem.scrollIntoView({behavior:'smooth',block:'nearest'});
    }
  };

  catsEl.addEventListener('click',e=>{
    const headBtn=e.target.closest('.qz-cat-head');
    if(!headBtn)return;
    const catId=headBtn.dataset.cat;
    if(openCatId===catId){
      closeCat();
    }else{
      openCat(catId,true);
    }
  });

  const certBtn=document.getElementById('qzCertBtn');
  if(certBtn){
    certBtn.onclick=async()=>{
      if(!isAllDone())return;
      const statusEl=document.getElementById('qzCertStatus');
      const stats=computeCompletionStats();
      const homeUrl=buildQuizHomeUrl();
      const shareText=`我已完成台灣蠻野心足生態協會「議題猜猜看」全 8 大題組挑戰（總答對 ${stats.totalRight} / ${stats.totalQuestions} 題），獲得稱號「${stats.titleLine}」！\n一起來挑戰議題猜猜看：${homeUrl}`;
      if(statusEl)statusEl.textContent='正在產生議題證書…';
      try{
        const blob=await renderCertificateBlob(stats);
        const fname='台灣蠻野心足生態協會-議題猜猜看證書.jpg';
        const file=typeof File!=='undefined'?new File([blob],fname,{type:'image/jpeg'}):null;
        if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
          try{
            await navigator.share({title:'議題猜猜看｜全題組完賽證書',text:shareText,files:[file]});
            if(statusEl)statusEl.textContent='已完成分享議題證書 ✓';
            return;
          }catch(err){
            if(err&&err.name==='AbortError'){if(statusEl)statusEl.textContent='';return;}
          }
        }
        triggerDownload(blob,fname);
        const copied=await copyTextSafe(shareText);
        if(statusEl)statusEl.textContent=copied?'已下載議題證書 JPG 並複製分享文字 ✓':'已下載議題證書 JPG ✓';
      }catch{
        const copied=await copyTextSafe(shareText);
        if(statusEl)statusEl.textContent=copied?'已複製完賽分享文字 ✓':'請稍後再試或改用瀏覽器截圖分享';
      }
    };
  }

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
      if(validIds.length){
        const cur=sessions[urlCat];
        if(!cur||cur.qIds.join('-')!==validIds.join('-')){
          sessions[urlCat]=createSessionFromIds(urlCat,validIds.slice(0,10));
          saveSessions();
        }
      }
    }
    openCat(urlCat,false);
  }else{
    renderGrid();
    updateCompletionBlock();
  }
})();
