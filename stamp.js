/* history.html の section.waterway と順序・名前を一致させた12スポット */
(() => {
  "use strict";
  const SPOTS = [
  {
    "id": "tatsumi",
    "names": {
      "ja": "辰巳用水",
      "en": "Tatsumi Canal",
      "zh": "辰巳用水",
      "ko": "다쓰미 용수"
    },
    "mark": "辰"
  },
  {
    "id": "onosho",
    "names": {
      "ja": "大野庄用水",
      "en": "Onoshō Canal",
      "zh": "大野庄用水",
      "ko": "오노쇼 용수"
    },
    "mark": "大"
  },
  {
    "id": "kuratsuki",
    "names": {
      "ja": "鞍月用水",
      "en": "Kuratsuki Canal",
      "zh": "鞍月用水",
      "ko": "구라쓰키 용수"
    },
    "mark": "鞍"
  },
  {
    "id": "izumi",
    "names": {
      "ja": "泉用水",
      "en": "Izumi Canal",
      "zh": "泉用水",
      "ko": "이즈미 용수"
    },
    "mark": "泉"
  },
  {
    "id": "nakamura",
    "names": {
      "ja": "中村高畠用水",
      "en": "Nakamura–Takabatake Canal",
      "zh": "中村高畠用水",
      "ko": "나카무라 다카바타케 용수"
    },
    "mark": "中"
  },
  {
    "id": "asahi",
    "names": {
      "ja": "旭用水",
      "en": "Asahi Canal",
      "zh": "旭用水",
      "ko": "아사히 용수"
    },
    "mark": "旭"
  },
  {
    "id": "kanaura",
    "names": {
      "ja": "金浦用水",
      "en": "Kanaura Canal",
      "zh": "金浦用水",
      "ko": "가나우라 용수"
    },
    "mark": "金"
  },
  {
    "id": "kobashi",
    "names": {
      "ja": "小橋用水",
      "en": "Kobashi Canal",
      "zh": "小桥用水",
      "ko": "고바시 용수"
    },
    "mark": "橋"
  },
  {
    "id": "nakajima",
    "names": {
      "ja": "中島用水",
      "en": "Nakajima Canal",
      "zh": "中岛用水",
      "ko": "나카지마 용수"
    },
    "mark": "島"
  },
  {
    "id": "kantarogawa",
    "names": {
      "ja": "勘太郎川",
      "en": "Kantarō River",
      "zh": "勘太郎川",
      "ko": "간타로강"
    },
    "mark": "勘"
  },
  {
    "id": "teratsu",
    "names": {
      "ja": "寺津用水",
      "en": "Teratsu Canal",
      "zh": "寺津用水",
      "ko": "데라쓰 용수"
    },
    "mark": "寺"
  },
  {
    "id": "nagasaka",
    "names": {
      "ja": "長坂用水",
      "en": "Nagasaka Canal",
      "zh": "长坂用水",
      "ko": "나가사카 용수"
    },
    "mark": "長"
  }
];
  const STORAGE_KEY = "kanazawa-waterway-stamps"; // 従来の3スタンプを引き継ぐ
  const LANGUAGE_KEY = "kanazawa-language";        // トップ・歴史ページと共通
  const LANG_NAMES = {ja:"日本語",en:"English",zh:"简体中文",ko:"한국어"};
  const TEXT = {
    ja:{site:"金沢用水めぐり",home:"← ホーム",title:"用水めぐりスタンプラリー",subtitle:"金沢の12か所の用水を巡ろう",progress:"スタンプ獲得状況",remaining:n=>`あと${n}か所でコンプリート！`,done:"すべてのスタンプを獲得しました！",howto:"スタンプの集め方",step1:"歴史ページで気になる用水を調べる",step2:"現地に設置されたQRコードをスマホで読み取る",step3:"対応するスタンプが自動で記録される",caution:"※ 現在は試作版です。GPSは使用しません。QRコードのURLを共有すると現地以外でも獲得できます。",list:"用水スタンプ一覧",all:"すべて",missingFilter:"未獲得",acquiredFilter:"獲得済み",missing:"未獲得",acquired:"獲得済み ✓",history:"歴史を見る",empty:"この条件のスタンプはありません。",earned:n=>`🎉 ${n}のスタンプを獲得しました！`,already:n=>`${n}のスタンプは獲得済みです。`,invalid:"このQRコードは無効です。",savedFail:"端末にスタンプを保存できませんでした。ブラウザの設定をご確認ください。",resetDone:"保存したスタンプを削除しました。",completeTitle:"全12か所コンプリート！",completeBody:"金沢の用水めぐり達成！",test:"テスト用：記録を消去",warning:"このブラウザに保存されたスタンプをすべて削除します。",reset:"スタンプをリセット",confirm:"すべてのスタンプを削除しますか？",returnHome:"トップページへ戻る"},
    en:{site:"Kanazawa Waterways",home:"← Home",title:"Waterway Stamp Rally",subtitle:"Explore 12 waterways across Kanazawa",progress:"Stamps collected",remaining:n=>`${n} more to complete!`,done:"You have collected every stamp!",howto:"How to collect stamps",step1:"Explore the waterways on the history page",step2:"Scan a QR code at a waterway using your phone",step3:"The matching stamp is saved automatically",caution:"Prototype version. No GPS is used. Shared QR URLs can be used away from the site.",list:"Waterway stamps",all:"All",missingFilter:"Not collected",acquiredFilter:"Collected",missing:"Not collected",acquired:"Collected ✓",history:"View history",empty:"No stamps match this filter.",earned:n=>`🎉 You collected the stamp for ${n}!`,already:n=>`You already have the stamp for ${n}.`,invalid:"This QR code is invalid.",savedFail:"The stamp could not be saved on this device. Check your browser settings.",resetDone:"Saved stamps have been cleared.",completeTitle:"All 12 stamps collected!",completeBody:"You completed the Kanazawa waterway tour!",test:"Testing: clear saved data",warning:"All stamps saved in this browser will be deleted.",reset:"Reset stamps",confirm:"Delete all saved stamps?",returnHome:"Back to home"},
    zh:{site:"金泽水之旅",home:"← 首页",title:"金泽水渠集章活动",subtitle:"探索金泽的12处水渠",progress:"已收集印章",remaining:n=>`再收集${n}处即可完成！`,done:"已集齐全部印章！",howto:"如何收集印章",step1:"先在历史介绍页了解水渠",step2:"使用手机扫描现场的二维码",step3:"自动保存对应的印章",caution:"※ 目前为试用版本。不使用GPS。分享二维码链接后，也可以在现场以外领取印章。",list:"水渠印章列表",all:"全部",missingFilter:"未获得",acquiredFilter:"已获得",missing:"未获得",acquired:"已获得 ✓",history:"查看历史",empty:"没有符合条件的印章。",earned:n=>`🎉 已获得「${n}」的印章！`,already:n=>`「${n}」的印章已获得。`,invalid:"该二维码无效。",savedFail:"无法保存印章，请检查浏览器设置。",resetDone:"已清除保存的印章。",completeTitle:"12枚印章全部集齐！",completeBody:"恭喜完成金泽水渠之旅！",test:"测试用途：清除记录",warning:"将删除此浏览器中保存的所有印章。",reset:"重置印章",confirm:"确定删除所有印章吗？",returnHome:"返回首页"},
    ko:{site:"가나자와 물길 여행",home:"← 홈",title:"물길 스탬프 랠리",subtitle:"가나자와의 수로 12곳을 둘러보세요",progress:"모은 스탬프",remaining:n=>`완료까지 ${n}곳 남았어요!`,done:"모든 스탬프를 모았습니다!",howto:"스탬프 모으는 방법",step1:"역사 소개 페이지에서 수로 알아보기",step2:"현장에 설치된 QR 코드를 휴대전화로 스캔하기",step3:"해당 스탬프가 자동으로 저장됩니다",caution:"※ 현재 시범 버전입니다. GPS를 사용하지 않으며 QR 주소를 공유하면 현장 밖에서도 획득할 수 있습니다.",list:"수로 스탬프 목록",all:"전체",missingFilter:"미획득",acquiredFilter:"획득 완료",missing:"미획득",acquired:"획득 완료 ✓",history:"역사 보기",empty:"해당 조건의 스탬프가 없습니다.",earned:n=>`🎉 ${n} 스탬프를 획득했습니다!`,already:n=>`${n} 스탬프는 이미 획득했습니다.`,invalid:"유효하지 않은 QR 코드입니다.",savedFail:"스탬프를 저장하지 못했습니다. 브라우저 설정을 확인해 주세요.",resetDone:"저장된 스탬프를 삭제했습니다.",completeTitle:"12곳 스탬프 모두 완료!",completeBody:"가나자와 물길 여행을 완주했습니다!",test:"테스트: 기록 삭제",warning:"이 브라우저에 저장된 모든 스탬프가 삭제됩니다.",reset:"스탬프 초기화",confirm:"모든 스탬프를 삭제할까요?",returnHome:"홈으로 돌아가기"}
  };

  const el = id => document.getElementById(id);
  const labels = {site:"stampBrand",home:"stampHome",title:"stampPageTitle",subtitle:"stampPageSubtitle",progress:"stampProgressTitle",howto:"stampHowtoTitle",step1:"stampStep1",step2:"stampStep2",step3:"stampStep3",caution:"stampCaution",list:"stampListTitle",empty:"stampEmpty",completeTitle:"completeTitle",completeBody:"completeBody",test:"stampTestLabel",warning:"stampResetWarning",reset:"resetButton",returnHome:"stampReturn"};
  function getStorage(key) { try {return localStorage.getItem(key);}catch{return null;} }
  function putStorage(key,value) { try{localStorage.setItem(key,value); return true;}catch{return false;} }
  function removeStorage(key) { try {localStorage.removeItem(key); return true;}catch{return false;} }
  let saved = {};
  try {
    const parsed=JSON.parse(getStorage(STORAGE_KEY) || "{}");
    if(parsed && typeof parsed === "object" && !Array.isArray(parsed)) saved=parsed;
  } catch { saved={}; }
  let lang = Object.prototype.hasOwnProperty.call(LANG_NAMES,getStorage(LANGUAGE_KEY)) ? getStorage(LANGUAGE_KEY) : "ja";
  let filter="all";
  let scanResult=null;
  let saveError=false;

  function countStamps(){return SPOTS.filter(s=>saved[s.id]===true).length;}
  function renderLanguageOptions(){
    const options=el("languageOptions");
    options.replaceChildren();
    for(const [code,label] of Object.entries(LANG_NAMES)){
      if(code===lang) continue;
      const b=document.createElement("button");
      b.type="button";b.className="language-option";b.setAttribute("role","menuitem");b.textContent=label;
      b.addEventListener("click",()=>{lang=code; putStorage(LANGUAGE_KEY,code);render(); closeMenu();el("languageToggle").focus();});
      options.appendChild(b);
    }
  }
  function closeMenu(){el("languageOptions").hidden=true;el("languageToggle").setAttribute("aria-expanded","false");}
  el("languageToggle").addEventListener("click",()=>{
    if(!el("languageOptions").hidden){closeMenu();return;}
    renderLanguageOptions(); el("languageOptions").hidden=false;el("languageToggle").setAttribute("aria-expanded","true");
  });
  document.addEventListener("click",ev=>{if(!el("languagePicker").contains(ev.target)) closeMenu();});
  document.addEventListener("keydown",ev=>{if(ev.key==="Escape") closeMenu();});

  function notice(message,isError=false){
    const node=el("scanNotice"); node.hidden=false;node.classList.toggle("is-error",isError);node.textContent=message;
  }
  function drawList(){
    const list=el("stampList"); const t=TEXT[lang]; list.replaceChildren();
    let visible=0;
    SPOTS.forEach((spot,index)=>{
      const acquired=saved[spot.id]===true;
      if(filter==="acquired" && !acquired || filter==="missing" && acquired) return;
      visible++;
      const article=document.createElement("article");
      article.className="stamp-card"+(acquired?" acquired":"");
      article.dataset.spot=spot.id;
      const symbol=document.createElement("div"); symbol.className="stamp-symbol";symbol.setAttribute("aria-hidden","true");symbol.textContent=acquired?spot.mark:"？";
      const info=document.createElement("div");info.className="stamp-info";
      const num=document.createElement("small");num.textContent=`SPOT ${String(index+1).padStart(2,"0")}`;
      const name=document.createElement("h3"); name.textContent=spot.names[lang];
      const status=document.createElement("p");status.className="stamp-status";status.textContent=acquired?t.acquired:t.missing;
      const link=document.createElement("a");link.className="stamp-history-link";link.href=`history.html#${encodeURIComponent(spot.id)}`;link.textContent=t.history+" →";
      info.append(num,name,status,link);article.append(symbol,info);list.appendChild(article);
    });
    el("stampEmpty").hidden=visible!==0;
  }
  function render(){
    const t=TEXT[lang];document.documentElement.lang={ja:"ja",en:"en",zh:"zh-CN",ko:"ko"}[lang];document.title=`${t.title} | ${t.site}`;
    for(const [key,id] of Object.entries(labels)) el(id).textContent=t[key];
    el("currentLanguage").textContent=LANG_NAMES[lang];
    const count=countStamps();
    el("count").textContent=count;el("totalCount").textContent=SPOTS.length;
    el("progressBar").style.width=`${count/SPOTS.length*100}%`;
    el("progressTrack").setAttribute("aria-valuenow",String(count));
    el("progressTrack").setAttribute("aria-valuemax",String(SPOTS.length));
    el("progressTrack").setAttribute("aria-label",t.progress);
    el("progressMessage").textContent=count===SPOTS.length?t.done:t.remaining(SPOTS.length-count);
    el("completeMessage").hidden=count!==SPOTS.length;
    for(const [type,caption] of [["all",t.all],["missing",t.missingFilter],["acquired",t.acquiredFilter]]){
      const b=document.querySelector(`.stamp-filter[data-filter="${type}"]`);
      b.textContent=caption;b.classList.toggle("is-active",filter===type);b.setAttribute("aria-pressed",String(filter===type));
    }
    drawList();
    if(saveError) notice(t.savedFail,true);
    else if(scanResult){
      if(scanResult.type==="invalid") notice(t.invalid,true);
      else {
        const spot=SPOTS.find(s=>s.id===scanResult.id);
        if(spot)notice(scanResult.type==="earned"?t.earned(spot.names[lang]):t.already(spot.names[lang]));
      }
    }
  }

  document.querySelectorAll(".stamp-filter").forEach(button=>button.addEventListener("click",()=>{filter=button.dataset.filter;render();}));
  el("resetButton").addEventListener("click",()=>{
    if(!window.confirm(TEXT[lang].confirm))return;
    if(!removeStorage(STORAGE_KEY)){saveError=true;render();return;}
    saved={};scanResult=null;saveError=false;
    // リセット後に更新した際、QRリンクから自動再取得されないようにする
    if(new URLSearchParams(location.search).has("spot")){
      try{history.replaceState(null,"",location.pathname+location.hash);}catch{}
    }
    render();notice(TEXT[lang].resetDone);
  });
  const params = new URLSearchParams(window.location.search);
  if(params.has("spot")){
    const id=params.get("spot");
    const valid=SPOTS.find(s=>s.id===id);
    if(!valid)scanResult={type:"invalid"};
    else if(saved[id]===true)scanResult={type:"already",id};
    else{
      saved[id]=true;
      if(putStorage(STORAGE_KEY,JSON.stringify(saved)))scanResult={type:"earned",id};
      else {saved[id]=false;saveError=true;}
    }
  }
  render();
})();
