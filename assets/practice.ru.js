/* 마지막 장 · 실전 연습장: 이산위상 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만)
   map(픽셀 지도사무소) · tile(바닥 타일 공장) · clock(나머지 시계탑) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H;
var root=document.getElementById('sim');if(!root)return;
function el(tag,cls,html,par){return H(tag,cls,html,par);}
function sv(par,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label});s.style.maxWidth=w+'px';par.appendChild(s);return s;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':12,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
function says(lines){return lines.map(function(l){return '<div class="say" data-who="'+l[0]+'"><img class="who" data-who="'+l[0]+'" data-mood="'+l[1]+'" alt="" aria-hidden="true"><div><b class="name">'+window.Cast.names[l[0]]+'</b><p>'+l[2]+'</p></div></div>';}).join('');}
function card(par,lab,val,good){return '<div class="'+(good===true?'good':good===false?'bad':'')+'"><span>'+lab+'</span><b>'+val+'</b></div>';}

/* ── 탭 ── */
var SC=[{k:'map',t:'Pixel Map Office'},{k:'tile',t:'Фабрика напольной плитки'},{k:'clock',t:'Остаточная башня часов'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='map';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Ситуация</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Green box · market environment (conditions I cannot change)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Blue box · my decision',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 задания — автоматическая проверка после действий',ms);var ml=el('ol',null,null,ms);
  var back=el('p','note','Повторить изученное: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){var li=el('li',null,'<b>'+m+'</b> <span class="mstat note">Not yet tried</span>',F.ml);return li;});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(state==='ok'){s.className='mstat g';s.textContent='Pass ✓';}else if(state==='try'){s.className='mstat a';s.textContent='In progress';}};}
function radioRow(par,label,opts,cur,on){el('span','glabel',label,par);var bs=opts.map(function(o){var b=el('button','bt',o[1],par);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function sliderRow(par,label,min,max,step,val,fmt,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var r=el('input',null,null,w);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=el('span','val',fmt(val),w);r.oninput=function(){v.textContent=fmt(+r.value);on(+r.value);};return r;}

/* ═════════ 1. 픽셀 지도사무소 ═════════ */
(function(){
  var p=panes.map,F=frame(p,{title:'Pixel Map Office — how many islands and lakes should we count?',
    situ:'Receive an aerial photo as pixels (a discrete space), count the islands (land masses) and lakes (water bodies), and submit a report. You must set a "neighbor rule" (4-neighbor / 8-neighbor) for land pixels and water pixels separately. The customer wants a report consistent with common sense: "a ring-shaped island is one island, and the lake inside is separate from the sea."',
    back:'<a href="../12_pixel_paradox.html">Глава 12: парадокс связности пикселей</a> · <a href="../13_khalimsky.html">Глава 13: Халимский</a> · <a href="../06_connectedness.html">Глава 06: связность</a>'});
  var MAPS={A:{n:'Map A · rhombus ring island',g:function(x,y){return Math.abs(x-6)+Math.abs(y-6)===4?1:0;}},
            B:{n:'Map B · diagonal river and two islands',g:function(x,y){if(x===y)return 0;if(Math.abs(x-y)===1)return 0;return (x<y?(x<4&&y<10):(y<5&&x>5&&x<11))?1:0;}},
            C:{n:'Map C · checkered tidal flat',g:function(x,y){return (x>2&&x<10&&y>2&&y<10)?((x+y)%2===0?1:0):0;}}};
  var N=13,st={m:'A',L:'4',W:'4'},hist={paradoxSeen88:false,maps:{},changed:false};
  var e=F.env;radioRow(e,'Aerial photo:',Object.keys(MAPS).map(function(k){return [k,MAPS[k].n];}),'A',function(v){st.m=v;hist.changed=true;run();});
  var d=F.dec;var d1=el('div','ctrl',null,d);radioRow(d1,'Правило для земли:',[['4','4-neighbors (cross)'],['8','8-neighbors (king moves)']],'4',function(v){st.L=v;hist.changed=true;run();});
  var d2=el('div','ctrl',null,d);radioRow(d2,'Правило для воды:',[['4','4-neighbors (cross)'],['8','8-neighbors (king moves)']],'4',function(v){st.W=v;hist.changed=true;run();});
  var mk=missions(F,['Find a rule combination without paradox and count the islands and lakes on map A as common sense dictates','Trap observation: see how map A\'s lake connects to the sea when both land and water use 8-neighborhoods','Change the condition: check whether the same combination remains paradox-free on all of maps A, B, and C']);
  var s1=sv(F.g1,300,300,'Pixel map and component coloring'),s2=sv(F.g2,300,220,'Столбчатая диаграмма числа островов и озёр по комбинациям правил');
  var D4=[[1,0],[-1,0],[0,1],[0,-1]],D8=D4.concat([[1,1],[1,-1],[-1,1],[-1,-1]]);
  function comps(G,val,rule){var lab={},c=0,D=rule==='8'?D8:D4;for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(G[y][x]!==val||lab[x+','+y])continue;c++;var q=[[x,y]];lab[x+','+y]=c;while(q.length){var a=q.pop();D.forEach(function(dd){var bx=a[0]+dd[0],by=a[1]+dd[1];if(bx<0||by<0||bx>=N||by>=N)return;if(G[by][bx]===val&&!lab[bx+','+by]){lab[bx+','+by]=c;q.push([bx,by]);}});}}return {n:c,lab:lab};}
  function grid(m){var G=[];for(var y=0;y<N;y++){G.push([]);for(var x=0;x<N;x++)G[y].push(MAPS[m].g(x,y));}return G;}
  function hasDiag(G){for(var y=0;y<N-1;y++)for(var x=0;x<N-1;x++){var a=G[y][x],b=G[y][x+1],c=G[y+1][x],dd=G[y+1][x+1];if(a===dd&&b===c&&a!==b)return true;}return false;}
  function analyze(m,L,W){var G=grid(m),l=comps(G,1,L),w=comps(G,0,W);var par=hasDiag(G)&&L===W;return {G:G,land:l,water:w,par:par};}
  function run(){var A=analyze(st.m,st.L,st.W),cols=['#a35c00','#13733a','#9b3fb5','#c9302c','#2f6f8f','#5b6874'];
    s1.innerHTML='';var cs=280/N;for(var y=0;y<N;y++)for(var x=0;x<N;x++){var v=A.G[y][x],k=x+','+y,id=v?A.land.lab[k]:A.water.lab[k];
      E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:v?cols[(id-1)%cols.length]:(id===1?'#dbe9f6':'#9cc3e6')},s1);}
    var combos=[['4','4'],['4','8'],['8','4'],['8','8']];s2.innerHTML='';
    combos.forEach(function(cb,i){var R=analyze(st.m,cb[0],cb[1]),x0=20+i*70,cur=cb[0]===st.L&&cb[1]===st.W;
      var hL=Math.min(140,R.land.n*8),hW=Math.min(140,R.water.n*20);
      E('rect',{x:x0,y:170-hL,width:22,height:hL,fill:C.a,opacity:cur?1:.45},s2);E('rect',{x:x0+26,y:170-hW,width:22,height:hW,fill:C.b,opacity:cur?1:.45},s2);
      tx(s2,x0,186,cb[0]+'/'+cb[1],{'font-weight':cur?700:400});tx(s2,x0,200,R.par?'Paradox':'Normal',{fill:R.par?C.r:C.g,'font-size':11});
      tx(s2,x0,165-hL,String(R.land.n),{'font-size':10,fill:C.a});tx(s2,x0+26,165-hW,String(R.water.n),{'font-size':10,fill:C.b});});
    tx(s2,10,14,'Orange = number of islands, blue = number of water bodies (darker is my choice)',{'font-size':11,fill:C.mu});
    var ok=!A.par;
    F.sc.innerHTML=card(0,'Island (land mass)',A.land.n+'шт.')+card(0,'Водные массивы (море + озёра)',A.water.n+'шт.')+card(0,'Парадокс диагонали',A.par?'Exists':'None',ok)+card(0,'Надёжность отчёта',ok?'Согласуется со здравым смыслом':'Требуется повторная проверка',ok);
    var fl=A.par?(st.L==='8'?'И земля, и вода переходят по диагонали. Кольцевой остров не может запереть озеро.':'Ни земля, ни вода не переходят по диагонали. Связный остров выглядит разбитым на части.'):'По диагонали переходит только одно из двух: земля или вода. Так нет противоречия.';
    F.talk.innerHTML=says([['doc',ok?'judge':'think',ok?'With this combination you can submit the report. Islands '+A.land.n+'шт., водный массив '+A.water.n+'шт.':'There is a paradox. Using the same rule for both land and water creates a contradiction on the diagonal.'],['asst','report','now '+st.L+'/'+st.W+' 규칙: 섬 '+A.land.n+'шт., водный массив '+A.water.n+'шт.'],['fly','magnify',fl],['robo','calc',st.L==='8'&&st.W==='8'?'At 8/8 everything connects, so it\'s perfect!':'We have numbers now, so let\'s submit the report as is!']]);window.Cast.fill(F.talk);
    if(st.m==='A'&&st.L==='8'&&st.W==='8')hist.paradoxSeen88=true;
    if(ok)hist.maps[st.m+st.L+st.W]=1;
    if(hist.changed){mk(0,ok&&st.m==='A'?'ok':'try');}
    if(hist.paradoxSeen88)mk(1,'ok');else if(hist.changed)mk(1,'try');
    var combo=st.L+st.W,all=['A','B','C'].every(function(m){return hist.maps[m+combo];});if(all&&ok)mk(2,'ok');else if(Object.keys(hist.maps).length)mk(2,'try');}
  run();
})();

/* ═════════ 2. 바닥 타일 공장 ═════════ */
(function(){
  var p=panes.tile,F=frame(p,{title:'Фабрика напольной плитки — сокращение затрат с помощью двух основных векторов',
    situ:'На полу площадью 48 м² укладываются плитки-параллелограммы. В полу через каждый 1 м в целочисленных точках есть отверстия для проводки, и светильники можно установить, только если вершины плитки (узлы решётки) окажутся над отверстиями. Форма плитки задаётся основными векторами u и v, площадь одной плитки равна |определителю|. Отверстия, до которых не дотягивается вершина, придётся отдельно доделывать.',
    back:'<a href="../18_lattices_modular.html">Глава 18: решётки и определитель</a> · <a href="../17_tiles_dirichlet.html">Глава 17: фундаментальные плитки</a> · <a href="../14_groups_and_matrices.html">Глава 14: матрицы</a>'});
  var A=48,st={S:10,P:30,u:[1,0],v:[0,1]},hist={changed:false,envP:{},flatSeen:false};
  var e=F.env;sliderRow(e,'Construction cost of one tile (thousand won)',5,40,1,st.S,function(x){return x+'thousand won';},function(x){st.S=x;hist.changed=true;run();});
  sliderRow(e,'Стоимость доделки одной пропущенной дыры (тыс. вон)',5,60,1,st.P,function(x){return x+'thousand won';},function(x){st.P=x;hist.changed=true;run();});
  var d=F.dec,rs=[];['x вектора u','y вектора u','x вектора v','y вектора v'].forEach(function(nm,i){rs.push(sliderRow(d,nm,-3,3,1,[1,0,0,1][i],String,function(x){if(i<2)st.u[i]=x;else st.v[i-2]=x;hist.changed=true;run();}));});
  var mk=missions(F,['Найдите пару основных векторов, отличную от (1,0)·(0,1), которая покрывает все дыры (площадь 1)','Trap observation: try making basis vectors whose determinant is 0 (flattened)','Change the condition: when the additional construction cost is greater than the building cost, check whether area 1 is the cheapest in two or more environments']);
  var s1=sv(F.g1,300,300,'Решётка и основной параллелограмм'),s2=sv(F.g2,300,220,'Graph of total cost by tile area');
  function cost(dd){return dd<=0?Infinity:Math.round(A/dd*st.S+A*(1-1/dd)*st.P);}
  function run(){var det=st.u[0]*st.v[1]-st.u[1]*st.v[0],ad=Math.abs(det);
    s1.innerHTML='';var S=22,O=150;function X(x){return O+x*S;}function Y(y){return O-y*S;}
    for(var gx=-6;gx<=6;gx++)for(var gy=-6;gy<=6;gy++)E('circle',{cx:X(gx),cy:Y(gy),r:2,fill:'#c9d1d9'},s1);
    if(ad)for(var m=-14;m<=14;m++)for(var n=-14;n<=14;n++){var px=m*st.u[0]+n*st.v[0],py=m*st.u[1]+n*st.v[1];if(Math.abs(px)<=6&&Math.abs(py)<=6)E('circle',{cx:X(px),cy:Y(py),r:4,fill:C.b},s1);}
    E('polygon',{points:[[0,0],st.u,[st.u[0]+st.v[0],st.u[1]+st.v[1]],st.v].map(function(q){return X(q[0])+','+Y(q[1]);}).join(' '),fill:'rgba(163,92,0,.25)',stroke:C.a,'stroke-width':2},s1);
    s2.innerHTML='';var best=1,bc=cost(1);for(var k=1;k<=6;k++)if(cost(k)<bc){bc=cost(k);best=k;}
    var mx=0;for(k=1;k<=6;k++)mx=Math.max(mx,cost(k));
    var pts=[];for(k=1;k<=6;k++){var cx=30+(k-1)*48,cy=180-150*cost(k)/mx;pts.push(cx+','+cy);E('circle',{cx:cx,cy:cy,r:k===ad?7:4,fill:k===best?C.g:k===ad?C.b:C.mu},s2);tx(s2,cx-4,200,String(k),{'font-size':11});}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:C.mu},s2);tx(s2,10,14,'По горизонтали: площадь плитки |определитель|, размер точек: свой выбор (синий) · минимум (зелёный)',{'font-size':11,fill:C.mu});
    var tiles=ad?A/ad:0,miss=ad?A*(1-1/ad):A,tot=cost(ad);
    F.sc.innerHTML=card(0,'Area of one tile |determinant|',ad?ad+' m²':'0 (flat)',ad===1)+card(0,'Required tiles',ad?tiles.toFixed(0)+'sheets':'невозможно',ad>0)+card(0,'Пропущенная дыра',ad?miss.toFixed(0)+'шт.':'—',ad===1)+card(0,'Total cost',ad?tot.toLocaleString()+'thousand won':'—',ad===best);
    F.talk.innerHTML=says([['doc',ad===best?'judge':'think',ad===0?'Два вектора лежат на одной прямой. Плитка вырождена и не может покрыть пол.':ad===best?'This area is the cheapest in the current environment. A good decision.':'In the current environment, the area '+best+'дешевле. Посмотрите на график.'],['asst','report','determinant '+st.u[0]+'×'+st.v[1]+' − '+st.v[0]+'×'+st.u[1]+' = '+det+'. Tile '+(ad?tiles.toFixed(0)+'sheets, missing hole '+miss.toFixed(0)+'шт.':'Вычислить нельзя')+'.'],['fly','magnify',ad===1&&!(st.u[0]===1&&st.u[1]===0&&st.v[0]===0&&st.v[1]===1)?'Даже если форма косая, при определителе 1 ни одна дыра не будет пропущена.':'Смотрите не на длину векторов, а на определитель. Он и есть площадь плитки.'],['robo','coin',ad>1?'Large tiles reduce the number, so they\'re always a gain!':'Wouldn\'t small tiles be a loss because the number of tiles increases?']]);window.Cast.fill(F.talk);
    if(ad===0)hist.flatSeen=true;
    var nonstd=!(st.u[0]===1&&st.u[1]===0&&st.v[0]===0&&st.v[1]===1)&&!(st.u[0]===0&&st.u[1]===1&&st.v[0]===1&&st.v[1]===0);
    if(hist.changed)mk(0,ad===1&&nonstd?'ok':'try');
    if(hist.flatSeen)mk(1,'ok');else if(hist.changed)mk(1,'try');
    if(st.P>st.S&&ad===1&&best===1)hist.envP[st.S+'/'+st.P]=1;
    if(Object.keys(hist.envP).length>=2)mk(2,'ok');else if(hist.changed)mk(2,'try');}
  run();
})();

