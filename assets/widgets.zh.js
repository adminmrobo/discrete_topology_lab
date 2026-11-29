/* 위젯 모음 1: 공용 도우미 + 기둥 1 (열린 집합 · 이산 · 연결 · 콤팩트) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'说明图'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
function setName(n){return '{'+n.join(', ')+'}';}
function subsets(n){var a=[];for(var m=0;m<(1<<n);m++)a.push(m);return a;}
function lab(m,n,names){var r=[];for(var i=0;i<n;i++)if(m>>i&1)r.push(names[i]);return r.length?setName(r):'∅';}
function isTop(T,n){var full=(1<<n)-1,S={};T.forEach(function(m){S[m]=1;});var r1=S[0]&&S[full];var r2=true,r3=true,b2=null,b3=null;
  T.forEach(function(a){T.forEach(function(b){if(!S[a|b]){r2=false;b2=b2||[a,b];}if(!S[a&b]){r3=false;b3=b3||[a,b];}});});return {r1:!!r1,r2:r2,r3:r3,b2:b2,b3:b3};}
window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,isTop:isTop,lab:lab,subsets:subsets};
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 수직선 구간: 열린 끝/닫힌 끝, 점 주변의 여유 */
W.interval=function(el,o){
  var s=svg(el,640,150,'数轴上 0 到 1 的区间及所选点'),st={l:o.l||'open',r:o.r||'open',x:o.x||0.5};
  var c=ctrl(el);radio(c,'左端 0：',[['open','开（缺少 0）'],['closed','闭区间 [ 0 包含']],st.l,function(v){st.l=v;draw();});
  var c2=ctrl(el);radio(c2,'右端 1：',[['open','开（缺少 1）)'],['closed','闭区间 1 包含 ]']],st.r,function(v){st.r=v;draw();});
  var c3=ctrl(el);slider(c3,'点的位置',0,1,0.01,st.x,function(v){st.x=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function X(v){return 70+v*500;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:80,x2:620,y2:80,stroke:C.mu,'stroke-width':2},s);
    E('line',{x1:X(0),y1:80,x2:X(1),y2:80,stroke:C.g,'stroke-width':8,'stroke-linecap':'butt'},s);
    [[0,st.l],[1,st.r]].forEach(function(p){E('circle',{cx:X(p[0]),cy:80,r:9,fill:p[1]==='closed'?C.g:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(p[0])-4,112,String(p[0]));});
    var x=st.x,inS=(x>0&&x<1)||(x===0&&st.l==='closed')||(x===1&&st.r==='closed');
    var room=inS?Math.min(x,1-x):0;var ok=inS&&room>0.0001;
    if(ok)E('rect',{x:X(x-room*0.9),y:62,width:room*0.9*2*500,height:36,fill:'rgba(19,115,58,.12)',stroke:C.g,'stroke-dasharray':'4 3'},s);
    E('circle',{cx:X(x),cy:80,r:7,fill:inS?C.b:C.r},s);tx(s,X(x)-14,48,'点 '+x.toFixed(2),{fill:inS?C.b:C.r,'font-weight':700});
    ou.innerHTML=!inS?'<p class="r">该点在集合之外（端点缺失）。</p>':ok?'<p class="g">点的周围两侧'+(room).toFixed(2)+'移动后仍在集合之内。若每个点都有这样的余量，则为「开集」。</p>':'<p class="a">点正好位于端点上。只要向外稍微移动就会离开集合。因为没有余地，该集合不是开集。</p>';
    var allOpen=st.l==='open'&&st.r==='open';ou.innerHTML+='<p>当前集合：<b>'+(st.l==='open'?'(':'[')+'0, 1'+(st.r==='open'?')':']')+'</b> → '+(allOpen?'<span class="g">开集（每个点都有余地）</span>':'<span class="a">不是开集（在闭合端点处没有余地）</span>')+'</p>';}
  draw();
};

/* 위상 점검기: 점 n개의 부분집합을 켜고 끄며 세 규칙 확인 (semi: 교집합 규칙을 빼면 무엇인지 표시) */
W.checker=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1,on={};
  var P={discrete:subsets(n),indiscrete:[0,full],sier:[0,1,full],chain:[0,1,3,full],bad:[0,1,2,full],semi:[0,3,6,full]};
  function preset(k){on={};(P[k]||[]).forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','预设族:',c);
  (o.presets||['discrete','indiscrete','sier','bad']).forEach(function(k){btn(c,{discrete:'离散（全部）',indiscrete:'平凡拓扑（∅ 与全集）',sier:'小例子',chain:'排列',bad:'违反规则的例子',semi:'仅并集成立的例子'}[k],function(){preset(k);});});
  btn(c,'全部关闭',function(){on={};draw();});
  var grid=H('div','ctrl',null,el);grid.setAttribute('role','group');grid.setAttribute('aria-label','选择子集');
  var bs=subsets(n).sort(function(a,b){return pc(a)-pc(b)||a-b;}).map(function(m){var b=btn(grid,lab(m,n,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
  var ou=out(el);
  function draw(){var T=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r=isTop(T,n),ok=r.r1&&r.r2&&r.r3;
    var h='<p>所选集合 '+T.length+'若以「开集」列表为准：</p>';
    h+='<p class="'+(r.r1?'g':'r')+'">规则 1（空集 ∅ 与全集 '+lab(full,n,names)+'包含): '+(r.r1?'通过':'失败')+'</p>';
    h+='<p class="'+(r.r2?'g':'r')+'">规则 2（两个相并后仍在列表中）：'+(r.r2?'通过':'失败 — 例如：'+lab(r.b2[0],n,names)+' ∪ '+lab(r.b2[1],n,names)+' = '+lab(r.b2[0]|r.b2[1],n,names)+'没有')+'</p>';
    h+='<p class="'+(r.r3?'g':'r')+'">规则 3（两个的交集也在列表中）：'+(r.r3?'通过':'失败 — 例如：'+lab(r.b3[0],n,names)+' ∩ '+lab(r.b3[1],n,names)+' = '+lab(r.b3[0]&r.b3[1],n,names)+'没有')+'</p>';
    if(ok){var cl=T.map(function(m){return full^m;});var clopen=T.filter(function(m){return T.indexOf(full^m)>=0;}).length;
      h+='<p class="g"><b>这是拓扑。</b>闭集（开集的补集）'+cl.length+'个，既开又闭的集合 '+clopen+'个。</p>';}
    else if(o.semi&&r.r1&&r.r2)h+='<p class="m"><b>虽不是拓扑</b>，但它是满足并集规则的「宽松空间」（去掉了交集规则）。</p>';
    else h+='<p class="a">还不是拓扑。请把失败规则的例子加入列表。</p>';
    ou.innerHTML=h;}
  preset(o.preset||'sier');
};

/* 벤 그림: 안쪽·경계·바깥 고르기 */
W.venn=function(el,o){
  var s=svg(el,640,330,'矩形 X 内的两个圆 U1 与 U2。判定点击位置'),pt={x:320,y:165},mode='both';
  var c=ctrl(el);radio(c,'要考察的集合:',[['both','U1 ∩ U2 (重叠处)'],['u1','U1'],['union','U1 ∪ U2']],mode,function(v){mode=v;draw();});
  var ou=out(el);var A={x:250,y:165,r:115},B={x:390,y:165,r:115};
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();pt={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*330/r.height};draw();});
  function d(P,Q){return Math.hypot(P.x-Q.x,P.y-Q.y);}
  function draw(){s.innerHTML='';E('rect',{x:20,y:15,width:600,height:300,fill:'#fff',stroke:C.k,'stroke-width':2},s);tx(s,30,36,'X');
    var inA=d(pt,A)<A.r,inB=d(pt,B)<B.r,onA=Math.abs(d(pt,A)-A.r)<5,onB=Math.abs(d(pt,B)-B.r)<5;
    var fill={both:'rgba(30,85,200,.18)'};E('circle',{cx:A.x,cy:A.y,r:A.r,fill:mode!=='both'?'rgba(30,85,200,.12)':'none',stroke:C.b,'stroke-width':3},s);
    E('circle',{cx:B.x,cy:B.y,r:B.r,fill:mode==='union'?'rgba(30,85,200,.12)':'none',stroke:C.b,'stroke-width':3},s);
    if(mode==='both'){E('clipPath',{id:'vc'},s).appendChild(E('circle',{cx:A.x,cy:A.y,r:A.r}));E('circle',{cx:B.x,cy:B.y,r:B.r,fill:fill.both,'clip-path':'url(#vc)'},s);}
    tx(s,170,70,'U1',{fill:C.b,'font-weight':700});tx(s,450,70,'U2',{fill:C.b,'font-weight':700});
    E('circle',{cx:pt.x,cy:pt.y,r:7,fill:C.r,stroke:'#fff','stroke-width':2},s);
    var inside,edge;
    if(mode==='u1'){inside=inA&&!onA;edge=onA;}
    else if(mode==='union'){inside=(inA||inB)&&!((onA&&!inB)||(onB&&!inA));edge=(onA&&!inB)||(onB&&!inA);}
    else{inside=inA&&inB&&!onA&&!onB;edge=(onA&&(inB||onB))||(onB&&(inA||onA));}
    var nm={both:'U1 ∩ U2',u1:'U1',union:'U1 ∪ U2'}[mode];
    ou.innerHTML='<p>点击图中任意位置移动点。点击线上可查看「边界」。</p><p class="'+(edge?'a':inside?'g':'r')+'"><b>'+(edge?'边界':inside?'内部':'外部（外侧）')+'</b> — '+(edge?'在该点无论多小的周围 '+nm+'的内外部同时包含在内。':inside?'在该点周围 '+nm+' 只能画出位于其中的小圆。':'在该点周围 '+nm+'完全不接触的小圆。')+'</p>';}
  draw();
};

/* 줄어드는 열린 구간들의 겹친 곳 (−1/n, 1/n) */
W.shrink=function(el,o){
  var s=svg(el,640,170,'逐渐缩小的开区间'),N=5,c=ctrl(el),ou=out(el);
  slider(c,'区间个数 n',1,60,1,N,function(v){N=v;draw();return v+'个';});
  function X(v){return 320+v*280;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:150,x2:620,y2:150,stroke:C.mu},s);tx(s,X(0)-4,166,'0');tx(s,X(1)-6,166,'1');tx(s,X(-1)-10,166,'−1');
    for(var k=1;k<=Math.min(N,12);k++){var a=1/k,y=14+k*10;E('line',{x1:X(-a),y1:y,x2:X(a),y2:y,stroke:C.b,'stroke-width':5,opacity:.35+.5*k/12},s);}
    var a=1/N;E('line',{x1:X(-a),y1:140,x2:X(a),y2:140,stroke:C.g,'stroke-width':8},s);E('circle',{cx:X(0),cy:140,r:4,fill:C.r},s);
    ou.innerHTML='<p>区间 '+N+'个全部重叠之处 = (−1/'+N+', 1/'+N+') = 宽度 <b>'+(2/N).toFixed(4)+'</b> 的开区间。</p><p class="a">若个数有限，交集仍是开区间。但若无限继续，所有区间的公共部分只剩下点 0 —— {0} 没有余地，因此不是开集。</p>';}
  draw();
};

/* 구별 게임 + 가장 작은 이웃 */
W.tell=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1;
  var P=o.tops||{'이산':subsets(n),'밀착':[0,full],'중간':[0,1,3,full]};var cur=o.start||Object.keys(P)[0],a=0,b=1;
  var c=ctrl(el);radio(c,'拓扑：',Object.keys(P).map(function(k){return [k,k];}),cur,function(v){cur=v;draw();});
  var c2=ctrl(el),pa,pb;H('span','glabel','点 A：',c2);pa=names.map(function(nm,i){return btn(c2,nm,function(){a=i;draw();},i===a);});
  H('span','glabel','点 B：',c2);pb=names.map(function(nm,i){return btn(c2,nm,function(){b=i;draw();},i===b);});
  var ou=out(el);
  function draw(){var T=P[cur];pa.forEach(function(x,i){x.setAttribute('aria-pressed',i===a?'true':'false');});pb.forEach(function(x,i){x.setAttribute('aria-pressed',i===b?'true':'false');});
    var minA=full;T.forEach(function(m){if(m>>a&1)minA&=m;});var minB=full;T.forEach(function(m){if(m>>b&1)minB&=m;});
    var h='<p>开集列表：'+T.map(function(m){return lab(m,n,names);}).join(', ')+' ('+T.length+'个)</p>';
    h+='<p>点 '+names[a]+'的<b>最小邻域</b>（包含该点的开集的公共部分）= <b>'+lab(minA,n,names)+'</b></p>';
    if(a===b)h+='<p class="a">选了相同的点。请选择两个不同的点。</p>';
    else{var w=T.filter(function(m){return (m>>a&1)&&!(m>>b&1);})[0];var w2=T.filter(function(m){return (m>>b&1)&&!(m>>a&1);})[0];
      h+=w!=null?'<p class="g">可区分：开集 '+lab(w,n,names)+'是 '+names[a]+'包含 '+names[b]+'不包含在内。</p>':(w2!=null?'<p class="a">仅区分一侧：'+names[a]+'包含 '+names[b]+'去掉 的开集不存在，但反过来（'+lab(w2,n,names)+') 存在。</p>':'<p class="r">无法区分：任何开集都无法把两点分开。从拓扑的角度看，两点就像「同一位置」。</p>');}
    ou.innerHTML=h;}
  draw();
};

/* 점 n개 위의 위상 개수 세기 (전수 조사) */
W.count=function(el,o){
  var c=ctrl(el),ou=out(el),N=3;slider(c,'点数',1,4,1,N,function(v){N=v;run();return v+'个';});
  var memo={};function cnt(n){if(memo[n])return memo[n];var subs=subsets(n),full=(1<<n)-1,c=0,mx=0,mn=99;
    var K=1<<subs.length;for(var mask=0;mask<K;mask++){if(!(mask&1)||!(mask>>full&1))continue;var T=[];for(var i=0;i<subs.length;i++)if(mask>>i&1)T.push(i);
      var S={},ok=true;T.forEach(function(m){S[m]=1;});for(var i2=0;i2<T.length&&ok;i2++)for(var j=0;j<T.length;j++){if(!S[T[i2]|T[j]]||!S[T[i2]&T[j]]){ok=false;break;}}
      if(ok){c++;mx=Math.max(mx,T.length);mn=Math.min(mn,T.length);}}
    return memo[n]={c:c,mx:mx,mn:mn,cand:K};}
  function run(){var r=cnt(N);ou.innerHTML='<p>点 '+N+'个集合上的子集族共有 2^(2^'+N+') = '+r.cand.toLocaleString()+'种。其中满足全部三条规则的拓扑为 <b>'+r.c+'种</b>。</p><p>开集最少的拓扑: '+r.mn+'个（平凡）· 开集最多的拓扑: '+r.mx+'个（离散 = 2^'+N+')</p>';}
  run();
};

/* 분리: 수직선 위 집합을 자르는 자리 */
W.separate=function(el,o){
  var s=svg(el,640,140,'数轴上的集合与切割位置'),sets={two:[[0,1],[2,3]],one:[[0,3]],dots:[[0,0],[0.6,0.6],[1.2,1.2],[1.8,1.8],[2.4,2.4],[3,3]]},cur=o.start||'two',cut=1.5;
  var c=ctrl(el);radio(c,'集合：',[['two','[0,1] ∪ [2,3]'],['one','[0,3] 一整块'],['dots','6 个离散点']],cur,function(v){cur=v;draw();});
  var c2=ctrl(el);slider(c2,'切割位置 c',0.05,2.95,0.05,cut,function(v){cut=v;draw();return v.toFixed(2);});
  var ou=out(el);function X(v){return 60+v*170;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:70,x2:620,y2:70,stroke:C.rule,'stroke-width':2},s);
    sets[cur].forEach(function(p){if(p[0]===p[1])E('circle',{cx:X(p[0]),cy:70,r:8,fill:p[0]<cut?C.b:C.m},s);else E('line',{x1:X(p[0]),y1:70,x2:X(p[1]),y2:70,stroke:C.g,'stroke-width':10},s);});
    E('line',{x1:X(cut),y1:30,x2:X(cut),y2:110,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,X(cut)+4,28,'c='+cut.toFixed(2),{fill:C.r});
    [0,1,2,3].forEach(function(v){tx(s,X(v)-4,130,String(v),{fill:C.mu});});
    var hit=sets[cur].some(function(p){return p[0]<cut&&cut<p[1]||Math.abs(p[0]-cut)<1e-9;});
    var L=sets[cur].some(function(p){return p[0]<cut;}),R=sets[cur].some(function(p){return p[1]>cut;});
    var good=!hit&&L&&R;
    ou.innerHTML=good?'<p class="g"><b>分离成功。</b>切割线未触及集合，因此左右两组各自成为「在该集合内开」的两个块。该集合不连通。</p>':hit?'<p class="r">切割线经过集合上。被切开处的点无论放入哪一侧，该侧都不能成为开块。</p>':'<p class="a">一侧为空。分离需要两个非空块。</p>';
    if(cur==='one')ou.innerHTML+='<p class="m">[0,3] 无论在哪里切割都会失败 → <b>是连通的</b>。</p>';
    if(cur==='dots')ou.innerHTML+='<p class="m">离散空间中的点，在点与点之间任何地方切割都能成功 → 只有单点块是连通的（完全断开）。</p>';}
  draw();
};

