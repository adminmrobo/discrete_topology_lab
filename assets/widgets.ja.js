/* 위젯 모음 1: 공용 도우미 + 기둥 1 (열린 집합 · 이산 · 연결 · 콤팩트) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'説明図'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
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
  var s=svg(el,640,150,'数直線上の0から1までの区間と選んだ点'),st={l:o.l||'open',r:o.r||'open',x:o.x||0.5};
  var c=ctrl(el);radio(c,'左端 0:',[['open','開（0が欠けている'],['closed','閉じている [ 0を含む']],st.l,function(v){st.l=v;draw();});
  var c2=ctrl(el);radio(c2,'右端 1:',[['open','開（1が欠けている）'],['closed','閉じている 1を含む ]']],st.r,function(v){st.r=v;draw();});
  var c3=ctrl(el);slider(c3,'点の位置',0,1,0.01,st.x,function(v){st.x=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function X(v){return 70+v*500;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:80,x2:620,y2:80,stroke:C.mu,'stroke-width':2},s);
    E('line',{x1:X(0),y1:80,x2:X(1),y2:80,stroke:C.g,'stroke-width':8,'stroke-linecap':'butt'},s);
    [[0,st.l],[1,st.r]].forEach(function(p){E('circle',{cx:X(p[0]),cy:80,r:9,fill:p[1]==='closed'?C.g:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(p[0])-4,112,String(p[0]));});
    var x=st.x,inS=(x>0&&x<1)||(x===0&&st.l==='closed')||(x===1&&st.r==='closed');
    var room=inS?Math.min(x,1-x):0;var ok=inS&&room>0.0001;
    if(ok)E('rect',{x:X(x-room*0.9),y:62,width:room*0.9*2*500,height:36,fill:'rgba(19,115,58,.12)',stroke:C.g,'stroke-dasharray':'4 3'},s);
    E('circle',{cx:X(x),cy:80,r:7,fill:inS?C.b:C.r},s);tx(s,X(x)-14,48,'点 '+x.toFixed(2),{fill:inS?C.b:C.r,'font-weight':700});
    ou.innerHTML=!inS?'<p class="r">この点は集合の外です(端点が抜けています)。</p>':ok?'<p class="g">点の周りの両側 '+(room).toFixed(2)+'動かしても集合の中にあります。このような余裕がすべての点にあれば「開集合」です。</p>':'<p class="a">点が端点のすぐ上にあります。外側へほんの少しでも動くと集合から出てしまいます。余裕が 0 なので、この集合は開集合ではありません。</p>';
    var allOpen=st.l==='open'&&st.r==='open';ou.innerHTML+='<p>今の集合: <b>'+(st.l==='open'?'(':'[')+'0, 1'+(st.r==='open'?')':']')+'</b> → '+(allOpen?'<span class="g">開集合（すべての点に余裕がある）</span>':'<span class="a">開集合ではありません（閉じた端点に余裕がない）</span>')+'</p>';}
  draw();
};

/* 위상 점검기: 점 n개의 부분집합을 켜고 끄며 세 규칙 확인 (semi: 교집합 규칙을 빼면 무엇인지 표시) */
W.checker=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1,on={};
  var P={discrete:subsets(n),indiscrete:[0,full],sier:[0,1,full],chain:[0,1,3,full],bad:[0,1,2,full],semi:[0,3,6,full]};
  function preset(k){on={};(P[k]||[]).forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','あらかじめ決めた集まり:',c);
  (o.presets||['discrete','indiscrete','sier','bad']).forEach(function(k){btn(c,{discrete:'離散（すべて）',indiscrete:'密着（∅と全体）',sier:'小さな例',chain:'並べ替え',bad:'ルールが破られた例',semi:'和集合だけで成り立つ例'}[k],function(){preset(k);});});
  btn(c,'すべて消す',function(){on={};draw();});
  var grid=H('div','ctrl',null,el);grid.setAttribute('role','group');grid.setAttribute('aria-label','部分集合を選ぶ');
  var bs=subsets(n).sort(function(a,b){return pc(a)-pc(b)||a-b;}).map(function(m){var b=btn(grid,lab(m,n,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
  var ou=out(el);
  function draw(){var T=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r=isTop(T,n),ok=r.r1&&r.r2&&r.r3;
    var h='<p>選んだ集合 '+T.length+'個を「開集合」のリストとすると:</p>';
    h+='<p class="'+(r.r1?'g':'r')+'">規則 1（空集合 ∅ と全体 '+lab(full,n,names)+'が含まれている）: '+(r.r1?'合格':'失敗')+'</p>';
    h+='<p class="'+(r.r2?'g':'r')+'">規則 2（二つを合わせても一覧の中）: '+(r.r2?'合格':'失敗 — 例： '+lab(r.b2[0],n,names)+' ∪ '+lab(r.b2[1],n,names)+' = '+lab(r.b2[0]|r.b2[1],n,names)+'がない')+'</p>';
    h+='<p class="'+(r.r3?'g':'r')+'">規則 3（二つの重なった部分も一覧の中）: '+(r.r3?'合格':'失敗 — 例： '+lab(r.b3[0],n,names)+' ∩ '+lab(r.b3[1],n,names)+' = '+lab(r.b3[0]&r.b3[1],n,names)+'がない')+'</p>';
    if(ok){var cl=T.map(function(m){return full^m;});var clopen=T.filter(function(m){return T.indexOf(full^m)>=0;}).length;
      h+='<p class="g"><b>位相です。</b> 閉集合(開集合の外側) '+cl.length+'個、開いてかつ閉じた集合 '+clopen+'個.</p>';}
    else if(o.semi&&r.r1&&r.r2)h+='<p class="m"><b>位相ではありませんが</b>、和集合の規則までは守る「ゆるい空間」(共通部分の規則を除いたもの)です。</p>';
    else h+='<p class="a">まだ位相ではありません。失敗した規則の例をリストに追加してみてください。</p>';
    ou.innerHTML=h;}
  preset(o.preset||'sier');
};

/* 벤 그림: 안쪽·경계·바깥 고르기 */
W.venn=function(el,o){
  var s=svg(el,640,330,'長方形X内の二つの円U1とU2。押した場所の位置を判定'),pt={x:320,y:165},mode='both';
  var c=ctrl(el);radio(c,'調べる集合:',[['both','U1 ∩ U2 (重なった所)'],['u1','U1'],['union','U1 ∪ U2']],mode,function(v){mode=v;draw();});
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
    ou.innerHTML='<p>図のどこでもクリックして点を動かしてください。線の上をクリックすると「境界」を見ることができます。</p><p class="'+(edge?'a':inside?'g':'r')+'"><b>'+(edge?'境界':inside?'内側（内部）':'外（外部）')+'</b> — '+(edge?'この点のどれだけ小さな周りにも '+nm+'の内側と外側が両方入っています。':inside?'この点の周りに '+nm+' の中だけにある小さな円を描くことができます。':'この点の周りに '+nm+'とまったく触れない小さな円を描くことができます。')+'</p>';}
  draw();
};

/* 줄어드는 열린 구간들의 겹친 곳 (−1/n, 1/n) */
W.shrink=function(el,o){
  var s=svg(el,640,170,'だんだん小さくなる開区間たち'),N=5,c=ctrl(el),ou=out(el);
  slider(c,'区間の個数 n',1,60,1,N,function(v){N=v;draw();return v+'個';});
  function X(v){return 320+v*280;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:150,x2:620,y2:150,stroke:C.mu},s);tx(s,X(0)-4,166,'0');tx(s,X(1)-6,166,'1');tx(s,X(-1)-10,166,'−1');
    for(var k=1;k<=Math.min(N,12);k++){var a=1/k,y=14+k*10;E('line',{x1:X(-a),y1:y,x2:X(a),y2:y,stroke:C.b,'stroke-width':5,opacity:.35+.5*k/12},s);}
    var a=1/N;E('line',{x1:X(-a),y1:140,x2:X(a),y2:140,stroke:C.g,'stroke-width':8},s);E('circle',{cx:X(0),cy:140,r:4,fill:C.r},s);
    ou.innerHTML='<p>区間 '+N+'個がすべて重なった所 = (−1/'+N+', 1/'+N+') = 幅 <b>'+(2/N).toFixed(4)+'</b>の開区間。</p><p class="a">個数が有限なら、重なった部分はまだ開区間です。しかし無限に続けると、すべての区間に共通して残るのは点 0 ひとつだけ — {0} は余地のない集合なので開集合ではありません。</p>';}
  draw();
};

/* 구별 게임 + 가장 작은 이웃 */
W.tell=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1;
  var P=o.tops||{'이산':subsets(n),'밀착':[0,full],'중간':[0,1,3,full]};var cur=o.start||Object.keys(P)[0],a=0,b=1;
  var c=ctrl(el);radio(c,'位相：',Object.keys(P).map(function(k){return [k,k];}),cur,function(v){cur=v;draw();});
  var c2=ctrl(el),pa,pb;H('span','glabel','点 A：',c2);pa=names.map(function(nm,i){return btn(c2,nm,function(){a=i;draw();},i===a);});
  H('span','glabel','点 B：',c2);pb=names.map(function(nm,i){return btn(c2,nm,function(){b=i;draw();},i===b);});
  var ou=out(el);
  function draw(){var T=P[cur];pa.forEach(function(x,i){x.setAttribute('aria-pressed',i===a?'true':'false');});pb.forEach(function(x,i){x.setAttribute('aria-pressed',i===b?'true':'false');});
    var minA=full;T.forEach(function(m){if(m>>a&1)minA&=m;});var minB=full;T.forEach(function(m){if(m>>b&1)minB&=m;});
    var h='<p>開集合のリスト: '+T.map(function(m){return lab(m,n,names);}).join(', ')+' ('+T.length+'個)</p>';
    h+='<p>点 '+names[a]+'の<b>最小の近傍</b>（その点を含む開集合どうしの共通部分）＝ <b>'+lab(minA,n,names)+'</b></p>';
    if(a===b)h+='<p class="a">同じ点を選びました。異なる二つの点を選んでみてください。</p>';
    else{var w=T.filter(function(m){return (m>>a&1)&&!(m>>b&1);})[0];var w2=T.filter(function(m){return (m>>b&1)&&!(m>>a&1);})[0];
      h+=w!=null?'<p class="g">区別できる: 開集合 '+lab(w,n,names)+'は '+names[a]+'を含み '+names[b]+'は含みません。</p>':(w2!=null?'<p class="a">片側だけ区別: '+names[a]+'を含み '+names[b]+'を除く開集合はありませんが、反対 ('+lab(w2,n,names)+') はあります。</p>':'<p class="r">区別不可: どの開集合も二つの点を切り分けられません。位相の目から見ると、二つの点は「同じ場所」のように見えます。');}
    ou.innerHTML=h;}
  draw();
};

/* 점 n개 위의 위상 개수 세기 (전수 조사) */
W.count=function(el,o){
  var c=ctrl(el),ou=out(el),N=3;slider(c,'点の個数',1,4,1,N,function(v){N=v;run();return v+'個';});
  var memo={};function cnt(n){if(memo[n])return memo[n];var subs=subsets(n),full=(1<<n)-1,c=0,mx=0,mn=99;
    var K=1<<subs.length;for(var mask=0;mask<K;mask++){if(!(mask&1)||!(mask>>full&1))continue;var T=[];for(var i=0;i<subs.length;i++)if(mask>>i&1)T.push(i);
      var S={},ok=true;T.forEach(function(m){S[m]=1;});for(var i2=0;i2<T.length&&ok;i2++)for(var j=0;j<T.length;j++){if(!S[T[i2]|T[j]]||!S[T[i2]&T[j]]){ok=false;break;}}
      if(ok){c++;mx=Math.max(mx,T.length);mn=Math.min(mn,T.length);}}
    return memo[n]={c:c,mx:mx,mn:mn,cand:K};}
  function run(){var r=cnt(N);ou.innerHTML='<p>点 '+N+'個の集合から部分集合の集まりは全部で 2^(2^'+N+') = '+r.cand.toLocaleString()+'通り。そのうち三つのルールをすべて満たす位相は <b>'+r.c+'通り</b>.</p><p>開集合が最も少ない位相: '+r.mn+'個（密着）・最も多い位相: '+r.mx+'個（離散 = 2^'+N+')</p>';}
  run();
};

/* 분리: 수직선 위 집합을 자르는 자리 */
W.separate=function(el,o){
  var s=svg(el,640,140,'数直線上の集合と切る位置'),sets={two:[[0,1],[2,3]],one:[[0,3]],dots:[[0,0],[0.6,0.6],[1.2,1.2],[1.8,1.8],[2.4,2.4],[3,3]]},cur=o.start||'two',cut=1.5;
  var c=ctrl(el);radio(c,'集合：',[['two','[0,1] ∪ [2,3]'],['one','[0,3] ひとまとまり'],['dots','離れた点6個']],cur,function(v){cur=v;draw();});
  var c2=ctrl(el);slider(c2,'切る位置 c',0.05,2.95,0.05,cut,function(v){cut=v;draw();return v.toFixed(2);});
  var ou=out(el);function X(v){return 60+v*170;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:70,x2:620,y2:70,stroke:C.rule,'stroke-width':2},s);
    sets[cur].forEach(function(p){if(p[0]===p[1])E('circle',{cx:X(p[0]),cy:70,r:8,fill:p[0]<cut?C.b:C.m},s);else E('line',{x1:X(p[0]),y1:70,x2:X(p[1]),y2:70,stroke:C.g,'stroke-width':10},s);});
    E('line',{x1:X(cut),y1:30,x2:X(cut),y2:110,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,X(cut)+4,28,'c='+cut.toFixed(2),{fill:C.r});
    [0,1,2,3].forEach(function(v){tx(s,X(v)-4,130,String(v),{fill:C.mu});});
    var hit=sets[cur].some(function(p){return p[0]<cut&&cut<p[1]||Math.abs(p[0]-cut)<1e-9;});
    var L=sets[cur].some(function(p){return p[0]<cut;}),R=sets[cur].some(function(p){return p[1]>cut;});
    var good=!hit&&L&&R;
    ou.innerHTML=good?'<p class="g"><b>分離成功。</b> 切る線が集合に触れないので、左の集まりと右の集まりがそれぞれ「その集合の中で開いている」二つの塊になりました。この集合は連結ではありません。</p>':hit?'<p class="r">切る線が集合の上を通ります。切られた位置の点は、どちらに入れてもその側が開いた塊にはなりません。</p>':'<p class="a">片側が空です。分離には空でない二つの塊が必要です。</p>';
    if(cur==='one')ou.innerHTML+='<p class="m">[0,3] はどこで切っても失敗します → <b>連結</b>しています。</p>';
    if(cur==='dots')ou.innerHTML+='<p class="m">離散空間の点は、点と点の間のどこで切っても成功します → 点ひとつからなる塊だけが連結(完全に切れている)。</p>';}
  draw();
};

