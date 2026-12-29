'use strict';
(()=>{
  const root=document.getElementById('td-atelier');
  const app=root.querySelector('.salon'),area=app.querySelector('.area'),save=app.querySelector('.save');
  const stock = {
    "3085": [
      "Колье Карамельный каскад",
      130977,
      "003578-1",
      818
    ],
    "3076": [
      "Колье Пурпурный каскад",
      130977,
      "003578",
      818
    ],
    "3104": [
      "Колье Ночная волна",
      79777,
      "001158",
      818
    ],
    "3910": [
      "Колье Гранжевый шик",
      36477,
      "002943",
      818
    ],
    "9597": [
      "Чокер Нежность магнетизма",
      25777,
      "3815:3814",
      818
    ],
    "4934": [
      "Колье Сияние сердца",
      23477,
      "003207",
      818
    ],
    "2944": [
      "Колье Божественное сияние",
      23577,
      "003691",
      818
    ],
    "2938": [
      "Колье Небесный свет",
      23577,
      "003690",
      818
    ],
    "2948": [
      "Колье Царский крест",
      23577,
      "003689",
      818
    ],
    "2996": [
      "Колье Итальянский сад",
      37377,
      "002619",
      818
    ],
    "2908": [
      "Колье Сладкая ягода",
      11377,
      "002629",
      818
    ],
    "3870": [
      "Колье Золотая асимметрия",
      30477,
      "003369",
      818
    ],
    "2832": [
      "Колье Игра льва",
      24177,
      "003407",
      818
    ],
    "6763": [
      "Колье Изысканный триарх",
      26377,
      "003411",
      818
    ],
    "3081": [
      "Серьги Пурпурный каскад",
      44477,
      "003576",
      821
    ],
    "12313": [
      "Серьги Барочная симфония",
      20477,
      "002221",
      821
    ],
    "7188": [
      "Серьги Вишневый сад",
      18777,
      "002582",
      821
    ],
    "7184": [
      "Серьги Черное золото",
      32577,
      "001161",
      821
    ],
    "7165": [
      "Серьги Золотая Византия",
      21877,
      "003724",
      821
    ],
    "12370": [
      "Серьги Сияние звезд",
      6777,
      "2210:2211:2212",
      821
    ],
    "12420": [
      "Серьги Хищный блеск",
      10077,
      "002208",
      821
    ],
    "2976": [
      "Браслет Алая страсть",
      34477,
      "003797",
      815
    ],
    "1980": [
      "Браслет Пурпурный каскад",
      34877,
      "003577-1",
      815
    ],
    "6525": [
      "Браслет Вишневый сад",
      21777,
      "002605",
      815
    ],
    "2601": [
      "Браслет Крест Византии",
      18777,
      "003715",
      815
    ],
    "2591": [
      "Браслет Вдохновение Византии",
      18777,
      "003708",
      815
    ],
    "2604": [
      "Браслет Блеск императорской столицы",
      22677,
      "003716",
      815
    ],
    "3108": [
      "Браслет Ночная волна",
      32577,
      "001101",
      815
    ],
    "2478": [
      "Браслет Розовый бунтарь",
      19577,
      "002929",
      815
    ],
    "2486": [
      "Браслет Розовый рок",
      20877,
      "002927",
      815
    ],
    "3033": [
      "Браслет Искушение",
      39977,
      "003785",
      815
    ],
    "6366": [
      "Браслет Солнечные цветы",
      23477,
      "002609",
      815
    ],
    "7069": [
      "Браслет Аметистовый вечер",
      42177,
      "000969",
      815
    ],
    "1749": [
      "Брошь Снегирь на рябине",
      8477,
      "002234",
      817
    ],
    "7140": [
      "Брошь Королевское сияние",
      11877,
      "001759",
      817
    ],
    "7955": [
      "Брошь Тропический лист",
      4777,
      "002275",
      817
    ],
    "7177": [
      "Брошь Алая страсть",
      11277,
      "001756",
      817
    ],
    "1853": [
      "Брошь Магия лотоса",
      21677,
      "003700",
      817
    ],
    "9036": [
      "Брошь Алхимия магнетизма",
      23577,
      "3818:3822",
      817
    ],
    "2762": [
      "Брошь Золотой ананас",
      14077,
      "001077",
      817
    ],
    "1865": [
      "Брошь Клубничный акцент",
      9777,
      "002627",
      817
    ],
    "2746": [
      "Брошь Благородство Нелли",
      23577,
      "003701",
      817
    ],
    "2750": [
      "Брошь Вдохновение Нелли",
      16777,
      "003359",
      817
    ],
    "6580": [
      "Брошь Сапфировое созвездие",
      21677,
      "003697",
      817
    ],
    "9486": [
      "Кольцо Королевское сияние",
      25377,
      "002361",
      819
    ],
    "4029": [
      "Кольцо Хрустальный цветок",
      15377,
      "002359",
      819
    ],
    "4867": [
      "Кольцо Хрустальный каскад",
      15377,
      "002360",
      819
    ],
    "12113": [
      "Ободок Вишневый сад",
      16500,
      "002597",
      820
    ],
    "8152": [
      "Корона Жемчужный ореол",
      61177,
      "002204",
      820
    ],
    "12867": [
      "Ободок Ягодное изобилие",
      24377,
      "002595",
      820
    ],
    "8317": [
      "Брелок Гранатовая искра",
      8777,
      "1091:1093:1094:1562:1563",
      816
    ],
    "8118": [
      "Брелок Матрешка-талисман",
      10177,
      "003389",
      816
    ],
    "8268": [
      "Брелок Звезда Эрцгаммы",
      11677,
      "003646",
      816
    ],
    "6520": [
      "Анклет Кристальная линия",
      22277,
      "003501",
      822
    ],
    "6369": [
      "Анклет Цветной акцент",
      20977,
      "003489",
      822
    ],
    "6523": [
      "Портупея Сердце",
      37477,
      "003498",
      822
    ]
  };
  const collections=[
    ['Pink Vanilla',[2478,3910,2486],'Розовые кристаллы на чёрном фоне.'],
    ['Алхимия магнетизма',[9597,9036,1853],'Чокер с крупной цепью и броши в форме цветов.'],
    ['Аристократка',[4934],'Колье с подвеской в форме сердца.'],
    ['Византия',[2601,2948,2604,2944,2938,2591],'Кресты с цветными камнями на цепочках и браслетах.'],
    ['Драгоценная',[3085,3104,3033,3076,3108],'Колье с длинными подвесками и браслеты с крупными кристаллами.'],
    ['Звезда Эрцгаммы',[8268],'В центре украшения — двенадцатиконечная звезда.'],
    ['Лето любви',[6525,2908,1865,2996,6366,2762],'Вишни на браслете, клубника на тонкой цепочке и брошь в виде ананаса.'],
    ['Нелли',[2746,3870,2750,6580],'Броши для лацкана жакета и многорядные бусы.'],
    ['Сфумато',[2832,6763],'Медальоны и цепи с рельефными деталями.']
  ];
  const categories=[
    [818,'Колье',3104],[821,'Серьги',12313],[815,'Браслеты',2976],[817,'Броши',1749],
    [819,'Кольца',9486],[820,'Ободки',12113],[816,'Брелоки',8317],[822,'Украшения для тела',6520]
  ];
  const sets=[['Пурпурный каскад',[3076,3081,1980]],['Вишнёвый сад',[7188,6525,12113]],['Ночная волна',[3104,3108]]];
  const seriesOrder=[6,4,3,1,0,7,2,8,5];
  const all=Object.keys(stock).map(Number),modes=['collections','types','sets','gifts'];
  const budgets=[10000,25000,50000,0];
  let mode='collections',current={page:'home'},trail=[],chosen=new Set(),group=0,budget=25000,noSize=true,limit=8;
  function el(tag,cls='',text=''){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  }
  function icon(type){
    const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
    svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 24 24');
    const path=document.createElementNS(NS,'path');
    path.setAttribute('d',type==='heart'?'M12 21 3.5 12.5C-3 5.8 5.6-1 12 6.3 18.4-1 27 5.8 20.5 12.5Z':'M1 12h21m-6-6 6 6-6 6');
    svg.append(path);return svg;
  }
  function button(cls,text,action,val){
    const b=el('button',cls,text);
    b.type='button';b.dataset.action=action;
    if(val!==undefined)b.dataset.val=val;
    return b;
  }
  function link(label,action,val){
    const b=button('link',label,action,val);b.append(icon('arrow'));return b;
  }
  function photo(id,alt=''){
    const img=el('img');img.alt=alt;img.src='variants/images/'+id+'.webp';img.decoding='async';return img;
  }
  const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(n)+' ₽';
  const words=id=>stock[id][0].split(' ');
  const title=id=>words(id).slice(1).join(' ');
  const total=ids=>ids.reduce((s,id)=>s+stock[id][1],0);
  function mark(id,pin=false,short=false){
    const on=chosen.has(id);
    const b=button(pin?'pin':on?'action done':'action',pin?'':short?(on?'Убрать':'Выбрать'):(on?'Убрать из списка':'В мой выбор'),'toggle',id);
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',(on?'Убрать из списка. ':'Сохранить. ')+stock[id][0]);
    if(on)b.classList.add('picked');
    b.prepend(icon('heart'));return b;
  }
  function piece(id,kind='normal'){
    const compact=kind==='set';
    const card=el('div',compact?'piece set-piece':'piece');
    const b=button('open','','item',id);
    b.append(photo(id));
    if(!compact)b.append(el('span','kind',words(id)[0]));
    b.append(el('span','name',compact?words(id)[0]:title(id)),el('span','price',money(stock[id][1])));
    card.append(b,mark(id,!compact,compact));return card;
  }
  function section(name){
    const line=el('div','eyeline');
    const back=button('shop-back link','Назад','back');back.prepend(icon('arrow'));
    line.append(back);
    if(name)line.append(el('h3','',name));
    area.append(line);
  }
  function pieces(ids){
    const grid=el('div',ids.length<=3?'tiles tertiary':'tiles');
    for(const k of ids.slice(0,limit))grid.append(piece(k));
    area.append(grid);
    if(ids.length>limit){
      const row=el('div','footer');
      row.append(link('Ещё '+Math.min(8,ids.length-limit),'more'));
      area.append(row);
    }
  }
  function seriesTile(i){
    const tile=button('collection','','collection',i);
    tile.append(photo(88000+i),el('span','name',collections[i][0]));return tile;
  }
  function collectionHome(){
    const i=6,[name,ids]=collections[i];
    const hero=el('div','shop-hero'),picture=button('hero-art','','collection',i);
    picture.setAttribute('aria-label','Открыть коллекцию «'+name+'»');
    picture.append(photo(88000+i,'Образ из коллекции «'+name+'»'));
    const part=el('div','shop-feature'),tray=el('div','tray');
    for(const id of ids.slice(0,3)){
      const b=button('','','item',id);b.append(photo(id,stock[id][0]));tray.append(b);
    }
    part.append(el('h3','',name),tray,link('Смотреть коллекцию','collection',i));
    hero.append(picture,part);
    const tail=el('div','more-collections');
    for(const i of [4,3,1])tail.append(seriesTile(i));
    const more=button('all-series','Все 9 коллекций','series');more.append(icon('arrow'));
    tail.append(more);area.append(hero,tail);
  }
  function showSeries(){
    section('Все коллекции');
    const grid=el('div','tiles tertiary');
    for(const i of seriesOrder)grid.append(seriesTile(i));
    area.append(grid);
  }
  function showCollection(i){
    const [name,ids,desc]=collections[i];section('');
    const row=el('div','featureline'),info=el('div');
    info.append(el('h3','',name),el('p','',desc));row.append(photo(88000+i,'Коллекция «'+name+'»'),info);area.append(row);
    pieces(ids);
  }
  function showCategories(){
    const grid=el('div','tiles');
    for(const [code,name,id] of categories){
      const b=button('category','','category',code),line=el('span','line');
      line.append(el('span','name',name),icon('arrow'));b.append(photo(id),line);grid.append(b);
    }
    area.append(grid);
  }
  function showCategory(code){
    const [,name,id]=categories.find(t=>t[0]===code);section(name);
    pieces([id,...all.filter(x=>stock[x][3]===code&&x!==id)]);
  }
  function showSets(){
    const tabs=el('div','choice-row');sets.forEach(([name],i)=>{
      const b=button('',name,'group',i);b.setAttribute('aria-pressed',String(group===i));tabs.append(b);
    });
    const grid=el('div','tiles set-grid'+(sets[group][1].length===3?' tertiary':''));
    const ids=sets[group][1];
    ids.forEach(id=>grid.append(piece(id,'set')));
    const footer=el('div','footer'),selections=ids.filter(id=>chosen.has(id));
    footer.append(el('span','summary',selections.length?'Выбрано на '+money(total(selections)):'Весь комплект · '+money(total(ids))));
    if(selections.length===ids.length)footer.append(link('В мой список','saved'));
    else footer.append(button('action','Выбрать весь комплект','complete'));
    area.append(tabs,grid,footer);
  }
  function showGifts(){
    const filters=el('div','filters'),nav=el('div','choice-row');
    for(const amount of budgets){
      const b=button('',amount?'До '+money(amount):'Любая сумма','budget',amount);
      b.setAttribute('aria-pressed',String(budget===amount));nav.append(b);
    }
    const label=el('label'),box=el('input');
    box.type='checkbox';box.checked=noSize;
    label.append(box,'Не знаю размер');
    filters.append(nav,label);area.append(filters);
    const pool=[...new Set([1749,12313,8317,2762,12370,7955,2908,7188,9486,7069,2996,2601,3085,...all])];
    const ids=pool.filter(k=>(!budget||stock[k][1]<=budget)&&(!noSize||[816,817,821].includes(stock[k][3])));
    pieces(ids);
  }
  function detail(id){
    const [name,price,sku]=stock[id];
    section('');
    const row=el('div','details'),copy=el('div');
    copy.append(el('span','kind',words(id)[0]+(sku?' · Арт. '+sku:'')),el('h3','',title(id)),el('p','price',money(price)),mark(id));
    const groupIndex=sets.findIndex(s=>s[1].includes(id));
    if(groupIndex!==-1)copy.append(link('К комплекту','setfrom',groupIndex));
    if(chosen.has(id))copy.append(link('Мой выбор','saved'));
    row.append(photo(id,name),copy);area.append(row);
  }
  function selection(){
    section('Мой выбор');
    if(!chosen.size){
      const wrap=el('div','empty'),right=el('div');
      right.append(el('p','','Нажмите на сердечко у украшения. Здесь соберётся список для визита в галерею.'),link('Выбрать украшения','start'));
      wrap.append(photo(88003,'Византия'),right);area.append(wrap);return;
    }
    for(const id of chosen){
      const line=el('div','saved-line'),label=button('','','item',id),remove=button('remove','×','toggle',id);
      label.append(el('span','name',stock[id][0]),el('span','kind','Арт. '+stock[id][2]));
      remove.setAttribute('aria-label','Убрать из списка. '+stock[id][0]);
      line.append(photo(id),label,el('span','price',money(stock[id][1])),remove);area.append(line);
    }
    const foot=el('div','footer');
    foot.append(el('span','summary','Итого · '+money(total([...chosen]))),button('action','Уточнить наличие','message'));
    area.append(foot,el('p','shop-note','Список можно показать в галерее на 1-й Тверской-Ямской, 2А. Украшения не забронированы.'));
  }
  function message(){
    section('Текст для консьержа');
    const lines=['Добрый день! Хочу приехать в галерею на Тверской. Подскажите, какие из этих украшений сейчас можно посмотреть?',''];
    for(const k of chosen)lines.push(stock[k][0]+' · арт. '+stock[k][2]);
    area.append(el('p','receipt',lines.join(String.fromCharCode(10))),el('p','shop-note','Черновик можно скопировать. Сообщение не отправлено.'));
  }
  function paint(){
    area.replaceChildren();
    save.querySelector('span').textContent='Мой выбор'+(chosen.size?' · '+chosen.size:'');
    save.classList.toggle('has',chosen.size>0);
    for(const b of app.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode&&current.page!=='saved'&&current.page!=='message'));
    if(current.page==='home')({collections:collectionHome,types:showCategories,gifts:showGifts,sets:showSets})[mode]();
    else ({item:detail,category:showCategory,collection:showCollection,series:showSeries,saved:selection,message})[current.page](current.val);
  }
  function start(key){
    mode=key;current={page:'home'};trail=[];limit=8;
  }
  function update(key='',val='',restoreFocus=false){
    paint();
    if(restoreFocus){
      const keep=[...area.querySelectorAll('button')].find(b=>b.dataset.action===key&&(b.dataset.val||'')===val);
      (keep||area.querySelector('button')||save).focus({preventScroll:true});
    }
    root.dispatchEvent(new CustomEvent('catalogmode',{detail:mode}));
  }
  app.addEventListener('change',e=>{
    if(e.target.matches('input[type=checkbox]')){
      noSize=e.target.checked;limit=8;update();
      area.querySelector('input').focus({preventScroll:true});
    }
  });
  app.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const key=b.dataset.action,id=Number(b.dataset.val),val=b.dataset.val||'';
    let targetKey=key,targetVal=val,focus=area.contains(b);
    if(b.dataset.mode)start(b.dataset.mode);
    else if(key==='toggle'){
      if(chosen.has(id))chosen.delete(id);else chosen.add(id);
      app.querySelector('.sr').textContent=stock[id][0]+(chosen.has(id)?' в списке':' удалено из списка');
    }else if(key==='complete'){
      for(const k of sets[group][1])chosen.add(k);
      targetKey='saved';app.querySelector('.sr').textContent='Комплект добавлен в список';
    }else if(key==='budget'){budget=id;limit=8}
    else if(key==='group')group=id;
    else if(key==='more'){const next=area.querySelectorAll('.piece').length;limit+=8;update();area.querySelectorAll('.piece .open')[next]?.focus({preventScroll:true});return}
    else if(key==='start')start('types');
    else if(key==='setfrom'){group=id;start('sets');targetKey='group'}
    else if(key==='back'||(key==='saved'&&current.page==='saved')){
      const prior=trail.pop();current=prior?.current||{page:'home'};limit=prior?.limit||8;targetKey=prior?.key;targetVal=prior?.val;
    }else if(['series','category','collection','item','saved','message'].includes(key)){
      trail.push({current,limit,key,val});limit=8;current={page:key,val:Number.isInteger(id)?id:null};targetKey='back';targetVal='';focus=true;
    }
    update(targetKey,targetVal,focus);
    if (b.dataset.mode || ['item','category','collection','series','saved','message','setfrom','start','back'].includes(key)) {
      document.getElementById('jewelry').scrollIntoView({behavior:'instant'});
    }
  });

  root.addEventListener('startcatalog', e=>{
    start(modes.includes(e.detail)?e.detail:'collections');
    paint();
  });
})();