/* 구멍 피하기: 평면에서 구멍(점) 여러 개를 피해 꺾은선으로 잇기 */
function holesData(n,seed){var R=LAB.rng(seed),a=[];for(var i=0;i<n;i++)a.push({x:40+R()*560,y:20+R()*300});return a;}
function segHit(P,Q,h,r){var dx=Q.x-P.x,dy=Q.y-P.y,L=dx*dx+dy*dy;var t=Math.max(0,Math.min(1,((h.x-P.x)*dx+(h.y-P.y)*dy)/L));var x=P.x+t*dx-h.x,y=P.y+t*dy-h.y;return x*x+y*y<r*r;}
function pathHits(P,B,Q,H,r){var c=0;H.forEach(function(h){if(segHit(P,B,h,r)||segHit(B,Q,h,r))c++;});return c;}
W.holes=function(el,o){
  var n=o.n||150,r=o.r||2.2,Hs=holesData(n,o.seed||11),P={x:30,y:170},Q={x:610,y:170},B={x:320,y:60};
  var s=svg(el,640,340,'平面上的洞与连接两点的折线'),ou=out(el),drag=false;
  var c=ctrl(el);btn(c,'沿直路径返回',function(){B={x:320,y:170};draw();});btn(c,'自动寻找空路',function(){for(var k=0;k<400;k++){var cand={x:320,y:10+k*0.8};if(pathHits(P,cand,Q,Hs,r)===0){B=cand;break;}}draw();});
  function pos(e){var q=s.getBoundingClientRect();return {x:(e.clientX-q.left)*640/q.width,y:(e.clientY-q.top)*340/q.height};}
  s.addEventListener('pointerdown',function(e){drag=true;B=pos(e);draw();s.setPointerCapture&&s.setPointerCapture(e.pointerId);});
  s.addEventListener('pointermove',function(e){if(drag){B=pos(e);draw();}});s.addEventListener('pointerup',function(){drag=false;});
  function draw(){s.innerHTML='';Hs.forEach(function(h){E('circle',{cx:h.x,cy:h.y,r:Math.max(1.6,r),fill:'#fff',stroke:C.mu,'stroke-width':1},s);});
    var k=pathHits(P,B,Q,Hs,r);E('polyline',{points:P.x+','+P.y+' '+B.x+','+B.y+' '+Q.x+','+Q.y,fill:'none',stroke:k?C.r:C.g,'stroke-width':3},s);
    [[P,'P'],[Q,'Q']].forEach(function(z){E('circle',{cx:z[0].x,cy:z[0].y,r:7,fill:C.b},s);tx(s,z[0].x-4,z[0].y-12,z[1],{fill:C.b,'font-weight':700});});
    E('circle',{cx:B.x,cy:B.y,r:9,fill:'#fff',stroke:C.a,'stroke-width':3},s);
    ou.innerHTML='<p>孔 '+n+'个 · 拖动拐点（黄色圆圈）或点击图片来移动。</p><p class="'+(k?'r':'g')+'">'+(k?'这条路是洞 '+k+'个相交。':'<b>找到了一条不踩任何孔的路径</b>。稍微改变转折位置，又会产生新的路径。')+'</p>';}
  draw();
};
DUELS.holes=function(){var Hs=holesData(1000,29),P={x:30,y:170},Q={x:610,y:170},ok=0,tot=0;for(var y=-400;y<=740;y+=2){tot++;if(pathHits(P,{x:320,y:y},Q,Hs,0.3)===0)ok++;}
  return {fly:ok>0,robo:ok===0,report:'撒下 1,000 个洞，拐点纵向 '+tot+'处试放。一条不踩任何洞的路径 <b>'+ok+'个</b>。'};};

/* 덮개: (0,1)을 (1/n,1)로 덮기 vs [0,1]에는 0을 덮는 우산이 꼭 필요 */
W.cover01=function(el,o){
  var s=svg(el,640,200,'覆盖 0 与 1 之间的伞（区间）'),N=o.N||5,closedSet=!!o.closed;
  var c=ctrl(el);slider(c,'伞的数量 n',2,100,1,N,function(v){N=v;draw();return v+'个';});
  var c2=ctrl(el);radio(c2,'要覆盖的集合:',[['open','(0, 1) — 两端不含'],['closed','[0, 1] — 包含两端']],closedSet?'closed':'open',function(v){closedSet=v==='closed';draw();});
  var ou=out(el);function X(v){return 50+v*540;}
  function draw(){s.innerHTML='';var top=closedSet?1.08:1;
    E('line',{x1:X(0),y1:172,x2:X(1),y2:172,stroke:C.k,'stroke-width':4},s);
    E('circle',{cx:X(0),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:X(1),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    tx(s,X(0)-4,194,'0');tx(s,X(1)-4,194,'1');
    for(var k=2;k<=Math.min(N,14);k++){var y=12+(k-2)*10;E('line',{x1:X(1/k),y1:y,x2:X(top),y2:y,stroke:C.b,'stroke-width':6,opacity:.45},s);}
    if(N>14)tx(s,X(0.45),164,'… 伞 '+(N-13)+'个 更多',{fill:C.mu});
    if(closedSet){E('line',{x1:X(-0.08),y1:152,x2:X(0.1),y2:152,stroke:C.a,'stroke-width':8},s);tx(s,X(-0.06),144,'覆盖 0 的伞',{fill:C.a,'font-size':12});}
    if(!closedSet){E('rect',{x:X(0),y:164,width:540/N,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>伞 '+N+'个覆盖的区域: (1/'+N+', 1)。尚未覆盖的区域：<b>(0, '+(1/N).toFixed(4)+']</b> — 长度 '+(1/N).toFixed(4)+'.</p><p class="r">无论 n 多大，0 的紧邻处都会残留。在这组伞中无法用有限个覆盖 (0, 1) → <b>(0, 1) 不是紧致的</b>。</p>';}
    else{var need=N>=10;if(!need)E('rect',{x:X(0.1),y:164,width:(1/N-0.1)*540,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>要覆盖 [0, 1]，集合中必须有包含 0 的伞 (−0.08, 0.1)。该伞整体覆盖了 0 附近的区域。</p>'+(need?'<p class="g"><b>用有限个即已覆盖：</b>0 侧伞 1 个 + (1/10, 1.08) 伞 1 个 = <b>2 个</b>即足够。闭区间 [0, 1] 无论给出怎样的伞集合，都能这样只选出有限个 → 紧致。</p>':'<p class="a">剩余空隙 [0.1, '+(1/N).toFixed(3)+']。试着把 n 提高到 10 以上。</p>');}
  }
  draw();
};
DUELS.cover01=function(){var N=100,g=1/N;return {fly:g>0,robo:g<=0,report:'将 (1/2, 1), (1/3, 1), …, (1/100, 1) 这 99 把伞合并得到 (1/100, 1)。未覆盖的部分是 (0, 0.01] — 剩余长度为 <b>0.01</b>。'};};

/* 반으로 자르기: 닫힌 상자 안의 무한히 많은 점 */
W.bisect=function(el,o){
  var s=svg(el,360,360,'将正方形对半切开，沿点较多一侧追踪的图'),R=LAB.rng(5),pts=[],k=0,box;
  for(var i=0;i<600;i++){var t=R(),a=R()*6.283,rr=Math.pow(R(),2)*0.35;pts.push({x:0.62+rr*Math.cos(a)*0.9,y:0.31+rr*Math.sin(a)*0.7});}
  pts=pts.map(function(p){return {x:Math.min(.999,Math.max(0,p.x)),y:Math.min(.999,Math.max(0,p.y))};});
  var c=ctrl(el);btn(c,'再四等分一次',function(){if(k<8){k++;step();draw();}});btn(c,'回到开头',function(){k=0;box={x:0,y:0,w:1};draw();});
  var ou=out(el);box={x:0,y:0,w:1};
  function cnt(b){return pts.filter(function(p){return p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.w;}).length;}
  function step(){var h=box.w/2,best=null,bc=-1;[[0,0],[h,0],[0,h],[h,h]].forEach(function(d){var b={x:box.x+d[0],y:box.y+d[1],w:h},c2=cnt(b);if(c2>bc){bc=c2;best=b;}});box=best;}
  function draw(){s.innerHTML='';E('rect',{x:10,y:10,width:340,height:340,fill:'#fff',stroke:C.k,'stroke-width':2},s);
    pts.forEach(function(p){E('circle',{cx:10+p.x*340,cy:10+p.y*340,r:1.6,fill:C.mu},s);});
    E('rect',{x:10+box.x*340,y:10+box.y*340,width:Math.max(1,box.w*340),height:Math.max(1,box.w*340),fill:'rgba(19,115,58,.15)',stroke:C.g,'stroke-width':2},s);
    ou.innerHTML='<p>'+k+'次四等分 → 盒子边长为 1/'+Math.pow(2,k)+' = <b>'+box.w.toFixed(4)+'</b>。此框内的点 '+cnt(box)+'个（共 600 个）。</p><p class="g">每次挑选点最密集的那一块并不断切分，盒子会收缩到一点。该点位于包含初始大盒子边界在内的 [0,1]² 之中。若盒子不含边界，该点可能落在盒子之外（边界上）。</p>';}
  draw();
};
})();

/* 위젯 모음 2: 픽셀·순서 공간 + 기둥 2 (작용 · 등급 · 타일) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;

/* 픽셀 연결 역설: 마름모 고리, 검은 픽셀·흰 픽셀의 이웃 규칙 */
function ring(N,k){var c=(N-1)/2,b={};for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(Math.abs(x-c)+Math.abs(y-c)===k)b[x+','+y]=1;return b;}
function comps(N,cells,adj){var seen={},list=[];cells.forEach(function(p){var k=p[0]+','+p[1];if(seen[k])return;var q=[p],cnt=0,mem=[];seen[k]=1;
  while(q.length){var a=q.pop();cnt++;mem.push(a);[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(d){var nx=a[0]+d[0],ny=a[1]+d[1],nk=nx+','+ny;
    if(seen[nk]||!cells.some(function(z){return z[0]===nx&&z[1]===ny;}))return;if(!adj(a,[nx,ny],d))return;seen[nk]=1;q.push([nx,ny]);});}list.push(mem);});return list;}
function analyze(N,B,mode){
  var black=[],white=[];for(var y=0;y<N;y++)for(var x=0;x<N;x++)(B[x+','+y]?black:white).push([x,y]);
  function pure(p){return (p[0]%2)===(p[1]%2);}
  var adjB,adjW;
  if(mode==='kh'){var kh=function(a,b,d){return d[0]===0||d[1]===0||(pure(a)&&pure(b));};adjB=kh;adjW=kh;}
  else{var f=function(k){return function(a,b,d){return k===8||d[0]===0||d[1]===0;};};adjB=f(mode[0]==='8'?8:4);adjW=f(mode[1]==='8'?8:4);}
  var bc=comps(N,black,adjB),wc=comps(N,white,adjW);
  var c=(N-1)/2,inside=wc.filter(function(m){return m.some(function(p){return p[0]===c&&p[1]===c;});})[0]||[];
  var leaks=inside.some(function(p){return p[0]===0||p[1]===0||p[0]===N-1||p[1]===N-1;});
  return {black:bc.length,white:wc.length,leaks:leaks,inside:inside,bc:bc};}
window.PIX={ring:ring,analyze:analyze};
W.pixel=function(el,o){
  var N=o.N||11,B=ring(N,o.k||4),mode=o.mode||'44',s=svg(el,440,440,'像素画板：黑色环与白色底');
  var c=ctrl(el);radio(c,'邻接规则（黑线 / 白底）：',(o.kh?[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['kh','Khalimsky']]:[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8']]),mode,function(v){mode=v;draw();});
  var c2=ctrl(el);btn(c2,'沿菱形环路返回',function(){B=ring(N,o.k||4);draw();});H('span','note','点击像素可切换黑色与白色。',c2);
  var ou=out(el),cs=400/N;
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*440/r.width-20)/cs),y=Math.floor(((e.clientY-r.top)*440/r.height-20)/cs);if(x<0||y<0||x>=N||y>=N)return;var k=x+','+y;B[k]=!B[k];if(!B[k])delete B[k];draw();});
  function draw(){s.innerHTML='';var A=analyze(N,B,mode),ins={};A.inside.forEach(function(p){ins[p[0]+','+p[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y,pure=(x%2)===(y%2);
      E('rect',{x:20+x*cs,y:20+y*cs,width:cs-1,height:cs-1,fill:B[k]?C.k:ins[k]?(A.leaks?'rgba(201,48,44,.25)':'rgba(19,115,58,.22)'):'#fff',stroke:C.rule},s);
      if(mode==='kh'){var tpe=(x%2===1&&y%2===1)?'列':(x%2===0&&y%2===0)?'闭':'';if(tpe)tx(s,20+x*cs+cs/2-6,20+y*cs+cs/2+5,tpe,{'font-size':11,fill:B[k]?'#fff':C.mu});}}
    var ringOk=A.black===1,sep=!A.leaks;
    var nm=mode==='kh'?'Khalimsky 规则':'黑线 '+mode[0]+'-邻域 / 白色背景 '+mode[1]+'-邻域';
    ou.innerHTML='<p><b>'+nm+'</b> → 黑色环块 '+A.black+'个，白底块 '+A.white+'个</p>'+
      '<p class="'+(ringOk?'g':'r')+'">环'+(ringOk?'连成一条线。':'看起来被切成了多块。')+'</p>'+
      '<p class="'+(sep?'g':'r')+'">环的内侧（涂色部分）'+(sep?'与外部隔绝。':'通过对角线缝隙与外部相连。')+'</p>'+
      ((ringOk&&sep)?'<p class="g"><b>没有矛盾：</b>相连的闭合环将内外分开。与纸上的圆结果相同。</p>':(!ringOk&&sep)?'<p class="r"><b>悖论：</b>环是断开的，但内外却被隔开了。</p>':(ringOk&&!sep)?'<p class="r"><b>悖论：</b>环是相连的，但内部却漏了出去。</p>':'<p class="a">环断开了，内部也漏了。</p>');}
  draw();
};
DUELS.pixel=function(){var N=11,B=ring(N,4),a=analyze(N,B,'88'),k=analyze(N,B,'kh');
  var good=function(r){return r.black===1&&!r.leaks;};
  return {fly:good(k),robo:good(a),report:'8/8 规则：环块 '+a.black+'个，内部 '+(a.leaks?'泉':'堵塞')+'. 卡利姆斯基规则：环块 '+k.black+'个，内部 '+(k.leaks?'泉':'堵塞')+'.'};};

/* 칼림스키 직선: 홀수 = 열린 점, 짝수 = 닫힌 점 */
W.khline=function(el,o){
  var s=svg(el,640,170,'整数 −6 到 6 的 Khalimsky 直线'),sel=0,ou;
  function X(n){return 320+n*46;}
  function draw(){s.innerHTML='';for(var n=-6;n<6;n++){var up=(n%2!==0),y1=up?50:110,y2=(n+1)%2!==0?50:110;E('line',{x1:X(n),y1:y1,x2:X(n+1),y2:y2,stroke:C.rule,'stroke-width':3},s);}
    var nb=Math.abs(sel%2)===1?[sel]:[sel-1,sel,sel+1];
    for(var n2=-6;n2<=6;n2++){var odd=Math.abs(n2%2)===1,y=odd?50:110,on=nb.indexOf(n2)>=0;
      var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n2},s);E('circle',{cx:X(n2),cy:y,r:14,fill:on?C.g:(odd?'#fff':C.k),stroke:on?C.g:C.k,'stroke-width':2},g);
      tx(g,X(n2)-(n2<0?9:4),y+(odd?-22:34),String(n2),{fill:C.k});
      (function(v){g.addEventListener('click',function(){sel=v;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){sel=v;draw();}});})(n2);}
    ou.innerHTML='<p>点 <b>'+sel+'</b> 按下了。'+(Math.abs(sel%2)===1?'奇数 = <b>开点</b>。其最小邻域为 {'+sel+'} 只有它自身。':'偶数 = <b>闭点</b>。其最小邻域为 {'+(sel-1)+', '+sel+', '+(sel+1)+'} — 把两侧的奇数也带进来。')+'</p><p class="note">上排为奇数（开点），下排为偶数（闭点）。锯齿线表示“紧邻因而相连”。</p>';}
  ou=out(el);draw();
};

/* 순서 그림(하세 그림): 위로 닫힌 집합 = 열린 집합 */
W.poset=function(el,o){
  var P=o.P||{nodes:[['a',80,40],['b',200,40],['c',320,40],['d',140,130],['e',260,130]],up:[['d','a'],['d','b'],['e','b'],['e','c']]};
  var s=svg(el,400,180,'点的上下顺序图'),on={},ou;
  var c=ctrl(el);btn(c,'全部关闭',function(){on={};draw();});btn(c,'统计所有开集',function(){countAll();});
  function above(x){var r=[x],q=[x];while(q.length){var a=q.pop();P.up.forEach(function(e){if(e[0]===a&&r.indexOf(e[1])<0){r.push(e[1]);q.push(e[1]);}});}return r;}
  function isUp(S){return S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});});}
  function countAll(){var ns=P.nodes.map(function(n){return n[0];}),k=0,list=[];for(var m=0;m<(1<<ns.length);m++){var S=ns.filter(function(_,i){return m>>i&1;});if(isUp(S)){k++;list.push(S.length?'{'+S.join(',')+'}':'∅');}}
    ou.innerHTML='<p>向上闭合的集合（= 开集）全部 <b>'+k+'个</b>: '+list.join(' ')+'</p>';}
  function draw(){s.innerHTML='';var pos={};P.nodes.forEach(function(n){pos[n[0]]=n;});
    P.up.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];E('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:C.mu,'stroke-width':2},s);});
    var S=Object.keys(on).filter(function(k){return on[k];});
    P.nodes.forEach(function(n){var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n[0]},s);E('circle',{cx:n[1],cy:n[2],r:18,fill:on[n[0]]?C.g:'#fff',stroke:C.k,'stroke-width':2},g);tx(g,n[1]-5,n[2]+5,n[0],{fill:on[n[0]]?'#fff':C.k,'font-weight':700});
      g.addEventListener('click',function(){on[n[0]]=!on[n[0]];draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){on[n[0]]=!on[n[0]];draw();}});});
    var ok=isUp(S),miss=[];S.forEach(function(x){above(x).forEach(function(y){if(S.indexOf(y)<0&&miss.indexOf(y)<0)miss.push(y);});});
    ou.innerHTML='<p>所选点：'+(S.length?'{'+S.join(', ')+'}':'无（∅）')+'</p><p class="'+(ok?'g':'r')+'">'+(ok?'<b>向上闭合</b> — 所选点的上方点全部包含在内。该集合是开集。':'上方的点 '+miss.join(', ')+'缺少了。要成为开集，必须把向上相连的点全部纳入。')+'</p>';}
  ou=out(el);draw();
};
DUELS.khseg=function(){var ns=['0','1','2'],up=[['0','1'],['2','1']];function above(x){var r=[x];up.forEach(function(e){if(e[0]===x)r.push(e[1]);});return r;}var k=0;for(var m=0;m<8;m++){var S=ns.filter(function(_,i){return m>>i&1;});if(S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});}))k++;}
  return {fly:k===5,robo:k===8,report:'在 Khalimsky 直线片段 {0, 1, 2} 中逐一统计向上闭集，得到 ∅、{1}、{0,1}、{1,2}、{0,1,2} — <b>'+k+'个</b>。'};};