/* ═════════ 3. 나머지 시계탑 ═════════ */
(function(){
  var p=panes.clock,F=frame(p,{title:'Башня остаточных часов — хранение числа в зацепленных слоях часов',
    situ:'Clock tower floor k has a clock with 2ᵏ tick marks (floor 1: 2, floor 2: 4, …). It counts as "meshing" when the upper floor\'s hand, taken modulo the lower floor\'s tick count, equals the lower floor\'s hand. If the customer\'s number is stored meshing on every floor, you receive a storage fee; each mismatched floor incurs a repair cost.',
    back:'<a href="../23_extremal_profinite.html">Глава 23: профинитные пространства и 2-адические целые</a> · <a href="../20_deck_galois.html">Глава 20: вычисление остатков</a>'});
  var st={K:4,x:[1,1,1,1,1,1,1,1]},hist={changed:false,badSeen:false,Ks:{}};
  var e=F.env;sliderRow(e,'Clock tower floor count K',2,8,1,st.K,function(x){return x+'floor';},function(x){var old=st.K;st.K=x;for(var k=old;k<x;k++)st.x[k]=st.x[k-1];hist.changed=true;build();run();});
  var d=F.dec,box=el('div',null,null,d);
  function build(){box.innerHTML='';for(var k=1;k<=st.K;k++)(function(k){var w=el('div','ctrl',null,box);el('span','glabel',k+'floor (tick count '+Math.pow(2,k)+'шт.) иголок:',w);
      var minus=el('button','bt','−1',w);minus.type='button';var val=el('span','val',String(st.x[k-1]),w);val.dataset.k=k;var plus=el('button','bt','+1',w);plus.type='button';
      minus.onclick=function(){var m=Math.pow(2,k);st.x[k-1]=(st.x[k-1]-1+m)%m;hist.changed=true;run();};plus.onclick=function(){var m=Math.pow(2,k);st.x[k-1]=(st.x[k-1]+1)%m;hist.changed=true;run();};})(k);
    var q=el('div','ctrl',null,box);var b1=el('button','bt','Fill with integer −1',q);b1.type='button';b1.onclick=function(){for(var k=1;k<=st.K;k++)st.x[k-1]=Math.pow(2,k)-1;hist.changed=true;run();};
    var b2=el('button','bt','Fill with integer 5',q);b2.type='button';b2.onclick=function(){for(var k=1;k<=st.K;k++)st.x[k-1]=5%Math.pow(2,k);hist.changed=true;run();};}
  build();
  var mk=missions(F,['Сохранить «−1», зацепив все слои (можно выставлять стрелки вручную или пользоваться кнопками)','Trap observation: see that making just one floor mismatched incurs a repair cost','Change the condition: keep −1 meshing on all floors even when the floor count is changed to two or more']);
  var s1=sv(F.g1,300,300,'Clock and hand for each floor'),s2=sv(F.g2,300,220,'Graph of hand value and tick count for each floor');
  function run(){[].forEach.call(box.querySelectorAll('.val[data-k]'),function(v){v.textContent=String(st.x[+v.dataset.k-1]);});
    var bad=[];for(var k=2;k<=st.K;k++){if(st.x[k-1]%Math.pow(2,k-1)!==st.x[k-2])bad.push(k);}
    var top=st.x[st.K-1],M=Math.pow(2,st.K),signed=top>=M/2?top-M:top,isMinus1=bad.length===0&&st.x.slice(0,st.K).every(function(v,i){return v===Math.pow(2,i+1)-1;});
    s1.innerHTML='';for(k=1;k<=st.K;k++){var cy=300-k*(280/(st.K+0.5)),r=Math.min(14,110/st.K),m=Math.pow(2,k),cx=40;
      var okk=bad.indexOf(k)<0;E('circle',{cx:cx,cy:cy,r:r,fill:'#fff',stroke:okk?C.g:C.r,'stroke-width':2},s1);
      var ang=2*Math.PI*st.x[k-1]/m-Math.PI/2;E('line',{x1:cx,y1:cy,x2:cx+r*0.85*Math.cos(ang),y2:cy+r*0.85*Math.sin(ang),stroke:C.k,'stroke-width':2},s1);
      tx(s1,cx+r+8,cy+4,k+'floor: '+st.x[k-1]+' / '+m+'  (2진 '+st.x[k-1].toString(2).padStart(k,'0')+')',{'font-size':11,fill:okk?C.k:C.r});}
    s2.innerHTML='';for(k=1;k<=st.K;k++){var x0=20+(k-1)*(260/st.K),w=260/st.K-8,mm=Math.pow(2,k),h1=150*st.x[k-1]/255,h2=150*(mm-1)/255;
      E('rect',{x:x0,y:180-h2,width:w,height:h2,fill:'#eef2f6'},s2);E('rect',{x:x0,y:180-h1,width:w,height:Math.max(1,h1),fill:bad.indexOf(k)<0?C.b:C.r},s2);tx(s2,x0,196,k+'floor',{'font-size':10});}
    tx(s2,10,14,'Blue = hand value, gray = maximum value of that floor (2ᵏ − 1)',{'font-size':11,fill:C.mu});
    var fee=bad.length?0:st.K*10,repair=bad.length*25;
    F.sc.innerHTML=card(0,'Зацепленные слои',(st.K-bad.length)+' / '+st.K,bad.length===0)+card(0,'Mismatched floors',bad.length?bad.join(', ')+'floor':'None',bad.length===0)+card(0,'Stored number (based on top)',bad.length?'—':(signed+' (또는 '+top+')'),null)+card(0,'Income − repair cost',(fee-repair)+'thousand won',fee-repair>0);
    F.talk.innerHTML=says([['doc',bad.length?'think':'judge',bad.length?bad[0]+'The floor does not mesh with the floor below. To be a point of the inverse limit, all floors must mesh.':'Все слои зацеплены. Эта башня хранит один двоичный целый '+st.K+'positions are also stored.'],['asst','report','Верхний '+st.K+'floor hand '+top+' = 2진 '+top.toString(2).padStart(st.K,'0')+(isMinus1?' — 1이 끝까지 이어진 …1111, 곧 −1이에요!':'.')],['fly','magnify',bad.length?'Try computing directly the remainder of the upper floor\'s value divided by the lower floor\'s tick count.':'Check whether meshing is maintained even when floors are added. A new floor is one of two options.'],['robo','calc',isMinus1?'Isn\'t putting a negative number into the clock cheating…? Ah, it does mesh after all.':'Если совпадает только верхний слой, низ не важен!']]);window.Cast.fill(F.talk);
    if(bad.length)hist.badSeen=true;
    if(isMinus1)hist.Ks[st.K]=1;
    if(hist.changed)mk(0,isMinus1?'ok':'try');
    if(hist.badSeen)mk(1,'ok');else if(hist.changed)mk(1,'try');
    if(Object.keys(hist.Ks).length>=2&&isMinus1)mk(2,'ok');else if(hist.changed)mk(2,'try');}
  run();
})();

show((location.hash||'#map').slice(1));
addEventListener('hashchange',function(){show((location.hash||'#map').slice(1));});
window.PRACTICE_TEST={};
})();