/* 구멍 피하기: 평면에서 구멍(점) 여러 개를 피해 꺾은선으로 잇기 */
function holesData(n,seed){var R=LAB.rng(seed),a=[];for(var i=0;i<n;i++)a.push({x:40+R()*560,y:20+R()*300});return a;}
function segHit(P,Q,h,r){var dx=Q.x-P.x,dy=Q.y-P.y,L=dx*dx+dy*dy;var t=Math.max(0,Math.min(1,((h.x-P.x)*dx+(h.y-P.y)*dy)/L));var x=P.x+t*dx-h.x,y=P.y+t*dy-h.y;return x*x+y*y<r*r;}
function pathHits(P,B,Q,H,r){var c=0;H.forEach(function(h){if(segHit(P,B,h,r)||segHit(B,Q,h,r))c++;});return c;}
W.holes=function(el,o){
  var n=o.n||150,r=o.r||2.2,Hs=holesData(n,o.seed||11),P={x:30,y:170},Q={x:610,y:170},B={x:320,y:60};
  var s=svg(el,640,340,'平面上の穴と二点を結ぶ折れ線'),ou=out(el),drag=false;
  var c=ctrl(el);btn(c,'まっすぐな道に戻す',function(){B={x:320,y:170};draw();});btn(c,'空いた道を自動で探す',function(){for(var k=0;k<400;k++){var cand={x:320,y:10+k*0.8};if(pathHits(P,cand,Q,Hs,r)===0){B=cand;break;}}draw();});
  function pos(e){var q=s.getBoundingClientRect();return {x:(e.clientX-q.left)*640/q.width,y:(e.clientY-q.top)*340/q.height};}
  s.addEventListener('pointerdown',function(e){drag=true;B=pos(e);draw();s.setPointerCapture&&s.setPointerCapture(e.pointerId);});
  s.addEventListener('pointermove',function(e){if(drag){B=pos(e);draw();}});s.addEventListener('pointerup',function(){drag=false;});
  function draw(){s.innerHTML='';Hs.forEach(function(h){E('circle',{cx:h.x,cy:h.y,r:Math.max(1.6,r),fill:'#fff',stroke:C.mu,'stroke-width':1},s);});
    var k=pathHits(P,B,Q,Hs,r);E('polyline',{points:P.x+','+P.y+' '+B.x+','+B.y+' '+Q.x+','+Q.y,fill:'none',stroke:k?C.r:C.g,'stroke-width':3},s);
    [[P,'P'],[Q,'Q']].forEach(function(z){E('circle',{cx:z[0].x,cy:z[0].y,r:7,fill:C.b},s);tx(s,z[0].x-4,z[0].y-12,z[1],{fill:C.b,'font-weight':700});});
    E('circle',{cx:B.x,cy:B.y,r:9,fill:'#fff',stroke:C.a,'stroke-width':3},s);
    ou.innerHTML='<p>穴 '+n+'個・折れ点（黄色い丸）をドラッグするか、絵を押して動かしてください。</p><p class="'+(k?'r':'g')+'">'+(k?'この道は穴 '+k+'個に引っかかります。':'<b>穴を一つも踏まない道</b>を見つけました。曲がる場所を少し変えると、また道ができます。')+'</p>';}
  draw();
};
DUELS.holes=function(){var Hs=holesData(1000,29),P={x:30,y:170},Q={x:610,y:170},ok=0,tot=0;for(var y=-400;y<=740;y+=2){tot++;if(pathHits(P,{x:320,y:y},Q,Hs,0.3)===0)ok++;}
  return {fly:ok>0,robo:ok===0,report:'穴を1,000個まき、折れ点を縦に '+tot+'所に置いてみました。穴を一つも踏まない道が <b>'+ok+'個</b> になりました.'};};

/* 덮개: (0,1)을 (1/n,1)로 덮기 vs [0,1]에는 0을 덮는 우산이 꼭 필요 */
W.cover01=function(el,o){
  var s=svg(el,640,200,'0と1の間を覆う傘（区間）たち'),N=o.N||5,closedSet=!!o.closed;
  var c=ctrl(el);slider(c,'傘の本数 n',2,100,1,N,function(v){N=v;draw();return v+'個';});
  var c2=ctrl(el);radio(c2,'覆う集合:',[['open','(0, 1) — 両端を除く'],['closed','[0, 1] — 両端を含む']],closedSet?'closed':'open',function(v){closedSet=v==='closed';draw();});
  var ou=out(el);function X(v){return 50+v*540;}
  function draw(){s.innerHTML='';var top=closedSet?1.08:1;
    E('line',{x1:X(0),y1:172,x2:X(1),y2:172,stroke:C.k,'stroke-width':4},s);
    E('circle',{cx:X(0),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:X(1),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    tx(s,X(0)-4,194,'0');tx(s,X(1)-4,194,'1');
    for(var k=2;k<=Math.min(N,14);k++){var y=12+(k-2)*10;E('line',{x1:X(1/k),y1:y,x2:X(top),y2:y,stroke:C.b,'stroke-width':6,opacity:.45},s);}
    if(N>14)tx(s,X(0.45),164,'… 傘 '+(N-13)+'個 追加',{fill:C.mu});
    if(closedSet){E('line',{x1:X(-0.08),y1:152,x2:X(0.1),y2:152,stroke:C.a,'stroke-width':8},s);tx(s,X(-0.06),144,'0を覆う傘',{fill:C.a,'font-size':12});}
    if(!closedSet){E('rect',{x:X(0),y:164,width:540/N,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>傘 '+N+'個が覆った所: (1/'+N+', 1）。まだ覆えていない部分: <b>(0, '+(1/N).toFixed(4)+']</b> — 長さ '+(1/N).toFixed(4)+'。</p><p class="r">nをどれだけ大きくしても、0のすぐ隣が残ります。この傘の集まりでは有限個を選んで(0, 1)をすべて覆うことはできません → <b>(0, 1)はコンパクトではない</b>。</p>';}
    else{var need=N>=10;if(!need)E('rect',{x:X(0.1),y:164,width:(1/N-0.1)*540,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>[0, 1] を覆うには、0 を含む傘 (−0.08, 0.1) が必ず集まりの中になければなりません。その傘が 0 の近くをまるごと覆います。</p>'+(need?'<p class="g"><b>有限個で覆えました:</b> 0 側の傘 1 個 + (1/10, 1.08) の傘 1 個 = <b>2 個</b>で十分です。閉区間 [0, 1] は、どんな傘の集まりが来ても、このように有限個だけ選び出せます → コンパクト。</p>':'<p class="a">残った隙間 [0.1, '+(1/N).toFixed(3)+']. nを10以上に上げてみてください。</p>');}
  }
  draw();
};
DUELS.cover01=function(){var N=100,g=1/N;return {fly:g>0,robo:g<=0,report:'(1/2, 1), (1/3, 1), …, (1/100, 1) の傘 99 個を合わせると (1/100, 1) になります。覆えていない部分は (0, 0.01] で、長さ <b>0.01</b> が残ります。'};};

/* 반으로 자르기: 닫힌 상자 안의 무한히 많은 점 */
W.bisect=function(el,o){
  var s=svg(el,360,360,'正方形を半分ずつ切って点が多く集まる側をたどる図'),R=LAB.rng(5),pts=[],k=0,box;
  for(var i=0;i<600;i++){var t=R(),a=R()*6.283,rr=Math.pow(R(),2)*0.35;pts.push({x:0.62+rr*Math.cos(a)*0.9,y:0.31+rr*Math.sin(a)*0.7});}
  pts=pts.map(function(p){return {x:Math.min(.999,Math.max(0,p.x)),y:Math.min(.999,Math.max(0,p.y))};});
  var c=ctrl(el);btn(c,'もう一度4等分',function(){if(k<8){k++;step();draw();}});btn(c,'最初に戻る',function(){k=0;box={x:0,y:0,w:1};draw();});
  var ou=out(el);box={x:0,y:0,w:1};
  function cnt(b){return pts.filter(function(p){return p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.w;}).length;}
  function step(){var h=box.w/2,best=null,bc=-1;[[0,0],[h,0],[0,h],[h,h]].forEach(function(d){var b={x:box.x+d[0],y:box.y+d[1],w:h},c2=cnt(b);if(c2>bc){bc=c2;best=b;}});box=best;}
  function draw(){s.innerHTML='';E('rect',{x:10,y:10,width:340,height:340,fill:'#fff',stroke:C.k,'stroke-width':2},s);
    pts.forEach(function(p){E('circle',{cx:10+p.x*340,cy:10+p.y*340,r:1.6,fill:C.mu},s);});
    E('rect',{x:10+box.x*340,y:10+box.y*340,width:Math.max(1,box.w*340),height:Math.max(1,box.w*340),fill:'rgba(19,115,58,.15)',stroke:C.g,'stroke-width':2},s);
    ou.innerHTML='<p>'+k+'回4等分 → 箱の一辺 1/'+Math.pow(2,k)+' = <b>'+box.w.toFixed(4)+'</b>. この箱の中の点 '+cnt(box)+'個（全部で600個）.</p><p class="g">点が最も多く集まった断片を選びながら切り続けると、箱たちは一点に集まります。その点は最初の大きな箱の縁まで含めた[0,1]²の中にあります。縁を除いた箱なら、その点は箱の外（縁の上）にある場合があります。</p>';}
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
  var N=o.N||11,B=ring(N,o.k||4),mode=o.mode||'44',s=svg(el,440,440,'ピクセルお絵かき：黒い輪と白地');
  var c=ctrl(el);radio(c,'近傍規則（黒線／白地）：',(o.kh?[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['kh','カリムスキー']]:[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8']]),mode,function(v){mode=v;draw();});
  var c2=ctrl(el);btn(c2,'菱形の輪で戻す',function(){B=ring(N,o.k||4);draw();});H('span','note','ピクセルを押すと黒と白が切り替わります。',c2);
  var ou=out(el),cs=400/N;
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*440/r.width-20)/cs),y=Math.floor(((e.clientY-r.top)*440/r.height-20)/cs);if(x<0||y<0||x>=N||y>=N)return;var k=x+','+y;B[k]=!B[k];if(!B[k])delete B[k];draw();});
  function draw(){s.innerHTML='';var A=analyze(N,B,mode),ins={};A.inside.forEach(function(p){ins[p[0]+','+p[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y,pure=(x%2)===(y%2);
      E('rect',{x:20+x*cs,y:20+y*cs,width:cs-1,height:cs-1,fill:B[k]?C.k:ins[k]?(A.leaks?'rgba(201,48,44,.25)':'rgba(19,115,58,.22)'):'#fff',stroke:C.rule},s);
      if(mode==='kh'){var tpe=(x%2===1&&y%2===1)?'列':(x%2===0&&y%2===0)?'閉':'';if(tpe)tx(s,20+x*cs+cs/2-6,20+y*cs+cs/2+5,tpe,{'font-size':11,fill:B[k]?'#fff':C.mu});}}
    var ringOk=A.black===1,sep=!A.leaks;
    var nm=mode==='kh'?'カリムスキーの規則':'黒い線 '+mode[0]+'-neighbors / white background '+mode[1]+'-近傍';
    ou.innerHTML='<p><b>'+nm+'</b> → 黒い輪の塊 '+A.black+'個、白い地の塊 '+A.white+'個</p>'+
      '<p class="'+(ringOk?'g':'r')+'">輪が '+(ringOk?'一列につながっています。':'いくつもの断片に切れて見えます。')+'</p>'+
      '<p class="'+(sep?'g':'r')+'">輪の内側（色を塗った部分）が '+(sep?'外とふさがれています。':'対角線の隙間で外とつながります。')+'</p>'+
      ((ringOk&&sep)?'<p class="g"><b>矛盾なし:</b> つながった閉じた輪が内と外を分けます。紙の上の円と同じ結果です。</p>':(!ringOk&&sep)?'<p class="r"><b>逆説:</b> 輪が切れているのに、内と外が閉ざされています。</p>':(ringOk&&!sep)?'<p class="r"><b>逆説:</b> 輪はつながっているのに、内側が外へ漏れ出しています。</p>':'<p class="a">輪も切れて、内側も漏れます。</p>');}
  draw();
};
DUELS.pixel=function(){var N=11,B=ring(N,4),a=analyze(N,B,'88'),k=analyze(N,B,'kh');
  var good=function(r){return r.black===1&&!r.leaks;};
  return {fly:good(k),robo:good(a),report:'8/8の規則：輪の塊 '+a.black+'個、内側 '+(a.leaks?'泉':'ふさがり')+'。カリムスキーの規則：輪の塊 '+k.black+'個、内側 '+(k.leaks?'泉':'ふさがり')+'.'};};

/* 칼림스키 직선: 홀수 = 열린 점, 짝수 = 닫힌 점 */
W.khline=function(el,o){
  var s=svg(el,640,170,'整数 −6 から 6 までのカリムスキー直線'),sel=0,ou;
  function X(n){return 320+n*46;}
  function draw(){s.innerHTML='';for(var n=-6;n<6;n++){var up=(n%2!==0),y1=up?50:110,y2=(n+1)%2!==0?50:110;E('line',{x1:X(n),y1:y1,x2:X(n+1),y2:y2,stroke:C.rule,'stroke-width':3},s);}
    var nb=Math.abs(sel%2)===1?[sel]:[sel-1,sel,sel+1];
    for(var n2=-6;n2<=6;n2++){var odd=Math.abs(n2%2)===1,y=odd?50:110,on=nb.indexOf(n2)>=0;
      var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n2},s);E('circle',{cx:X(n2),cy:y,r:14,fill:on?C.g:(odd?'#fff':C.k),stroke:on?C.g:C.k,'stroke-width':2},g);
      tx(g,X(n2)-(n2<0?9:4),y+(odd?-22:34),String(n2),{fill:C.k});
      (function(v){g.addEventListener('click',function(){sel=v;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){sel=v;draw();}});})(n2);}
    ou.innerHTML='<p>点 <b>'+sel+'</b>を押しました。 '+(Math.abs(sel%2)===1?'奇数＝<b>開いた点</b>。最小の近傍が {'+sel+'} 自分自身だけです。':'偶数＝<b>閉じた点</b>。最小の近傍が {'+(sel-1)+', '+sel+', '+(sel+1)+'} — 両隣の奇数まで連れてきます。')+'</p><p class="note">上の段は奇数(開いた点)、下の段は偶数(閉じた点)。ジグザグの線は「すぐ隣で接している」ことを意味します。</p>';}
  ou=out(el);draw();
};

/* 순서 그림(하세 그림): 위로 닫힌 집합 = 열린 집합 */
W.poset=function(el,o){
  var P=o.P||{nodes:[['a',80,40],['b',200,40],['c',320,40],['d',140,130],['e',260,130]],up:[['d','a'],['d','b'],['e','b'],['e','c']]};
  var s=svg(el,400,180,'点の上下関係の図'),on={},ou;
  var c=ctrl(el);btn(c,'すべて消す',function(){on={};draw();});btn(c,'開集合をすべて数える',function(){countAll();});
  function above(x){var r=[x],q=[x];while(q.length){var a=q.pop();P.up.forEach(function(e){if(e[0]===a&&r.indexOf(e[1])<0){r.push(e[1]);q.push(e[1]);}});}return r;}
  function isUp(S){return S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});});}
  function countAll(){var ns=P.nodes.map(function(n){return n[0];}),k=0,list=[];for(var m=0;m<(1<<ns.length);m++){var S=ns.filter(function(_,i){return m>>i&1;});if(isUp(S)){k++;list.push(S.length?'{'+S.join(',')+'}':'∅');}}
    ou.innerHTML='<p>上に閉じた集合（= 開集合）はすべて <b>'+k+'個</b>: '+list.join(' ')+'</p>';}
  function draw(){s.innerHTML='';var pos={};P.nodes.forEach(function(n){pos[n[0]]=n;});
    P.up.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];E('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:C.mu,'stroke-width':2},s);});
    var S=Object.keys(on).filter(function(k){return on[k];});
    P.nodes.forEach(function(n){var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n[0]},s);E('circle',{cx:n[1],cy:n[2],r:18,fill:on[n[0]]?C.g:'#fff',stroke:C.k,'stroke-width':2},g);tx(g,n[1]-5,n[2]+5,n[0],{fill:on[n[0]]?'#fff':C.k,'font-weight':700});
      g.addEventListener('click',function(){on[n[0]]=!on[n[0]];draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){on[n[0]]=!on[n[0]];draw();}});});
    var ok=isUp(S),miss=[];S.forEach(function(x){above(x).forEach(function(y){if(S.indexOf(y)<0&&miss.indexOf(y)<0)miss.push(y);});});
    ou.innerHTML='<p>選んだ点: '+(S.length?'{'+S.join(', ')+'}':'なし（∅）')+'</p><p class="'+(ok?'g':'r')+'">'+(ok?'<b>上に閉じています</b> — 選んだ点の上側の点がすべて含まれています。この集合は開集合です。':'上側の点 '+miss.join(', ')+'が抜けています。開集合になるには、上側につながる点をすべて含める必要があります。')+'</p>';}
  ou=out(el);draw();
};
DUELS.khseg=function(){var ns=['0','1','2'],up=[['0','1'],['2','1']];function above(x){var r=[x];up.forEach(function(e){if(e[0]===x)r.push(e[1]);});return r;}var k=0;for(var m=0;m<8;m++){var S=ns.filter(function(_,i){return m>>i&1;});if(S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});}))k++;}
  return {fly:k===5,robo:k===8,report:'カリムスキー直線の断片 {0, 1, 2} で上に閉じた集合を一つずつ数えると ∅, {1}, {0,1}, {1,2}, {0,1,2} — <b>'+k+'個</b>です。'};};