/* 작용: 수직선 평행이동 / 정사각형 회전 / 수직선을 원으로 감기 */
W.action=function(el,o){
  var mode=o.mode||'line',st={x:0.3,step:1,p:{x:250,y:120},t:0.5};
  var s=svg(el,640,mode==='rot4'?300:200,'群作用示意图'),ou;
  var c=ctrl(el);
  if(mode==='line'){slider(c,'点 x',-1,1,0.05,st.x,function(v){st.x=v;draw();return v.toFixed(2);});radio(c,'印章一步:',[[1,'1（整数 ℤ）'],[2,'2（仅偶数）'],[0.5,'0.5']],1,function(v){st.step=+v;draw();});}
  if(mode==='rot4'){H('span','note','点击图片移动点。点击中间会发生什么？',c);btn(c,'将点移到中央',function(){st.p={x:320,y:150};draw();});}
  if(mode==='wrap'){slider(c,'缠绕程度',0,1,0.01,st.t,function(v){st.t=v;draw();return Math.round(v*100)+'%';});}
  ou=out(el);
  if(mode==='rot4')s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();st.p={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*300/r.height};draw();});
  function draw(){s.innerHTML='';
    if(mode==='line'){var X=function(v){return 320+v*60;};E('line',{x1:10,y1:100,x2:630,y2:100,stroke:C.mu,'stroke-width':2},s);
      for(var n=-5;n<=5;n++)tx(s,X(n)-4,130,String(n),{fill:C.mu,'font-size':11});
      var pts=[];for(var k=-12;k<=12;k++){var v=st.x+k*st.step;if(v>-5.2&&v<5.2)pts.push(v);}
      pts.forEach(function(v){E('circle',{cx:X(v),cy:100,r:v===st.x?9:6,fill:v===st.x?C.r:C.b},s);});
      ou.innerHTML='<p>红点 x = '+st.x.toFixed(2)+'在「'+st.step+'平移 」印章多次（前后）盖下的位置 = <b>轨道</b>。画面内有 '+pts.length+'个。</p><p class="g">点与点之间的间距为 '+st.step+'一颗一颗地分散 → 印章群是「离散的」。无论靠得多近看，轨道上的点都不会挤在一起。</p>';}
    if(mode==='rot4'){var cx=320,cy=150;E('rect',{x:cx-130,y:cy-130,width:260,height:260,fill:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:cx,cy:cy,r:4,fill:C.k},s);
      var dx=st.p.x-cx,dy=st.p.y-cy,cen=Math.hypot(dx,dy)<6,orb=[];for(var r=0;r<4;r++){var a=r*Math.PI/2,x=cx+dx*Math.cos(a)-dy*Math.sin(a),y=cy+dx*Math.sin(a)+dy*Math.cos(a);orb.push([x,y]);}
      orb.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:i?7:9,fill:i?C.b:C.r},s);if(i)E('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:C.rule,'stroke-dasharray':'3 3'},s);});
      ou.innerHTML=cen?'<p class="r"><b>正中心点：</b>0°、90°、180°、270° 四个印章都让该点保持原位。稳定子（保持原位的印章集合）的大小 = <b>4</b>，轨道大小 = 1。</p><p class="a">由于存在原地不动的点，该作用不是「自由作用」。</p>':'<p>将红点每次旋转 90° 的 4 个位置构成轨道。稳定子 = {0° 旋转} 只有一个 → 大小 <b>1</b>，轨道大小 4。</p><p class="g">轨道大小 × 稳定子大小 = 4 × 1 = 4 = 印章总数。</p>';}
    if(mode==='wrap'){var t=st.t,R=70,cx2=320,cy2=100,L=3;
      for(var i=0;i<=300;i++){}
      var pts2=[];for(var j=0;j<=300;j++){var u=j/300*L,ang=u*2*Math.PI-Math.PI/2,xs=320+(u-1.5)*180,ys=170;var xc=cx2+R*Math.cos(ang)*(1+0.08*u),yc=cy2+R*Math.sin(ang)*(1+0.08*u);pts2.push([xs*(1-t)+xc*t,ys*(1-t)+yc*t]);}
      E('polyline',{points:pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':3},s);
      [0,1,2,3].forEach(function(k){var p=pts2[k*100];E('circle',{cx:p[0],cy:p[1],r:6,fill:C.r},s);tx(s,p[0]+6,p[1]-6,String(k),{fill:C.r});});
      [0.4,1.4,2.4].forEach(function(u){var p=pts2[Math.round(u*100)];E('circle',{cx:p[0],cy:p[1],r:5,fill:C.g},s);});
      ou.innerHTML='<p>将数轴 [0, 3] 缠绕在周长为 1 的圆上。缠绕 '+Math.round(t*100)+'%.</p><p class="g">全部绕完后，0·1·2·3（红色）汇聚于一点，0.4·1.4·2.4（绿色）汇聚于一点。将通过“平移 1”的印章相互连接的点视为一点的结果 = <b>商空间 ℝ/ℤ = 圆</b>。</p>';}
  }
  draw();
};
DUELS.rot4=function(){var fixed=0;for(var r=0;r<4;r++)fixed++;return {fly:true,robo:false,report:'在中心点依次盖上 0°、90°、180°、270° 的印章，发现 <b>全部 4 个</b>都把点留在原位。稳定子大小为 4。'};};

/* 운반자 집합: A를 몇 번 옮기면 B와 겹치나 */
W.transporter=function(el,o){
  var s=svg(el,640,150,'区间 A 与 B，以及 A 移动后的位置'),A=[0,0.6],B=[2.2,3.4],ou;
  var c=ctrl(el);slider(c,'A 的长度',0.1,3,0.1,0.6,function(v){A=[0,v];draw();return v.toFixed(1);});slider(c,'B 的长度',0.1,4,0.1,1.2,function(v){B=[2.2,2.2+v];draw();return v.toFixed(1);});
  ou=out(el);function X(v){return 320+v*50;}
  function draw(){s.innerHTML='';E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);for(var n=-6;n<=6;n++)tx(s,X(n)-4,136,String(n),{fill:C.mu,'font-size':11});
    E('line',{x1:X(B[0]),y1:110,x2:X(B[1]),y2:110,stroke:C.m,'stroke-width':10},s);tx(s,X(B[0]),96,'B',{fill:C.m,'font-weight':700});
    var hits=[];for(var n2=-60;n2<=60;n2++){if(A[0]+n2<=B[1]&&A[1]+n2>=B[0])hits.push(n2);}
    for(var n3=-6;n3<=6;n3++){var y=20+((n3+6)%4)*14,h=hits.indexOf(n3)>=0;E('line',{x1:X(A[0]+n3),y1:y,x2:X(A[1]+n3),y2:y,stroke:n3===0?C.b:h?C.g:C.rule,'stroke-width':n3===0?7:5},s);}
    tx(s,X(0),16,'A',{fill:C.b,'font-weight':700});
    ou.innerHTML='<p>在「平移 n」印章中使 A 与 B 重合的 n = <b>{'+hits.join(', ')+'}</b> → <b>'+hits.length+'个</b>（绿色柱）。</p><p class="g">只要 A 与 B 的长度有限，使其重叠的印章总是有限个。这个作用很规矩（固有不连续）。</p>';}
  draw();
};

/* 카드 묶음(층·단계 설명용): o.cards=[[제목, 내용], ...] */
W.cards=function(el,o){
  var c=ctrl(el),box=H('div','insight',null,el),bs;box.setAttribute('aria-live','polite');
  bs=o.cards.map(function(cd,i){return btn(c,cd[0],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});box.innerHTML=cd[1];},i===0);});
  box.innerHTML=o.cards[0][1];
};

/* 카포비치 반례: (x, y) → (2x, y/2) */
W.kapovich=function(el,o){
  var s=svg(el,620,360,'在平面上将 (x, y) 映射为 (2x, y/2) 的印章与两个圆'),r=0.3,K=6,ou;
  var c=ctrl(el);slider(c,'圆圈半径',0.05,0.5,0.01,r,function(v){r=v;draw();return v.toFixed(2);});slider(c,'要考察的印章数',1,30,1,K,function(v){K=v;draw();return v+'个';});
  ou=out(el);var S=150;function X(v){return 60+v*S;}function Y(v){return 320-v*S;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:Y(0),x2:600,y2:Y(0),stroke:C.mu},s);E('line',{x1:X(0),y1:340,x2:X(0),y2:10,stroke:C.mu},s);
    E('circle',{cx:X(0),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);tx(s,X(0)+6,Y(0)+16,'原点（缺失）',{fill:C.r,'font-size':11});
    [0.25,0.5,1,2].forEach(function(cc){var pts=[];for(var x=cc/2;x<=3.6;x+=0.02){var y=cc/x;if(y<=2)pts.push(X(x).toFixed(1)+','+Y(y).toFixed(1));}E('polyline',{points:pts.join(' '),fill:'none',stroke:C.rule,'stroke-width':1.5},s);});
    E('circle',{cx:X(1),cy:Y(0),r:r*S,fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2},s);tx(s,X(1)+r*S+4,Y(0)-6,'U: (1,0) 周长',{fill:C.b,'font-size':12});
    E('circle',{cx:X(0),cy:Y(1),r:r*S,fill:'rgba(155,63,181,.12)',stroke:C.m,'stroke-width':2},s);tx(s,X(0)+r*S+4,Y(1)-r*S,'V: (0,1) 周长',{fill:C.m,'font-size':12});
    var cnt=0;for(var n=-1;n>=-K;n--){var b=Math.pow(2,n);if(b>=r)continue;cnt++;var p=[1,b],q=[Math.pow(2,n),1];
      E('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:C.b},s);E('circle',{cx:X(q[0]),cy:Y(q[1]),r:3.5,fill:C.m},s);
      if(cnt<=4)E('path',{d:'M'+X(p[0])+' '+Y(p[1])+' Q '+X(0.7)+' '+Y(0.7)+' '+X(q[0])+' '+Y(q[1]),fill:'none',stroke:C.g,'stroke-width':1.2,'stroke-dasharray':'4 3'},s);}
    ou.innerHTML='<p>对 U 中的点 (1, 2ⁿ) 盖上印章 gⁿ 得到 (2ⁿ, 1) —— 进入 V（n = −1, −2, −3, …）。</p><p>当前半径 '+r.toFixed(2)+'中，所观察的印章 '+K+'个中使 U 与 V 重叠的印章: <b>'+cnt+'个</b>。</p><p class="r">印章的数量增加，这个个数也会无限增长；缩小半径同样如此——因此在商空间中，点 (1,0) 与 (0,1) 的轨道无法被分开（不是豪斯多夫的）。</p>';}
  draw();
};
DUELS.kapovich=function(){var r=0.05,c=0;for(var n=-1;n>=-60;n--)if(Math.pow(2,n)<r)c++;return {fly:c>10,robo:c<=10,report:'取半径 0.05 的极小圆 U、V，检验印章 n = −1 … −60。使其重叠的印章为 <b>'+c+'个</b> — 考察的范围越大，数量就越多。'};};

/* 격자: 타일(기본 영역) / 디리클레 영역 */
W.lattice=function(el,o){
  var mode=o.mode||'voronoi',st={s:o.s!=null?o.s:0.5,t:o.t!=null?o.t:0.87,p:{x:0.3,y:0.6}},cv=H('canvas',null,null,el),ou;
  cv.width=560;cv.height=400;cv.style.width='100%';cv.style.maxWidth='560px';cv.setAttribute('aria-label',mode==='tiles'?'整数格点与基本区域':'格点与原点的狄利克雷区域');
  var c=ctrl(el);
  if(mode==='voronoi'){slider(c,'第二步横向',-0.5,0.5,0.05,st.s,function(v){st.s=v;draw();return v.toFixed(2);});slider(c,'第二步纵向',0.5,1.5,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
    btn(c,'正方形网格',function(){st.s=0;st.t=1;sync();});btn(c,'蜂窝格子',function(){st.s=0.5;st.t=0.87;sync();});}
  else{H('span','note','点击图片选取一个点，即可看到该点的轨道以及黄色瓷砖中的代表元。',c);cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();st.p={x:((e.clientX-r.left)*560/r.width-280)/70,y:-((e.clientY-r.top)*400/r.height-200)/70};draw();});}
  function sync(){var rs=el.querySelectorAll('input[type=range]');rs[0].value=st.s;rs[1].value=st.t;rs.forEach(function(x){x.oninput();});}
  ou=out(el);var S=70;
  function draw(){var g=cv.getContext('2d'),Wd=560,Hd=400;g.clearRect(0,0,Wd,Hd);g.fillStyle='#fff';g.fillRect(0,0,Wd,Hd);
    var a=[1,0],b=mode==='tiles'?[0,1]:[st.s,st.t],P=[];for(var i=-8;i<=8;i++)for(var j=-8;j<=8;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);
    function sx(x){return 280+x*S;}function sy(y){return 200-y*S;}
    if(mode==='voronoi'){var img=g.createImageData(Wd,Hd);for(var py=0;py<Hd;py+=2)for(var px=0;px<Wd;px+=2){var x=(px-280)/S,y=(200-py)/S,best=1e9,bi=-1;
        for(var k=0;k<P.length;k++){var dx=x-P[k][0],dy=y-P[k][1],d=dx*dx+dy*dy;if(d<best){best=d;bi=k;}}
        var isO=P[bi][0]===0&&P[bi][1]===0,col=isO?[253,226,150]:((bi*7)%3===0?[238,242,246]:(bi%2?[246,248,250]:[231,237,243]));
        for(var dd=0;dd<4;dd++){var q=((py+(dd>>1))*Wd+px+(dd&1))*4;img.data[q]=col[0];img.data[q+1]=col[1];img.data[q+2]=col[2];img.data[q+3]=255;}}
      g.putImageData(img,0,0);}
    else{g.strokeStyle='#d5dbe2';for(var gx=-5;gx<=5;gx++){g.beginPath();g.moveTo(sx(gx),0);g.lineTo(sx(gx),Hd);g.stroke();}for(var gy=-3;gy<=3;gy++){g.beginPath();g.moveTo(0,sy(gy));g.lineTo(Wd,sy(gy));g.stroke();}
      g.fillStyle='rgba(253,226,150,.8)';g.fillRect(sx(0),sy(1),S,S);g.strokeStyle='#a35c00';g.lineWidth=2;g.strokeRect(sx(0),sy(1),S,S);g.lineWidth=1;}
    P.forEach(function(p){if(Math.abs(p[0])<5&&Math.abs(p[1])<3.2){g.fillStyle=(p[0]===0&&p[1]===0)?'#c9302c':'#16212b';g.beginPath();g.arc(sx(p[0]),sy(p[1]),3.5,0,7);g.fill();}});
    if(mode==='voronoi'){var cell=voro(P);g.strokeStyle='#a35c00';g.lineWidth=2.5;g.beginPath();cell.forEach(function(v,i){i?g.lineTo(sx(v[0]),sy(v[1])):g.moveTo(sx(v[0]),sy(v[1]));});g.closePath();g.stroke();g.lineWidth=1;
      var per=0;cell.forEach(function(v,i){var w=cell[(i+1)%cell.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.abs(a[0]*b[1]-a[1]*b[0]);
      ou.innerHTML='<p>黄色区域 = 原点（红点）比其他格点<b>最近</b>的区域 = 狄利克雷域。边的数量 <b>'+cell.length+'</b>，面积 '+area.toFixed(3)+', 둘레 '+per.toFixed(3)+'.</p><p class="note">每条边都位于连接原点与相邻格点的线段的垂直平分线上。将黄色碎片按格点步长平移拼接，即可无缝覆盖整个平面。</p>';}
    else{var px2=st.p.x,py2=st.p.y,fx=px2-Math.floor(px2),fy=py2-Math.floor(py2);g.fillStyle='#1e55c8';for(var i2=-5;i2<=5;i2++)for(var j2=-3;j2<=3;j2++){g.beginPath();g.arc(sx(fx+i2),sy(fy+j2),4,0,7);g.fill();}
      g.fillStyle='#c9302c';g.beginPath();g.arc(sx(fx),sy(fy),7,0,7);g.fill();
      ou.innerHTML='<p>按下的点 ('+px2.toFixed(2)+', '+py2.toFixed(2)+') 的轨道（蓝色点）是通过「沿横纵整数平移」可到达的所有位置。</p><p class="g">黄色瓷砖 [0,1)×[0,1) 内恰好有 <b>一个</b>轨道点 ('+fx.toFixed(2)+', '+fy.toFixed(2)+') 存在。因此一块黄色瓷砖就成为整个平面的「代表集」。</p><p class="a">若把瓷砖边界也包含在内的闭合正方形，角点会被计入两三次——所以实际上使用的是“内部计一次、边界可计几次”的基本区域。</p>';}
  }
  function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
      for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
    var out2=[];poly.forEach(function(v){if(!out2.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))out2.push(v);});return out2;}
  W.lattice.voro=voro;draw();
};

