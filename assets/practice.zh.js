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
var SC=[{k:'map',t:'像素地图事务所'},{k:'tile',t:'地砖工厂'},{k:'clock',t:'余数钟楼'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='map';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>情况</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','绿色框 · 市场环境（我无法改变的条件）',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','蓝色框 · 我的决定',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 个任务 — 操作后自动判定',ms);var ml=el('ol',null,null,ms);
  var back=el('p','note','复习学过的地方: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){var li=el('li',null,'<b>'+m+'</b> <span class="mstat note">尚未尝试</span>',F.ml);return li;});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(state==='ok'){s.className='mstat g';s.textContent='通过 ✓';}else if(state==='try'){s.className='mstat a';s.textContent='进行中';}};}
function radioRow(par,label,opts,cur,on){el('span','glabel',label,par);var bs=opts.map(function(o){var b=el('button','bt',o[1],par);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function sliderRow(par,label,min,max,step,val,fmt,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var r=el('input',null,null,w);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=el('span','val',fmt(val),w);r.oninput=function(){v.textContent=fmt(+r.value);on(+r.value);};return r;}

/* ═════════ 1. 픽셀 지도사무소 ═════════ */
(function(){
  var p=panes.map,F=frame(p,{title:'像素地图事务所 — 岛屿与湖泊应数为几个？',
    situ:'将航拍照片作为像素（离散空间）接收，统计岛屿（陆地块）与湖泊（水域块）后提交报告。需要分别为陆地像素与水域像素设定「相邻规则」（4-邻域 / 8-邻域）。客户希望报告符合常识：「环形的岛屿算作一座岛，其中的湖泊与大海分开」。',
    back:'<a href="../12_pixel_paradox.html">第 12 章 像素的连通悖论</a> · <a href="../13_khalimsky.html">第 13 章 卡利姆斯基</a> · <a href="../06_connectedness.html">第 06 章 连通性</a>'});
  var MAPS={A:{n:'地图 A · 菱形环岛',g:function(x,y){return Math.abs(x-6)+Math.abs(y-6)===4?1:0;}},
            B:{n:'地图 B · 对角河流与两座岛',g:function(x,y){if(x===y)return 0;if(Math.abs(x-y)===1)return 0;return (x<y?(x<4&&y<10):(y<5&&x>5&&x<11))?1:0;}},
            C:{n:'地图 C · 格子滩涂',g:function(x,y){return (x>2&&x<10&&y>2&&y<10)?((x+y)%2===0?1:0):0;}}};
  var N=13,st={m:'A',L:'4',W:'4'},hist={paradoxSeen88:false,maps:{},changed:false};
  var e=F.env;radioRow(e,'航拍照片：',Object.keys(MAPS).map(function(k){return [k,MAPS[k].n];}),'A',function(v){st.m=v;hist.changed=true;run();});
  var d=F.dec;var d1=el('div','ctrl',null,d);radioRow(d1,'陆地规则:',[['4','4-邻域（十字）'],['8','8-邻域（王步）']],'4',function(v){st.L=v;hist.changed=true;run();});
  var d2=el('div','ctrl',null,d);radioRow(d2,'水的规则:',[['4','4-邻域（十字）'],['8','8-邻域（王步）']],'4',function(v){st.W=v;hist.changed=true;run();});
  var mk=missions(F,['找出没有悖论的规则组合，按常识统计地图 A 的岛屿与湖泊','陷阱观察：陆地与水域均为 8-邻域时，观察地图 A 的湖泊与大海相连的情况','改变条件：确认同一组合在地图 A、B、C 中是否都能保持无悖论']);
  var s1=sv(F.g1,300,300,'像素地图与块的着色'),s2=sv(F.g2,300,220,'各规则组合下岛与湖数量的柱状图');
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
      tx(s2,x0,186,cb[0]+'/'+cb[1],{'font-weight':cur?700:400});tx(s2,x0,200,R.par?'悖论':'正常',{fill:R.par?C.r:C.g,'font-size':11});
      tx(s2,x0,165-hL,String(R.land.n),{'font-size':10,fill:C.a});tx(s2,x0+26,165-hW,String(R.water.n),{'font-size':10,fill:C.b});});
    tx(s2,10,14,'橙色 = 岛屿数，蓝色 = 水域块数（深色为我的选择）',{'font-size':11,fill:C.mu});
    var ok=!A.par;
    F.sc.innerHTML=card(0,'岛屿（陆地块）',A.land.n+'个')+card(0,'水块（海洋 + 湖泊）',A.water.n+'个')+card(0,'对角线悖论',A.par?'有':'无',ok)+card(0,'报告可信度',ok?'符合常识':'需要再次确认',ok);
    var fl=A.par?(st.L==='8'?'陆地与水都能穿过对角线。环形岛无法把湖围住。':'陆地与水都不能穿过对角线。相连的岛看起来被割裂了。'):'在对角线上只能让陆地或水中的一方通过。这样才不会产生矛盾。';
    F.talk.innerHTML=says([['doc',ok?'judge':'think',ok?'这一组合可以提交报告。岛屿 '+A.land.n+'个，水块 '+A.water.n+'个。':'存在悖论。若对陆地与水域都使用同一规则，在对角线处会产生矛盾。'],['asst','report','当前 '+st.L+'/'+st.W+' 规则: 岛 '+A.land.n+'个，水块 '+A.water.n+'个。'],['fly','magnify',fl],['robo','calc',st.L==='8'&&st.W==='8'?'8/8 则全部相连，完美！':'数字已经出来了，就按此提交报告吧！']]);window.Cast.fill(F.talk);
    if(st.m==='A'&&st.L==='8'&&st.W==='8')hist.paradoxSeen88=true;
    if(ok)hist.maps[st.m+st.L+st.W]=1;
    if(hist.changed){mk(0,ok&&st.m==='A'?'ok':'try');}
    if(hist.paradoxSeen88)mk(1,'ok');else if(hist.changed)mk(1,'try');
    var combo=st.L+st.W,all=['A','B','C'].every(function(m){return hist.maps[m+combo];});if(all&&ok)mk(2,'ok');else if(Object.keys(hist.maps).length)mk(2,'try');}
  run();
})();

/* ═════════ 2. 바닥 타일 공장 ═════════ */
(function(){
  var p=panes.tile,F=frame(p,{title:'地砖工厂 — 用两个基本向量降低成本',
    situ:'在面积为 48 m² 的地面上铺设平行四边形瓷砖。地面每隔 1 m 的整数位置都有布线孔，瓷砖顶点（格点）必须落在孔上才能安装灯具。瓷砖形状由基本向量 u、v 决定，单块面积为 |行列式|。顶点未覆盖到的孔需要另行施工。',
    back:'<a href="../18_lattices_modular.html">第 18 章 格与行列式</a> · <a href="../17_tiles_dirichlet.html">第 17 章 代表瓷砖</a> · <a href="../14_groups_and_matrices.html">第 14 章 矩阵</a>'});
  var A=48,st={S:10,P:30,u:[1,0],v:[0,1]},hist={changed:false,envP:{},flatSeen:false};
  var e=F.env;sliderRow(e,'单张瓷砖施工费（千韩元）',5,40,1,st.S,function(x){return x+'千韩元';},function(x){st.S=x;hist.changed=true;run();});
  sliderRow(e,'每个遗漏洞的额外施工费（千韩元）',5,60,1,st.P,function(x){return x+'千韩元';},function(x){st.P=x;hist.changed=true;run();});
  var d=F.dec,rs=[];['u 的 x','u 的 y','v 的 x','v 的 y'].forEach(function(nm,i){rs.push(sliderRow(d,nm,-3,3,1,[1,0,0,1][i],String,function(x){if(i<2)st.u[i]=x;else st.v[i-2]=x;hist.changed=true;run();}));});
  var mk=missions(F,['找到一对既能覆盖所有洞（面积 1）、又不是 (1, 0)·(0, 1) 的基本向量对','陷阱观察：尝试构造行列式为 0 的（退化的）基向量','改变条件：当追加工程费高于施工费时，确认在两种以上环境下面积 1 是否都最便宜']);
  var s1=sv(F.g1,300,300,'格子与基本平行四边形'),s2=sv(F.g2,300,220,'各瓷砖面积的总费用图');
  function cost(dd){return dd<=0?Infinity:Math.round(A/dd*st.S+A*(1-1/dd)*st.P);}
  function run(){var det=st.u[0]*st.v[1]-st.u[1]*st.v[0],ad=Math.abs(det);
    s1.innerHTML='';var S=22,O=150;function X(x){return O+x*S;}function Y(y){return O-y*S;}
    for(var gx=-6;gx<=6;gx++)for(var gy=-6;gy<=6;gy++)E('circle',{cx:X(gx),cy:Y(gy),r:2,fill:'#c9d1d9'},s1);
    if(ad)for(var m=-14;m<=14;m++)for(var n=-14;n<=14;n++){var px=m*st.u[0]+n*st.v[0],py=m*st.u[1]+n*st.v[1];if(Math.abs(px)<=6&&Math.abs(py)<=6)E('circle',{cx:X(px),cy:Y(py),r:4,fill:C.b},s1);}
    E('polygon',{points:[[0,0],st.u,[st.u[0]+st.v[0],st.u[1]+st.v[1]],st.v].map(function(q){return X(q[0])+','+Y(q[1]);}).join(' '),fill:'rgba(163,92,0,.25)',stroke:C.a,'stroke-width':2},s1);
    s2.innerHTML='';var best=1,bc=cost(1);for(var k=1;k<=6;k++)if(cost(k)<bc){bc=cost(k);best=k;}
    var mx=0;for(k=1;k<=6;k++)mx=Math.max(mx,cost(k));
    var pts=[];for(k=1;k<=6;k++){var cx=30+(k-1)*48,cy=180-150*cost(k)/mx;pts.push(cx+','+cy);E('circle',{cx:cx,cy:cy,r:k===ad?7:4,fill:k===best?C.g:k===ad?C.b:C.mu},s2);tx(s2,cx-4,200,String(k),{'font-size':11});}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:C.mu},s2);tx(s2,10,14,'横向：瓷砖面积 |行列式|，点大小：自选（蓝）· 最低（绿）',{'font-size':11,fill:C.mu});
    var tiles=ad?A/ad:0,miss=ad?A*(1-1/ad):A,tot=cost(ad);
    F.sc.innerHTML=card(0,'单张瓷砖面积 |行列式|',ad?ad+' m²':'0（扁平）',ad===1)+card(0,'所需瓷砖',ad?tiles.toFixed(0)+'张':'不可',ad>0)+card(0,'遗漏的洞',ad?miss.toFixed(0)+'个':'—',ad===1)+card(0,'总费用',ad?tot.toLocaleString()+'千韩元':'—',ad===best);
    F.talk.innerHTML=says([['doc',ad===best?'judge':'think',ad===0?'两个向量在同一条直线上。瓷砖是扁平的，无法铺满地面。':ad===best?'这个面积在当前环境下最便宜。是个好决定。':'当前环境下面积 '+best+'更便宜。请看图表。'],['asst','report','行列式 '+st.u[0]+'×'+st.v[1]+' − '+st.v[0]+'×'+st.u[1]+' = '+det+'. 瓷砖 '+(ad?tiles.toFixed(0)+'张，缺少的洞 '+miss.toFixed(0)+'个':'无法计算')+'.'],['fly','magnify',ad===1&&!(st.u[0]===1&&st.u[1]===0&&st.v[0]===0&&st.v[1]===1)?'即使形状倾斜，只要行列式为 1，也不会漏掉任何一个洞。':'不要看向量的长度，要看行列式。那才是瓷砖的面积。'],['robo','coin',ad>1?'瓷砖大，张数减少，当然无条件有利！':'瓷砖小，张数增多，不是会亏吗？']]);window.Cast.fill(F.talk);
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
  var p=panes.clock,F=frame(p,{title:'余数钟楼 — 用层层咬合的时钟存储数字',
    situ:'钟塔第 k 层有一个刻度为 2ᵏ 个的钟（第 1 层 2 个，第 2 层 4 个，……）。上一层的指针值除以下一层的刻度数所得余数，必须等于下一层的指针，才算「咬合」。若把客人寄存的数在所有层都咬合地保存，就收取保管费；每个不咬合的层都要收取维修费。',
    back:'<a href="../23_extremal_profinite.html">第 23 章 拟有限空间与二进整数</a> · <a href="../20_deck_galois.html">第 20 章 余数计算</a>'});
  var st={K:4,x:[1,1,1,1,1,1,1,1]},hist={changed:false,badSeen:false,Ks:{}};
  var e=F.env;sliderRow(e,'钟塔层数 K',2,8,1,st.K,function(x){return x+'层';},function(x){var old=st.K;st.K=x;for(var k=old;k<x;k++)st.x[k]=st.x[k-1];hist.changed=true;build();run();});
  var d=F.dec,box=el('div',null,null,d);
  function build(){box.innerHTML='';for(var k=1;k<=st.K;k++)(function(k){var w=el('div','ctrl',null,box);el('span','glabel',k+'层（刻度 '+Math.pow(2,k)+'个) 指针:',w);
      var minus=el('button','bt','−1',w);minus.type='button';var val=el('span','val',String(st.x[k-1]),w);val.dataset.k=k;var plus=el('button','bt','+1',w);plus.type='button';
      minus.onclick=function(){var m=Math.pow(2,k);st.x[k-1]=(st.x[k-1]-1+m)%m;hist.changed=true;run();};plus.onclick=function(){var m=Math.pow(2,k);st.x[k-1]=(st.x[k-1]+1)%m;hist.changed=true;run();};})(k);
    var q=el('div','ctrl',null,box);var b1=el('button','bt','用整数 −1 填充',q);b1.type='button';b1.onclick=function(){for(var k=1;k<=st.K;k++)st.x[k-1]=Math.pow(2,k)-1;hist.changed=true;run();};
    var b2=el('button','bt','用整数 5 填充',q);b2.type='button';b2.onclick=function(){for(var k=1;k<=st.K;k++)st.x[k-1]=5%Math.pow(2,k);hist.changed=true;run();};}
  build();
  var mk=missions(F,['咬合所有层以存储「−1」（手动对齐指针，或使用按钮都可以）','陷阱观察：只让一层不咬合，观察维修费的产生','改变条件：即使把层数改为两种以上，也要保持 −1 在所有层都咬合']);
  var s1=sv(F.g1,300,300,'各层的钟与指针'),s2=sv(F.g2,300,220,'各层指针值与刻度数图');
  function run(){[].forEach.call(box.querySelectorAll('.val[data-k]'),function(v){v.textContent=String(st.x[+v.dataset.k-1]);});
    var bad=[];for(var k=2;k<=st.K;k++){if(st.x[k-1]%Math.pow(2,k-1)!==st.x[k-2])bad.push(k);}
    var top=st.x[st.K-1],M=Math.pow(2,st.K),signed=top>=M/2?top-M:top,isMinus1=bad.length===0&&st.x.slice(0,st.K).every(function(v,i){return v===Math.pow(2,i+1)-1;});
    s1.innerHTML='';for(k=1;k<=st.K;k++){var cy=300-k*(280/(st.K+0.5)),r=Math.min(14,110/st.K),m=Math.pow(2,k),cx=40;
      var okk=bad.indexOf(k)<0;E('circle',{cx:cx,cy:cy,r:r,fill:'#fff',stroke:okk?C.g:C.r,'stroke-width':2},s1);
      var ang=2*Math.PI*st.x[k-1]/m-Math.PI/2;E('line',{x1:cx,y1:cy,x2:cx+r*0.85*Math.cos(ang),y2:cy+r*0.85*Math.sin(ang),stroke:C.k,'stroke-width':2},s1);
      tx(s1,cx+r+8,cy+4,k+'层： '+st.x[k-1]+' / '+m+'  (二进制 '+st.x[k-1].toString(2).padStart(k,'0')+')',{'font-size':11,fill:okk?C.k:C.r});}
    s2.innerHTML='';for(k=1;k<=st.K;k++){var x0=20+(k-1)*(260/st.K),w=260/st.K-8,mm=Math.pow(2,k),h1=150*st.x[k-1]/255,h2=150*(mm-1)/255;
      E('rect',{x:x0,y:180-h2,width:w,height:h2,fill:'#eef2f6'},s2);E('rect',{x:x0,y:180-h1,width:w,height:Math.max(1,h1),fill:bad.indexOf(k)<0?C.b:C.r},s2);tx(s2,x0,196,k+'层',{'font-size':10});}
    tx(s2,10,14,'蓝色 = 指针值，灰色 = 该层最大值（2ᵏ − 1）',{'font-size':11,fill:C.mu});
    var fee=bad.length?0:st.K*10,repair=bad.length*25;
    F.sc.innerHTML=card(0,'咬合的层',(st.K-bad.length)+' / '+st.K,bad.length===0)+card(0,'不咬合的层',bad.length?bad.join(', ')+'层':'无',bad.length===0)+card(0,'存储的数（以最上层为准）',bad.length?'—':(signed+' (或 '+top+')'),null)+card(0,'收入 − 维修费',(fee-repair)+'千韩元',fee-repair>0);
    F.talk.innerHTML=says([['doc',bad.length?'think':'judge',bad.length?bad[0]+'该层与下一层不咬合。要成为逆极限的点，所有层都必须咬合。':'所有层都已咬合。这座钟楼存储着一个二进制整数 '+st.K+'位置都被保存了。'],['asst','report','最上面的 '+st.K+'层指针 '+top+' = 二进制 '+top.toString(2).padStart(st.K,'0')+(isMinus1?' — 1一直延续到末尾的 …1111，即 −1！':'.')],['fly','magnify',bad.length?'请直接计算上一层的值除以下一层刻度数的余数。':'请确认即使增加层数，咬合是否仍然保持。新层只有两种可能之一。'],['robo','calc',isMinus1?'把负数放进钟里不算违规吗……？啊，原来也能咬合啊。':'只要最上层对齐，下面的怎样都无所谓吧！']]);window.Cast.fill(F.talk);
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