/* 작용: 수직선 평행이동 / 정사각형 회전 / 수직선을 원으로 감기 */
W.action=function(el,o){
  var mode=o.mode||'line',st={x:0.3,step:1,p:{x:250,y:120},t:0.5};
  var s=svg(el,640,mode==='rot4'?300:200,'群の作用の図'),ou;
  var c=ctrl(el);
  if(mode==='line'){slider(c,'点 x',-1,1,0.05,st.x,function(v){st.x=v;draw();return v.toFixed(2);});radio(c,'スタンプ一回の歩み:',[[1,'1（整数 ℤ）'],[2,'2（偶数のみ）'],[0.5,'0.5']],1,function(v){st.step=+v;draw();});}
  if(mode==='rot4'){H('span','note','絵を押して点を動かしてください。真ん中を押すと何が起こるでしょうか？',c);btn(c,'点を中央へ',function(){st.p={x:320,y:150};draw();});}
  if(mode==='wrap'){slider(c,'巻き付き具合',0,1,0.01,st.t,function(v){st.t=v;draw();return Math.round(v*100)+'%';});}
  ou=out(el);
  if(mode==='rot4')s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();st.p={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*300/r.height};draw();});
  function draw(){s.innerHTML='';
    if(mode==='line'){var X=function(v){return 320+v*60;};E('line',{x1:10,y1:100,x2:630,y2:100,stroke:C.mu,'stroke-width':2},s);
      for(var n=-5;n<=5;n++)tx(s,X(n)-4,130,String(n),{fill:C.mu,'font-size':11});
      var pts=[];for(var k=-12;k<=12;k++){var v=st.x+k*st.step;if(v>-5.2&&v<5.2)pts.push(v);}
      pts.forEach(function(v){E('circle',{cx:X(v),cy:100,r:v===st.x?9:6,fill:v===st.x?C.r:C.b},s);});
      ou.innerHTML='<p>赤い点 x = '+st.x.toFixed(2)+'に「'+st.step+'ずつ動かす」スタンプを何度も（前後に）押した位置たち = <b>軌道</b>。画面の中に '+pts.length+'個が見えます。</p><p class="g">点同士の間隔が '+st.step+'ずつ飛び飛び → 押印の群れは「離散的」です。どれほど近くで見ても軌道の点が密集することはありません。</p>';}
    if(mode==='rot4'){var cx=320,cy=150;E('rect',{x:cx-130,y:cy-130,width:260,height:260,fill:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:cx,cy:cy,r:4,fill:C.k},s);
      var dx=st.p.x-cx,dy=st.p.y-cy,cen=Math.hypot(dx,dy)<6,orb=[];for(var r=0;r<4;r++){var a=r*Math.PI/2,x=cx+dx*Math.cos(a)-dy*Math.sin(a),y=cy+dx*Math.sin(a)+dy*Math.cos(a);orb.push([x,y]);}
      orb.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:i?7:9,fill:i?C.b:C.r},s);if(i)E('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:C.rule,'stroke-dasharray':'3 3'},s);});
      ou.innerHTML=cen?'<p class="r"><b>中心の点:</b> 0°, 90°, 180°, 270° の判子 4 個がすべてこの点をその場に留めます。安定化群(その場にとどめる判子の集まり)の大きさ = <b>4</b>、軌道の大きさ = 1。</p><p class="a">その場にとどまる点があるので、この作用は「自由作用」ではありません。</p>':'<p>赤い点を90°ずつ回した4か所が軌道です。安定化群 = {0°回転} のみ → サイズ <b>1</b>、軌道のサイズ 4。</p><p class="g">軌道のサイズ × 安定化群のサイズ = 4 × 1 = 4 = 判子の総数。</p>';}
    if(mode==='wrap'){var t=st.t,R=70,cx2=320,cy2=100,L=3;
      for(var i=0;i<=300;i++){}
      var pts2=[];for(var j=0;j<=300;j++){var u=j/300*L,ang=u*2*Math.PI-Math.PI/2,xs=320+(u-1.5)*180,ys=170;var xc=cx2+R*Math.cos(ang)*(1+0.08*u),yc=cy2+R*Math.sin(ang)*(1+0.08*u);pts2.push([xs*(1-t)+xc*t,ys*(1-t)+yc*t]);}
      E('polyline',{points:pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':3},s);
      [0,1,2,3].forEach(function(k){var p=pts2[k*100];E('circle',{cx:p[0],cy:p[1],r:6,fill:C.r},s);tx(s,p[0]+6,p[1]-6,String(k),{fill:C.r});});
      [0.4,1.4,2.4].forEach(function(u){var p=pts2[Math.round(u*100)];E('circle',{cx:p[0],cy:p[1],r:5,fill:C.g},s);});
      ou.innerHTML='<p>数直線 [0, 3] を周の長さ1の円に巻きつけています。巻き数 '+Math.round(t*100)+'%.</p><p class="g">すべて巻くと 0・1・2・3（赤）が一点に、0.4・1.4・2.4（緑）が一点に集まります。「1 だけずらす」スタンプで互いにつながる点を一点とみなした結果 = <b>商空間 ℝ/ℤ = 円</b>です。</p>';}
  }
  draw();
};
DUELS.rot4=function(){var fixed=0;for(var r=0;r<4;r++)fixed++;return {fly:true,robo:false,report:'中心の点に 0°、90°、180°、270° の押印を順に押してみると、<b>4つすべて</b>が点を元の位置に保ちました。安定化群の大きさは4。'};};

/* 운반자 집합: A를 몇 번 옮기면 B와 겹치나 */
W.transporter=function(el,o){
  var s=svg(el,640,150,'区間AとB、そしてAを動かした位置たち'),A=[0,0.6],B=[2.2,3.4],ou;
  var c=ctrl(el);slider(c,'Aの長さ',0.1,3,0.1,0.6,function(v){A=[0,v];draw();return v.toFixed(1);});slider(c,'Bの長さ',0.1,4,0.1,1.2,function(v){B=[2.2,2.2+v];draw();return v.toFixed(1);});
  ou=out(el);function X(v){return 320+v*50;}
  function draw(){s.innerHTML='';E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);for(var n=-6;n<=6;n++)tx(s,X(n)-4,136,String(n),{fill:C.mu,'font-size':11});
    E('line',{x1:X(B[0]),y1:110,x2:X(B[1]),y2:110,stroke:C.m,'stroke-width':10},s);tx(s,X(B[0]),96,'B',{fill:C.m,'font-weight':700});
    var hits=[];for(var n2=-60;n2<=60;n2++){if(A[0]+n2<=B[1]&&A[1]+n2>=B[0])hits.push(n2);}
    for(var n3=-6;n3<=6;n3++){var y=20+((n3+6)%4)*14,h=hits.indexOf(n3)>=0;E('line',{x1:X(A[0]+n3),y1:y,x2:X(A[1]+n3),y2:y,stroke:n3===0?C.b:h?C.g:C.rule,'stroke-width':n3===0?7:5},s);}
    tx(s,X(0),16,'A',{fill:C.b,'font-weight':700});
    ou.innerHTML='<p>「n だけ動かす」判子のうち、A を B に重ねる n = <b>{'+hits.join(', ')+'}</b> → <b>'+hits.length+'個</b> (緑のバー).</p><p class="g">AとBが有限の長さである限り、重ね合わせるスタンプは常に有限個です。この作用は行儀が良いです（固有不連続）。</p>';}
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
  var s=svg(el,620,360,'平面で (x, y) を (2x, y/2) に送る押印と二つの円'),r=0.3,K=6,ou;
  var c=ctrl(el);slider(c,'円の半径',0.05,0.5,0.01,r,function(v){r=v;draw();return v.toFixed(2);});slider(c,'調べるスタンプの数',1,30,1,K,function(v){K=v;draw();return v+'個';});
  ou=out(el);var S=150;function X(v){return 60+v*S;}function Y(v){return 320-v*S;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:Y(0),x2:600,y2:Y(0),stroke:C.mu},s);E('line',{x1:X(0),y1:340,x2:X(0),y2:10,stroke:C.mu},s);
    E('circle',{cx:X(0),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);tx(s,X(0)+6,Y(0)+16,'原点（除外）',{fill:C.r,'font-size':11});
    [0.25,0.5,1,2].forEach(function(cc){var pts=[];for(var x=cc/2;x<=3.6;x+=0.02){var y=cc/x;if(y<=2)pts.push(X(x).toFixed(1)+','+Y(y).toFixed(1));}E('polyline',{points:pts.join(' '),fill:'none',stroke:C.rule,'stroke-width':1.5},s);});
    E('circle',{cx:X(1),cy:Y(0),r:r*S,fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2},s);tx(s,X(1)+r*S+4,Y(0)-6,'U: (1,0) 周',{fill:C.b,'font-size':12});
    E('circle',{cx:X(0),cy:Y(1),r:r*S,fill:'rgba(155,63,181,.12)',stroke:C.m,'stroke-width':2},s);tx(s,X(0)+r*S+4,Y(1)-r*S,'V: (0,1) 周',{fill:C.m,'font-size':12});
    var cnt=0;for(var n=-1;n>=-K;n--){var b=Math.pow(2,n);if(b>=r)continue;cnt++;var p=[1,b],q=[Math.pow(2,n),1];
      E('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:C.b},s);E('circle',{cx:X(q[0]),cy:Y(q[1]),r:3.5,fill:C.m},s);
      if(cnt<=4)E('path',{d:'M'+X(p[0])+' '+Y(p[1])+' Q '+X(0.7)+' '+Y(0.7)+' '+X(q[0])+' '+Y(q[1]),fill:'none',stroke:C.g,'stroke-width':1.2,'stroke-dasharray':'4 3'},s);}
    ou.innerHTML='<p>U 内の点 (1, 2ⁿ) に判子 gⁿ を押すと (2ⁿ, 1) — V の中へ入ります (n = −1, −2, −3, …)。</p><p>いまの半径 '+r.toFixed(2)+'で、調べた押印 '+K+'個のうち、UをVと重ねるスタンプ: <b>'+cnt+'個</b>.</p><p class="r">スタンプの数を増やすと、この個数も果てしなく増えます。半径を小さくしても同じです — だから商空間で二点 (1,0) と (0,1) の軌道を引き離すことができません（ハウスドルフではない）。</p>';}
  draw();
};
DUELS.kapovich=function(){var r=0.05,c=0;for(var n=-1;n>=-60;n--)if(Math.pow(2,n)<r)c++;return {fly:c>10,robo:c<=10,report:'半径0.05の非常に小さな円 U, V を取り、スタンプ n = −1 … −60 を調べました。重ねるスタンプが <b>'+c+'個</b> — 調べる範囲を広げるほど増え続けます。'};};

/* 격자: 타일(기본 영역) / 디리클레 영역 */
W.lattice=function(el,o){
  var mode=o.mode||'voronoi',st={s:o.s!=null?o.s:0.5,t:o.t!=null?o.t:0.87,p:{x:0.3,y:0.6}},cv=H('canvas',null,null,el),ou;
  cv.width=560;cv.height=400;cv.style.width='100%';cv.style.maxWidth='560px';cv.setAttribute('aria-label',mode==='tiles'?'整数格子と基本領域':'格子点と原点のディリクレ領域');
  var c=ctrl(el);
  if(mode==='voronoi'){slider(c,'二歩目の横',-0.5,0.5,0.05,st.s,function(v){st.s=v;draw();return v.toFixed(2);});slider(c,'二歩目の縦',0.5,1.5,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
    btn(c,'正方格子',function(){st.s=0;st.t=1;sync();});btn(c,'ハニカム格子',function(){st.s=0.5;st.t=0.87;sync();});}
  else{H('span','note','絵を押して点を選ぶと、その点の軌道と黄色いタイルの中の代表が見えます。',c);cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();st.p={x:((e.clientX-r.left)*560/r.width-280)/70,y:-((e.clientY-r.top)*400/r.height-200)/70};draw();});}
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
      ou.innerHTML='<p>黄色の領域 = 原点(赤い点)が他の格子点よりも<b>最も近い</b>場所 = ディリクレ領域です。辺の数 <b>'+cell.length+'</b>, 面積 '+area.toFixed(3)+', 周囲 '+per.toFixed(3)+'。</p><p class="note">各辺は原点と隣の格子点を結ぶ線分の垂直二等分線上にあります。黄色の断片を格子の一歩分ずつ移して貼り付けると、平面全体が隙間なく覆われます。</p>';}
    else{var px2=st.p.x,py2=st.p.y,fx=px2-Math.floor(px2),fy=py2-Math.floor(py2);g.fillStyle='#1e55c8';for(var i2=-5;i2<=5;i2++)for(var j2=-3;j2<=3;j2++){g.beginPath();g.arc(sx(fx+i2),sy(fy+j2),4,0,7);g.fill();}
      g.fillStyle='#c9302c';g.beginPath();g.arc(sx(fx),sy(fy),7,0,7);g.fill();
      ou.innerHTML='<p>クリックした点 ('+px2.toFixed(2)+', '+py2.toFixed(2)+')の軌道（青い点）は「縦横に整数だけずらす」で届くすべての位置です。</p><p class="g">黄色のタイル [0,1)×[0,1) の中には軌道の点が<b>ちょうど一つ</b>（'+fx.toFixed(2)+', '+fy.toFixed(2)+') あります。そのため黄色のタイルひとつが平面全体の「代表の集まり」になります。</p><p class="a">タイルの縁まで含めた閉じた正方形では、角の点が二、三回ずつ入ってしまいます — そこで実際には「内側は一回、縁は何回でもよい」を許す基本領域を使います。</p>';}
  }
  function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
      for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
    var out2=[];poly.forEach(function(v){if(!out2.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))out2.push(v);});return out2;}
  W.lattice.voro=voro;draw();
};