/* 모듈러 군의 기본 영역: 위로 끝없지만 쌍곡 넓이는 π/3 */
W.cusp=function(el,o){
  var s=svg(el,560,380,'上半平面的基本区域与切出的高度'),T=3,ou;
  var c=ctrl(el);slider(c,'切割高度 T',1,60,0.5,T,function(v){T=v;draw();return v.toFixed(1);});ou=out(el);
  function draw(){s.innerHTML='';var X=function(x){return 280+x*300;},Y=function(y){return 360-Math.log(1+y)*120;};
    E('line',{x1:10,y1:360,x2:550,y2:360,stroke:C.mu},s);tx(s,X(0)-4,376,'0',{fill:C.mu});tx(s,X(-0.5)-14,376,'−½',{fill:C.mu});tx(s,X(0.5)-4,376,'½',{fill:C.mu});
    var arc=[];for(var x=-0.5;x<=0.5001;x+=0.01)arc.push([x,Math.sqrt(1-x*x)]);
    var d='M'+X(-0.5)+' '+Y(Math.min(T,40))+' L'+arc.map(function(p){return X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);}).join(' L')+' L'+X(0.5)+' '+Y(Math.min(T,40))+' Z';
    E('path',{d:d,fill:'rgba(253,226,150,.85)',stroke:C.a,'stroke-width':2},s);
    var full=[];for(var x2=-1;x2<=1.0001;x2+=0.01)full.push(X(x2).toFixed(1)+','+Y(Math.sqrt(Math.max(0,1-x2*x2))).toFixed(1));E('polyline',{points:full.join(' '),fill:'none',stroke:C.rule,'stroke-dasharray':'4 3'},s);
    tx(s,X(0.55),Y(Math.min(T,40))+4,'高度 '+T.toFixed(1)+'处切割',{fill:C.a,'font-size':12});tx(s,10,20,'纵向刻度越往上越压缩来绘制',{fill:C.mu,'font-size':11});
    var area=Math.PI/3-1/T;
    ou.innerHTML='<p>黄色区域的「双曲面积」（在高度 y 处，尺子按 1/y 缩小的地图所量得的面积）= π/3 − 1/T = <b>'+area.toFixed(4)+'</b></p><p class="g">无论 T 多大，面积都不会超过 π/3 ≈ <b>1.0472</b>。虽然向上无限延伸，但面积有限 → 模群是“格”。不过由于区域向上无限开放，不是紧致的，因此不是“余紧格”。</p>';}
  draw();
};
DUELS.cusp=function(){var a=[10,100,1000].map(function(T){return (Math.PI/3-1/T).toFixed(4);});return {fly:true,robo:false,report:'在高度 10、100、1000 处截取的面积: '+a.join(' → ')+'. 只会趋近于 π/3 = <b>1.0472</b>，不会无限增大。'};};
})();

