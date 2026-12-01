(()=>{
  const drawer=document.getElementById('drawer'),shade=document.getElementById('drawerShade');
  const open=()=>{drawer?.classList.add('open');shade?.classList.add('show')};
  const close=()=>{drawer?.classList.remove('open');shade?.classList.remove('show')};
  document.getElementById('menuOpen')?.addEventListener('click',open);
  document.getElementById('menuClose')?.addEventListener('click',close);
  shade?.addEventListener('click',close);
  drawer?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

  const firstGiftStatus=(()=>{try{let status=localStorage.getItem('enniaFirstKagamiGift')||'';if(!status&&localStorage.getItem('enniaResult')){status='available';localStorage.setItem('enniaFirstKagamiGift',status)}return status}catch{return ''}})();
  const dailyPrice=document.getElementById('dailyPrice'),dailyAction=document.getElementById('dailyAction'),dailyTrialNote=document.getElementById('dailyTrialNote');
  if(firstGiftStatus==='available'){
    if(dailyPrice)dailyPrice.textContent='初回特典 ¥0';
    const dailyPaidAction=document.getElementById('dailyPaidAction');
    if(dailyPaidAction)dailyPaidAction.hidden=false;
    if(dailyTrialNote)dailyTrialNote.textContent='地下庭園を歩いてくれた人は初回1枚無料。次回から ¥190。';
    if(dailyAction){dailyAction.textContent='初回特典で1枚お願いする';dailyAction.href='./purchase.html?product=kagami-1&trial=1';}
  }else if(dailyTrialNote){
    dailyTrialNote.textContent='1回 ¥190。地下庭園を歩いた人は初回だけ無料です。';
  }

  const spreadNames={3:'流れのカガミ',5:'深掘りのカガミ',9:'庭園のカガミ',25:'運命の庭園',36:'グラン・タブロー'};
  const spreadPrices={3:390,5:590,9:890,25:1490,36:1990};
  document.querySelectorAll('[data-spread]').forEach(el=>el.addEventListener('click',()=>{
    const n=+el.dataset.spread; const form=document.getElementById('kagamiOrder');
    if(!form)return; document.getElementById('spreadCount').value=n; document.getElementById('orderTitle').textContent=`${n}枚・${spreadNames[n]}`;document.getElementById('orderPrice').textContent=`¥${spreadPrices[n].toLocaleString('ja-JP')}`;form.hidden=false;document.getElementById('theme').focus({preventScroll:true});form.scrollIntoView({behavior:'smooth',block:'center'});
  }));
  document.getElementById('kagamiOrder')?.addEventListener('submit',e=>{
    e.preventDefault(); const n=+document.getElementById('spreadCount').value;const theme=document.getElementById('theme')?.value||'総合';
    const u=new URL('./purchase.html',location.href);u.searchParams.set('product',`kagami-${n}`);u.searchParams.set('theme',theme);location.href=u.href;
  });

  const gemNames={1:'ダイヤモンド',2:'ローズクォーツ',3:'シトリン',4:'オパール',5:'アメジスト',6:'サファイア',7:'トパーズ',8:'ルビー',9:'クリスタル'};
  const gemEmoji={1:'💠',2:'🌸',3:'🌟',4:'🫧',5:'🔮',6:'🌌',7:'☀️',8:'❤️‍🔥',9:'❄️'};
  const flowerNames={sp:'チューリップ',sx:'バラ',so:'ネモフィラ'};
  const gardenBookKey = 'enniaGardenBook';
  window.enniaGardenBook = {
    list() {
      const saves = JSON.parse(localStorage.getItem(gardenBookKey) || '[]');
      if (!Array.isArray(saves)) throw new Error('Invalid garden book');
      return saves;
    },
    save(garden) {
      const saves = this.list();
      if (saves.some(save => save.id === garden.id)) return;
      localStorage.setItem(gardenBookKey, JSON.stringify([garden, ...saves]));
    }
  };

  const niwa = document.getElementById('niwaState');
  if (niwa) loadGardenBook();

  function loadGardenBook() {
    const status = document.getElementById('niwaStatus');
    try {
      const saves = window.enniaGardenBook.list();
      niwa.replaceChildren();
      if (!saves.length) {
        const empty = document.createElement('p');
        empty.textContent = 'まだ保存した庭はありません。無料診断の結果から、庭に名前をつけて保存できます。';
        niwa.append(empty);
      }
      for (const save of saves) {
        const { profile } = save;
        const entry = document.createElement('details');
        entry.className = 'panel';
        const heading = document.createElement('summary');
        const date = new Date(save.saved_at);
        const savedDate = Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', dateStyle: 'medium' }).format(date);
        heading.textContent = [save.garden_name || '名前のない庭', savedDate, `No. ${save.garden_no}`].filter(Boolean).join(' · ');
        entry.append(heading);
        const gem = id => [gemEmoji[id], gemNames[id]].filter(Boolean).join(' ');
        const fields = [
          ['メインジュエル', gem(profile.main)],
          ['ジュエルグロウ', gem(profile.glow)],
          ['ジュエリーボックス', (profile.tri || []).map(gem).join(' → ')],
          ['ソウルフラワー', (profile.flowers || []).map(flower => flowerNames[flower] || '').join(' → ')]
        ];
        for (const [label, value] of fields) {
          const row = document.createElement('p');
          row.textContent = `${label}　${value || '記録なし'}`;
          entry.append(row);
        }
        const read = document.createElement('a');
        read.className = 'pill-link';
        read.href = './diagnosis.html?garden=' + encodeURIComponent(save.id);
        read.textContent = '診断結果を読み返す';
        entry.append(read);
        niwa.append(entry);
      }
    } catch {
      status.textContent = 'ワタシノニワ帳を開けませんでした。ブラウザの保存設定を確認してください。';
    }
  }

  const products={
    'kagami-1':{icon:'🔮',name:'今日のカガミ・1枚',price:190,desc:'今日のテーマをルノルマン1枚で。'},
    'kagami-3':{icon:'🔮',name:'3枚・流れのカガミ',price:390,desc:'カードを文章としてつなぎ、流れを読む。'},
    'kagami-5':{icon:'🔮',name:'5枚・深掘りのカガミ',price:590,desc:'ひとつの悩みを中心から深掘り。'},
    'kagami-9':{icon:'🔮',name:'9枚・庭園のカガミ',price:890,desc:'3×3の配置で複数の角度から読む。'},
    'kagami-25':{icon:'💎',name:'25枚・運命の庭園',price:1490,desc:'5×5で距離・方向・カード群まで俯瞰。'},
    'kagami-36':{icon:'🌙',name:'36枚・グラン・タブロー',price:1990,desc:'36枚すべてで今の景色を広く読む。'},
    'pass-1m':{icon:'🔮',name:'今日のカガミ 1か月パス',price:2990,desc:'1日1回。約100円/日。'},
    'pass-3m':{icon:'🔮',name:'今日のカガミ 3か月パス',price:6990,desc:'1日1回。約78円/日。'},
    'pass-6m':{icon:'🔮',name:'今日のカガミ 6か月パス',price:8990,desc:'1日1回。約50円/日。'},
    'pass-1y':{icon:'✨',name:'今日のカガミ 1年パス',price:10990,desc:'1日1回。約30円/日。いちばんお得。'},
    'deep':{icon:'💎',name:'チカテイエンノオク',price:1960,desc:'「なぜ私はこうなる？」まで深く読む。'},
    'love':{icon:'💗',name:'コイノニワ',price:700,desc:'恋愛に絞って地下庭園を読み直す。'},
    'work':{icon:'🌿',name:'シゴトノニワ',price:700,desc:'仕事で光る場所・疲れやすい場所を読む。'},
    'pair':{icon:'🌙',name:'フタリノニワ',price:1100,desc:'二つの庭が隣り合うときの景色を読む。'},
    'map':{icon:'🗺️',name:'チカテイエンノ地図',price:5980,desc:'コイ・シゴト・チカテイエンノオクをひとつの地図として読む完全版。今日のカガミ3か月パスつき。'},
  };
  Object.entries({...products}).forEach(([key,val])=>{
    products[`gift-${key}`]={icon:'🎁',name:`${val.name}を贈る`,price:val.price,desc:`${val.desc} 受け取った人が自分のアカウントで使えます。`};
  });

  const purchase=document.getElementById('purchaseProduct');
  if(purchase){
    const qs=new URLSearchParams(location.search),key=qs.get('product')||'kagami-1',p=Object.hasOwn(products,key)?products[key]:null;
    const isGift=key.startsWith('gift-'),baseKey=isGift?key.slice(5):key;
    const isKagami=baseKey.startsWith('kagami-')||baseKey.startsWith('pass-');

    const isTrial=!isGift&&baseKey==='kagami-1'&&qs.get('trial')==='1'&&firstGiftStatus==='available';
    if(!p){
      const message=document.createElement('p');
      message.textContent='このメニューは現在受け付けていません。';
      const back=document.createElement('a');
      back.href='./kagami.html';
      back.textContent='カガミノニワのメニューを見る';
      purchase.replaceChildren(message,back);
      return;
    }
    document.title=`${p.name}｜エニア1944`;
    document.getElementById('productIcon').textContent=p.icon;
    document.getElementById('productName').textContent=p.name;
    document.getElementById('productDesc').textContent=p.desc;
    document.getElementById('productPrice').textContent=isTrial?'¥0':`¥${p.price.toLocaleString('ja-JP')}`;
    const extras=[],theme=['恋愛','仕事','人間関係','自分自身','総合'].find(value=>value===qs.get('theme'));
    if(theme)extras.push(`テーマ：${theme}`);
    if(baseKey==='map')extras.push('購入特典：今日のカガミ3か月パス');
    if(isTrial)extras.push('地下庭園 初回特典 / 次回から ¥190');
    document.getElementById('purchaseExtra').textContent=extras.join(' / ');
    const checkout=document.getElementById('checkoutButton'),notice=document.getElementById('checkoutNotice');
    if(isKagami&&!isGift){
      if(isTrial){
        document.querySelector('.page-hero h1').textContent='初回1枚引きのお申し込み';
        document.querySelector('.page-hero p').textContent='診断を終えた方は、初回の1枚引きを無料でお申し込みいただけます。';
      }
      const request=document.getElementById('lineRequestText');
      const include=document.getElementById('includeGarden');
      const gardenNote=document.getElementById('lineGardenNote');
      const lineCopyStatus=document.getElementById('lineCopyStatus');
      let profile=null;
      try{
        const id=qs.get('garden');
        profile=id ? window.enniaGardenBook.list().find(entry=>entry.id===id)?.profile
          : JSON.parse(localStorage.getItem('enniaResult')||'null');
      }catch{}
      const usable=typeof profile?.number==='string'&&/^\d{4}$/.test(profile.number)
        && Number(profile.number)>=1&&Number(profile.number)<=1944
        && Object.hasOwn(gemNames,profile.main)&&Object.hasOwn(gemNames,profile.glow)
        && Array.isArray(profile.flowers)&&profile.flowers.length===3
        && profile.flowers.every(flower=>Object.hasOwn(flowerNames,flower));
      document.getElementById('includeGardenOption').hidden=!usable;
      gardenNote.textContent=usable
        ? '添付すると、エニアの診断結果とルノルマンを重ねた読み解きを希望できます。'
        : '診断結果を添える場合は、無料診断を終えてからお申し込みください。';
      function formatRequest(){
        const lines=isTrial ? ['初回1枚引き（無料）をお願いします。']
          : ['カガミノニワを申し込みたいです。',p.name+'（¥'+p.price.toLocaleString('ja-JP')+'）'];
        if(theme)lines.push('テーマ：'+theme);
        if(usable&&include.checked){
          lines.push('エニア×ルノルマンの読み解きを希望します。',
            '庭番号：'+profile.number,
            'メインジュエル：'+gemNames[profile.main]+'／カガヤキ：'+gemNames[profile.glow],
            'ソウルフラワー：'+profile.flowers.map(flower=>flowerNames[flower]).join('、'));
        }
        request.value=lines.join('\n');
        lineCopyStatus.textContent='';
      }
      include.addEventListener('change',formatRequest);
      formatRequest();
      document.getElementById('lineRequest').hidden=false;
      document.getElementById('copyLineRequest').onclick=async()=>{
        try{
          await navigator.clipboard.writeText(request.value);
          lineCopyStatus.textContent='申込文をコピーしました。LINEのトークに貼り付けて送信してください。';
        }catch{
          request.focus();
          request.select();
          lineCopyStatus.textContent='選択した申込文をコピーしてください。';
        }
      };
      checkout.href='https://lin.ee/zbhL5An';
      checkout.textContent=isTrial?'LINEで初回1枚引きを申し込む':'LINEで申し込む';
      notice.textContent=isTrial
        ? '申込文をコピーして、エニア1944のLINEトークに送ってください。鑑定結果は同じトークにお返しします。'
        : '申込文をコピーして、エニア1944のLINEトークに送ってください。お支払い方法と鑑定結果は同じトークでご案内します。';
      return;
    }
    checkout.textContent='受付準備中';
    if(notice){
      if(isGift)notice.textContent='購入後、受け取り用の案内を発行し、相手が自分のアカウントで受け取る形です。';
      else if(isKagami)notice.textContent='初回無料の1枚引きは、無料診断の結果からお申し込みください。';
      else if(baseKey==='map')notice.textContent='購入後、コイ・シゴト・チカテイエンノオクの完全版が開きます。特典として今日のカガミ3か月パスが付きます。';
      else notice.textContent='購入後、この庭の続きが開きます。';
    }
    checkout?.addEventListener('click',e=>{
      e.preventDefault();
      if(notice)notice.textContent='このメニューは受付準備中です。';
    });
  }
})();