/* 모듈러 군의 기본 영역: 위로 끝없지만 쌍곡 넓이는 π/3 */
W.cusp=function(el,o){
  var s=svg(el,560,380,'上半平面の基本領域と切り取った高さ'),T=3,ou;
  var c=ctrl(el);slider(c,'切断する高さ T',1,60,0.5,T,function(v){T=v;draw();return v.toFixed(1);});ou=out(el);
  function draw(){s.innerHTML='';var X=function(x){return 280+x*300;},Y=function(y){return 360-Math.log(1+y)*120;};
    E('line',{x1:10,y1:360,x2:550,y2:360,stroke:C.mu},s);tx(s,X(0)-4,376,'0',{fill:C.mu});tx(s,X(-0.5)-14,376,'−½',{fill:C.mu});tx(s,X(0.5)-4,376,'½',{fill:C.mu});
    var arc=[];for(var x=-0.5;x<=0.5001;x+=0.01)arc.push([x,Math.sqrt(1-x*x)]);
    var d='M'+X(-0.5)+' '+Y(Math.min(T,40))+' L'+arc.map(function(p){return X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);}).join(' L')+' L'+X(0.5)+' '+Y(Math.min(T,40))+' Z';
    E('path',{d:d,fill:'rgba(253,226,150,.85)',stroke:C.a,'stroke-width':2},s);
    var full=[];for(var x2=-1;x2<=1.0001;x2+=0.01)full.push(X(x2).toFixed(1)+','+Y(Math.sqrt(Math.max(0,1-x2*x2))).toFixed(1));E('polyline',{points:full.join(' '),fill:'none',stroke:C.rule,'stroke-dasharray':'4 3'},s);
    tx(s,X(0.55),Y(Math.min(T,40))+4,'高さ '+T.toFixed(1)+'で切断',{fill:C.a,'font-size':12});tx(s,10,20,'縦の目盛りは上に行くほど圧縮して描いています',{fill:C.mu,'font-size':11});
    var area=Math.PI/3-1/T;
    ou.innerHTML='<p>黄色の領域の「双曲面積」（高さyでは物差しが1/y倍に縮む地図で測った面積）= π/3 − 1/T = <b>'+area.toFixed(4)+'</b></p><p class="g">Tをどれだけ大きくしても、面積はπ/3 ≈ <b>1.0472</b>を超えません。上に無限に伸びているのに面積は有限 → モジュラー群は「格子」です。ただし領域が上に無限に開いていてコンパクトではないので、「コンパクト格子」ではありません。</p>';}
  draw();
};
DUELS.cusp=function(){var a=[10,100,1000].map(function(T){return (Math.PI/3-1/T).toFixed(4);});return {fly:true,robo:false,report:'高さ10, 100, 1000で切った面積: '+a.join(' → ')+'。π/3 = <b>1.0472</b>に近づくだけで、限りなく大きくはなりません。'};};
})();