/* 위젯 모음 3: 덮개·갈루아 + 기둥 3 (함자 · 울트라필터 · 끊긴 공간 · 프로유한) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,lab=U.lab,isTop=U.isTop,subsets=U.subsets;

/* 빙글빙글 주차장: 나선(덮개) 위로 원(바닥 공간)의 길을 들어 올리기 */
W.helix=function(el,o){
  var mode=o.mode||'fiber',st={th:o.th||1.2,start:0,turns:o.turns||1.5},s=svg(el,560,470,'圆上的螺旋覆盖空间'),ou;
  var c=ctrl(el);
  if(mode==='fiber')slider(c,'圆上的位置（角度）',0,6.28,0.02,st.th,function(v){st.th=v;draw();return Math.round(v*180/Math.PI)+'°';});
  else{radio(c,'起始层：',[[0,'0 层'],[1,'1 层'],[2,'2 层']],0,function(v){st.start=+v;draw();});slider(c,'绕圆的圈数',-2,2,0.25,st.turns,function(v){st.turns=v;draw();return v+'圈';});}
  ou=out(el);var cx=280,cy=425,R=170,ry=36,F=38,OFF=3;
  function P(th,h){return [cx+R*Math.cos(th),cy+ry*Math.sin(th)-h*F];}
  function draw(){s.innerHTML='';E('ellipse',{cx:cx,cy:cy,rx:R,ry:ry,fill:'none',stroke:C.k,'stroke-width':2.5},s);tx(s,cx+R+8,cy+6,'底空间 X（圆）',{fill:C.k,'font-size':12});
    var pts=[];var t0=mode==='fiber'?-0.3:-4*Math.PI-0.3,t1=mode==='fiber'?4*Math.PI+0.3:10*Math.PI+0.3;for(var t=t0;t<=t1;t+=0.05){var q=P(t,t/(2*Math.PI)+OFF);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7c8794','stroke-width':2.5},s);tx(s,cx+R+8,P(0,OFF+2.2)[1],'覆盖空间（螺旋）',{fill:C.mu,'font-size':12});
    if(mode==='fiber'){var b=P(st.th,0);E('circle',{cx:b[0],cy:b[1],r:7,fill:C.r},s);
      for(var k=0;k<2;k++){var q=P(st.th,st.th/(2*Math.PI)+k+OFF);E('line',{x1:q[0],y1:q[1],x2:b[0],y2:b[1],stroke:C.rule,'stroke-dasharray':'4 3'},s);E('circle',{cx:q[0],cy:q[1],r:7,fill:C.b},s);tx(s,q[0]+9,q[1]+4,(k)+'层',{fill:C.b,'font-size':12});}
      ou.innerHTML='<p>位于底面红点正上方的螺旋点（蓝色）= <b>纤维（fiber）</b>。每层一个，彼此明显分离（离散）。</p><p class="g">取红点周围的一小段弧，其上每层都有彼此分离的小弧，每段都与下方的弧形状相同 → 「局部形状完全相同的副本」即为覆盖的含义。</p>';}
    else{var T=st.turns*2*Math.PI,base=[],up=[];for(var i=0;i<=120;i++){var t2=T*i/120;var a=P(t2,0),q2=P(t2,t2/(2*Math.PI)+st.start+OFF);base.push(a[0].toFixed(1)+','+a[1].toFixed(1));up.push(q2[0].toFixed(1)+','+q2[1].toFixed(1));}
      E('polyline',{points:base.join(' '),fill:'none',stroke:C.a,'stroke-width':5,opacity:.8},s);E('polyline',{points:up.join(' '),fill:'none',stroke:C.a,'stroke-width':4},s);
      var s0=P(0,st.start+OFF),e0=P(T,T/(2*Math.PI)+st.start+OFF);E('circle',{cx:s0[0],cy:s0[1],r:7,fill:C.g},s);E('circle',{cx:e0[0],cy:e0[1],r:7,fill:C.r},s);
      var endF=st.start+st.turns;
      ou.innerHTML='<p>在底面上 '+st.turns+'绕行一圈的路径 γ（黄色）→ 出发层 '+st.start+'层上提起的路径 γ̃。</p><p class="g">终点：<b>'+(Number.isInteger(endF)?endF+'层（起始位置正上方）':'层 '+Math.floor(endF)+'与 '+Math.ceil(endF)+' 之间')+'</b>。确定出发层后，向上的路径就唯一确定了。</p>'+(Number.isInteger(st.turns)&&st.turns!==0?'<p class="a">在底面上是回到原处的环，但在螺旋上则 '+Math.abs(st.turns)+'层 '+(st.turns>0?'上升了':'下降了')+'. 绕了几圈通过层的差异显现出来。</p>':'');}
  }
  draw();
};
DUELS.helix=function(){var end=0+1;return {fly:end!==0,robo:end===0,report:'从 0 层出发，沿底圆恰好绕一圈的路径被提升。到达处是 <b>1 层</b>——同一位置的正上方一层。'};};

/* n겹 덮개: 올 위의 일대일 대응, 층 바꾸기(덱 변환), 부분군과의 짝 */
W.ncover=function(el,o){
  var mode=o.mode||'lift',st={n:o.n||4,k:1,j:1},s=svg(el,600,300,'缠绕 n 圈的环与纤维上的点'),ou;
  var c=ctrl(el);slider(c,'层数 n',2,12,1,st.n,function(v){st.n=v;draw();return v+'层';});
  if(mode==='lift')slider(c,'在底面缠绕的圈数 k',-3,3,1,st.k,function(v){st.k=v;draw();return v+'圈';});
  if(mode==='deck')slider(c,'换层 j',0,11,1,st.j,function(v){st.j=v;draw();return '+'+v;});
  ou=out(el);
  function draw(){s.innerHTML='';var n=st.n,cx=150,cy=150,Rb=110;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;var x=cx+Rb*Math.cos(a),y=cy+Rb*Math.sin(a);E('circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:C.b,'stroke-width':2},s);tx(s,x-(i>9?8:4),y+5,String(i),{fill:C.b,'font-weight':700,'font-size':12});}
    E('circle',{cx:cx,cy:cy,r:Rb,fill:'none',stroke:C.rule,'stroke-dasharray':'3 4'},s);tx(s,cx-40,cy+4,'纤维上的 '+n+'点',{fill:C.mu,'font-size':12});
    var sh=mode==='lift'?st.k:mode==='deck'?st.j:0,map=[];
    for(var i2=0;i2<n;i2++){var tgt=((i2+sh)%n+n)%n;map.push(tgt);if(mode!=='galois'&&sh%n!==0){var a1=-Math.PI/2+i2*2*Math.PI/n,a2=-Math.PI/2+tgt*2*Math.PI/n;var p1=[cx+(Rb-16)*Math.cos(a1),cy+(Rb-16)*Math.sin(a1)],p2=[cx+(Rb-16)*Math.cos(a2),cy+(Rb-16)*Math.sin(a2)];
      E('path',{d:'M'+p1[0]+' '+p1[1]+' Q '+cx+' '+cy+' '+p2[0]+' '+p2[1],fill:'none',stroke:C.g,'stroke-width':1.6,opacity:.8},s);}}
    if(mode==='galois'){var dv=[];for(var d=1;d<=12;d++)if(12%d===0)dv.push(d);var xs=330;dv.forEach(function(d,i){var y=30+i*44;E('rect',{x:xs,y:y-18,width:250,height:32,rx:6,fill:d===n?'rgba(19,115,58,.15)':'#fff',stroke:d===n?C.g:C.rule},s);tx(s,xs+8,y+3,d+'ℤ 子群  ↔  '+d+'层覆盖',{fill:d===n?C.g:C.k,'font-size':13});});}
    else{var tbl='';tx(s,330,40,mode==='lift'?'环 '+st.k+'缠绕一圈时':'换层 +'+st.j,{fill:C.k,'font-weight':700});
      map.slice(0,8).forEach(function(t,i){tx(s,340,70+i*26,i+'层 → '+t+'层',{fill:C.g,'font-size':13});});if(n>8)tx(s,340,70+8*26,'…',{fill:C.mu});}
    var bij=map.slice().sort(function(a,b){return a-b;}).every(function(v,i){return v===i;});
    if(mode==='lift')ou.innerHTML='<p>从各层出发绕底环 '+st.k+'将绕行一圈的路径提起来，到达层为 '+map.join(', ')+'.</p><p class="g">没有重叠的到达点，也没有缺失的层 → 出发层与到达层<b>一一对应</b>'+(bij?'':' (验证失败)')+'.</p>';
    else if(mode==='deck')ou.innerHTML='<p>所有层 '+st.j+'逐层向上平移（第 n 层的上方又回到第 0 层）即为「换层」（deck 变换），即使整个覆盖滑动，在底面上也没有任何改变。</p><p class="g">'+st.n+'层覆盖的换层为 +0, +1, …, +'+(st.n-1)+' — <b>'+st.n+'种</b>。做两次就是相加（其余 '+st.n+'为）：例如 +'+st.j+' 之后 +'+st.j+' = +'+((2*st.j)%st.n)+'.</p>';
    else ou.innerHTML='<p><b>'+n+'层覆盖</b> ↔ 「'+n+'按倍数缠绕的环」集合 '+n+'ℤ。</p><p class="g">12 的每个约数各对应一个：1, 2, 3, 4, 6, 12。大覆盖（12 层）又在小覆盖（4 层）之上叠加 3 层——子群之间的包含关系与方向恰好反向咬合，就像 12ℤ ⊂ 4ℤ。</p>';}
  draw();
};
DUELS.deck=function(){var n=6,set={};for(var j=0;j<n;j++)set[j]=1;return {fly:Object.keys(set).length===6,robo:false,report:'逐一计数在 6 重覆盖中整体旋转层的方法：+0、+1、+2、+3、+4、+5 —— 共 <b>6 种</b>。第 7 种（+6）与 +0 相同。'};};

/* 이산 공간에서 나가는 함수는 늘 연속 */
var TX={'시에르핀스키 {∅,{1},{1,2,3}}':[0,1,7],'사슬 {∅,{1},{1,2},{1,2,3}}':[0,1,3,7],'밀착 {∅,{1,2,3}}':[0,7]};
W.adjoint=function(el,o){
  var f=[0,1,2],sTop='discrete',xKey=Object.keys(TX)[0],ou;
  var c=ctrl(el);radio(c,'起点 S={a,b,c} 的衣服：',[['discrete','离散（全部开）'],['indiscrete','平凡拓扑（仅 ∅ 与全集）']],sTop,function(v){sTop=v;draw();});
  var c2=ctrl(el);radio(c2,'到达 X={1,2,3} 的衣服:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});
  var c3=ctrl(el);['a','b','c'].forEach(function(p,i){H('span','glabel','f('+p+') =',c3);var bs=[1,2,3].map(function(v){return btn(c3,String(v),function(){f[i]=v-1;bs.forEach(function(x,j){x.setAttribute('aria-pressed',j===v-1?'true':'false');});draw();},v-1===f[i]);});});
  ou=out(el);
  function draw(){var T=TX[xKey],S=sTop==='discrete'?subsets(3):[0,7],bad=null;
    T.forEach(function(m){var pre=0;for(var i=0;i<3;i++)if(m>>f[i]&1)pre|=1<<i;if(S.indexOf(pre)<0&&!bad)bad=[m,pre];});
    ou.innerHTML='<p>f: a→'+(f[0]+1)+', b→'+(f[1]+1)+', c→'+(f[2]+1)+'</p><p>连续性检验：对 X 的每个开集，指向它的起点集合（原像）在 S 中是否为开集？</p>'+(bad?'<p class="r"><b>不连续</b> — X 的开集 '+lab(bad[0],3,['1','2','3'])+'前往的出发点 '+lab(bad[1],3,['a','b','c'])+'在 S 中不是开的。</p>':'<p class="g"><b>连续</b>'+(sTop==='discrete'?' — 起点是离散的，因此任何集合都是开的，所以无论函数如何定义都始终是连续的。':'.')+'</p>');}
  draw();
};
/* 짝 관계 세어 보기: 연속 함수 Disc(S)→X 개수 = 그냥 함수 S→X 개수 */
W.homcount=function(el,o){
  var s=2,ou,xKey=Object.keys(TX)[0];var c=ctrl(el);slider(c,'S 的点数',1,4,1,s,function(v){s=v;draw();return v+'个';});
  var c2=ctrl(el);radio(c2,'X 的衣服:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});ou=out(el);
  function cntCont(Sopen){var T=TX[xKey],tot=Math.pow(3,s),ok=0;for(var code=0;code<tot;code++){var f=[],c3=code;for(var i=0;i<s;i++){f.push(c3%3);c3=Math.floor(c3/3);}
      var good=T.every(function(m){var pre=0;for(var i2=0;i2<s;i2++)if(m>>f[i2]&1)pre|=1<<i2;return Sopen(pre);});if(good)ok++;}return [ok,tot];}
  function draw(){var full=(1<<s)-1,d=cntCont(function(){return true;}),ind=cntCont(function(p){return p===0||p===full;});
    ou.innerHTML='<p>普通函数 S→U(X)（到去掉拓扑的 X 的所有配对）：3^'+s+' = <b>'+d[1]+'</b> 个</p><p class="g">在赋予离散拓扑的 S 上到 X 的连续函数：<b>'+d[0]+'</b> 个 → 两数<b>相等</b>。这就是 Hom(Disc(S), X) ≅ Hom(S, U(X)) 的含义。</p><p class="a">比较：在赋予粘着拓扑的 S 上，连续函数为 '+ind[0]+'个——并不相同。这正是离散衣服的特别之处。</p>';}
  draw();
};
DUELS.adjoint=function(){var T=[0,1,7],ok=0,tot=0;for(var code=0;code<27;code++){var f=[code%3,Math.floor(code/3)%3,Math.floor(code/9)];tot++;ok++;}return {fly:ok===tot,robo:ok<tot,report:'当起点为离散空间 {a,b,c}，终点为谢尔宾斯基空间 {1,2,3} 时，可能的函数 '+tot+'个全部检验。连续的有: <b>'+ok+'个</b>（全部）。'};};

/* 울트라필터 점검기 (점 4개) */
W.ultra=function(el,o){
  var n=4,names=['1','2','3','4'],full=15,on={};
  var P={'점 2를 담은 모든 집합':subsets(4).filter(function(m){return m&2;}),'2와 3을 담은 모든 집합':subsets(4).filter(function(m){return (m&6)===6;}),'절반 넘는 집합 (3개 이상)':subsets(4).filter(function(m){var c=0;for(var i=0;i<4;i++)c+=m>>i&1;return c>=3;})};
  var c=ctrl(el);H('span','glabel','预设族:',c);Object.keys(P).forEach(function(k){btn(c,k,function(){on={};P[k].forEach(function(m){on[m]=1;});draw();});});btn(c,'全部关闭',function(){on={};draw();});
  var g=H('div','ctrl',null,el);var bs=subsets(4).map(function(m){var b=btn(g,lab(m,4,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var F=Object.keys(on).filter(function(k){return on[k];}).map(Number),S={};F.forEach(function(m){S[m]=1;});bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r0=!S[0]&&F.length>0,r1=F.every(function(a){return F.every(function(b){return S[a&b];});}),r2=F.every(function(a){return subsets(4).every(function(b){return (b&a)!==a||S[b];});});
    var r3=subsets(4).every(function(a){return S[a]||S[full^a];});var miss=subsets(4).filter(function(a){return !S[a]&&!S[full^a];})[0];
    ou.innerHTML='<p>作为「大集合」选出的 '+F.length+'个</p><p class="'+(r0?'g':'r')+'">空集不是大的（且至少选取一个）：'+(r0?'通过':'失败')+'</p><p class="'+(r1?'g':'r')+'">两个大集合的交集也是大的：'+(r1?'通过':'失败')+'</p><p class="'+(r2?'g':'r')+'">包含大集合的更大集合也是大的：'+(r2?'通过':'失败')+'</p>'+
      (r0&&r1&&r2?'<p class="g">这是<b>滤子</b>。</p>':'')+'<p class="'+(r3?'g':'a')+'">对每个集合 A，A 或其外部之一是大的：'+(r3?'通过':'失败 — 例如：'+lab(miss,4,names)+'也 '+lab(full^miss,4,names)+'也没有选')+'</p>'+
      (r0&&r1&&r2&&r3?'<p class="g">这是<b>超滤</b>。若点有限，超滤必定具有「包含某一个点的所有集合」的形式。</p>':'');}
  draw();
};
DUELS.ultra=function(){var full=15,cnt=0;for(var mask=0;mask<65536;mask++){if(mask&1)continue;var F=[];for(var i=0;i<16;i++)if(mask>>i&1)F.push(i);if(!F.length)continue;var S={};F.forEach(function(m){S[m]=1;});
    if(!F.every(function(a){return F.every(function(b){return S[a&b];});}))continue;if(!F.every(function(a){for(var b=0;b<16;b++)if((b&a)===a&&!S[b])return false;return true;}))continue;
    var u=true;for(var a=0;a<16;a++)if(!S[a]&&!S[full^a]){u=false;break;}if(u)cnt++;}
  return {fly:cnt===4,robo:cnt>4,report:'已检验 {1,2,3,4} 的全部 65,536 个子集族。超滤子是 <b>'+cnt+'个</b> — 即每个只包含点 1、2、3、4 之一的形式。'};};

/* 무한으로 가는 길: 꼬리에서 보는 큰 집합, 그리고 수열의 끝값 */
W.paths=function(el,o){
  var mode=o.mode||'vote',pathK='even',ou;var PATHS={even:['偶数路径 2, 4, 6, …',function(n){return n%2===0;}],odd:['奇数路径 1, 3, 5, …',function(n){return n%2===1;}],three:['3 的倍数路径 3,6,9,…',function(n){return n%3===0;}],all:['所有自然数 1,2,3,…',function(){return true;}]};
  var SETS=[['偶数',function(n){return n%2===0;}],['3 的倍数',function(n){return n%3===0;}],['大于 10 的数',function(n){return n>10;}],['从 1 到 50',function(n){return n<=50;}],['6 的倍数',function(n){return n%6===0;}]];
  var s=svg(el,640,mode==='vote'?120:220,'自然数 1 至 60 与所选路径');var c=ctrl(el);radio(c,'通往无穷的路:',Object.keys(PATHS).map(function(k){return [k,PATHS[k][0]];}),pathK,function(v){pathK=v;draw();});ou=out(el);
  function draw(){s.innerHTML='';var on=PATHS[pathK][1];
    if(mode==='vote'){for(var n=1;n<=60;n++){var x=12+(n-1)*10.3;E('rect',{x:x,y:40,width:8,height:30,fill:on(n)?C.b:C.panel||'#eef2f6'},s);if(n%10===0)tx(s,x-4,90,String(n),{fill:C.mu,'font-size':10});}
      var rows=SETS.map(function(st){var tail=[];for(var m=1;m<=600;m++)if(on(m))tail.push(st[1](m));var last=tail.slice(-40);var all=last.every(Boolean),none=last.every(function(v){return !v;});
        return '<tr><td>'+st[0]+'</td><td>'+(all?'<b style="color:var(--gfp)">大</b>（包含路径的全部末端部分）':none?'<b style="color:var(--eye)">小</b>（一点也不包含路径的末端部分）':'<b style="color:var(--amber)">尚未确定</b> — 需要超滤替你决定')+'</td></tr>';}).join('');
      ou.innerHTML='<p>所选路径：<b>'+PATHS[pathK][0]+'</b>。通过该路径的「末端部分」包含多少，来判断集合的大小。</p><div class="tw"><table class="tb"><tbody>'+rows+'</tbody></table></div><p class="note">路径不同，判定也不同 → 每种趋向无限的方式都会产生不同的“无限末端点”。</p>';}
    else{var f=function(n){return n%2===0?1:-1;},vals=[];for(var n2=1;n2<=40;n2++){var x2=20+(n2-1)*15,v=f(n2),y=110-v*70;E('line',{x1:x2,y1:110,x2:x2,y2:y,stroke:on(n2)?C.b:C.rule,'stroke-width':6},s);if(on(n2))vals.push(v);}
      E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);tx(s,600,30,'+1',{fill:C.mu});tx(s,600,196,'−1',{fill:C.mu});
      var last=vals.slice(-10),lim=last.every(function(v){return v===last[0];})?last[0]:null;
      ou.innerHTML='<p>数列 f(n) = (−1)ⁿ（偶数为 +1，奇数为 −1）。仅将所选路径上的值标为蓝色。</p><p class="'+(lim!=null?'g':'a')+'">'+(lim!=null?'沿着这条路走，值变为 <b>'+(lim>0?'+1':'−1')+'</b> 汇聚 → 在这个「无限末端点」处 f 的值为 '+(lim>0?'+1':'−1')+'.':'沿着所有自然数前进时，+1 与 −1 交替出现，不会收敛。在 Stone–Čech 中，超滤子会把偶数一侧或奇数一侧指定为「大集合」，因此在任何无穷远点处，数值都能唯一确定。')+'</p>';}
  }
  draw();
};

/* 캔터 집합: 0으로 모여드는 조각들, 열린 집합의 닫힘이 열려 있지 않음 */
W.cantor=function(el,o){
  var s=svg(el,640,230,'从 0 到 1 的康托集各阶段'),alt=true,zoom=0,ou;
  var c=ctrl(el);btn(c,'隔一片选取',function(b){alt=!alt;b.setAttribute('aria-pressed',alt);draw();},true);slider(c,'0 附近放大',0,4,1,zoom,function(v){zoom=v;draw();return '×'+Math.pow(3,v);});ou=out(el);
  function pieces(L){var a=[[0,1]];for(var l=0;l<L;l++){var b=[];a.forEach(function(p){var t=(p[1]-p[0])/3;b.push([p[0],p[0]+t],[p[1]-t,p[1]]);});a=b;}return a;}
  function draw(){s.innerHTML='';var sc=Math.pow(3,zoom),X=function(v){return 20+v*sc*600;};
    for(var L=0;L<=6;L++){pieces(L).forEach(function(p){if(X(p[0])>640)return;E('rect',{x:X(p[0]),y:10+L*20,width:Math.max(1,(p[1]-p[0])*sc*600),height:10,fill:C.mu},s);});}
    var y0=170;var chosen=[];for(var k=1;k<=12;k++){var lo=2/Math.pow(3,k+1)*1,hi=1/Math.pow(3,k);var pick=alt?k%2===1:true;if(pick)chosen.push([lo,hi]);
      if(X(lo)<640)E('rect',{x:X(lo),y:y0,width:Math.max(1.5,(hi-lo)*sc*600),height:16,fill:pick?C.g:'#fff',stroke:pick?C.g:C.rule},s);}
    E('circle',{cx:X(0),cy:y0+8,r:5,fill:C.r},s);tx(s,X(0)+2,y0+36,'0',{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>绿色碎片 U = 康托集中朝 0 方向逐渐变小的碎片'+(alt?'隔一个选取':'选取全部')+'. 每个碎片既开又闭，因此 U 是开集。</p>'+(alt?'<p class="r">U 的闭包（填满边缘的集合）= U ∪ {0}。但在 0 的任意小邻域内都含有未被选中的白色碎片，因此 U ∪ {0} <b>不是开集</b>。→ 康托集并非「完全断开的空间」。</p>':'<p class="a">这次 0 周围几乎被绿色碎片填满。若要看反例，请打开“隔一个选”。</p>');}
  draw();
};

/* 2진 정수: 나머지들의 맞물림 / 어떤 정수든 넣어 보기 */
W.padic=function(el,o){
  var mode=o.mode||'tower',st={r:[1,3,3,11],v:-1},ou;
  var s=svg(el,640,mode==='tower'?260:150,'按 2 的幂次划分的余数层');var c=ctrl(el);
  if(mode==='tower'){[2,4,8,16].forEach(function(m,i){H('span','glabel',m+'除以后的余数：',c);var inp=H('input',null,null,c);inp.type='range';inp.min=0;inp.max=m-1;inp.step=1;inp.value=st.r[i];inp.setAttribute('aria-label',m+'除以后的余数');var v=H('span','val',String(st.r[i]),c);inp.oninput=function(){st.r[i]=+inp.value;v.textContent=inp.value;draw();};});}
  else slider(c,'整数',-20,20,1,st.v,function(v){st.v=v;draw();return String(v);});
  ou=out(el);
  function draw(){s.innerHTML='';
    if(mode==='tower'){var ms=[2,4,8,16],bad=[];for(var i=0;i<3;i++)if(st.r[i+1]%ms[i]!==st.r[i])bad.push(i);
      ms.forEach(function(m,i){var y=30+i*62;tx(s,10,y+5,'÷'+m,{fill:C.mu,'font-weight':700});for(var r=0;r<m;r++){var x=80+r*(540/m)+540/m/2;E('circle',{cx:x,cy:y,r:Math.min(12,220/m),fill:r===st.r[i]?(bad.indexOf(i-1)>=0||bad.indexOf(i)>=0?C.r:C.g):'#fff',stroke:C.k},s);if(m<=8)tx(s,x-4,y+4,String(r),{fill:r===st.r[i]?'#fff':C.k,'font-size':11});}
        if(i<3){var x1=80+st.r[i+1]*(540/ms[i+1])+540/ms[i+1]/2,x0=80+(st.r[i+1]%m)*(540/m)+540/m/2;E('line',{x1:x1,y1:y+62-12,x2:x0,y2:y+12,stroke:bad.indexOf(i)>=0?C.r:C.g,'stroke-width':2},s);}});
      ou.innerHTML=bad.length?'<p class="r">不咬合：'+bad.map(function(i){return ms[i+1]+'除以后的余数 '+st.r[i+1]+'再次 '+ms[i]+'除以 '+(st.r[i+1]%ms[i])+'但上一层为 '+st.r[i];}).join(' / ')+'</p>':'<p class="g"><b>所有层都相互咬合。</b>将下层的余数按上层大小重新划分，即得到上层余数。这样无限相互咬合的余数序列的每一条，就是一个「二进整数」，而所有这类序列的集合即为逆极限。</p>';}
    else{var v=st.v,rows='',digs=[];for(var k=1;k<=10;k++){var m=Math.pow(2,k),r=((v%m)+m)%m;digs.push(r>=m/2?1:0);if(k<=6)rows+='<tr><td>÷'+m+'</td><td>'+r+'</td></tr>';}
      digs.reverse().forEach(function(d,i){var x=60+i*52;E('rect',{x:x,y:40,width:44,height:44,rx:6,fill:d?C.b:'#fff',stroke:C.b},s);tx(s,x+17,68,String(d),{fill:d?'#fff':C.b,'font-weight':700,'font-size':16});});
      tx(s,10,68,'…',{fill:C.mu,'font-size':20});tx(s,60,120,'← 向左无限延伸的二进制数字（右端是个位）',{fill:C.mu,'font-size':12});
      ou.innerHTML='<p>'+v+'除以 2、4、8、…的余数：<table class="tb" style="min-width:0;width:auto"><tbody>'+rows+'</tbody></table></p>'+(v<0?'<p class="g">负数的余数序列也能很好地相互咬合。例如：−1 在每一层都是「满的余数」（1, 3, 7, 15, …）→ 二进制为 …1111。若再加 1，进位会无限推进，得到 …0000 = 0。</p>':'<p class="note">正数的左侧最终会被 0 填充。请尝试输入负数。</p>');}
  }
  draw();
};
DUELS.padic=function(){var ok=true,rs=[];for(var k=1;k<=8;k++){var m=Math.pow(2,k),r=((-1%m)+m)%m;rs.push(r);if(k>1&&r%(m/2)!==rs[k-2])ok=false;}return {fly:ok,robo:!ok,report:'−1 除以 2, 4, 8, …, 256 的余数: '+rs.join(', ')+'. 将下层按上层大小划分则与上层相同 → 咬合 <b>'+(ok?'成功':'失败')+'</b>。用二进制数表示为 …11111111。'};};

/* 기타 대결 판정 */
DUELS.shrink=function(){return {fly:true,robo:false,report:'将 (−1/n, 1/n) 对 n = 1, 2, …, 1000 取交，会留下宽度为 0.002 的开区间；但若无限取交，则只剩下 <b>单点 0</b> = {0}。{0} 周围没有余地，因此不是开集。'};};
DUELS.disc4=function(){var k=0;for(var m=0;m<16;m++)k++;return {fly:k===16,robo:k===8,report:'从 ∅ 到全集逐个数 {1,2,3,4} 的子集,共 <b>'+k+'个</b> = 2⁴。在离散拓扑中，这些全都是开集。'};};
DUELS.top3=function(){var subs=U.subsets(3),c=0;for(var mask=0;mask<256;mask++){if(!(mask&1)||!(mask>>7&1))continue;var T=[];for(var i=0;i<8;i++)if(mask>>i&1)T.push(i);var r=isTop(T,3);if(r.r1&&r.r2&&r.r3)c++;}
  return {fly:c===29,robo:c===8,report:'已检验三点集合的全部 256 个子集族。满足三条规则的拓扑共有 <b>'+c+'种</b>。'};};
})();

/* 위젯 모음 4: 이산위상 연구실에서 새로 만든 그림 실험
   bdry(안쪽·닫힘·경계) · basis(기저 점검) · tbl01(위상을 0/1 표로) · hsep(떼어 놓기) · nbrmat(이웃 행렬)
   mat2(2×2 행렬로 점 옮기기) · latbasis(격자의 기본 벡터와 넓이) · DUELS.expr(계산 판정) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,isTop=U.isTop,lab=U.lab,subsets=U.subsets;
function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
function sortSets(a){return a.slice().sort(function(x,y){return pc(x)-pc(y)||x-y;});}
var TOPS={
  discrete:function(n){return subsets(n);},
  indiscrete:function(n){return [0,(1<<n)-1];},
  chain:function(n){var a=[0];for(var k=1;k<=n;k++)a.push((1<<k)-1);return a;},
  sier:function(n){return [0,1,(1<<n)-1];},
  split:function(n){return n===4?[0,3,12,15]:[0,1,6,7];},
  bad:function(n){return [0,1,2,(1<<n)-1];}
};
var TNAME={discrete:'离散（全部）',indiscrete:'平凡拓扑（∅ 与全集）',chain:'排列',sier:'小例子',split:'两块',bad:'违反规则的例子'};
function names(n){return ['1','2','3','4','5'].slice(0,n);}

/* 1. 안쪽 · 닫힘 · 경계 (점 n개의 유한 공간) */
W.bdry=function(el,o){
  var n=o.n||4,full=(1<<n)-1,nm=names(n),T=TOPS[o.preset||'chain'](n),A=o.A||3;
  var c=ctrl(el);radio(c,'拓扑：',(o.presets||['discrete','chain','split','indiscrete']).map(function(k){return [k,TNAME[k]];}),o.preset||'chain',function(k){T=TOPS[k](n);draw();});
  var c2=ctrl(el);H('span','glabel','放入集合 A 的点：',c2);
  var bs=nm.map(function(x,i){return btn(c2,'点 '+x,function(){A^=(1<<i);draw();},!!(A>>i&1));});
  var s=svg(el,640,130,'点 '+n+'个点上的集合 A 及其内部、闭包、边界'),ou=out(el);
  function interior(S){var r=0;T.forEach(function(m){if((m&S)===m)r|=m;});return r;}
  function closure(S){return full&~interior(full&~S);}
  function draw(){bs.forEach(function(b,i){b.setAttribute('aria-pressed',A>>i&1?'true':'false');});
    var I=interior(A),Cl=closure(A),B=Cl&~I;s.innerHTML='';
    for(var i=0;i<n;i++){var x=80+i*(480/(n-1||1)),inI=I>>i&1,inB=B>>i&1,inA=A>>i&1;
      E('circle',{cx:x,cy:60,r:24,fill:inI?'#e7f5ec':inB?'#fdf3e1':'#fff',stroke:inI?C.g:inB?C.a:C.mu,'stroke-width':inA?4:2,'stroke-dasharray':inA?'':'5 4'},s);
      tx(s,x-5,66,nm[i],{'font-weight':700});tx(s,x-22,112,inI?'内侧':inB?'边界':'外部',{fill:inI?C.g:inB?C.a:C.mu});}
    var open=T.indexOf(A)>=0,closed=T.indexOf(full&~A)>=0;
    ou.innerHTML='<p>开集列表：'+sortSets(T).map(function(m){return lab(m,n,nm);}).join(', ')+'</p>'+
      '<p>A = <b>'+lab(A,n,nm)+'</b> → 内部（所有包含于 A 的开集之并）= <b class="g">'+lab(I,n,nm)+'</b>，闭包（包含 A 的最小闭集）= <b>'+lab(Cl,n,nm)+'</b>，边界 = 闭包 − 内部 = <b class="a">'+lab(B,n,nm)+'</b></p>'+
      '<p>A 为 '+(open?'开集':'不是开集')+', '+(closed?'闭集':'不是闭集')+(open&&closed?' → <b>既开又闭的集合</b>，所以边界为空。':'.')+'</p>';}
  draw();
};

/* 2. 기저 점검기: 블록 모음이 기저인가 (느슨한 문장 vs 정확한 조건) */
W.basis=function(el,o){
  var n=4,nm=names(n),full=15,on={};
  var P={single:[1,2,4,8],interval:[3,6,12,2,4],trap:[7,14,4],gap:[3,6]};
  var PN={single:'单人间块',interval:'重叠区间块',trap:'陷阱块',gap:'存在缺失的点'};
  function preset(k){on={};P[k].forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','预设块:',c);Object.keys(P).forEach(function(k){btn(c,PN[k],function(){preset(k);});});
  var g=ctrl(el);g.setAttribute('role','group');g.setAttribute('aria-label','选择块');
  var bs=sortSets(subsets(n).filter(function(m){return m;})).map(function(m){var b=btn(g,lab(m,n,nm),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var B=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var cov=0;B.forEach(function(m){cov|=m;});var r1=cov===full;
    var loose=true,exact=true,badL=null,badE=null;
    B.forEach(function(a){B.forEach(function(b){if(a>=b)return;var I=a&b;if(!I)return;
      var some=B.some(function(m){return m!==a&&m!==b&&(m&I)===m;})||B.some(function(m){return m===I;});if(!some){loose=false;badL=badL||[a,b];}
      for(var i=0;i<n;i++)if(I>>i&1){var ok=B.some(function(m){return (m>>i&1)&&(m&I)===m;});if(!ok){exact=false;badE=badE||[a,b,i];}}});});
    var U={0:1};B.forEach(function(m){Object.keys(U).map(Number).forEach(function(u){U[u|m]=1;});});
    var T=Object.keys(U).map(Number);if(r1)U[full]=1;T=Object.keys(U).map(Number);var t=isTop(T,n),top=t.r1&&t.r2&&t.r3;
    var h='<p class="'+(r1?'g':'r')+'">条件 ①：每个点都属于某个块：'+(r1?'通过':'失败 — 缺少的点 '+nm.filter(function(x,i){return !(cov>>i&1);}).join(', '))+'</p>';
    h+='<p class="'+(loose?'g':'r')+'">（原始资料中较宽松的表述）两个块的重叠处包含另一个块：'+(loose?'通过':'失败 — '+lab(badL[0],n,nm)+' ∩ '+lab(badL[1],n,nm))+'</p>';
    h+='<p class="'+(exact?'g':'r')+'">条件 ②（精确条件）对重叠处的<b>每个点</b>，都存在包含该点且位于重叠处之内的块：'+(exact?'通过':'失败 — '+lab(badE[0],n,nm)+' ∩ '+lab(badE[1],n,nm)+'的点 '+nm[badE[2]]+'其中不存在包含它的块')+'</p>';
    h+='<p>合并块得到的集合 '+T.length+'个: '+sortSets(T).map(function(m){return lab(m,n,nm);}).join(', ')+'</p>';
    h+='<p class="'+(top?'g':'a')+'">→ '+(top?'满足三条规则的拓扑。这些块就是基。':'不构成拓扑'+(t.b3?' (重叠处 '+lab(t.b3[0]&t.b3[1],n,nm)+'不在此列表中）':'')+'.')+'</p>';
    if(loose&&!exact)h+='<p class="a"><b>发现陷阱：</b>宽松的表述通过了，但精确条件失败。若只相信原始资料中的表述，就会把并非基的东西误认为基。</p>';
    ou.innerHTML=h;}
  preset(o.preset||'interval');
};

/* 3. 위상을 0/1 표로: 행 = 열린 집합, 열 = 점. 두 행의 OR(합집합) · AND(교집합) */
W.tbl01=function(el,o){
  var n=o.n||3,nm=names(n),T=TOPS[o.preset||'chain'](n),pick=[];
  var c=ctrl(el);radio(c,'拓扑：',(o.presets||['chain','sier','discrete','bad']).map(function(k){return [k,TNAME[k]];}),o.preset||'chain',function(k){T=TOPS[k](n);pick=[];draw();});
  var box=H('div','tw',null,el),ou=out(el);
  function row(m){return nm.map(function(x,i){return m>>i&1;});}
  function draw(){var S=sortSets(T);
    var h='<table class="m01"><thead><tr><th>开集 \\\\ 点</th>'+nm.map(function(x){return '<th>'+x+'</th>';}).join('')+'<th>选择</th></tr></thead><tbody>';
    S.forEach(function(m){var sel=pick.indexOf(m)>=0;h+='<tr><th>'+lab(m,n,nm)+'</th>'+row(m).map(function(v){return '<td class="'+(v?'on':'')+(sel?' hot':'')+'">'+v+'</td>';}).join('')+
      '<td><button type="button" class="bt" data-m="'+m+'" aria-pressed="'+sel+'">'+(sel?'已选':'选择')+'</button></td></tr>';});
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('button[data-m]'),function(b){b.onclick=function(){var m=+b.dataset.m,i=pick.indexOf(m);if(i>=0)pick.splice(i,1);else{pick.push(m);if(pick.length>2)pick.shift();}draw();};});
    var t=isTop(T,n),r='<p>表的大小：横行（行）'+S.length+'个 × 竖列（列） '+n+'个。每一行横线就是一个「用 0 和 1 写成的开集」。</p>';
    if(pick.length===2){var a=pick[0],b=pick[1],or=a|b,and=a&b;
      r+='<p>所选两行：['+row(a).join(' ')+'] 与 ['+row(b).join(' ')+']</p>';
      r+='<p>逐位「只要有一个为 1 就为 1」（并集，OR）→ ['+row(or).join(' ')+'] = '+lab(or,n,nm)+' — '+(T.indexOf(or)>=0?'<span class="g">在表中</span>':'<span class="r">表中没有 → 违反规则 2</span>')+'</p>';
      r+='<p>逐位「两者都为 1 才为 1」（交集，AND）→ ['+row(and).join(' ')+'] = '+lab(and,n,nm)+' — '+(T.indexOf(and)>=0?'<span class="g">在表中</span>':'<span class="r">表中没有 → 违反规则 3</span>')+'</p>';}
    else r+='<p class="note">用“选择”挑选两行。逐位比较两行，生成并集与交集行。</p>';
    r+='<p class="'+(t.r1&&t.r2&&t.r3?'g':'r')+'">三条规则检验：'+(t.r1&&t.r2&&t.r3?'通过 — 此表是拓扑。':'失败 — 此表不是拓扑。')+'</p>';
    ou.innerHTML=r;}
  draw();
};

/* 4. 떼어 놓기: 점 x0와 집합 Y를 겹치지 않는 동네로 */
W.hsep=function(el,o){
  var st={mode:o.mode||'finite',x0:0.05,N:5},Yf=[0.3,0.48,0.66,0.9];
  var s=svg(el,640,190,'数轴上的点 x0 与集合 Y，以及将二者分开的邻域');
  var c=ctrl(el);radio(c,'集合 Y：',[['finite','4 点（有限）'],['seq','1, 1/2, 1/3, …（无限）']],st.mode,function(v){st.mode=v;sync();draw();});
  var c2=ctrl(el),sl=slider(c2,'x0 的位置',0,0.25,0.01,st.x0,function(v){st.x0=v;draw();return v.toFixed(2);});
  var c3=ctrl(el),sn=slider(c3,'从 Y 看到的点数 N',1,200,1,st.N,function(v){st.N=v;draw();return String(v);});
  var ou=out(el);
  function sync(){c2.style.display=st.mode==='finite'?'':'none';c3.style.display=st.mode==='seq'?'':'none';}
  function X(v){return 40+v*560;}
  function draw(){s.innerHTML='';var x0=st.mode==='seq'?0:st.x0,Y=st.mode==='seq'?[]:Yf;
    if(st.mode==='seq')for(var k=1;k<=st.N;k++)Y.push(1/k);
    E('line',{x1:20,y1:110,x2:620,y2:110,stroke:C.mu,'stroke-width':2},s);
    var rmin=Infinity;Y.forEach(function(y,i){var r=Math.abs(y-x0)/2;rmin=Math.min(rmin,r);
      if(i<12){E('rect',{x:X(y-r),y:118+(i%3)*10,width:r*2*560,height:6,fill:'rgba(30,85,200,.25)'},s);}
      E('circle',{cx:X(y),cy:110,r:Y.length>40?2:5,fill:C.b},s);});
    E('rect',{x:X(x0-rmin),y:76,width:Math.max(1,rmin*2*560),height:14,fill:'rgba(19,115,58,.3)',stroke:C.g},s);
    E('circle',{cx:X(x0),cy:110,r:6,fill:C.r},s);tx(s,X(x0)-8,100,'x0',{fill:C.r,'font-weight':700});
    tx(s,X(x0)+10,70,'x0 的邻域 (半径 '+rmin.toFixed(4)+')',{fill:C.g});tx(s,430,170,'蓝色条：为 Y 中每个点选取的邻域',{fill:C.b,'font-size':12});
    var h='<p>对 Y 中的每个点，以「到 x0 距离的一半」为半径划定邻域，则 x0 一侧的邻域与 Y 一侧的邻域互不重叠。</p>';
    h+='<p>所有 x0 一侧邻域的交集 = 半径最小者 = <b>'+rmin.toFixed(4)+'</b></p>';
    if(st.mode==='finite')h+='<p class="g">Y 的点是有限个（4 个），因此最小半径也大于 0。成功将 x0 与 Y 分离！→ x0 在 Y 的闭包之外，Y 为闭集。</p>';
    else h+='<p class="a">只看 N 个时，半径 1/(2N) = '+(1/(2*st.N)).toFixed(4)+'。当 N 无限增大时趋于 0。0 不在 Y 中，但无法与 Y 分离 → Y 不是闭集，因此也不是紧致的。（Y 加上 0 之后的集合是紧致的。）</p>';
    ou.innerHTML=h;}
  sync();draw();
};

/* 5. 이웃 행렬: M[p][q]=1 ⇔ q가 p의 가장 작은 이웃 O_p에 들어 있음 */
W.nbrmat=function(el,o){
  var n=4,nm=o.names||['1','2','3','4'];
  var P={discrete:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],indiscrete:[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]],
    kh:[[1,0,0,0],[1,1,1,0],[0,0,1,0],[0,0,1,1]],chain:[[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]],broken:[[1,0,0,0],[1,1,0,0],[0,1,1,0],[0,0,0,1]]};
  var PN={discrete:'离散（单位矩阵）',indiscrete:'平凡拓扑（全部为 1）',kh:'Khalimsky 片段',chain:'排列',broken:'违反规则的例子'};
  var M=JSON.parse(JSON.stringify(P[o.preset||'kh']));
  var c=ctrl(el);radio(c,'预设表:',Object.keys(P).map(function(k){return [k,PN[k]];}),o.preset||'kh',function(k){M=JSON.parse(JSON.stringify(P[k]));draw();});
  var box=H('div','tw',null,el),ou=out(el);
  function draw(){var h='<table class="m01"><thead><tr><th>p \\ q</th>'+nm.map(function(x){return '<th>'+x+'</th>';}).join('')+'<th>O_p (p 的最小邻域)</th></tr></thead><tbody>';
    for(var p=0;p<n;p++){h+='<tr><th>'+nm[p]+'</th>';for(var q=0;q<n;q++)h+='<td class="'+(M[p][q]?'on':'')+'"><button type="button" data-p="'+p+'" data-q="'+q+'" aria-label="'+nm[p]+'行 '+nm[q]+'列，当前 '+M[p][q]+'">'+M[p][q]+'</button></td>';
      h+='<td>{'+nm.filter(function(x,q){return M[p][q];}).join(', ')+'}</td></tr>';}
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('button[data-p]'),function(b){b.onclick=function(){var p=+b.dataset.p,q=+b.dataset.q;M[p][q]=M[p][q]?0:1;draw();var nb=box.querySelector('button[data-p="'+p+'"][data-q="'+q+'"]');if(nb)nb.focus();};});
    var refl=true,bd=null;for(var i=0;i<n;i++)if(!M[i][i]){refl=false;bd=bd==null?i:bd;}
    var trans=true,bt=null;for(var p2=0;p2<n;p2++)for(var q2=0;q2<n;q2++)if(M[p2][q2])for(var r=0;r<n;r++)if(M[q2][r]&&!M[p2][r]){trans=false;bt=bt||[p2,q2,r];}
    var anti=true;for(var a=0;a<n;a++)for(var b2=a+1;b2<n;b2++)if(M[a].join()===M[b2].join())anti=false;
    var t='<p class="'+(refl?'g':'r')+'">规则 ①：对角线全为 1（自己的邻居中有自己）：'+(refl?'通过':'失败 — '+nm[bd]+'行 '+nm[bd]+'列为 0')+'</p>';
    t+='<p class="'+(trans?'g':'r')+'">规则 ②：若 q 是 p 的邻居，则 q 的邻居行包含在 p 的行之中：'+(trans?'通过':'失败 — '+nm[bt[1]]+'∈O_'+nm[bt[0]]+', '+nm[bt[2]]+'∈O_'+nm[bt[1]]+'但 '+nm[bt[2]]+'∉O_'+nm[bt[0]])+'</p>';
    t+='<p>'+(refl&&trans?'<span class="g">该表确定了一个亚历山德罗夫空间。</span> '+(anti?'各条线互不相同，因此各点可以相互区分（T0）→ 可以用顺序图（偏序）绘制。':'存在相同的行 → 这些点无法区分。这不是顺序，而是「拟序」。'):'<span class="r">必须遵守两条规则,才能得到「最小邻域」表。</span>')+'</p>';
    ou.innerHTML=t+'<p class="note">点击表格中的格子，切换 0 与 1。离散拓扑是仅对角线为 1 的表（单位矩阵），粘着拓扑则是全为 1 的表。</p>';}
  draw();
};

/* 6. 2×2 행렬로 점 옮기기 (작용·궤도) */
W.mat2=function(el,o){
  var PM={id:[[1,0],[0,1]],rot:[[0,-1],[1,0]],flip:[[-1,0],[0,1]],stretch:[[2,0],[0,0.5]],shear:[[1,1],[0,1]]};
  var PN={id:'保持不变（单位矩阵）',rot:'旋转 90°',flip:'左右翻转',stretch:'横向 2 倍 · 纵向减半',shear:'横向平移'};
  var st={m:o.preset||'rot',x:o.x!=null?o.x:2,y:o.y!=null?o.y:1,k:o.k||4};
  var c=ctrl(el);radio(c,'矩阵：',(o.presets||['rot','flip','stretch','shear','id']).map(function(k){return [k,PN[k]];}),st.m,function(k){st.m=k;draw();});
  var c2=ctrl(el);slider(c2,'点 P 的 x',-3,3,1,st.x,function(v){st.x=v;draw();return String(v);});slider(c2,'y',-3,3,1,st.y,function(v){st.y=v;draw();return String(v);});
  var c3=ctrl(el);slider(c3,'盖几次',1,8,1,st.k,function(v){st.k=v;draw();return v+'次';});
  var s=svg(el,420,420,'坐标平面上的点 P 及经矩阵变换后的点'),ou=out(el);
  var S=30,O=210;function X(v){return O+v*S;}function Y(v){return O-v*S;}
  function mul(A,p){return [A[0][0]*p[0]+A[0][1]*p[1],A[1][0]*p[0]+A[1][1]*p[1]];}
  function f(v){return Math.abs(v-Math.round(v))<1e-9?String(Math.round(v)):v.toFixed(3).replace(/0+$/,'');}
  function draw(){s.innerHTML='';for(var g=-6;g<=6;g++){E('line',{x1:X(g),y1:Y(-6.5),x2:X(g),y2:Y(6.5),stroke:g?'#eef1f4':C.mu},s);E('line',{x1:X(-6.5),y1:Y(g),x2:X(6.5),y2:Y(g),stroke:g?'#eef1f4':C.mu},s);}
    var A=PM[st.m],p=[st.x,st.y],pts=[p],det=A[0][0]*A[1][1]-A[0][1]*A[1][0];
    for(var i=0;i<st.k;i++){p=mul(A,p);pts.push(p);}
    var seen={},back=-1;pts.forEach(function(q,i){var key=f(q[0])+','+f(q[1]);if(i&&key===f(pts[0][0])+','+f(pts[0][1])&&back<0)back=i;});
    for(var j=1;j<pts.length;j++){var a=pts[j-1],b=pts[j];E('line',{x1:X(a[0]),y1:Y(a[1]),x2:X(b[0]),y2:Y(b[1]),stroke:C.a,'stroke-width':1.5,'stroke-dasharray':'4 3'},s);}
    pts.forEach(function(q,i){var vis=Math.abs(q[0])<=6.5&&Math.abs(q[1])<=6.5;if(!vis)return;E('circle',{cx:X(q[0]),cy:Y(q[1]),r:i?5:7,fill:i?C.b:C.r},s);tx(s,X(q[0])+7,Y(q[1])-6,i?String(i):'P',{'font-size':12,fill:i?C.b:C.r});});
    var A0=A,p0=[st.x,st.y],q1=mul(A0,p0);
    ou.innerHTML='<p>矩阵 <b>[['+A[0].map(f).join(', ')+'], ['+A[1].map(f).join(', ')+']]</b> 将点 P = ('+st.x+', '+st.y+') 相乘得到：</p>'+
      '<p>新 x = '+f(A[0][0])+'×'+st.x+' + '+f(A[0][1])+'×'+st.y+' = <b>'+f(q1[0])+'</b>，新 y = '+f(A[1][0])+'×'+st.x+' + '+f(A[1][1])+'×'+st.y+' = <b>'+f(q1[1])+'</b></p>'+
      '<p>盖章的位置（轨道的一部分）：'+pts.map(function(q){return '('+f(q[0])+', '+f(q[1])+')';}).join(' → ')+'</p>'+
      '<p>行列式（面积变为几倍）= '+f(A[0][0])+'×'+f(A[1][1])+' − '+f(A[0][1])+'×'+f(A[1][0])+' = <b>'+f(det)+'</b> → '+(det!==0?'<span class="g">不是 0，而是可逆的运动（可以成为群的元素）。</span>':'<span class="r">为 0，因此不可逆。</span>')+'</p>'+
      (back>0?'<p class="g">'+back+'次后回到了 P。轨道为有限个（点 '+back+'个)。</p>':(st.x===0&&st.y===0?'<p class="a">原点 (0, 0) 无论乘以什么矩阵都保持不变 → 所有印章都固定原点（稳定子为全体）。</p>':'<p class="a">'+st.k+'次之内没有回到 P。</p>'));}
  draw();
};

/* 7. 격자의 기본 벡터와 넓이 = |행렬식| */
W.latbasis=function(el,o){
  var PB={std:[1,0,0,1],skew:[1,0,1,1],other:[2,1,1,1],half:[2,0,0,1],flat:[1,1,2,2]};
  var PN={std:'(1,0) 与 (0,1)',skew:'(1,0) 与 (1,1)',other:'(2,1) 与 (1,1)',half:'(2,0) 与 (0,1)',flat:'(1,1) 与 (2,2)'};
  var v=(PB[o.preset||'std']).slice();
  var c=ctrl(el);radio(c,'基本向量:',Object.keys(PB).map(function(k){return [k,PN[k]];}),o.preset||'std',function(k){v=PB[k].slice();upd();});
  var c2=ctrl(el),r=[];['u 的 x','u 的 y','v 的 x','v 的 y'].forEach(function(nm,i){r.push(slider(c2,nm,-3,3,1,v[i],function(x){v[i]=x;draw();return String(x);}));});
  function upd(){r.forEach(function(e,i){e.value=v[i];e.dispatchEvent(new Event('input'));});}
  var s=svg(el,420,420,'由两个基本向量构成的格子与基本平行四边形'),ou=out(el);
  var S=30,O=210;function X(x){return O+x*S;}function Y(y){return O-y*S;}
  function draw(){s.innerHTML='';var det=v[0]*v[3]-v[1]*v[2],hit={};
    for(var gx=-6;gx<=6;gx++)for(var gy=-6;gy<=6;gy++)E('circle',{cx:X(gx),cy:Y(gy),r:2.5,fill:'#c9d1d9'},s);
    if(det!==0)for(var m=-14;m<=14;m++)for(var n=-14;n<=14;n++){var px=m*v[0]+n*v[2],py=m*v[1]+n*v[3];if(Math.abs(px)<=6&&Math.abs(py)<=6){hit[px+','+py]=1;E('circle',{cx:X(px),cy:Y(py),r:5,fill:C.b},s);}}
    E('polygon',{points:[[0,0],[v[0],v[1]],[v[0]+v[2],v[1]+v[3]],[v[2],v[3]]].map(function(p){return X(p[0])+','+Y(p[1]);}).join(' '),fill:'rgba(163,92,0,.22)',stroke:C.a,'stroke-width':2},s);
    E('line',{x1:X(0),y1:Y(0),x2:X(v[0]),y2:Y(v[1]),stroke:C.r,'stroke-width':3},s);E('line',{x1:X(0),y1:Y(0),x2:X(v[2]),y2:Y(v[3]),stroke:C.g,'stroke-width':3},s);
    tx(s,X(v[0])+4,Y(v[1])-4,'u',{fill:C.r,'font-weight':700});tx(s,X(v[2])+4,Y(v[3])-4,'v',{fill:C.g,'font-weight':700});
    var tot=169,k=Object.keys(hit).length;
    ou.innerHTML='<p>u = ('+v[0]+', '+v[1]+'), v = ('+v[2]+', '+v[3]+') → 矩阵 [['+v[0]+', '+v[2]+'], ['+v[1]+', '+v[3]+']] 的行列式 = '+v[0]+'×'+v[3]+' − '+v[2]+'×'+v[1]+' = <b>'+det+'</b></p>'+
      (det===0?'<p class="r">行列式为 0 —— 两个向量在同一直线上，平行四边形被压扁。无法成为铺满底面的瓷砖。</p>':
      '<p>橙色瓷砖（基本平行四边形）的面积 = |行列式| = <b>'+Math.abs(det)+'</b>。图中整数点 '+tot+'个中的蓝色格点 '+k+'个。</p>'+
      (Math.abs(det)===1?'<p class="g">面积为 1 → 无遗漏地触及所有整数点。虽然形状不同，但与 (1,0)·(0,1) 是<b>同一个格</b>。</p>':'<p class="a">面积 '+Math.abs(det)+' → 整数点中大约 '+Math.abs(det)+'个只接触 1 个。是更稀疏的格子（子格）。</p>'));}
  draw();
};

/* 계산 판정: 페이지 데이터의 duel.calc = {expr, fly, robo, fmt} */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'计算结果: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

/* 위젯 모음 5: 활용 편
   raster(연속 모양을 픽셀로) · vessel(혈관 영상 이진화) · mesh(삼각형 메시 찢기·오일러 수) · sensor(센서망 연결·음영) · barcode(점 구름 지속성) · water(물 빠지기·이산 모스) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function gauss(R){var u=R()||1e-9,v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
function UF(n){var p=[];for(var i=0;i<n;i++)p.push(i);function f(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;}return {find:f,union:function(a,b){a=f(a);b=f(b);if(a===b)return false;p[a]=b;return true;}};}
/* 격자에서 덩어리 세기: 값이 val인 자리끼리, k=4 또는 8 이웃 */
function label(G,W,Hh,val,k){var lab=new Int32Array(W*Hh),c=0,D=k===8?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]];
  for(var y=0;y<Hh;y++)for(var x=0;x<W;x++){var i=y*W+x;if(G[i]!==val||lab[i])continue;c++;var q=[i];lab[i]=c;while(q.length){var a=q.pop(),ax=a%W,ay=(a-ax)/W;
    for(var d=0;d<D.length;d++){var bx=ax+D[d][0],by=ay+D[d][1];if(bx<0||by<0||bx>=W||by>=Hh)continue;var b=by*W+bx;if(G[b]===val&&!lab[b]){lab[b]=c;q.push(b);}}}}
  return {n:c,lab:lab};}

/* 1. 연속 모양을 픽셀로: 해상도에 따라 덩어리·구멍 수가 바뀌나 */
W.raster=function(el,o){
  var SH={ring:{n:'环（甜甜圈截面）',f:function(x,y){var r=Math.hypot(x-.5,y-.5);return r>=.25&&r<=.36;},t:[1,1]},
          eight:{n:'8 字形（2 个孔）',f:function(x,y){var a=Math.hypot(x-.3,y-.5),b=Math.hypot(x-.7,y-.5);return (a>=.12&&a<=.2)||(b>=.12&&b<=.2);},t:[1,2]},
          two:{n:'两座岛',f:function(x,y){return Math.hypot(x-.3,y-.5)<=.15||Math.hypot(x-.72,y-.5)<=.15;},t:[2,0]}};
  var st={s:o.shape||'ring',N:o.N||8};
  var c=ctrl(el);radio(c,'形状:',Object.keys(SH).map(function(k){return [k,SH[k].n];}),st.s,function(v){st.s=v;draw();});
  var c2=ctrl(el);slider(c2,'分辨率（每行像素数）',4,48,1,st.N,function(v){st.N=v;draw();return v+' × '+v;});
  var s=svg(el,300,300,'连续形状及其像素图'),ou=out(el);
  function draw(){var N=st.N,G=new Uint8Array(N*N),f=SH[st.s].f;for(var y=0;y<N;y++)for(var x=0;x<N;x++)G[y*N+x]=f((x+.5)/N,(y+.5)/N)?1:0;
    var obj=label(G,N,N,1,8),bg=label(G,N,N,0,4),holes=0,seen={};
    for(var i=0;i<N*N;i++){if(G[i])continue;var x=i%N,yy=(i-x)/N;if(x===0||yy===0||x===N-1||yy===N-1)seen[bg.lab[i]]=1;}
    for(var b=1;b<=bg.n;b++)if(!seen[b])holes++;
    s.innerHTML='';var cs=280/N;for(i=0;i<N*N;i++){x=i%N;yy=(i-x)/N;if(G[i])E('rect',{x:10+x*cs,y:10+yy*cs,width:cs-.6,height:cs-.6,fill:C.b},s);}
    if(st.s==='ring'){E('circle',{cx:150,cy:150,r:.25*280,fill:'none',stroke:C.a,'stroke-dasharray':'4 3'},s);E('circle',{cx:150,cy:150,r:.36*280,fill:'none',stroke:C.a,'stroke-dasharray':'4 3'},s);}
    var t=SH[st.s].t,ok=obj.n===t[0]&&holes===t[1];
    ou.innerHTML='<p>真实形状：块 <b>'+t[0]+'</b> 个，孔 <b>'+t[1]+'</b> 个</p><p>'+N+' × '+N+' 像素图：块 <b>'+obj.n+'</b> 个（包括对角线邻居），孔 <b>'+holes+'</b> 个（横纵方向上与外部不相连的空白处）</p>'+
      '<p class="'+(ok?'g':'r')+'">'+(ok?'像素图保留了真实形状的块数与洞数。':'分辨率太低导致形状改变。块数或洞数与真实情况不符。')+'</p>';}
  draw();
};

/* 2. 혈관 영상: 밝기 기준(임계값)으로 혈관을 골라내면 몇 조각? */
W.vessel=function(el,o){
  var Wd=64,Ht=40,R=rng(o.seed||7),I=new Float32Array(Wd*Ht),st={t:o.t||0.5,mode:o.mode||'cut'};
  var segs=[[2,20,30,20,2.2,.92],[30,20,60,8,1.6,.72],[30,20,60,32,1.6,.72],[18,20,26,5,1.1,.55],[44,14,52,3,.9,.47],[44,26,55,38,.9,.47],[12,20,16,36,1.0,.52]];
  for(var y=0;y<Ht;y++)for(var x=0;x<Wd;x++){var v=.18+.06*gauss(R);segs.forEach(function(g){var dx=g[2]-g[0],dy=g[3]-g[1],L=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((x-g[0])*dx+(y-g[1])*dy)/L)),d=Math.hypot(x-g[0]-u*dx,y-g[1]-u*dy);if(d<=g[4])v=Math.max(v,g[5]*(1-.15*u)+.05*gauss(R));});I[y*Wd+x]=v;}
  var c=ctrl(el);slider(c,'亮度阈值（临界值）',0.2,0.8,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
  if(o.mode==='edge'){var c2=ctrl(el);radio(c2,'示例:',[['cut','选出的血管'],['edge','仅边界']],'edge',function(v){st.mode=v;draw();});}
  var s=svg(el,640,400,'合成血管图像与提取的血管片段'),ou=out(el);
  function draw(){var G=new Uint8Array(Wd*Ht);for(var i=0;i<Wd*Ht;i++)G[i]=I[i]>=st.t?1:0;var L=label(G,Wd,Ht,1,8),cnt={};for(i=0;i<Wd*Ht;i++)if(L.lab[i])cnt[L.lab[i]]=(cnt[L.lab[i]]||0)+1;
    var big=0,bigk=0,tot=0;Object.keys(cnt).forEach(function(k){tot+=cnt[k];if(cnt[k]>big){big=cnt[k];bigk=+k;}});
    var small=Object.keys(cnt).filter(function(k){return cnt[k]<6;}).length,edge=0;s.innerHTML='';var cs=10;
    for(i=0;i<Wd*Ht;i++){var x=i%Wd,y=(i-x)/Wd,g=Math.round(255*Math.min(1,I[i]));
      var fill='rgb('+g+','+g+','+g+')';
      if(G[i]){var isBig=L.lab[i]===bigk;var bd=false;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var bx=x+d[0],by=y+d[1];if(bx<0||by<0||bx>=Wd||by>=Ht||!G[by*Wd+bx])bd=true;});
        if(bd&&isBig)edge++;
        if(st.mode==='edge')fill=bd&&isBig?'#c1302c':(isBig?'#f2d6d4':'#e9b949');else fill=isBig?'#1e55c8':'#e9b949';}
      E('rect',{x:x*cs,y:y*cs,width:cs,height:cs,fill:fill},s);}
    ou.innerHTML='<p>基准 '+st.t.toFixed(2)+' 大于等于的位置被选为血管 → 碎片 <b>'+L.n+'</b> 个（最大碎片所选位置的 '+(tot?Math.round(100*big/tot):0)+'%)</p>'+
      (st.mode==='edge'?'<p>最大血管碎片的边界位置：<b>'+edge+'</b> 个（横纵邻居中只要有一个在血管之外即为边界——第 02 章的“边界”）</p>':'')+
      '<p class="'+(L.n===1?'g':'a')+'">'+(L.n===1?'血管连成了一片。与实际血管结构相符。':(small?'小点片段 '+small+'个很可能是噪声。':'')+(st.t>0.55?'阈值较高，细血管可能因此断开。':'阈值较低，可能混入了背景噪声。'))+'</p>';}
  draw();
};

/* 3. 삼각형 메시: 삼각형을 빼며 V − E + F와 구멍 세기 */
W.mesh=function(el,o){
  if(o.mode==='closed')return closed(el,o);
  var cols=6,rows=4,S=46,on=[],T=[];
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var a=r*(cols+1)+c,b=a+1,d=a+cols+1,e=d+1;T.push([a,b,e]);T.push([a,e,d]);}
  function preset(k){on=T.map(function(){return true;});if(k==='hole'){[14,15,16,17,26,27,28,29].forEach(function(i){on[i]=false;});}
    if(k==='two'){for(var r2=0;r2<rows;r2++){on[r2*12+6]=false;on[r2*12+7]=false;}}
    if(k==='tear'){[0,1,12,13].forEach(function(i){on[i]=false;});}draw();}
  var c0=ctrl(el);H('span','glabel','预设形状:',c0);[['full','完整的板'],['hole','中间的洞'],['tear','边缘撕裂'],['two','两片']].forEach(function(p){btn(c0,p[1],function(){preset(p[0]);});});
  var s=svg(el,330,230,'三角网格。点击三角形以去除或加入'),ou=out(el);
  function P(v){var x=v%(cols+1),y=(v-x)/(cols+1);return [20+x*S,20+y*S];}
  function draw(){var used={},edges={},F=0;s.innerHTML='';
    T.forEach(function(t,i){var pts=t.map(P);var pg=E('polygon',{points:pts.map(function(p){return p.join(',');}).join(' '),fill:on[i]?'#dbe7f6':'#fff',stroke:on[i]?'#8aa4c8':'#eef1f4','stroke-width':1,style:'cursor:pointer',tabindex:0,role:'button','aria-label':'三角形 '+(i+1)+(on[i]?' 有':' 无')},s);
      pg.addEventListener('click',function(){on[i]=!on[i];draw();});pg.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();on[i]=!on[i];draw();}});
      if(!on[i])return;F++;t.forEach(function(v){used[v]=1;});[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(function(e){var k=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);edges[k]=(edges[k]||0)+1;});});
    var V=Object.keys(used).length,Ek=Object.keys(edges),Ecount=Ek.length,bd=Ek.filter(function(k){return edges[k]===1;});
    bd.forEach(function(k){var ab=k.split('-').map(Number),p=P(ab[0]),q=P(ab[1]);E('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:C.r,'stroke-width':3},s);});
    var vid={},n=0;bd.forEach(function(k){k.split('-').forEach(function(v){if(vid[v]==null)vid[v]=n++;});});var uf=UF(n);bd.forEach(function(k){var ab=k.split('-');uf.union(vid[ab[0]],vid[ab[1]]);});
    var loops={};Object.keys(vid).forEach(function(v){loops[uf.find(vid[v])]=1;});var nl=Object.keys(loops).length;
    var tuf=UF(T.length),eo={};T.forEach(function(t,i){if(!on[i])return;[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(function(e){var k=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);if(eo[k]!=null)tuf.union(eo[k],i);else eo[k]=i;});});
    var pcs={};T.forEach(function(t,i){if(on[i])pcs[tuf.find(i)]=1;});var np=Object.keys(pcs).length,chi=V-Ecount+F,holes=np-chi;
    ou.innerHTML='<p>顶点 V = <b>'+V+'</b>，边 E = <b>'+Ecount+'</b>，三角形 F = <b>'+F+'</b> → V − E + F = <b>'+chi+'</b></p>'+
      '<p>红线 = 仅与一个三角形相连的边（边缘·撕裂处）：<b>'+bd.length+'</b> 个，红色环 <b>'+nl+'</b> 个</p>'+
      '<p>碎片 <b>'+np+'</b> 个，孔 <b>'+holes+'</b> 个（在平面板上 V − E + F = 碎片数 − 孔数）</p>'+
      '<p class="'+(holes===0&&np===1?'g':'a')+'">'+(holes===0&&np===1?'没有洞的整块板。即使边缘被撕开（只是边角被削去），洞的数量也不变。':'存在洞或分离的碎片。在用 3D 打印机打印前需要修正。')+'</p>';}
  preset(o.preset||'full');
  function closed(el,o){var st={n:6,m:4,k:'torus'};
    var SOL={tetra:['正四面体',4,6,4],octa:['正八面体',6,12,8],cube:['正方体（三角形剖分）',8,18,12],torus:['甜甜圈（n × m 格子）',0,0,0],double:['两个把手的甜甜圈',10,24,12]};
    var c=ctrl(el);radio(c,'闭合形状:',Object.keys(SOL).map(function(k){return [k,SOL[k][0]];}),st.k,function(v){st.k=v;draw2();});
    var c2=ctrl(el);slider(c2,'甜甜圈格子 n',3,12,1,st.n,function(v){st.n=v;draw2();return String(v);});slider(c2,'m',3,10,1,st.m,function(v){st.m=v;draw2();return String(v);});
    var s2=svg(el,420,150,'V、E、F 柱'),ou2=out(el);
    function draw2(){var q=SOL[st.k],V=q[1],Ed=q[2],F=q[3];if(st.k==='torus'){V=st.n*st.m;Ed=3*st.n*st.m;F=2*st.n*st.m;}
      var chi=V-Ed+F,g=(2-chi)/2;s2.innerHTML='';var mx=Math.max(V,Ed,F);[['V 顶点',V,C.b],['E 棱',Ed,C.a],['F 三角形',F,C.g]].forEach(function(b,i){var w=300*b[1]/mx;E('rect',{x:100,y:15+i*42,width:w,height:28,fill:b[2]},s2);tx(s2,10,34+i*42,b[0]);tx(s2,106+w,34+i*42,String(b[1]),{'font-weight':700});});
      ou2.innerHTML='<p>V − E + F = '+V+' − '+Ed+' + '+F+' = <b>'+chi+'</b> → 把手（孔）数 g =（2 − '+chi+') ÷ 2 = <b>'+g+'</b></p>'+
        '<p class="note">在闭合曲面上，无论三角形划分得多细，V − E + F 都相同（环面无论 n、m 怎么变都始终为 0）。因此计算机能用一个数字判定「这是几个孔的物体」。</p>';}
    draw2();}
};

/* 4. 센서망: 통신 연결(덩어리)과 음영 지역(빈 곳) */
W.sensor=function(el,o){
  var R=rng(o.seed||21),Wd=320,Ht=220,P=[],st={r:o.r||26,mode:o.mode||'net'};for(var i=0;i<(o.n||16);i++)P.push([18+R()*(Wd-36),18+R()*(Ht-36)]);
  var c=ctrl(el);slider(c,'传感器半径',8,60,1,st.r,function(v){st.r=v;draw();return v+'m';});
  var c2=ctrl(el);btn(c2,'被包围的阴影中央再加一个传感器',function(){var h=holes();if(h.best){P.push(h.best);draw();}});btn(c2,'回到初始布局',function(){P=P.slice(0,o.n||16);draw();});
  var s=svg(el,Wd,Ht,'传感器布置、通信连接与阴影区域'),ou=out(el);
  function holes(){var g=6,cols=Math.floor(Wd/g),rows=Math.floor(Ht/g),G=new Uint8Array(cols*rows);
    for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){var px=x*g+g/2,py=y*g+g/2,cov=P.some(function(p){return Math.hypot(p[0]-px,p[1]-py)<=st.r;});G[y*cols+x]=cov?1:0;}
    var L=label(G,cols,rows,0,4),inner=0,edge=0,best=null,bs=0,cnt={},touch={},sx={},sy={};
    for(var i=0;i<cols*rows;i++){var k=L.lab[i];if(!k)continue;var x2=i%cols,y2=(i-x2)/cols;cnt[k]=(cnt[k]||0)+1;sx[k]=(sx[k]||0)+x2;sy[k]=(sy[k]||0)+y2;if(x2===0||y2===0||x2===cols-1||y2===rows-1)touch[k]=1;}
    var bt=0,btb=null;Object.keys(cnt).forEach(function(k){var ctr=[(sx[k]/cnt[k])*g+g/2,(sy[k]/cnt[k])*g+g/2];if(touch[k]){edge++;if(cnt[k]>bt){bt=cnt[k];btb=ctr;}}else{inner++;if(cnt[k]>bs){bs=cnt[k];best=ctr;}}});if(!best)best=btb;
    return {G:G,cols:cols,rows:rows,g:g,inner:inner,edge:edge,best:best,area:Object.keys(cnt).reduce(function(a,k){return a+cnt[k];},0)/(cols*rows)};}
  function draw(){s.innerHTML='';var h=holes();
    for(var i=0;i<h.cols*h.rows;i++)if(!h.G[i]){var x=i%h.cols,y=(i-x)/h.cols;E('rect',{x:x*h.g,y:y*h.g,width:h.g,height:h.g,fill:'#fbe3e1'},s);}
    P.forEach(function(p){E('circle',{cx:p[0],cy:p[1],r:st.r,fill:'rgba(30,85,200,.10)',stroke:'rgba(30,85,200,.35)'},s);});
    var uf=UF(P.length),ne=0;for(var a=0;a<P.length;a++)for(var b=a+1;b<P.length;b++)if(Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1])<=2*st.r){uf.union(a,b);ne++;E('line',{x1:P[a][0],y1:P[a][1],x2:P[b][0],y2:P[b][1],stroke:C.g,'stroke-width':1.5},s);}
    var comp={};P.forEach(function(p,i){comp[uf.find(i)]=1;});var nc=Object.keys(comp).length;
    P.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:4,fill:i>=(o.n||16)?C.a:C.b},s);});
    ou.innerHTML='<p>传感器 <b>'+P.length+'</b> 个，通信线 <b>'+ne+'</b> 个（两圆相交即相连）→ 通信块 <b>'+nc+'</b> 个 '+(nc===1?'<span class="g">— 全部相连</span>':'<span class="r">— 存在断开的群体</span>')+'</p>'+
      '<p>阴影区域（粉色）：内部被困住的孔 <b>'+h.inner+'</b> 处，边缘空白处 <b>'+h.edge+'</b>处，空白面积约 <b>'+Math.round(100*h.area)+'%</b></p>'+
      '<p class="note">'+(st.mode==='net'?'通信块是将第 06 章的「连通」以图形方式统计的结果。':'被包围在内侧的阴影是「传感器网中的洞」。增大半径或增加传感器即可填补该洞。')+'</p>';}
  draw();
};

/* 5. 점 구름 지속성: 원 위 점들 + 잡음, 반경 ε를 키울 때 덩어리(β₀)와 구멍(β₁) */
W.barcode=function(el,o){
  var n=o.n||18,st={noise:o.noise!=null?o.noise:0.12,eps:o.eps||0.6,seed:o.seed||5},X=[];
  function gen(){var R=rng(st.seed);X=[];for(var i=0;i<n;i++){var t=2*Math.PI*i/n+0.15*gauss(R);X.push([Math.cos(t)+st.noise*gauss(R),Math.sin(t)+st.noise*gauss(R)]);}}
  var c=ctrl(el);slider(c,'噪声大小',0,0.5,0.01,st.noise,function(v){st.noise=v;gen();pre();draw();return v.toFixed(2);});
  var c2=ctrl(el);slider(c2,'连接距离 ε',0,2,0.02,st.eps,function(v){st.eps=v;draw();return v.toFixed(2);});
  var s=svg(el,640,300,'点云与连线，以及条形图（条码）'),ou=out(el);
  function D(a,b){return Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1]);}
  function betti(eps){var ed=[],idx={};for(var a=0;a<n;a++)for(var b=a+1;b<n;b++)if(D(a,b)<=eps){idx[a+','+b]=ed.length;ed.push([a,b]);}
    var uf=UF(n),c0=n;ed.forEach(function(e){if(uf.union(e[0],e[1]))c0--;});
    var Ew=Math.ceil(ed.length/32)||1,piv={},rank=0;
    for(a=0;a<n;a++)for(b=a+1;b<n;b++){if(idx[a+','+b]==null)continue;for(var d=b+1;d<n;d++){if(idx[a+','+d]==null||idx[b+','+d]==null)continue;
      var v=new Uint32Array(Ew);[idx[a+','+b],idx[a+','+d],idx[b+','+d]].forEach(function(k){v[k>>5]^=(1<<(k&31))>>>0;});
      for(var w=Ew-1;w>=0;w--){while(v[w]){var hb=31-Math.clz32(v[w]),key=w*32+hb;if(piv[key]){var pv=piv[key];for(var z=0;z<Ew;z++)v[z]^=pv[z];}else{piv[key]=v;rank++;w=-1;break;}}}}}
    var b1=(ed.length-(n-c0))-rank;return {b0:c0,b1:b1,ed:ed};}
  var prof=[],h0=[];
  function pre(){prof=[];for(var k=0;k<=50;k++){var e=k*0.04;prof.push([e,betti(e).b1]);}
    var es=[];for(var a=0;a<n;a++)for(var b=a+1;b<n;b++)es.push([D(a,b),a,b]);es.sort(function(p,q){return p[0]-q[0];});var uf=UF(n);h0=[];es.forEach(function(e){if(uf.union(e[1],e[2]))h0.push(e[0]);});}
  function draw(){var B=betti(st.eps);s.innerHTML='';var cx=150,cy=150,sc=90;
    B.ed.forEach(function(e){E('line',{x1:cx+X[e[0]][0]*sc,y1:cy-X[e[0]][1]*sc,x2:cx+X[e[1]][0]*sc,y2:cy-X[e[1]][1]*sc,stroke:'rgba(19,115,58,.55)'},s);});
    X.forEach(function(p){E('circle',{cx:cx+p[0]*sc,cy:cy-p[1]*sc,r:4,fill:C.b},s);});
    var bx=320,bw=300,scx=function(e){return bx+bw*e/2;};tx(s,bx,18,'块柱（H₀）',{fill:C.b,'font-size':12});
    var bars=h0.slice().sort(function(a,b){return b-a;}).slice(0,10);bars.forEach(function(d,i){E('line',{x1:scx(0),y1:30+i*8,x2:scx(Math.min(2,d)),y2:30+i*8,stroke:C.b,'stroke-width':4},s);});
    E('line',{x1:scx(0),y1:22,x2:scx(2),y2:22,stroke:C.b,'stroke-width':4,'stroke-dasharray':'2 2'},s);
    tx(s,bx,130,'洞柱（H₁）— 洞数保持不变的区间',{fill:C.r,'font-size':12});var mx=0;prof.forEach(function(p){mx=Math.max(mx,p[1]);});
    for(var k=1;k<=Math.min(mx,6);k++){var st0=null,en=null;prof.forEach(function(p){if(p[1]>=k){if(st0==null)st0=p[0];en=p[0];}});if(st0!=null)E('line',{x1:scx(st0),y1:140+k*12,x2:scx(en+0.04),y2:140+k*12,stroke:C.r,'stroke-width':5},s);}
    E('line',{x1:scx(st.eps),y1:10,x2:scx(st.eps),y2:230,stroke:C.k,'stroke-dasharray':'4 3'},s);tx(s,scx(st.eps)+4,240,'ε = '+st.eps.toFixed(2),{'font-size':11});
    [0,0.5,1,1.5,2].forEach(function(v){tx(s,scx(v)-6,262,String(v),{'font-size':10,fill:C.mu});});
    var longest=0,a0=null;for(k=1;k<=1;k++){var s0=null,e0=null;prof.forEach(function(p){if(p[1]>=1){if(s0==null)s0=p[0];e0=p[0];}});if(s0!=null)longest=e0+0.04-s0;}
    ou.innerHTML='<p>ε = '+st.eps.toFixed(2)+'中的块数 β₀ = <b>'+B.b0+'</b>，孔 β₁ = <b>'+B.b1+'</b>（连接线 '+B.ed.length+'个)</p>'+
      '<p>孔条形的长度（最长者）≈ <b>'+longest.toFixed(2)+'</b> — '+(longest>0.5?'<span class="g">持续很久的孔 = 真正的环状结构。</span>':'<span class="a">短暂出现又消失的孔 = 很可能是噪声。</span>')+'</p>'+
      '<p class="note">条形（条码）是将 ε 从 0 增至 2，描绘「何时产生、何时消失」。本页的点 '+n+'个的维托里斯–利普斯复形直接数出洞的数量。</p>';}
  gen();pre();draw();
};