/* 위젯 모음 3: 덮개·갈루아 + 기둥 3 (함자 · 울트라필터 · 끊긴 공간 · 프로유한) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,lab=U.lab,isTop=U.isTop,subsets=U.subsets;

/* 빙글빙글 주차장: 나선(덮개) 위로 원(바닥 공간)의 길을 들어 올리기 */
W.helix=function(el,o){
  var mode=o.mode||'fiber',st={th:o.th||1.2,start:0,turns:o.turns||1.5},s=svg(el,560,470,'円上の螺旋状の被覆空間'),ou;
  var c=ctrl(el);
  if(mode==='fiber')slider(c,'円上の位置（角度）',0,6.28,0.02,st.th,function(v){st.th=v;draw();return Math.round(v*180/Math.PI)+'°';});
  else{radio(c,'出発の階：',[[0,'0層'],[1,'1層'],[2,'2層']],0,function(v){st.start=+v;draw();});slider(c,'円を回る回数',-2,2,0.25,st.turns,function(v){st.turns=v;draw();return v+'輪';});}
  ou=out(el);var cx=280,cy=425,R=170,ry=36,F=38,OFF=3;
  function P(th,h){return [cx+R*Math.cos(th),cy+ry*Math.sin(th)-h*F];}
  function draw(){s.innerHTML='';E('ellipse',{cx:cx,cy:cy,rx:R,ry:ry,fill:'none',stroke:C.k,'stroke-width':2.5},s);tx(s,cx+R+8,cy+6,'床の空間 X（円）',{fill:C.k,'font-size':12});
    var pts=[];var t0=mode==='fiber'?-0.3:-4*Math.PI-0.3,t1=mode==='fiber'?4*Math.PI+0.3:10*Math.PI+0.3;for(var t=t0;t<=t1;t+=0.05){var q=P(t,t/(2*Math.PI)+OFF);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7c8794','stroke-width':2.5},s);tx(s,cx+R+8,P(0,OFF+2.2)[1],'被覆空間（らせん）',{fill:C.mu,'font-size':12});
    if(mode==='fiber'){var b=P(st.th,0);E('circle',{cx:b[0],cy:b[1],r:7,fill:C.r},s);
      for(var k=0;k<2;k++){var q=P(st.th,st.th/(2*Math.PI)+k+OFF);E('line',{x1:q[0],y1:q[1],x2:b[0],y2:b[1],stroke:C.rule,'stroke-dasharray':'4 3'},s);E('circle',{cx:q[0],cy:q[1],r:7,fill:C.b},s);tx(s,q[0]+9,q[1]+4,(k)+'階',{fill:C.b,'font-size':12});}
      ou.innerHTML='<p>床の赤い点のすぐ上にある螺旋の点たち（青）= <b>ファイバー（fiber）</b>。層ごとに1つずつ、互いにぷつりと離れています（離散的）。</p><p class="g">赤い点の周りの小さな弧をとると、その上には層ごとにばらばらの小さな弧が並びます。それぞれが下の弧とまったく同じ形 → 「局所的に同じ形の複製たち」が被覆の意味です。</p>';}
    else{var T=st.turns*2*Math.PI,base=[],up=[];for(var i=0;i<=120;i++){var t2=T*i/120;var a=P(t2,0),q2=P(t2,t2/(2*Math.PI)+st.start+OFF);base.push(a[0].toFixed(1)+','+a[1].toFixed(1));up.push(q2[0].toFixed(1)+','+q2[1].toFixed(1));}
      E('polyline',{points:base.join(' '),fill:'none',stroke:C.a,'stroke-width':5,opacity:.8},s);E('polyline',{points:up.join(' '),fill:'none',stroke:C.a,'stroke-width':4},s);
      var s0=P(0,st.start+OFF),e0=P(T,T/(2*Math.PI)+st.start+OFF);E('circle',{cx:s0[0],cy:s0[1],r:7,fill:C.g},s);E('circle',{cx:e0[0],cy:e0[1],r:7,fill:C.r},s);
      var endF=st.start+st.turns;
      ou.innerHTML='<p>床から '+st.turns+'輪を回る道 γ（黄色）→ 出発の層 '+st.start+'階で持ち上げた道 γ̃。</p><p class="g">到着： <b>'+(Number.isInteger(endF)?endF+'階（出発位置のすぐ上）':'階 '+Math.floor(endF)+'と '+Math.ceil(endF)+' の間')+'</b>. 出発の層を決めると、上る道はただ一つに決まります。</p>'+(Number.isInteger(st.turns)&&st.turns!==0?'<p class="a">底では元の位置に戻る輪ですが、らせんの上では '+Math.abs(st.turns)+'階 '+(st.turns>0?'上がりました':'下がりました')+'。何回転巻きついたかが、層の差としてあらわれます。</p>':'');}
  }
  draw();
};
DUELS.helix=function(){var end=0+1;return {fly:end!==0,robo:end===0,report:'0層から出発し、底の円をちょうど一周する道を持ち上げました。到着した先は<b>1層</b> ── 同じ場所のすぐ上の層です。'};};

/* n겹 덮개: 올 위의 일대일 대응, 층 바꾸기(덱 변환), 부분군과의 짝 */
W.ncover=function(el,o){
  var mode=o.mode||'lift',st={n:o.n||4,k:1,j:1},s=svg(el,600,300,'n重に巻かれたループと糸の点'),ou;
  var c=ctrl(el);slider(c,'重数 n',2,12,1,st.n,function(v){st.n=v;draw();return v+'重';});
  if(mode==='lift')slider(c,'床で巻く輪 k',-3,3,1,st.k,function(v){st.k=v;draw();return v+'輪';});
  if(mode==='deck')slider(c,'階の入れ替え j',0,11,1,st.j,function(v){st.j=v;draw();return '+'+v;});
  ou=out(el);
  function draw(){s.innerHTML='';var n=st.n,cx=150,cy=150,Rb=110;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;var x=cx+Rb*Math.cos(a),y=cy+Rb*Math.sin(a);E('circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:C.b,'stroke-width':2},s);tx(s,x-(i>9?8:4),y+5,String(i),{fill:C.b,'font-weight':700,'font-size':12});}
    E('circle',{cx:cx,cy:cy,r:Rb,fill:'none',stroke:C.rule,'stroke-dasharray':'3 4'},s);tx(s,cx-40,cy+4,'糸上の '+n+'点',{fill:C.mu,'font-size':12});
    var sh=mode==='lift'?st.k:mode==='deck'?st.j:0,map=[];
    for(var i2=0;i2<n;i2++){var tgt=((i2+sh)%n+n)%n;map.push(tgt);if(mode!=='galois'&&sh%n!==0){var a1=-Math.PI/2+i2*2*Math.PI/n,a2=-Math.PI/2+tgt*2*Math.PI/n;var p1=[cx+(Rb-16)*Math.cos(a1),cy+(Rb-16)*Math.sin(a1)],p2=[cx+(Rb-16)*Math.cos(a2),cy+(Rb-16)*Math.sin(a2)];
      E('path',{d:'M'+p1[0]+' '+p1[1]+' Q '+cx+' '+cy+' '+p2[0]+' '+p2[1],fill:'none',stroke:C.g,'stroke-width':1.6,opacity:.8},s);}}
    if(mode==='galois'){var dv=[];for(var d=1;d<=12;d++)if(12%d===0)dv.push(d);var xs=330;dv.forEach(function(d,i){var y=30+i*44;E('rect',{x:xs,y:y-18,width:250,height:32,rx:6,fill:d===n?'rgba(19,115,58,.15)':'#fff',stroke:d===n?C.g:C.rule},s);tx(s,xs+8,y+3,d+'ℤ 部分群  ↔  '+d+'重の被覆',{fill:d===n?C.g:C.k,'font-size':13});});}
    else{var tbl='';tx(s,330,40,mode==='lift'?'輪を '+st.k+'輪を巻くと':'階の入れ替え +'+st.j,{fill:C.k,'font-weight':700});
      map.slice(0,8).forEach(function(t,i){tx(s,340,70+i*26,i+'階 → '+t+'階',{fill:C.g,'font-size':13});});if(n>8)tx(s,340,70+8*26,'…',{fill:C.mu});}
    var bij=map.slice().sort(function(a,b){return a-b;}).every(function(v,i){return v===i;});
    if(mode==='lift')ou.innerHTML='<p>各層から出発して底の輪を '+st.k+'輪を回る道を持ち上げると、到着の層が '+map.join(', ')+'。</p><p class="g">重なる到着がひとつもなく、抜ける層もありません → 出発の層と到着の層が<b>一対一対応</b>'+(bij?'':' (確認失敗)')+'.</p>';
    else if(mode==='deck')ou.innerHTML='<p>すべての層を '+st.j+'階ずつ上へ回して移すこと（n階の上は再び0階）は、被覆全体を滑らせても底では何も変わらない「階の入れ替え」（デック変換）です。</p><p class="g">'+st.n+'重の被覆の層の取り替えは +0, +1, …, +'+(st.n-1)+' — <b>'+st.n+'通り</b>. 二回やると足し算（余り '+st.n+'で）: 例) +'+st.j+' 次の +'+st.j+' = +'+((2*st.j)%st.n)+'.</p>';
    else ou.innerHTML='<p><b>'+n+'重の被覆</b> ↔ 「'+n+'の倍数だけ巻いたループ」の集まり '+n+'ℤ.</p><p class="g">12の約数ごとに対が一つずつ：1, 2, 3, 4, 6, 12。大きな被覆（12重）は小さな被覆（4重）の上にさらに3重に載ります — 12ℤ ⊂ 4ℤ のように、部分群同士の包含関係と向きが逆に噛み合います。</p>';}
  draw();
};
DUELS.deck=function(){var n=6,set={};for(var j=0;j<n;j++)set[j]=1;return {fly:Object.keys(set).length===6,robo:false,report:'6重の覆いで層ごとまるごと回して移す方法を一つずつ数えると +0, +1, +2, +3, +4, +5 ── <b>6通り</b>です。7番目（+6）は +0と同じです。'};};

/* 이산 공간에서 나가는 함수는 늘 연속 */
var TX={'시에르핀스키 {∅,{1},{1,2,3}}':[0,1,7],'사슬 {∅,{1},{1,2},{1,2,3}}':[0,1,3,7],'밀착 {∅,{1,2,3}}':[0,7]};
W.adjoint=function(el,o){
  var f=[0,1,2],sTop='discrete',xKey=Object.keys(TX)[0],ou;
  var c=ctrl(el);radio(c,'出発 S={a,b,c} の服：',[['discrete','離散（すべて開）'],['indiscrete','密着（∅と全体だけ）']],sTop,function(v){sTop=v;draw();});
  var c2=ctrl(el);radio(c2,'到着 X={1,2,3}の服:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});
  var c3=ctrl(el);['a','b','c'].forEach(function(p,i){H('span','glabel','f('+p+') =',c3);var bs=[1,2,3].map(function(v){return btn(c3,String(v),function(){f[i]=v-1;bs.forEach(function(x,j){x.setAttribute('aria-pressed',j===v-1?'true':'false');});draw();},v-1===f[i]);});});
  ou=out(el);
  function draw(){var T=TX[xKey],S=sTop==='discrete'?subsets(3):[0,7],bad=null;
    T.forEach(function(m){var pre=0;for(var i=0;i<3;i++)if(m>>f[i]&1)pre|=1<<i;if(S.indexOf(pre)<0&&!bad)bad=[m,pre];});
    ou.innerHTML='<p>f: a→'+(f[0]+1)+', b→'+(f[1]+1)+', c→'+(f[2]+1)+'</p><p>連続性の検査: X の開集合ごとに、そちらへ向かう出発点の集まり(逆像)が S で開いているか?</p>'+(bad?'<p class="r"><b>不連続</b> — X の開集合 '+lab(bad[0],3,['1','2','3'])+'へ向かう出発点 '+lab(bad[1],3,['a','b','c'])+'はSにおいて開いていません。</p>':'<p class="g"><b>連続</b>'+(sTop==='discrete'?' — 出発点が離散なら、どの集合も開いているので、関数をどう定めても常に連続になります。':'.')+'</p>');}
  draw();
};
/* 짝 관계 세어 보기: 연속 함수 Disc(S)→X 개수 = 그냥 함수 S→X 개수 */
W.homcount=function(el,o){
  var s=2,ou,xKey=Object.keys(TX)[0];var c=ctrl(el);slider(c,'Sの点の個数',1,4,1,s,function(v){s=v;draw();return v+'個';});
  var c2=ctrl(el);radio(c2,'Xの服:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});ou=out(el);
  function cntCont(Sopen){var T=TX[xKey],tot=Math.pow(3,s),ok=0;for(var code=0;code<tot;code++){var f=[],c3=code;for(var i=0;i<s;i++){f.push(c3%3);c3=Math.floor(c3/3);}
      var good=T.every(function(m){var pre=0;for(var i2=0;i2<s;i2++)if(m>>f[i2]&1)pre|=1<<i2;return Sopen(pre);});if(good)ok++;}return [ok,tot];}
  function draw(){var full=(1<<s)-1,d=cntCont(function(){return true;}),ind=cntCont(function(p){return p===0||p===full;});
    ou.innerHTML='<p>ただの関数 S→U(X)（服を脱がせたXへのすべての対応）：3^'+s+' = <b>'+d[1]+'</b>個</p><p class="g">離散の服を着せた S から X へ行く連続関数: <b>'+d[0]+'</b>個 → 二つの数は<b>同じです</b>。これが Hom(Disc(S), X) ≅ Hom(S, U(X)) の意味です。</p><p class="a">比較: 密着の服を着せた S から行く連続関数は '+ind[0]+'個 — 同じではありません。離散の服が特別な理由です。</p>';}
  draw();
};
DUELS.adjoint=function(){var T=[0,1,7],ok=0,tot=0;for(var code=0;code<27;code++){var f=[code%3,Math.floor(code/3)%3,Math.floor(code/9)];tot++;ok++;}return {fly:ok===tot,robo:ok<tot,report:'出発が離散空間 {a,b,c}、到着がシェルピンスキー空間 {1,2,3} のとき、可能な関数 '+tot+'個をすべて調べました。連続なもの: <b>'+ok+'個</b> (すべて).'};};

/* 울트라필터 점검기 (점 4개) */
W.ultra=function(el,o){
  var n=4,names=['1','2','3','4'],full=15,on={};
  var P={'점 2를 담은 모든 집합':subsets(4).filter(function(m){return m&2;}),'2와 3을 담은 모든 집합':subsets(4).filter(function(m){return (m&6)===6;}),'절반 넘는 집합 (3개 이상)':subsets(4).filter(function(m){var c=0;for(var i=0;i<4;i++)c+=m>>i&1;return c>=3;})};
  var c=ctrl(el);H('span','glabel','あらかじめ決めた集まり:',c);Object.keys(P).forEach(function(k){btn(c,k,function(){on={};P[k].forEach(function(m){on[m]=1;});draw();});});btn(c,'すべて消す',function(){on={};draw();});
  var g=H('div','ctrl',null,el);var bs=subsets(4).map(function(m){var b=btn(g,lab(m,4,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var F=Object.keys(on).filter(function(k){return on[k];}).map(Number),S={};F.forEach(function(m){S[m]=1;});bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r0=!S[0]&&F.length>0,r1=F.every(function(a){return F.every(function(b){return S[a&b];});}),r2=F.every(function(a){return subsets(4).every(function(b){return (b&a)!==a||S[b];});});
    var r3=subsets(4).every(function(a){return S[a]||S[full^a];});var miss=subsets(4).filter(function(a){return !S[a]&&!S[full^a];})[0];
    ou.innerHTML='<p>「大きい集合」として選んだもの '+F.length+'個</p><p class="'+(r0?'g':'r')+'">空集合は大きくない（そして一つ以上選ぶ）: '+(r0?'合格':'失敗')+'</p><p class="'+(r1?'g':'r')+'">大きいもの二つの重なった部分も大きい: '+(r1?'合格':'失敗')+'</p><p class="'+(r2?'g':'r')+'">大きいものを含むさらに大きい集合も大きい: '+(r2?'合格':'失敗')+'</p>'+
      (r0&&r1&&r2?'<p class="g"><b>フィルター</b>です。</p>':'')+'<p class="'+(r3?'g':'a')+'">すべての集合 A について、A かその外側のどちらかは大きい: '+(r3?'合格':'失敗 — 例： '+lab(miss,4,names)+'も '+lab(full^miss,4,names)+'も選んでいません')+'</p>'+
      (r0&&r1&&r2&&r3?'<p class="g"><b>ウルトラフィルター</b>です。点が有限個なら、ウルトラフィルターは必ず「点ひとつを含むすべての集合」の形になります。</p>':'');}
  draw();
};
DUELS.ultra=function(){var full=15,cnt=0;for(var mask=0;mask<65536;mask++){if(mask&1)continue;var F=[];for(var i=0;i<16;i++)if(mask>>i&1)F.push(i);if(!F.length)continue;var S={};F.forEach(function(m){S[m]=1;});
    if(!F.every(function(a){return F.every(function(b){return S[a&b];});}))continue;if(!F.every(function(a){for(var b=0;b<16;b++)if((b&a)===a&&!S[b])return false;return true;}))continue;
    var u=true;for(var a=0;a<16;a++)if(!S[a]&&!S[full^a]){u=false;break;}if(u)cnt++;}
  return {fly:cnt===4,robo:cnt>4,report:'{1,2,3,4}の部分集合の集まり65,536通りをすべて調べました。ウルトラフィルターは<b>'+cnt+'個</b> — 点1, 2, 3, 4を一つずつ入れた形です。'};};

/* 무한으로 가는 길: 꼬리에서 보는 큰 집합, 그리고 수열의 끝값 */
W.paths=function(el,o){
  var mode=o.mode||'vote',pathK='even',ou;var PATHS={even:['偶数の道 2,4,6,…',function(n){return n%2===0;}],odd:['奇数の道 1,3,5,…',function(n){return n%2===1;}],three:['3の倍数の道 3, 6, 9, …',function(n){return n%3===0;}],all:['すべての自然数 1,2,3,…',function(){return true;}]};
  var SETS=[['偶数',function(n){return n%2===0;}],['3の倍数',function(n){return n%3===0;}],['10より大きい数',function(n){return n>10;}],['1から50まで',function(n){return n<=50;}],['6の倍数',function(n){return n%6===0;}]];
  var s=svg(el,640,mode==='vote'?120:220,'自然数1から60までと選んだ道');var c=ctrl(el);radio(c,'無限へ向かう道:',Object.keys(PATHS).map(function(k){return [k,PATHS[k][0]];}),pathK,function(v){pathK=v;draw();});ou=out(el);
  function draw(){s.innerHTML='';var on=PATHS[pathK][1];
    if(mode==='vote'){for(var n=1;n<=60;n++){var x=12+(n-1)*10.3;E('rect',{x:x,y:40,width:8,height:30,fill:on(n)?C.b:C.panel||'#eef2f6'},s);if(n%10===0)tx(s,x-4,90,String(n),{fill:C.mu,'font-size':10});}
      var rows=SETS.map(function(st){var tail=[];for(var m=1;m<=600;m++)if(on(m))tail.push(st[1](m));var last=tail.slice(-40);var all=last.every(Boolean),none=last.every(function(v){return !v;});
        return '<tr><td>'+st[0]+'</td><td>'+(all?'<b style="color:var(--gfp)">大きい</b>(道の端の部分をすべて含む)':none?'<b style="color:var(--eye)">小さい</b>(道の端の部分を一つも含まない)':'<b style="color:var(--amber)">まだ決まっていません</b> — ウルトラフィルターが代わりに決めなければなりません')+'</td></tr>';}).join('');
      ou.innerHTML='<p>選んだ道: <b>'+PATHS[pathK][0]+'</b>. この道の「端の部分」をどれだけ含むかで、集合の大きさを判定します。</p><div class="tw"><table class="tb"><tbody>'+rows+'</tbody></table></div><p class="note">道が違えば判定も変わります → 無限に向かう方法ごとに、異なる「無限の果ての点」が生まれます。</p>';}
    else{var f=function(n){return n%2===0?1:-1;},vals=[];for(var n2=1;n2<=40;n2++){var x2=20+(n2-1)*15,v=f(n2),y=110-v*70;E('line',{x1:x2,y1:110,x2:x2,y2:y,stroke:on(n2)?C.b:C.rule,'stroke-width':6},s);if(on(n2))vals.push(v);}
      E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);tx(s,600,30,'+1',{fill:C.mu});tx(s,600,196,'−1',{fill:C.mu});
      var last=vals.slice(-10),lim=last.every(function(v){return v===last[0];})?last[0]:null;
      ou.innerHTML='<p>数列 f(n) = (−1)ⁿ（偶数なら +1、奇数なら −1）。選んだ道の上の値だけを青く。</p><p class="'+(lim!=null?'g':'a')+'">'+(lim!=null?'この道をたどると値は<b>'+(lim>0?'+1':'−1')+'</b>に集まります → この「無限の果ての点」で f の値は '+(lim>0?'+1':'−1')+'.':'すべての自然数をたどると+1と−1が交互に現れ、収束しません。ストーン–チェフでは、ウルトラフィルターが偶数側か奇数側のどちらかを「大きな集合」として選んでくれるので、どの無限の果ての点でも値が一つに定まります。')+'</p>';}
  }
  draw();
};

/* 캔터 집합: 0으로 모여드는 조각들, 열린 집합의 닫힘이 열려 있지 않음 */
W.cantor=function(el,o){
  var s=svg(el,640,230,'0から1までのカントール集合の段階'),alt=true,zoom=0,ou;
  var c=ctrl(el);btn(c,'一片ずつ飛ばして選ぶ',function(b){alt=!alt;b.setAttribute('aria-pressed',alt);draw();},true);slider(c,'0付近の拡大',0,4,1,zoom,function(v){zoom=v;draw();return '×'+Math.pow(3,v);});ou=out(el);
  function pieces(L){var a=[[0,1]];for(var l=0;l<L;l++){var b=[];a.forEach(function(p){var t=(p[1]-p[0])/3;b.push([p[0],p[0]+t],[p[1]-t,p[1]]);});a=b;}return a;}
  function draw(){s.innerHTML='';var sc=Math.pow(3,zoom),X=function(v){return 20+v*sc*600;};
    for(var L=0;L<=6;L++){pieces(L).forEach(function(p){if(X(p[0])>640)return;E('rect',{x:X(p[0]),y:10+L*20,width:Math.max(1,(p[1]-p[0])*sc*600),height:10,fill:C.mu},s);});}
    var y0=170;var chosen=[];for(var k=1;k<=12;k++){var lo=2/Math.pow(3,k+1)*1,hi=1/Math.pow(3,k);var pick=alt?k%2===1:true;if(pick)chosen.push([lo,hi]);
      if(X(lo)<640)E('rect',{x:X(lo),y:y0,width:Math.max(1.5,(hi-lo)*sc*600),height:16,fill:pick?C.g:'#fff',stroke:pick?C.g:C.rule},s);}
    E('circle',{cx:X(0),cy:y0+8,r:5,fill:C.r},s);tx(s,X(0)+2,y0+36,'0',{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>緑の断片 U = カントール集合で0に向かって小さくなっていく断片たち'+(alt?'を一つおきに選んだもの':'をすべて選んだもの')+'。各断片は開いていて閉じてもいるので、Uは開集合です。</p>'+(alt?'<p class="r">U の閉包(端まで埋めたもの) = U ∪ {0}。ところが 0 のどれだけ小さい周りにも選ばれていない白いピースが含まれているため、U ∪ {0} は<b>開いていません</b>。→ カントール集合は「完全に切れた空間」ではありません。</p>':'<p class="a">今回は 0 の周りがほぼすべて緑のピースで埋まっています。反例を見るには「1つおきに選ぶ」をオンにしてください。</p>');}
  draw();
};

/* 2진 정수: 나머지들의 맞물림 / 어떤 정수든 넣어 보기 */
W.padic=function(el,o){
  var mode=o.mode||'tower',st={r:[1,3,3,11],v:-1},ou;
  var s=svg(el,640,mode==='tower'?260:150,'2のべき乗で割った余りの層');var c=ctrl(el);
  if(mode==='tower'){[2,4,8,16].forEach(function(m,i){H('span','glabel',m+'で割った余り：',c);var inp=H('input',null,null,c);inp.type='range';inp.min=0;inp.max=m-1;inp.step=1;inp.value=st.r[i];inp.setAttribute('aria-label',m+'で割った余り');var v=H('span','val',String(st.r[i]),c);inp.oninput=function(){st.r[i]=+inp.value;v.textContent=inp.value;draw();};});}
  else slider(c,'整数',-20,20,1,st.v,function(v){st.v=v;draw();return String(v);});
  ou=out(el);
  function draw(){s.innerHTML='';
    if(mode==='tower'){var ms=[2,4,8,16],bad=[];for(var i=0;i<3;i++)if(st.r[i+1]%ms[i]!==st.r[i])bad.push(i);
      ms.forEach(function(m,i){var y=30+i*62;tx(s,10,y+5,'÷'+m,{fill:C.mu,'font-weight':700});for(var r=0;r<m;r++){var x=80+r*(540/m)+540/m/2;E('circle',{cx:x,cy:y,r:Math.min(12,220/m),fill:r===st.r[i]?(bad.indexOf(i-1)>=0||bad.indexOf(i)>=0?C.r:C.g):'#fff',stroke:C.k},s);if(m<=8)tx(s,x-4,y+4,String(r),{fill:r===st.r[i]?'#fff':C.k,'font-size':11});}
        if(i<3){var x1=80+st.r[i+1]*(540/ms[i+1])+540/ms[i+1]/2,x0=80+(st.r[i+1]%m)*(540/m)+540/m/2;E('line',{x1:x1,y1:y+62-12,x2:x0,y2:y+12,stroke:bad.indexOf(i)>=0?C.r:C.g,'stroke-width':2},s);}});
      ou.innerHTML=bad.length?'<p class="r">かみ合いません: '+bad.map(function(i){return ms[i+1]+'で割った余り '+st.r[i+1]+'を再び '+ms[i]+'で割ると '+(st.r[i+1]%ms[i])+'なのに上の階は '+st.r[i];}).join(' / ')+'</p>':'<p class="g"><b>すべての層がかみ合います。</b> 下の層の余りを上の層の大きさで割り直すと、上の層の余りになります。こうして無限にかみ合った余りの列ひとつが「2進整数」ひとつにあたり、そのような列全体の集まりが逆極限です。</p>';}
    else{var v=st.v,rows='',digs=[];for(var k=1;k<=10;k++){var m=Math.pow(2,k),r=((v%m)+m)%m;digs.push(r>=m/2?1:0);if(k<=6)rows+='<tr><td>÷'+m+'</td><td>'+r+'</td></tr>';}
      digs.reverse().forEach(function(d,i){var x=60+i*52;E('rect',{x:x,y:40,width:44,height:44,rx:6,fill:d?C.b:'#fff',stroke:C.b},s);tx(s,x+17,68,String(d),{fill:d?'#fff':C.b,'font-weight':700,'font-size':16});});
      tx(s,10,68,'…',{fill:C.mu,'font-size':20});tx(s,60,120,'← 左へ果てしなく続く2進数（右端が1の位）',{fill:C.mu,'font-size':12});
      ou.innerHTML='<p>'+v+'を2, 4, 8, …で割った余り： <table class="tb" style="min-width:0;width:auto"><tbody>'+rows+'</tbody></table></p>'+(v<0?'<p class="g">負の数も余りの列がうまくかみ合います。例) −1 はすべての層で「いっぱいの余り」(1, 3, 7, 15, …) → 2進数で …1111。ここに 1 を足すと繰り上がりが無限に送られ …0000 = 0 になります。</p>':'<p class="note">正の数は左側が最終的に 0 で埋まります。負の数を入れてみてください。</p>');}
  }
  draw();
};
DUELS.padic=function(){var ok=true,rs=[];for(var k=1;k<=8;k++){var m=Math.pow(2,k),r=((-1%m)+m)%m;rs.push(r);if(k>1&&r%(m/2)!==rs[k-2])ok=false;}return {fly:ok,robo:!ok,report:'−1を2, 4, 8, …, 256で割った余り: '+rs.join(', ')+'。下の層を上の層の大きさで割ると上の層と同じになります → かみ合い <b>'+(ok?'成功':'失敗')+'</b>. 2進数では …11111111.'};};

/* 기타 대결 판정 */
DUELS.shrink=function(){return {fly:true,robo:false,report:'(−1/n, 1/n) を n = 1, 2, …, 1000 まで重ねると幅 0.002 の開区間が残りますが、無限に重ねると残るのは <b>点 0 だけ</b> = {0} です。{0} は周りに余裕がないので開集合ではありません。'};};
DUELS.disc4=function(){var k=0;for(var m=0;m<16;m++)k++;return {fly:k===16,robo:k===8,report:'{1,2,3,4}の部分集合を∅から全体まで一つずつ数えると<b>'+k+'個</b> = 2⁴. 離散位相では、これらはすべて開集合です。'};};
DUELS.top3=function(){var subs=U.subsets(3),c=0;for(var mask=0;mask<256;mask++){if(!(mask&1)||!(mask>>7&1))continue;var T=[];for(var i=0;i<8;i++)if(mask>>i&1)T.push(i);var r=isTop(T,3);if(r.r1&&r.r2&&r.r3)c++;}
  return {fly:c===29,robo:c===8,report:'3点集合の部分集合の集まり256通りをすべて検査しました。3つの規則をすべて満たす位相は <b>'+c+'通り</b>.'};};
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
var TNAME={discrete:'離散（すべて）',indiscrete:'密着（∅と全体）',chain:'並べ替え',sier:'小さな例',split:'二つの塊',bad:'ルールが破られた例'};
function names(n){return ['1','2','3','4','5'].slice(0,n);}

/* 1. 안쪽 · 닫힘 · 경계 (점 n개의 유한 공간) */
W.bdry=function(el,o){
  var n=o.n||4,full=(1<<n)-1,nm=names(n),T=TOPS[o.preset||'chain'](n),A=o.A||3;
  var c=ctrl(el);radio(c,'位相：',(o.presets||['discrete','chain','split','indiscrete']).map(function(k){return [k,TNAME[k]];}),o.preset||'chain',function(k){T=TOPS[k](n);draw();});
  var c2=ctrl(el);H('span','glabel','集合Aに入れる点：',c2);
  var bs=nm.map(function(x,i){return btn(c2,'点 '+x,function(){A^=(1<<i);draw();},!!(A>>i&1));});
  var s=svg(el,640,130,'点 '+n+'個の上の集合Aとその内側、閉包、境界'),ou=out(el);
  function interior(S){var r=0;T.forEach(function(m){if((m&S)===m)r|=m;});return r;}
  function closure(S){return full&~interior(full&~S);}
  function draw(){bs.forEach(function(b,i){b.setAttribute('aria-pressed',A>>i&1?'true':'false');});
    var I=interior(A),Cl=closure(A),B=Cl&~I;s.innerHTML='';
    for(var i=0;i<n;i++){var x=80+i*(480/(n-1||1)),inI=I>>i&1,inB=B>>i&1,inA=A>>i&1;
      E('circle',{cx:x,cy:60,r:24,fill:inI?'#e7f5ec':inB?'#fdf3e1':'#fff',stroke:inI?C.g:inB?C.a:C.mu,'stroke-width':inA?4:2,'stroke-dasharray':inA?'':'5 4'},s);
      tx(s,x-5,66,nm[i],{'font-weight':700});tx(s,x-22,112,inI?'内側':inB?'境界':'外',{fill:inI?C.g:inB?C.a:C.mu});}
    var open=T.indexOf(A)>=0,closed=T.indexOf(full&~A)>=0;
    ou.innerHTML='<p>開集合のリスト: '+sortSets(T).map(function(m){return lab(m,n,nm);}).join(', ')+'</p>'+
      '<p>A = <b>'+lab(A,n,nm)+'</b> → 内側（Aに含まれる開集合をすべて合わせたもの）= <b class="g">'+lab(I,n,nm)+'</b>, 閉包（Aを包む最小の閉集合）= <b>'+lab(Cl,n,nm)+'</b>, 境界 = 閉包 − 内側 = <b class="a">'+lab(B,n,nm)+'</b></p>'+
      '<p>A は '+(open?'開集合':'開集合ではない')+', '+(closed?'閉集合':'閉集合ではない')+(open&&closed?' → <b>開かつ閉の集合</b>なので境界が空です。':'.')+'</p>';}
  draw();
};

/* 2. 기저 점검기: 블록 모음이 기저인가 (느슨한 문장 vs 정확한 조건) */
W.basis=function(el,o){
  var n=4,nm=names(n),full=15,on={};
  var P={single:[1,2,4,8],interval:[3,6,12,2,4],trap:[7,14,4],gap:[3,6]};
  var PN={single:'1人部屋ブロック',interval:'重なる区間のブロック',trap:'罠ブロック',gap:'抜けた点あり'};
  function preset(k){on={};P[k].forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','あらかじめ決めたブロック:',c);Object.keys(P).forEach(function(k){btn(c,PN[k],function(){preset(k);});});
  var g=ctrl(el);g.setAttribute('role','group');g.setAttribute('aria-label','ブロックを選ぶ');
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
    var h='<p class="'+(r1?'g':'r')+'">条件 ① すべての点がいずれかのブロックに含まれている: '+(r1?'合格':'失敗 — 欠けている点 '+nm.filter(function(x,i){return !(cov>>i&1);}).join(', '))+'</p>';
    h+='<p class="'+(loose?'g':'r')+'">(原資料のゆるい文章) 二つのブロックの重なった部分が、別のブロック一つを包む: '+(loose?'合格':'失敗 — '+lab(badL[0],n,nm)+' ∩ '+lab(badL[1],n,nm))+'</p>';
    h+='<p class="'+(exact?'g':'r')+'">条件 ②（正確な条件）重なった部分の<b>点ごとに</b>、その点を含み重なった部分の中に入るブロックがある: '+(exact?'合格':'失敗 — '+lab(badE[0],n,nm)+' ∩ '+lab(badE[1],n,nm)+'の点 '+nm[badE[2]]+'を含むブロックがその中にない')+'</p>';
    h+='<p>ブロックを組み合わせて作った集合 '+T.length+'個: '+sortSets(T).map(function(m){return lab(m,n,nm);}).join(', ')+'</p>';
    h+='<p class="'+(top?'g':'a')+'">→ '+(top?'3つの規則を満たす位相になります。これらのブロックは基底です。':'位相になりません'+(t.b3?' (重なった部分 '+lab(t.b3[0]&t.b3[1],n,nm)+'このリストにない）':'')+'.')+'</p>';
    if(loose&&!exact)h+='<p class="a"><b>落とし穴を発見:</b> ゆるい文は通りましたが、正確な条件は失敗しました。原資料の文だけを信じると、基底でないものを基底だと思い込んでしまいます。</p>';
    ou.innerHTML=h;}
  preset(o.preset||'interval');
};

/* 3. 위상을 0/1 표로: 행 = 열린 집합, 열 = 점. 두 행의 OR(합집합) · AND(교집합) */
W.tbl01=function(el,o){
  var n=o.n||3,nm=names(n),T=TOPS[o.preset||'chain'](n),pick=[];
  var c=ctrl(el);radio(c,'位相：',(o.presets||['chain','sier','discrete','bad']).map(function(k){return [k,TNAME[k]];}),o.preset||'chain',function(k){T=TOPS[k](n);pick=[];draw();});
  var box=H('div','tw',null,el),ou=out(el);
  function row(m){return nm.map(function(x,i){return m>>i&1;});}
  function draw(){var S=sortSets(T);
    var h='<table class="m01"><thead><tr><th>開集合 \\\\ 点</th>'+nm.map(function(x){return '<th>'+x+'</th>';}).join('')+'<th>選ぶ</th></tr></thead><tbody>';
    S.forEach(function(m){var sel=pick.indexOf(m)>=0;h+='<tr><th>'+lab(m,n,nm)+'</th>'+row(m).map(function(v){return '<td class="'+(v?'on':'')+(sel?' hot':'')+'">'+v+'</td>';}).join('')+
      '<td><button type="button" class="bt" data-m="'+m+'" aria-pressed="'+sel+'">'+(sel?'選んだ':'選ぶ')+'</button></td></tr>';});
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('button[data-m]'),function(b){b.onclick=function(){var m=+b.dataset.m,i=pick.indexOf(m);if(i>=0)pick.splice(i,1);else{pick.push(m);if(pick.length>2)pick.shift();}draw();};});
    var t=isTop(T,n),r='<p>表のサイズ: 横の行（行） '+S.length+'個 × 縦の列 '+n+'個。横の行一つが「0と1で書いた開集合一つ」です。</p>';
    if(pick.length===2){var a=pick[0],b=pick[1],or=a|b,and=a&b;
      r+='<p>選んだ二つの列: ['+row(a).join(' ')+'] と ['+row(b).join(' ')+']</p>';
      r+='<p>各桁で「どちらか一方でも1なら1」（和集合、OR）→ ['+row(or).join(' ')+'] = '+lab(or,n,nm)+' — '+(T.indexOf(or)>=0?'<span class="g">表にあります</span>':'<span class="r">表にない → ルール2違反</span>')+'</p>';
      r+='<p>各桁で「両方1のときだけ1」（共通部分、AND）→ ['+row(and).join(' ')+'] = '+lab(and,n,nm)+' — '+(T.indexOf(and)>=0?'<span class="g">表にあります</span>':'<span class="r">表にない → ルール3違反</span>')+'</p>';}
    else r+='<p class="note">「選ぶ」で二つの列を選んでみてください。二つの列を桁ごとに比べて、和集合・共通部分の列を作ります。</p>';
    r+='<p class="'+(t.r1&&t.r2&&t.r3?'g':'r')+'">三つの規則の点検: '+(t.r1&&t.r2&&t.r3?'合格 — この表は位相です。':'失敗 — この表は位相ではありません。')+'</p>';
    ou.innerHTML=r;}
  draw();
};

/* 4. 떼어 놓기: 점 x0와 집합 Y를 겹치지 않는 동네로 */
W.hsep=function(el,o){
  var st={mode:o.mode||'finite',x0:0.05,N:5},Yf=[0.3,0.48,0.66,0.9];
  var s=svg(el,640,190,'数直線上の点x0と集合Y、そして両者を引き離す近傍たち');
  var c=ctrl(el);radio(c,'集合Y：',[['finite','点4個（有限）'],['seq','1, 1/2, 1/3, …（終わりなし）']],st.mode,function(v){st.mode=v;sync();draw();});
  var c2=ctrl(el),sl=slider(c2,'x0の位置',0,0.25,0.01,st.x0,function(v){st.x0=v;draw();return v.toFixed(2);});
  var c3=ctrl(el),sn=slider(c3,'Yから見た点の数 N',1,200,1,st.N,function(v){st.N=v;draw();return String(v);});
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
    tx(s,X(x0)+10,70,'x0の近所 (半径 '+rmin.toFixed(4)+')',{fill:C.g});tx(s,430,170,'青いバー：Yの点ごとに取った近傍',{fill:C.b,'font-size':12});
    var h='<p>Y の点ごとに「x0 までの距離の半分」を半径として近所を取ると、x0 側の近所と Y 側の近所が重なりません。</p>';
    h+='<p>x0 側の近所をすべて重ねた場所 = 半径が最も小さいもの = <b>'+rmin.toFixed(4)+'</b></p>';
    if(st.mode==='finite')h+='<p class="g">Y の点が有限個(4 個)なので、最も小さい半径も 0 より大きくなります。x0 を Y から引き離すことに成功! → x0 は Y の閉包の外、Y は閉集合です。';
    else h+='<p class="a">N個だけ見ると半径 1/(2N) = '+(1/(2*st.N)).toFixed(4)+'。Nを限りなく大きくすると0に近づいていきます。0はYに含まれていませんが、Yから切り離すことはできません → Yは閉集合ではないので、コンパクトでもありません。（Yに0を加えた集合はコンパクトです。）</p>';
    ou.innerHTML=h;}
  sync();draw();
};

/* 5. 이웃 행렬: M[p][q]=1 ⇔ q가 p의 가장 작은 이웃 O_p에 들어 있음 */
W.nbrmat=function(el,o){
  var n=4,nm=o.names||['1','2','3','4'];
  var P={discrete:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],indiscrete:[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]],
    kh:[[1,0,0,0],[1,1,1,0],[0,0,1,0],[0,0,1,1]],chain:[[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]],broken:[[1,0,0,0],[1,1,0,0],[0,1,1,0],[0,0,0,1]]};
  var PN={discrete:'離散（単位行列）',indiscrete:'密着（全部1）',kh:'カリムスキーの断片',chain:'並べ替え',broken:'ルールが破られた例'};
  var M=JSON.parse(JSON.stringify(P[o.preset||'kh']));
  var c=ctrl(el);radio(c,'あらかじめ決めた表:',Object.keys(P).map(function(k){return [k,PN[k]];}),o.preset||'kh',function(k){M=JSON.parse(JSON.stringify(P[k]));draw();});
  var box=H('div','tw',null,el),ou=out(el);
  function draw(){var h='<table class="m01"><thead><tr><th>p \\ q</th>'+nm.map(function(x){return '<th>'+x+'</th>';}).join('')+'<th>O_p (pの最小近傍)</th></tr></thead><tbody>';
    for(var p=0;p<n;p++){h+='<tr><th>'+nm[p]+'</th>';for(var q=0;q<n;q++)h+='<td class="'+(M[p][q]?'on':'')+'"><button type="button" data-p="'+p+'" data-q="'+q+'" aria-label="'+nm[p]+'行 '+nm[q]+'列、いま '+M[p][q]+'">'+M[p][q]+'</button></td>';
      h+='<td>{'+nm.filter(function(x,q){return M[p][q];}).join(', ')+'}</td></tr>';}
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('button[data-p]'),function(b){b.onclick=function(){var p=+b.dataset.p,q=+b.dataset.q;M[p][q]=M[p][q]?0:1;draw();var nb=box.querySelector('button[data-p="'+p+'"][data-q="'+q+'"]');if(nb)nb.focus();};});
    var refl=true,bd=null;for(var i=0;i<n;i++)if(!M[i][i]){refl=false;bd=bd==null?i:bd;}
    var trans=true,bt=null;for(var p2=0;p2<n;p2++)for(var q2=0;q2<n;q2++)if(M[p2][q2])for(var r=0;r<n;r++)if(M[q2][r]&&!M[p2][r]){trans=false;bt=bt||[p2,q2,r];}
    var anti=true;for(var a=0;a<n;a++)for(var b2=a+1;b2<n;b2++)if(M[a].join()===M[b2].join())anti=false;
    var t='<p class="'+(refl?'g':'r')+'">規則 ① 対角線がすべて 1（自分の近傍には自分がある）: '+(refl?'合格':'失敗 — '+nm[bd]+'行 '+nm[bd]+'列が0')+'</p>';
    t+='<p class="'+(trans?'g':'r')+'">規則 ② q が p の近傍なら、q の近傍の行が p の行の中に入る: '+(trans?'合格':'失敗 — '+nm[bt[1]]+'∈O_'+nm[bt[0]]+', '+nm[bt[2]]+'∈O_'+nm[bt[1]]+'なのに '+nm[bt[2]]+'∉O_'+nm[bt[0]])+'</p>';
    t+='<p>'+(refl&&trans?'<span class="g">この表はアレクサンドロフ空間を1つ定めます。</span> '+(anti?'線がすべて異なるので点どうしが区別できます（T0）→ 順序図（半順序）として描けます。':'同じ行があります → それらの点は区別できません。順序ではなく「準順序」です。'):'<span class="r">2つのルールを守ってこそ「最小の近傍」の表になります。</span>')+'</p>';
    ou.innerHTML=t+'<p class="note">表のマスを押して 0 と 1 を切り替えてみてください。離散位相は対角線だけ 1 の表(単位行列)、密着位相はすべて 1 の表です。';}
  draw();
};

/* 6. 2×2 행렬로 점 옮기기 (작용·궤도) */
W.mat2=function(el,o){
  var PM={id:[[1,0],[0,1]],rot:[[0,-1],[1,0]],flip:[[-1,0],[0,1]],stretch:[[2,0],[0,0.5]],shear:[[1,1],[0,1]]};
  var PN={id:'そのまま（単位行列）',rot:'90°回転',flip:'左右反転',stretch:'横2倍・縦半分',shear:'横へずらす'};
  var st={m:o.preset||'rot',x:o.x!=null?o.x:2,y:o.y!=null?o.y:1,k:o.k||4};
  var c=ctrl(el);radio(c,'行列：',(o.presets||['rot','flip','stretch','shear','id']).map(function(k){return [k,PN[k]];}),st.m,function(k){st.m=k;draw();});
  var c2=ctrl(el);slider(c2,'点Pのx',-3,3,1,st.x,function(v){st.x=v;draw();return String(v);});slider(c2,'y',-3,3,1,st.y,function(v){st.y=v;draw();return String(v);});
  var c3=ctrl(el);slider(c3,'何回押そうか',1,8,1,st.k,function(v){st.k=v;draw();return v+'回';});
  var s=svg(el,420,420,'座標平面上の点Pと行列で移された点たち'),ou=out(el);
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
    ou.innerHTML='<p>行列 <b>[['+A[0].map(f).join(', ')+'], ['+A[1].map(f).join(', ')+']]</b> を点 P = ('+st.x+', '+st.y+') に掛けると:</p>'+
      '<p>新しい x = '+f(A[0][0])+'×'+st.x+' + '+f(A[0][1])+'×'+st.y+' = <b>'+f(q1[0])+'</b>, 新しい y = '+f(A[1][0])+'×'+st.x+' + '+f(A[1][1])+'×'+st.y+' = <b>'+f(q1[1])+'</b></p>'+
      '<p>打った場所たち（軌道の一部）: '+pts.map(function(q){return '('+f(q[0])+', '+f(q[1])+')';}).join(' → ')+'</p>'+
      '<p>行列式（面積が何倍になるか）= '+f(A[0][0])+'×'+f(A[1][1])+' − '+f(A[0][1])+'×'+f(A[1][0])+' = <b>'+f(det)+'</b> → '+(det!==0?'<span class="g">0ではなく、元に戻せる動きです（群の元になりうる）。</span>':'<span class="r">0なので元に戻せません。</span>')+'</p>'+
      (back>0?'<p class="g">'+back+'回押したらPに戻りました。軌道は有限個（点 '+back+'個)です。</p>':(st.x===0&&st.y===0?'<p class="a">原点 (0, 0) は、どの行列を掛けてもそのままです → すべての判子が原点を固定します(安定化群が全体)。</p>':'<p class="a">'+st.k+'回の中ではPに戻りませんでした。</p>'));}
  draw();
};

/* 7. 격자의 기본 벡터와 넓이 = |행렬식| */
W.latbasis=function(el,o){
  var PB={std:[1,0,0,1],skew:[1,0,1,1],other:[2,1,1,1],half:[2,0,0,1],flat:[1,1,2,2]};
  var PN={std:'(1,0) と (0,1)',skew:'(1,0) と (1,1)',other:'(2,1) と (1,1)',half:'(2,0) と (0,1)',flat:'(1,1) と (2,2)'};
  var v=(PB[o.preset||'std']).slice();
  var c=ctrl(el);radio(c,'基本ベクトル:',Object.keys(PB).map(function(k){return [k,PN[k]];}),o.preset||'std',function(k){v=PB[k].slice();upd();});
  var c2=ctrl(el),r=[];['uのx','uのy','vのx','vのy'].forEach(function(nm,i){r.push(slider(c2,nm,-3,3,1,v[i],function(x){v[i]=x;draw();return String(x);}));});
  function upd(){r.forEach(function(e,i){e.value=v[i];e.dispatchEvent(new Event('input'));});}
  var s=svg(el,420,420,'二つの基本ベクトルで作った格子と基本平行四辺形'),ou=out(el);
  var S=30,O=210;function X(x){return O+x*S;}function Y(y){return O-y*S;}
  function draw(){s.innerHTML='';var det=v[0]*v[3]-v[1]*v[2],hit={};
    for(var gx=-6;gx<=6;gx++)for(var gy=-6;gy<=6;gy++)E('circle',{cx:X(gx),cy:Y(gy),r:2.5,fill:'#c9d1d9'},s);
    if(det!==0)for(var m=-14;m<=14;m++)for(var n=-14;n<=14;n++){var px=m*v[0]+n*v[2],py=m*v[1]+n*v[3];if(Math.abs(px)<=6&&Math.abs(py)<=6){hit[px+','+py]=1;E('circle',{cx:X(px),cy:Y(py),r:5,fill:C.b},s);}}
    E('polygon',{points:[[0,0],[v[0],v[1]],[v[0]+v[2],v[1]+v[3]],[v[2],v[3]]].map(function(p){return X(p[0])+','+Y(p[1]);}).join(' '),fill:'rgba(163,92,0,.22)',stroke:C.a,'stroke-width':2},s);
    E('line',{x1:X(0),y1:Y(0),x2:X(v[0]),y2:Y(v[1]),stroke:C.r,'stroke-width':3},s);E('line',{x1:X(0),y1:Y(0),x2:X(v[2]),y2:Y(v[3]),stroke:C.g,'stroke-width':3},s);
    tx(s,X(v[0])+4,Y(v[1])-4,'u',{fill:C.r,'font-weight':700});tx(s,X(v[2])+4,Y(v[3])-4,'v',{fill:C.g,'font-weight':700});
    var tot=169,k=Object.keys(hit).length;
    ou.innerHTML='<p>u = ('+v[0]+', '+v[1]+'), v = ('+v[2]+', '+v[3]+') → 行列 [['+v[0]+', '+v[2]+'], ['+v[1]+', '+v[3]+']]の行列式 = '+v[0]+'×'+v[3]+' − '+v[2]+'×'+v[1]+' = <b>'+det+'</b></p>'+
      (det===0?'<p class="r">行列式が 0 — 二つのベクトルが一直線上にあるため平行四辺形がつぶれます。床を覆うタイルにはなれません。':
      '<p>オレンジのタイル（基本平行四辺形）の面積 = |行列式| = <b>'+Math.abs(det)+'</b>. 図の中の整数点 '+tot+'個のうち青い格子点 '+k+'個.</p>'+
      (Math.abs(det)===1?'<p class="g">面積 1 → すべての整数点にもれなく触れます。形は違っても (1,0)·(0,1) と <b>同じ格子</b>です。</p>':'<p class="a">面積 '+Math.abs(det)+' → 整数の点のうち、おおよそ '+Math.abs(det)+'個に1個だけ触れます。より粗い格子（部分格子）です。</p>'));}
  draw();
};

/* 계산 판정: 페이지 데이터의 duel.calc = {expr, fly, robo, fmt} */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'計算結果: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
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
  var SH={ring:{n:'輪（ドーナツの断面）',f:function(x,y){var r=Math.hypot(x-.5,y-.5);return r>=.25&&r<=.36;},t:[1,1]},
          eight:{n:'8の字（穴2つ）',f:function(x,y){var a=Math.hypot(x-.3,y-.5),b=Math.hypot(x-.7,y-.5);return (a>=.12&&a<=.2)||(b>=.12&&b<=.2);},t:[1,2]},
          two:{n:'二つの島',f:function(x,y){return Math.hypot(x-.3,y-.5)<=.15||Math.hypot(x-.72,y-.5)<=.15;},t:[2,0]}};
  var st={s:o.shape||'ring',N:o.N||8};
  var c=ctrl(el);radio(c,'形:',Object.keys(SH).map(function(k){return [k,SH[k].n];}),st.s,function(v){st.s=v;draw();});
  var c2=ctrl(el);slider(c2,'解像度（一行のピクセル数）',4,48,1,st.N,function(v){st.N=v;draw();return v+' × '+v;});
  var s=svg(el,300,300,'連続的な形とそのピクセル図'),ou=out(el);
  function draw(){var N=st.N,G=new Uint8Array(N*N),f=SH[st.s].f;for(var y=0;y<N;y++)for(var x=0;x<N;x++)G[y*N+x]=f((x+.5)/N,(y+.5)/N)?1:0;
    var obj=label(G,N,N,1,8),bg=label(G,N,N,0,4),holes=0,seen={};
    for(var i=0;i<N*N;i++){if(G[i])continue;var x=i%N,yy=(i-x)/N;if(x===0||yy===0||x===N-1||yy===N-1)seen[bg.lab[i]]=1;}
    for(var b=1;b<=bg.n;b++)if(!seen[b])holes++;
    s.innerHTML='';var cs=280/N;for(i=0;i<N*N;i++){x=i%N;yy=(i-x)/N;if(G[i])E('rect',{x:10+x*cs,y:10+yy*cs,width:cs-.6,height:cs-.6,fill:C.b},s);}
    if(st.s==='ring'){E('circle',{cx:150,cy:150,r:.25*280,fill:'none',stroke:C.a,'stroke-dasharray':'4 3'},s);E('circle',{cx:150,cy:150,r:.36*280,fill:'none',stroke:C.a,'stroke-dasharray':'4 3'},s);}
    var t=SH[st.s].t,ok=obj.n===t[0]&&holes===t[1];
    ou.innerHTML='<p>本当の形: 塊 <b>'+t[0]+'</b>個、穴 <b>'+t[1]+'</b>個</p><p>'+N+' × '+N+' ピクセル画: 塊 <b>'+obj.n+'</b>個 (斜めの隣接まで含む)、穴 <b>'+holes+'</b>個 (縦横に外側とつながっていない空きスペース)</p>'+
      '<p class="'+(ok?'g':'r')+'">'+(ok?'ピクセル図が本物の形の塊・穴の数を保ちました。':'解像度が低いため形が変わってしまいました。塊や穴の数が本物と違います。')+'</p>';}
  draw();
};

/* 2. 혈관 영상: 밝기 기준(임계값)으로 혈관을 골라내면 몇 조각? */
W.vessel=function(el,o){
  var Wd=64,Ht=40,R=rng(o.seed||7),I=new Float32Array(Wd*Ht),st={t:o.t||0.5,mode:o.mode||'cut'};
  var segs=[[2,20,30,20,2.2,.92],[30,20,60,8,1.6,.72],[30,20,60,32,1.6,.72],[18,20,26,5,1.1,.55],[44,14,52,3,.9,.47],[44,26,55,38,.9,.47],[12,20,16,36,1.0,.52]];
  for(var y=0;y<Ht;y++)for(var x=0;x<Wd;x++){var v=.18+.06*gauss(R);segs.forEach(function(g){var dx=g[2]-g[0],dy=g[3]-g[1],L=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((x-g[0])*dx+(y-g[1])*dy)/L)),d=Math.hypot(x-g[0]-u*dx,y-g[1]-u*dy);if(d<=g[4])v=Math.max(v,g[5]*(1-.15*u)+.05*gauss(R));});I[y*Wd+x]=v;}
  var c=ctrl(el);slider(c,'明るさの基準（しきい値）',0.2,0.8,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
  if(o.mode==='edge'){var c2=ctrl(el);radio(c2,'例:',[['cut','選び出した血管'],['edge','縁だけ']],'edge',function(v){st.mode=v;draw();});}
  var s=svg(el,640,400,'合成血管画像と選び出した血管の断片'),ou=out(el);
  function draw(){var G=new Uint8Array(Wd*Ht);for(var i=0;i<Wd*Ht;i++)G[i]=I[i]>=st.t?1:0;var L=label(G,Wd,Ht,1,8),cnt={};for(i=0;i<Wd*Ht;i++)if(L.lab[i])cnt[L.lab[i]]=(cnt[L.lab[i]]||0)+1;
    var big=0,bigk=0,tot=0;Object.keys(cnt).forEach(function(k){tot+=cnt[k];if(cnt[k]>big){big=cnt[k];bigk=+k;}});
    var small=Object.keys(cnt).filter(function(k){return cnt[k]<6;}).length,edge=0;s.innerHTML='';var cs=10;
    for(i=0;i<Wd*Ht;i++){var x=i%Wd,y=(i-x)/Wd,g=Math.round(255*Math.min(1,I[i]));
      var fill='rgb('+g+','+g+','+g+')';
      if(G[i]){var isBig=L.lab[i]===bigk;var bd=false;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var bx=x+d[0],by=y+d[1];if(bx<0||by<0||bx>=Wd||by>=Ht||!G[by*Wd+bx])bd=true;});
        if(bd&&isBig)edge++;
        if(st.mode==='edge')fill=bd&&isBig?'#c1302c':(isBig?'#f2d6d4':'#e9b949');else fill=isBig?'#1e55c8':'#e9b949';}
      E('rect',{x:x*cs,y:y*cs,width:cs,height:cs,fill:fill},s);}
    ou.innerHTML='<p>基準 '+st.t.toFixed(2)+' 以上の場所を血管として選びました → 断片 <b>'+L.n+'</b>個 (最も大きな断片が選んだ場所の '+(tot?Math.round(100*big/tot):0)+'%)</p>'+
      (st.mode==='edge'?'<p>最も大きい血管片の縁の位置: <b>'+edge+'</b>個 (縦横の隣接のうち一つでも血管の外なら縁 — 02章の「境界」)</p>':'')+
      '<p class="'+(L.n===1?'g':'a')+'">'+(L.n===1?'血管が一つの断片につながりました。実際の血管構造と一致します。':(small?'小さな点の断片 '+small+'個はノイズである可能性が高いです。':'')+(st.t>0.55?'基準が高く、細い血管が途切れているかもしれません。':'基準が低く、背景のノイズが混ざっているかもしれません。'))+'</p>';}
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
  var c0=ctrl(el);H('span','glabel','あらかじめ決めた形:',c0);[['full','完全な盤'],['hole','中央の穴'],['tear','縁の裂け目'],['two','二つの断片']].forEach(function(p){btn(c0,p[1],function(){preset(p[0]);});});
  var s=svg(el,330,230,'三角形メッシュ。三角形を押して除いたり入れたりする'),ou=out(el);
  function P(v){var x=v%(cols+1),y=(v-x)/(cols+1);return [20+x*S,20+y*S];}
  function draw(){var used={},edges={},F=0;s.innerHTML='';
    T.forEach(function(t,i){var pts=t.map(P);var pg=E('polygon',{points:pts.map(function(p){return p.join(',');}).join(' '),fill:on[i]?'#dbe7f6':'#fff',stroke:on[i]?'#8aa4c8':'#eef1f4','stroke-width':1,style:'cursor:pointer',tabindex:0,role:'button','aria-label':'三角形 '+(i+1)+(on[i]?' あり':' なし')},s);
      pg.addEventListener('click',function(){on[i]=!on[i];draw();});pg.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();on[i]=!on[i];draw();}});
      if(!on[i])return;F++;t.forEach(function(v){used[v]=1;});[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(function(e){var k=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);edges[k]=(edges[k]||0)+1;});});
    var V=Object.keys(used).length,Ek=Object.keys(edges),Ecount=Ek.length,bd=Ek.filter(function(k){return edges[k]===1;});
    bd.forEach(function(k){var ab=k.split('-').map(Number),p=P(ab[0]),q=P(ab[1]);E('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:C.r,'stroke-width':3},s);});
    var vid={},n=0;bd.forEach(function(k){k.split('-').forEach(function(v){if(vid[v]==null)vid[v]=n++;});});var uf=UF(n);bd.forEach(function(k){var ab=k.split('-');uf.union(vid[ab[0]],vid[ab[1]]);});
    var loops={};Object.keys(vid).forEach(function(v){loops[uf.find(vid[v])]=1;});var nl=Object.keys(loops).length;
    var tuf=UF(T.length),eo={};T.forEach(function(t,i){if(!on[i])return;[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(function(e){var k=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);if(eo[k]!=null)tuf.union(eo[k],i);else eo[k]=i;});});
    var pcs={};T.forEach(function(t,i){if(on[i])pcs[tuf.find(i)]=1;});var np=Object.keys(pcs).length,chi=V-Ecount+F,holes=np-chi;
    ou.innerHTML='<p>頂点 V = <b>'+V+'</b>, 辺 E = <b>'+Ecount+'</b>, 面 F = <b>'+F+'</b> → V − E + F = <b>'+chi+'</b></p>'+
      '<p>赤い線 = 三角形1つにだけ付いている辺（縁・破れた箇所）: <b>'+bd.length+'</b>個、赤い輪 <b>'+nl+'</b>個</p>'+
      '<p>断片 <b>'+np+'</b>個、穴 <b>'+holes+'</b>個 (平らな板では V − E + F = 断片の数 − 穴の数)</p>'+
      '<p class="'+(holes===0&&np===1?'g':'a')+'">'+(holes===0&&np===1?'穴のない一枚の板です。縁を裂いても（角が削れても）穴の数はそのままです。':'穴や離れた断片があります。3Dプリンターで出力する前に直すべき所です。')+'</p>';}
  preset(o.preset||'full');
  function closed(el,o){var st={n:6,m:4,k:'torus'};
    var SOL={tetra:['正四面体',4,6,4],octa:['正八面体',6,12,8],cube:['立方体（三角形に分割）',8,18,12],torus:['ドーナツ (n × m 格子)',0,0,0],double:['取っ手が2つあるドーナツ',10,24,12]};
    var c=ctrl(el);radio(c,'閉じた形:',Object.keys(SOL).map(function(k){return [k,SOL[k][0]];}),st.k,function(v){st.k=v;draw2();});
    var c2=ctrl(el);slider(c2,'ドーナツ格子 n',3,12,1,st.n,function(v){st.n=v;draw2();return String(v);});slider(c2,'m',3,10,1,st.m,function(v){st.m=v;draw2();return String(v);});
    var s2=svg(el,420,150,'V, E, F バー'),ou2=out(el);
    function draw2(){var q=SOL[st.k],V=q[1],Ed=q[2],F=q[3];if(st.k==='torus'){V=st.n*st.m;Ed=3*st.n*st.m;F=2*st.n*st.m;}
      var chi=V-Ed+F,g=(2-chi)/2;s2.innerHTML='';var mx=Math.max(V,Ed,F);[['V 頂点',V,C.b],['E 辺',Ed,C.a],['F 三角形',F,C.g]].forEach(function(b,i){var w=300*b[1]/mx;E('rect',{x:100,y:15+i*42,width:w,height:28,fill:b[2]},s2);tx(s2,10,34+i*42,b[0]);tx(s2,106+w,34+i*42,String(b[1]),{'font-weight':700});});
      ou2.innerHTML='<p>V − E + F = '+V+' − '+Ed+' + '+F+' = <b>'+chi+'</b> → 取っ手（穴）の数 g = (2 − '+chi+') ÷ 2 = <b>'+g+'</b></p>'+
        '<p class="note">閉じた曲面では、三角形をどれだけ細かく分けても V − E + F は同じです(ドーナツは n, m を変えてもいつも 0)。だからコンピューターは「穴がいくつある物体か」を数字ひとつで判定できます。</p>';}
    draw2();}
};

/* 4. 센서망: 통신 연결(덩어리)과 음영 지역(빈 곳) */
W.sensor=function(el,o){
  var R=rng(o.seed||21),Wd=320,Ht=220,P=[],st={r:o.r||26,mode:o.mode||'net'};for(var i=0;i<(o.n||16);i++)P.push([18+R()*(Wd-36),18+R()*(Ht-36)]);
  var c=ctrl(el);slider(c,'センサーの半径',8,60,1,st.r,function(v){st.r=v;draw();return v+'m';});
  var c2=ctrl(el);btn(c2,'囲まれた影の真ん中にセンサーをもう一つ',function(){var h=holes();if(h.best){P.push(h.best);draw();}});btn(c2,'最初の配置へ',function(){P=P.slice(0,o.n||16);draw();});
  var s=svg(el,Wd,Ht,'センサー配置・通信接続・死角エリア'),ou=out(el);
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
    ou.innerHTML='<p>センサー <b>'+P.length+'</b>個、通信線 <b>'+ne+'</b>個 (二つの円が重なれば連結) → 通信のかたまり <b>'+nc+'</b>個 '+(nc===1?'<span class="g">— すべてつながっています</span>':'<span class="r">— 切れ切れの集まりがあります</span>')+'</p>'+
      '<p>影の領域（ピンク）: 内側に閉じ込められた穴 <b>'+h.inner+'</b>か所、端の空きスペース <b>'+h.edge+'</b>か所、空いた面積は約 <b>'+Math.round(100*h.area)+'%</b></p>'+
      '<p class="note">'+(st.mode==='net'?'通信の塊は第06章の「連結」をグラフで数えたものです。':'内側に閉じ込められた死角は「センサー網の中の穴」です。半径を大きくするかセンサーを追加すれば穴が埋まります。')+'</p>';}
  draw();
};