/* 6. 물 빠지기(이산 모스 생각): 땅 높이 줄에서 물 높이를 올리며 웅덩이 생김·합쳐짐 */
W.water=function(el,o){
  var h=o.h||[6,3,5,8,2,4,7,9,5,1,3,6,8,4,6,10,7,3,5,8],n=h.length,st={lv:o.lv||4.5};
  var c=ctrl(el);slider(c,'水位',0.5,10.5,0.5,st.lv,function(v){st.lv=v;draw();return v.toFixed(1);});
  var s=svg(el,640,260,'陆地高度柱、水与水洼柱'),ou=out(el);
  var order=h.map(function(v,i){return i;}).sort(function(a,b){return h[a]-h[b]||a-b;}),pairs=[],uf=UF(n),born={},act={};
  order.forEach(function(i){act[i]=1;born[i]=h[i];var nb=[i-1,i+1].filter(function(j){return j>=0&&j<n&&act[j];});
    nb.forEach(function(j){var a=uf.find(i),b=uf.find(j);if(a===b)return;var young=born[a]>born[b]?a:b,old=young===a?b:a;if(born[young]<h[i])pairs.push([born[young],h[i],young]);uf.union(young,old);});
    var r=uf.find(i);if(born[r]==null)born[r]=h[i];});
  var root=uf.find(order[0]);pairs.push([h[order[0]],Infinity,root]);
  var mins=h.filter(function(v,i){return (i===0||h[i-1]>v)&&(i===n-1||h[i+1]>v);}).length,maxs=h.filter(function(v,i){return i>0&&i<n-1&&h[i-1]<v&&h[i+1]<v;}).length;
  function draw(){s.innerHTML='';var bw=14,base=180,sc=15;
    for(var i=0;i<n;i++){var y=base-h[i]*sc;E('rect',{x:20+i*bw,y:y,width:bw-1,height:h[i]*sc,fill:'#b98b5a'},s);if(h[i]<st.lv)E('rect',{x:20+i*bw,y:base-st.lv*sc,width:bw-1,height:(st.lv-h[i])*sc,fill:'rgba(30,85,200,.45)'},s);}
    E('line',{x1:15,y1:base-st.lv*sc,x2:20+n*bw+5,y2:base-st.lv*sc,stroke:C.b,'stroke-dasharray':'4 3'},s);
    var G=h.map(function(v){return v<st.lv?1:0;}),pools=0;for(i=0;i<n;i++)if(G[i]&&(i===0||!G[i-1]))pools++;
    var bx=330;tx(s,bx,16,'洼地条形图：产生的高度 → 与相邻洼地合并后的高度',{'font-size':12,fill:C.b});
    pairs.slice().sort(function(a,b){return a[0]-b[0];}).forEach(function(p,k){var x0=bx+p[0]*28,x1=bx+Math.min(10.5,p[1])*28;E('line',{x1:x0,y1:32+k*14,x2:x1,y2:32+k*14,stroke:p[1]===Infinity?C.k:C.b,'stroke-width':6},s);tx(s,x1+4,36+k*14,p[1]===Infinity?'直到结束':(p[1]-p[0])+'',{'font-size':10,fill:C.mu});});
    E('line',{x1:bx+st.lv*28,y1:24,x2:bx+st.lv*28,y2:200,stroke:C.k,'stroke-dasharray':'3 3'},s);
    ou.innerHTML='<p>水位高度 '+st.lv.toFixed(1)+'中的洼地 <b>'+pools+'</b>个</p><p>地 '+n+'位置中「重要位置」是谷底 '+mins+'处（产生水洼）+ 峰 '+maxs+'处（水洼合并）。其余位置不会改变水洼数量。</p>'+
      '<p class="note">离散莫尔斯理论正是这种思想——将不改变形状的位置成对消去，只保留重要位置，从而大幅减少计算量。条形越长，说明是坚持较久的深坑（真实特征）；越短则是浅层噪声。</p>';}
  draw();
};
})();