/* 5. 점 구름 지속성: 원 위 점들 + 잡음, 반경 ε를 키울 때 덩어리(β₀)와 구멍(β₁) */
W.barcode=function(el,o){
  var n=o.n||18,st={noise:o.noise!=null?o.noise:0.12,eps:o.eps||0.6,seed:o.seed||5},X=[];
  function gen(){var R=rng(st.seed);X=[];for(var i=0;i<n;i++){var t=2*Math.PI*i/n+0.15*gauss(R);X.push([Math.cos(t)+st.noise*gauss(R),Math.sin(t)+st.noise*gauss(R)]);}}
  var c=ctrl(el);slider(c,'ノイズの大きさ',0,0.5,0.01,st.noise,function(v){st.noise=v;gen();pre();draw();return v.toFixed(2);});
  var c2=ctrl(el);slider(c2,'連結距離 ε',0,2,0.02,st.eps,function(v){st.eps=v;draw();return v.toFixed(2);});
  var s=svg(el,640,300,'点の雲と連結線、そしてバー（バーコード）'),ou=out(el);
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
    var bx=320,bw=300,scx=function(e){return bx+bw*e/2;};tx(s,bx,18,'塊のバー (H₀)',{fill:C.b,'font-size':12});
    var bars=h0.slice().sort(function(a,b){return b-a;}).slice(0,10);bars.forEach(function(d,i){E('line',{x1:scx(0),y1:30+i*8,x2:scx(Math.min(2,d)),y2:30+i*8,stroke:C.b,'stroke-width':4},s);});
    E('line',{x1:scx(0),y1:22,x2:scx(2),y2:22,stroke:C.b,'stroke-width':4,'stroke-dasharray':'2 2'},s);
    tx(s,bx,130,'穴のバー (H₁) — 穴の数が保たれた区間',{fill:C.r,'font-size':12});var mx=0;prof.forEach(function(p){mx=Math.max(mx,p[1]);});
    for(var k=1;k<=Math.min(mx,6);k++){var st0=null,en=null;prof.forEach(function(p){if(p[1]>=k){if(st0==null)st0=p[0];en=p[0];}});if(st0!=null)E('line',{x1:scx(st0),y1:140+k*12,x2:scx(en+0.04),y2:140+k*12,stroke:C.r,'stroke-width':5},s);}
    E('line',{x1:scx(st.eps),y1:10,x2:scx(st.eps),y2:230,stroke:C.k,'stroke-dasharray':'4 3'},s);tx(s,scx(st.eps)+4,240,'ε = '+st.eps.toFixed(2),{'font-size':11});
    [0,0.5,1,1.5,2].forEach(function(v){tx(s,scx(v)-6,262,String(v),{'font-size':10,fill:C.mu});});
    var longest=0,a0=null;for(k=1;k<=1;k++){var s0=null,e0=null;prof.forEach(function(p){if(p[1]>=1){if(s0==null)s0=p[0];e0=p[0];}});if(s0!=null)longest=e0+0.04-s0;}
    ou.innerHTML='<p>ε = '+st.eps.toFixed(2)+'における塊 β₀ = <b>'+B.b0+'</b>, 穴 β₁ = <b>'+B.b1+'</b>（連結線 '+B.ed.length+'個)</p>'+
      '<p>穴のバーの長さ（最長のもの）≈ <b>'+longest.toFixed(2)+'</b> — '+(longest>0.5?'<span class="g">長く持続する穴 = 本物の輪の形です。</span>':'<span class="a">短く現れてすぐ消える穴 = ノイズの可能性が高いです。</span>')+'</p>'+
      '<p class="note">棒(バーコード)は ε を 0 から 2 まで増やしながら「いつ生まれて、いつ消えたか」を描いたものです。このページは点 '+n+'個のヴィートリス–リップス複体で穴の数を直接数えました。</p>';}
  gen();pre();draw();
};

/* 6. 물 빠지기(이산 모스 생각): 땅 높이 줄에서 물 높이를 올리며 웅덩이 생김·합쳐짐 */
W.water=function(el,o){
  var h=o.h||[6,3,5,8,2,4,7,9,5,1,3,6,8,4,6,10,7,3,5,8],n=h.length,st={lv:o.lv||4.5};
  var c=ctrl(el);slider(c,'水の高さ',0.5,10.5,0.5,st.lv,function(v){st.lv=v;draw();return v.toFixed(1);});
  var s=svg(el,640,260,'陸の高さのバーと水、そして水たまりのバー'),ou=out(el);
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
    var bx=330;tx(s,bx,16,'窪みのバー：生まれた高さ → 隣の窪みと合わさった高さ',{'font-size':12,fill:C.b});
    pairs.slice().sort(function(a,b){return a[0]-b[0];}).forEach(function(p,k){var x0=bx+p[0]*28,x1=bx+Math.min(10.5,p[1])*28;E('line',{x1:x0,y1:32+k*14,x2:x1,y2:32+k*14,stroke:p[1]===Infinity?C.k:C.b,'stroke-width':6},s);tx(s,x1+4,36+k*14,p[1]===Infinity?'最後まで':(p[1]-p[0])+'',{'font-size':10,fill:C.mu});});
    E('line',{x1:bx+st.lv*28,y1:24,x2:bx+st.lv*28,y2:200,stroke:C.k,'stroke-dasharray':'3 3'},s);
    ou.innerHTML='<p>水位 '+st.lv.toFixed(1)+'における窪み <b>'+pools+'</b>個</p><p>土地 '+n+'位置のうち「重要な位置」は谷底 '+mins+'所（水たまりができる）＋山頂 '+maxs+'所（水たまりが合流する）だけです。残りの場所は水たまりの数を変えません。</p>'+
      '<p class="note">離散モース理論はまさにこの考え方です。形を変えない位置はペアにして消し、重要な位置だけを残して計算を大きく減らします。棒が長いほど長く持ちこたえた深いくぼみ(本当の特徴)、短いほど浅いノイズです。</p>';}
  draw();
};
})();

