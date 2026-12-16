
(function(){
  'use strict';
  var NS='http://www.w3.org/2000/svg';
  var svg=document.getElementById('m');
  var INK='#2b1b0e', FADE='#6b5331', RED='#7e1f14', GREEN='#79875c',
      PALE='#efe3c6', SEA='#647c72', SILT='#b9a274',
      STONE='#cfc5a8', DARK='#38240f', CLAY='#cbb58f', MUD='#b3a077',
      MOSS='#87875a', WET='#4f4838', IRON='#4a4a48';

  function E(tag,a,p){
    var n=document.createElementNS(NS,tag),k;
    for(k in a){ if(a[k]!==null&&a[k]!==undefined&&a[k]!==''){ n.setAttribute(k,a[k]); } }
    (p||svg).appendChild(n); return n;
  }
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
  var rnd=mulberry32(8150791);
  function rr(a,b){return a+(b-a)*rnd();}
  function jit(pts,amp,seg){
    seg=seg||10;var out=[],i,s;
    for(i=0;i<pts.length-1;i++){
      var x1=pts[i][0],y1=pts[i][1],x2=pts[i+1][0],y2=pts[i+1][1];
      var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1;
      var nx=-dy/len,ny=dx/len,n=Math.max(1,Math.round(len/seg));
      for(s=0;s<n;s++){var t=s/n,o=(rnd()-0.5)*2*amp;out.push([x1+dx*t+nx*o,y1+dy*t+ny*o]);}
    }
    out.push(pts[pts.length-1]);return out;
  }
  function D(pts,close){
    var s='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1),i;
    for(i=1;i<pts.length;i++){s+=' L'+pts[i][0].toFixed(1)+' '+pts[i][1].toFixed(1);}
    return close?s+' Z':s;
  }
  function P(pts,close,a,p){var o={d:D(pts,close)},k;for(k in a)o[k]=a[k];return E('path',o,p);}
  function LN(x1,y1,x2,y2,a,p){var o={x1:x1,y1:y1,x2:x2,y2:y2},k;for(k in a)o[k]=a[k];return E('line',o,p);}
  function C(cx,cy,r,a,p){var o={cx:cx,cy:cy,r:r},k;for(k in a)o[k]=a[k];return E('circle',o,p);}
  function EL(cx,cy,rx,ry,a,p){var o={cx:cx,cy:cy,rx:rx,ry:ry},k;for(k in a)o[k]=a[k];return E('ellipse',o,p);}
  function R(x,y,w,h,a,p){var o={x:x,y:y,width:w,height:h},k;for(k in a)o[k]=a[k];return E('rect',o,p);}
  function parallel(pts,off){
    var out=[],i,p0,p1,dx,dy,le;
    for(i=0;i<pts.length;i++){
      p0=pts[Math.max(0,i-1)];p1=pts[Math.min(pts.length-1,i+1)];
      dx=p1[0]-p0[0];dy=p1[1]-p0[1];le=Math.sqrt(dx*dx+dy*dy)||1;
      out.push([pts[i][0]-dy/le*off,pts[i][1]+dx/le*off]);
    }
    return out;
  }
  function yAt(pts,x){
    var i;
    for(i=1;i<pts.length;i++){
      if(pts[i][0]>=x){
        var a=pts[i-1],b=pts[i],t=(x-a[0])/((b[0]-a[0])||1);
        return a[1]+(b[1]-a[1])*t;
      }
    }
    return pts[pts.length-1][1];
  }
  var i,j,x,y;

  /* ---------- ground and washes ---------- */
  var defs=E('defs',{});
  E('image',{x:0,y:0,width:2400,height:1600,href:'../../design/textures/parchment.jpg',
    preserveAspectRatio:'xMidYMid slice',opacity:0.55});
  var gWash=E('g',{}), gTerr=E('g',{}), gWater=E('g',{}),
      gStruct=E('g',{}), gFrame=E('g',{}), gText=E('g',{});

  var waterG=E('linearGradient',{id:'watG',x1:'0',y1:'0',x2:'0',y2:'1'},defs);
  E('stop',{offset:'0','stop-color':'#94aa9e'},waterG);
  E('stop',{offset:'1','stop-color':'#6e867b'},waterG);

  /* foxing, damp and folds */
  for(i=0;i<56;i++){
    E('ellipse',{cx:rr(46,2352),cy:rr(40,1562),rx:rr(10,88),ry:rr(6,44),
      fill:'#8a612f',opacity:rr(0.010,0.040),
      transform:'rotate('+rr(0,180).toFixed(1)+' '+rr(90,2300).toFixed(1)+' '+rr(80,1500).toFixed(1)+')'},gWash);
  }
  for(i=0;i<8;i++){
    E('ellipse',{cx:rr(100,2290),cy:rr(80,1520),rx:rr(50,150),ry:rr(26,84),
      fill:'#7c5c31',opacity:rr(0.010,0.024)},gWash);
  }
  [640,1200,1760].forEach(function(fx){
    LN(fx,54,fx+2,1548,{stroke:'#7a5a30','stroke-width':1,opacity:0.05},gWash);
  });
  LN(54,822,2346,826,{stroke:'#7a5a30','stroke-width':1,opacity:0.04},gWash);
  E('ellipse',{cx:700,cy:760,rx:520,ry:250,fill:'#7e6a41',opacity:0.022},gWash);
  E('ellipse',{cx:1980,cy:520,rx:300,ry:190,fill:'#8a612f',opacity:0.020},gWash);
  C(2226,140,64,{fill:'none',stroke:'#7c5a30','stroke-width':1.2,opacity:0.06},gWash);
  P(jit([[70,1330],[420,1300],[820,1342],[1240,1306],[1700,1340],[2040,1308],[2330,1338]],5,40),false,
    {fill:'none',stroke:'#7a5a30','stroke-width':26,opacity:0.020},gWash);

  /* panel grounds */
  R(96,246,1400,930,{fill:PALE,opacity:0.945},gTerr);
  R(1524,246,788,438,{fill:PALE,opacity:0.955},gTerr);
  R(1524,712,788,420,{fill:PALE,opacity:0.955},gTerr);
  R(1524,1160,788,310,{fill:PALE,opacity:0.950},gTerr);
  R(96,1204,1400,266,{fill:PALE,opacity:0.950},gTerr);

  var clips=E('defs',{});
  var cp=E('clipPath',{id:'clipA'},clips);
  R(118,268,1356,886,{},cp);
  var gA=E('g',{'clip-path':'url(#clipA)'},gTerr);

  /* =====================================================================
     PANEL A — the row above the road, the road above the water
     ===================================================================== */
  P([[110,262],[1480,262],[1480,1162],[110,1162]],true,{fill:'#dcca9f',opacity:0.24},gA);
  for(i=0;i<76;i++){
    EL(rr(130,1470),rr(280,1010),rr(8,44),rr(4,17),{fill:'#bda578',opacity:rr(0.05,0.14),
      transform:'rotate('+rr(-20,20).toFixed(1)+' '+rr(150,1450).toFixed(1)+' '+rr(300,1000).toFixed(1)+')'},gA);
  }
  for(i=0;i<30;i++){
    var cx0=rr(140,1440), cy0=rr(300,960);
    P([[cx0,cy0],[cx0+rr(6,20),cy0+rr(-3,3)],[cx0+rr(12,34),cy0+rr(-5,5)]],false,
      {fill:'none',stroke:'#8a7a54','stroke-width':0.7,opacity:rr(0.12,0.28)},gA);
  }
  for(i=0;i<40;i++){
    EL(rr(130,1460),rr(300,1000),rr(2.4,6),rr(1.4,3),{fill:'#b6a883',opacity:rr(0.2,0.45),
      stroke:'#7a6b45','stroke-width':0.5},gA);
  }

  /* the wet hollow and the low ground, left of the ford */
  (function(){
    var g=E('g',{},gA);
    EL(214,952,96,26,{fill:'#a9b0a0',opacity:0.30},g);
    EL(214,952,72,16,{fill:'#bcc2ae',opacity:0.26},g);
    for(i=0;i<16;i++){
      var wx=rr(130,320), wy=rr(930,976);
      E('path',{d:'M'+wx.toFixed(1)+' '+wy.toFixed(1)+' q'+rr(-5,5).toFixed(1)+' -'+rr(9,16).toFixed(1)+' '+rr(-7,6).toFixed(1)+' -'+rr(18,26).toFixed(1),
        fill:'none',stroke:'#7d7448','stroke-width':1,opacity:rr(0.3,0.55)},g);
    }
    for(i=0;i<10;i++){
      EL(rr(140,330),rr(930,984),rr(3,7),rr(1.6,3),{fill:'#b6a883',opacity:0.4},g);
    }
  })();

  /* ---- water: the Ilm ---- */
  var nbCtl=[[118,1012],[200,1022],[286,1008],[372,1018],[452,1008],[540,1022],[622,1012],
             [702,1024],[790,1014],[872,1020],[952,1010],[1032,1022],[1112,1010],[1192,1020],
             [1272,1008],[1352,1020],[1440,1010],[1474,1016]];
  var sbCtl=[[118,1112],[206,1102],[298,1116],[388,1104],[470,1118],[560,1108],[650,1120],
             [740,1110],[830,1118],[920,1108],[1010,1118],[1100,1110],[1190,1120],[1280,1108],
             [1370,1118],[1440,1110],[1474,1116]];
  var nb=jit(nbCtl,3.4,16), sb=jit(sbCtl,3.4,16);
  (function(){
    var gW=E('g',{},gWater);
    var poly=nb.concat(sb.slice().reverse());
    P(poly,true,{fill:'url(#watG)',opacity:0.62},gW);
    for(i=0;i<30;i++){
      var sx=rr(130,1460), ny=yAt(nb,sx), sy2=yAt(sb,sx);
      EL(sx,ny+rr(6,20),rr(12,44),rr(3,7),{fill:SILT,opacity:rr(0.15,0.30)},gW);
      EL(sx,sy2-rr(6,20),rr(10,38),rr(2.6,6),{fill:SILT,opacity:rr(0.13,0.27)},gW);
    }
    for(i=0;i<190;i++){
      var rx=rr(126,1466), ry=yAt(nb,rx), by=yAt(sb,rx);
      var yy=rr(ry+10,by-10);
      P([[rx,yy],[rx+rr(8,22),yy+rr(-1.2,1.2)]],false,
        {fill:'none',stroke:'#4f665c','stroke-width':rr(0.7,1.2),opacity:rr(0.15,0.33)},gW);
    }
    P(nb,false,{fill:'none',stroke:'#54675e','stroke-width':2.2,opacity:0.8},gW);
    P(sb,false,{fill:'none',stroke:'#54675e','stroke-width':2.2,opacity:0.8},gW);
    for(i=0;i<nb.length;i+=2){
      LN(nb[i][0],nb[i][1],nb[i][0]+rr(-3,3),nb[i][1]-rr(4,9),
        {stroke:'#54675e','stroke-width':0.9,opacity:0.4},gW);
    }
    for(i=0;i<sb.length;i+=2){
      LN(sb[i][0],sb[i][1],sb[i][0]+rr(-3,3),sb[i][1]+rr(4,9),
        {stroke:'#54675e','stroke-width':0.9,opacity:0.4},gW);
    }
    for(i=0;i<24;i++){
      var tx2=rr(140,1440), ty2=yAt(sb,tx2)+rr(6,26);
      E('path',{d:'M'+tx2.toFixed(1)+' '+ty2.toFixed(1)+' q'+rr(-4,4).toFixed(1)+' -'+rr(8,15).toFixed(1)+' '+rr(-6,5).toFixed(1)+' -'+rr(16,24).toFixed(1),
        fill:'none',stroke:MOSS,'stroke-width':0.9,opacity:rr(0.28,0.52)},gW);
    }
    /* the shore the water left, pale and wet */
    P(jit([[118,1022],[300,1038],[500,1034],[700,1042],[900,1034],[1100,1042],[1300,1034],[1474,1042]],2,40),false,
      {fill:'none',stroke:'#dde4d8','stroke-width':5,opacity:0.24},gW);
  })();

  /* a low bank and a hedge along the upper ground, and a few withies standing */
  (function(){
    var g=E('g',{},gA);
    var hedge=[[118,352],[240,344],[372,352],[500,342],[632,350],[760,340],[884,348],[1004,338]];
    P(jit(hedge,2,26),false,{fill:'none',stroke:'#6f6b45','stroke-width':5,opacity:0.22},g);
    P(jit(hedge,2,26),false,{fill:'none',stroke:'#5b523c','stroke-width':1,opacity:0.4},g);
    for(i=0;i<46;i++){
      var hx2=rr(122,1000), hy2=yAt(hedge,hx2);
      E('path',{d:'M'+hx2.toFixed(1)+' '+(hy2+2).toFixed(1)+' l'+rr(-3,3).toFixed(1)+' -'+rr(5,11).toFixed(1),
        fill:'none',stroke:'#7d7448','stroke-width':0.9,opacity:rr(0.25,0.45)},g);
    }
  })();

  /* three stunted withies standing in the wet ground */
  (function(){
    var g=E('g',{},gA);
    [[520,470],[718,470],[252,606]].forEach(function(t){
      LN(t[0],t[1]+34,t[0],t[1]+10,{stroke:'#5d4b2c','stroke-width':2.2,opacity:0.6},g);
      for(i=0;i<5;i++){
        var ang=-50+i*25, dx2=Math.sin(ang*Math.PI/180)*20, dy2=-Math.cos(ang*Math.PI/180)*18;
        LN(t[0],t[1]+10,t[0]+dx2,t[1]+10+dy2,{stroke:'#7d7448','stroke-width':1.1,opacity:0.5},g);
        LN(t[0]+dx2*0.7,t[1]+10+dy2*0.7,t[0]+dx2*1.15,t[1]+10+dy2*1.15+6,{stroke:'#7d7448','stroke-width':0.8,opacity:0.35},g);
      }
      EL(t[0],t[1]+36,10,3,{fill:'#8d7a4c',opacity:0.18},g);
    });
  })();

  /* shallow standing water in the ground above the row */
  (function(){
    var g=E('g',{},gA);
    EL(636,520,60,14,{fill:'#a9b0a0',opacity:0.26,stroke:'#6f7a68','stroke-width':0.8},g);
    EL(636,520,42,8,{fill:'#bcc2ae',opacity:0.22},g);
    EL(286,586,44,11,{fill:'#a9b0a0',opacity:0.24,stroke:'#6f7a68','stroke-width':0.8},g);
    EL(286,586,28,6,{fill:'#bcc2ae',opacity:0.2},g);
    for(i=0;i<14;i++){
      var wx=rr(140,760), wy=rr(520,640);
      if(wx>430&&wx<760&&wy>560){continue;}
      E('path',{d:'M'+wx.toFixed(1)+' '+wy.toFixed(1)+' q'+rr(-4,4).toFixed(1)+' -'+rr(8,14).toFixed(1)+' '+rr(-6,5).toFixed(1)+' -'+rr(16,22).toFixed(1),
        fill:'none',stroke:'#7d7448','stroke-width':0.9,opacity:rr(0.2,0.4)},g);
    }
  })();

  /* ---- the road and its verge ---- */
  var road=[[1474,904],[1380,924],[1280,940],[1180,952],[1090,962],[1000,966],[920,962],
            [840,956],[760,946],[680,932],[600,916],[520,900],[430,884],[340,872],
            [318,904],[308,940],[304,976],[306,1008],[312,1026]];
  var roadD=jit(road,1.4,24);
  P(roadD,false,{fill:'none',stroke:'#d8c39a','stroke-width':46,opacity:0.58,'stroke-linecap':'round'},gA);
  P(roadD,false,{fill:'none',stroke:'#c6ad7f','stroke-width':38,opacity:0.24,'stroke-linecap':'round'},gA);
  P(parallel(roadD,-9),false,{fill:'none',stroke:INK,'stroke-width':2,'stroke-dasharray':'11 8',opacity:0.46},gA);
  P(parallel(roadD,9),false,{fill:'none',stroke:INK,'stroke-width':2,'stroke-dasharray':'11 8',opacity:0.46},gA);
  P(roadD,false,{fill:'none',stroke:'#8d7a4c','stroke-width':0.9,opacity:0.3},gA);
  /* the ditch on the water side of the road */
  P(parallel(roadD,30),false,{fill:'none',stroke:'#6f6244','stroke-width':1.1,opacity:0.35},gA);

  /* the trodden verge between the doors and the road */
  for(i=0;i<26;i++){
    var vx=rr(420,1230), vy=rr(820,900);
    EL(vx,vy,rr(4,14),rr(1.6,4),{fill:'#baa87e',opacity:rr(0.12,0.3)},gA);
  }

  /* the dry back wall behind the row, with its gaps and its gate */
  (function(){
    var g=E('g',{},gA);
    var wall=[[446,672],[560,660],[676,650],[792,644],[908,648],[1024,656],[1136,666],[1246,678],[1342,690]];
    P(jit(wall,1.6,18),false,{fill:'none',stroke:'#6f6244','stroke-width':9,opacity:0.28},g);
    P(jit(wall,1.6,18),false,{fill:'none',stroke:'#5b523c','stroke-width':1.2,opacity:0.55},g);
    var wall2=parallel(wall,-7);
    P(jit(wall2,1.6,18),false,{fill:'none',stroke:'#5b523c','stroke-width':1,opacity:0.4},g);
    for(i=0;i<wall.length-1;i++){
      for(j=0;j<6;j++){
        var t=j/6, bx=wall[i][0]+(wall[i+1][0]-wall[i][0])*t;
        var by=wall[i][1]+(wall[i+1][1]-wall[i][1])*t;
        EL(bx,by+rr(-2,2),rr(5,7),rr(2.4,3.8),{fill:'#c9bb99',stroke:'#7a6b45','stroke-width':0.7,opacity:0.85},g);
        EL(bx+4,by-6+rr(-2,2),rr(4,6),rr(2,3),{fill:'#c1b28d',stroke:'#7a6b45','stroke-width':0.6,opacity:0.7},g);
      }
    }
    /* the row's one gate to the backs, standing open */
    LN(760,644,760,674,{stroke:'#5d4b2c','stroke-width':2.6,opacity:0.7},g);
    LN(760,646,786,630,{stroke:'#5d4b2c','stroke-width':2.1,opacity:0.6},g);
    /* a midden behind the wall */
    EL(566,618,26,10,{fill:'#a99b76',opacity:0.45,stroke:'#7a6b45','stroke-width':0.7},g);
    for(i=0;i<7;i++){
      EL(566+rr(-18,18),618+rr(-5,5),rr(3,6),rr(1.6,3),{fill:'#b6a883',opacity:0.4},g);
    }
    /* withies beyond the wall */
    for(i=0;i<10;i++){
      var wx=rr(430,740), wy=rr(584,636);
      E('path',{d:'M'+wx.toFixed(1)+' '+wy.toFixed(1)+' q'+rr(-5,5).toFixed(1)+' -'+rr(10,18).toFixed(1)+' '+rr(-7,6).toFixed(1)+' -'+rr(20,28).toFixed(1),
        fill:'none',stroke:'#7d7448','stroke-width':1,opacity:rr(0.28,0.5)},g);
    }
  })();

  /* ---- the row: a house for every door, a name for none ---- */
  var houses=[[470,700,128,78],[620,690,126,78],[770,684,130,80],[924,688,124,78],
              [1070,696,122,76],[1212,706,120,76]];
  (function(){
    var g=E('g',{},gA);
    houses.forEach(function(h,hi){
      var hx=h[0],hy=h[1],hw=h[2],hh=h[3];
      var fp=[[hx+rr(-2,2),hy+rr(-2,2)],[hx+hw+rr(-2,2),hy+rr(-2,2)],
              [hx+hw+rr(-2,2),hy+hh+rr(-2,2)],[hx+rr(-2,2),hy+hh+rr(-2,2)]];
      P(fp,true,{fill:'#d3c6a6',stroke:INK,'stroke-width':1.7,opacity:0.93},g);
      P([[hx+7,hy+7],[hx+hw-7,hy+7],[hx+hw-7,hy+hh-7],[hx+7,hy+hh-7]],true,
        {fill:'none',stroke:'#7a6b45','stroke-width':0.8,opacity:0.55},g);
      P([[hx+4,hy+4],[hx+hw-4,hy+4],[hx+hw-4,hy+hh*0.46],[hx+4,hy+hh*0.46]],true,
        {fill:'#cfc3a2',opacity:0.55},g);
      P([[hx+4,hy+hh*0.46],[hx+hw-4,hy+hh*0.46],[hx+hw-4,hy+hh-4],[hx+4,hy+hh-4]],true,
        {fill:'#bfb08c',opacity:0.45},g);
      for(j=1;j<4;j++){
        LN(hx+5,hy+hh*0.46+j*10,hx+hw-5,hy+hh*0.46+j*10,
          {stroke:'#7a6b45','stroke-width':0.6,opacity:0.3},g);
      }
      /* the ridge along the house, and two pale rafters */
      LN(hx+9,hy+hh*0.46,hx+hw-9,hy+hh*0.46,{stroke:'#7a6b45','stroke-width':0.9,'stroke-dasharray':'4 5',opacity:0.4},g);
      LN(hx+9,hy+8,hx+hw-9,hy+hh-8,{stroke:'#7a6b45','stroke-width':0.5,opacity:0.2},g);
      LN(hx+9,hy+hh-8,hx+hw-9,hy+8,{stroke:'#7a6b45','stroke-width':0.5,opacity:0.2},g);
      /* a cold chimney, no smoke */
      R(hx+hw-20,hy+8,11,10,{fill:'#c2b18c',stroke:INK,'stroke-width':0.9,opacity:0.9},g);
      LN(hx+hw-18,hy+11,hx+hw-11,hy+11,{stroke:INK,'stroke-width':0.6,opacity:0.35},g);
      /* the door on the road side, dark, its leaf swung out */
      var dx=hx+hw*0.4;
      R(dx,hy+hh-6,hh*0.42,7,{fill:DARK,opacity:0.84},g);
      P([[dx,hy+hh+1],[dx-9,hy+hh+17],[dx+hh*0.42-11,hy+hh+17]],false,
        {fill:'none',stroke:INK,'stroke-width':1.3,opacity:0.7},g);
      /* the step stone, worn hollow in the middle */
      EL(dx+hh*0.21,hy+hh+22,12,4.4,{fill:'#cdc3a6',stroke:'#5b523c','stroke-width':0.9,opacity:0.9},g);
      EL(dx+hh*0.21,hy+hh+22,6,2,{fill:'#b3a077',opacity:0.5},g);
      /* a narrow window beside the door */
      R(dx+hh*0.42+8,hy+hh-5,8,3.4,{fill:DARK,opacity:0.55},g);
      /* the trod down to the road */
      var ry=yAt(road,dx);
      P(jit([[dx+hh*0.21,hy+hh+26],[dx-6,(hy+hh+26+ry)/2],[dx-24,ry-4]],1.1,14),false,
        {fill:'none',stroke:'#8d7a4c','stroke-width':1,'stroke-dasharray':'2 6',opacity:0.4},g);
    });
  })();

  /* the flags and dry wall of the Clay Yard, up the road at the right */
  (function(){
    var g=E('g',{},gA);
    for(i=0;i<6;i++){
      for(j=0;j<4;j++){
        R(1250+i*38+rr(-1,1),796+j*24+rr(-1,1),35,20,{fill:'#cfc5a8',stroke:'#8a7a54','stroke-width':0.8,opacity:0.45},g);
      }
    }
    for(i=0;i<18;i++){
      EL(1256+i*12,890+rr(-2,2),5,3.4,{fill:'#c1b28d',stroke:'#7a6b45','stroke-width':0.8,opacity:0.7},g);
    }
    P([[1246,782],[1246,896]],false,{fill:'none',stroke:'#5b523c','stroke-width':1.1,opacity:0.5},g);
  })();

  /* the barley field above the road, at the east */
  (function(){
    var g=E('g',{opacity:0.7},gA);
    for(i=0;i<15;i++){
      var fy=330+i*22, x0=1040+rr(-6,8), x1=1428+rr(-8,6);
      P(jit([[x0,fy],[x0+110,fy+rr(-2,2)],[x1,fy+rr(-3,3)]],1.2,28),false,
        {fill:'none',stroke:'#8d7a4c','stroke-width':1,opacity:0.3},g);
    }
    P(jit([[1030,318],[1034,470],[1040,620],[1050,690]],2,28),false,
      {fill:'none',stroke:'#7a6b45','stroke-width':1.1,'stroke-dasharray':'1 6',opacity:0.4},g);
  })();

  /* a fallen wall, and a cart with its shafts down, on the low ground */
  (function(){
    var g=E('g',{},gA);
    for(i=0;i<26;i++){
      var sx=rr(152,272), sy=rr(886,924);
      EL(sx,sy,rr(3,6),rr(2,3.4),{fill:'#c1b28d',stroke:'#7a6b45','stroke-width':0.6,opacity:0.6},g);
    }
    LN(186,878,226,864,{stroke:'#5d4b2c','stroke-width':2,opacity:0.6},g);
    R(226,842,42,24,{fill:'none',stroke:'#5d4b2c','stroke-width':1.3,opacity:0.65},g);
    LN(226,866,204,884,{stroke:'#5d4b2c','stroke-width':1.5,opacity:0.6},g);
    LN(204,884,182,898,{stroke:'#5d4b2c','stroke-width':1.2,opacity:0.5},g);
  })();

  /* a tipped barrow and a hurdle leaning at a door */
  (function(){
    var g=E('g',{},gA);
    LN(1138,806,1138,790,{stroke:'#5d4b2c','stroke-width':1.8,opacity:0.7},g);
    LN(1158,806,1158,790,{stroke:'#5d4b2c','stroke-width':1.8,opacity:0.65},g);
    P([[1138,790],[1158,790],[1164,778],[1134,778]],true,{fill:'#c9bb99',stroke:'#5d4b2c','stroke-width':1.1,opacity:0.8},g);
    for(i=0;i<6;i++){
      LN(700+i*4,824-i*2,696+i*4,782-i*2,{stroke:'#6f6244','stroke-width':1.1,opacity:0.6},g);
    }
    LN(696,798,724,792,{stroke:'#5d4b2c','stroke-width':1.4,opacity:0.6},g);
    LN(694,826,724,820,{stroke:'#5d4b2c','stroke-width':1.4,opacity:0.6},g);
  })();

  /* the ford: bar of stones, the bare tongue, the far track */
  (function(){
    var g=E('g',{},gA);
    var stones=[[300,1024],[316,1038],[304,1052],[320,1066],[308,1080],[322,1094],[312,1108]];
    stones.forEach(function(s){
      EL(s[0],s[1],rr(9,13),rr(4.6,6.6),{fill:'#cdc3a6',stroke:'#5b523c','stroke-width':1.1,
        opacity:0.92,transform:'rotate('+rr(-16,16)+' '+s[0]+' '+s[1]+')'},g);
      EL(s[0]-2,s[1]-1.4,3.4,1.6,{fill:'#e2d9bc',opacity:0.6},g);
    });
    var tong=[[338,1048],[410,1054],[490,1056],[566,1062],[636,1066],[676,1074],
              [640,1080],[560,1076],[486,1070],[408,1066],[344,1058]];
    P(tong,true,{fill:'#8d8672',opacity:0.85,stroke:'#3a3428','stroke-width':1.2},g);
    P([[352,1052],[430,1058],[516,1060],[600,1068]],false,
      {fill:'none',stroke:'#b9c6b8','stroke-width':2.1,opacity:0.5},g);
    for(i=0;i<7;i++){
      EL(rr(370,640),rr(1060,1074),rr(4,10),rr(1.2,2.4),{fill:'#7c7561',opacity:0.4},g);
    }
    var far=[[312,1114],[296,1136],[286,1152]];
    P(jit(far,1.2,20),false,{fill:'none',stroke:'#6f6244','stroke-width':2,
      'stroke-dasharray':'2 9','stroke-linecap':'round',opacity:0.6},g);
  })();

  /* the south bridge, downriver and east, faint */
  (function(){
    var g=E('g',{opacity:0.48},gA);
    var bx=1404, ty=1012, by=1118;
    R(bx-17,ty,34,by-ty,{fill:'#d3c6a6',stroke:INK,'stroke-width':1.2,opacity:0.7},g);
    LN(bx-17,ty,bx+17,ty,{stroke:INK,'stroke-width':1.5},g);
    LN(bx-17,by,bx+17,by,{stroke:INK,'stroke-width':1.5},g);
    for(i=0;i<9;i++){
      var py2=ty+12+i*12;
      LN(bx-15,py2,bx+15,py2,{stroke:'#6f6244','stroke-width':0.9,opacity:0.5},g);
    }
    [ty+26,ty+68].forEach(function(py3){
      R(bx-21,py3,7,15,{fill:'#cdc3a6',stroke:INK,'stroke-width':1,opacity:0.7},g);
      R(bx+14,py3,7,15,{fill:'#cdc3a6',stroke:INK,'stroke-width':1,opacity:0.7},g);
    });
  })();

  /* the line the sixteenth's water left */
  (function(){
    var fl=[[118,864],[196,870],[266,860],[330,868],[388,862],[440,858],[484,852],
            [512,830],[646,846],[656,806],[670,796],[684,806],[694,846],
            [760,850],[830,854],[900,856],[970,858],[1040,860],
            [1098,854],[1110,812],[1119,800],[1128,812],[1140,854],
            [1200,848],[1262,842],[1324,836],[1386,828],[1446,820],[1474,816]];
    P(jit(fl,1.2,22),false,{fill:'none',stroke:RED,'stroke-width':1.8,
      'stroke-dasharray':'3 7',opacity:0.62},gA);
  })();

  /* =====================================================================
     PANEL B — a door of the row, at a hand's scale
     ===================================================================== */
  (function(){
    var g=E('g',{},gTerr);
    /* the wall, in rough courses, closing round the opening */
    for(i=0;i<7;i++){
      for(j=0;j<13;j++){
        var wx=1546+j*60+((i%2)*30)+rr(-2,2), wy=326+i*44+rr(-2,2);
        if(wx+60>1672&&wx<1936&&wy+46>330&&wy<656){continue;}
        R(wx,wy,64,46,{fill:'#d5c9aa',stroke:'#7a6b45','stroke-width':0.65,opacity:0.6,
          transform:'rotate('+rr(-1,1).toFixed(1)+' '+(wx+32)+' '+(wy+23)+')'},g);
      }
    }
    /* the opening, dark, with the leaf swung in toward the room */
    R(1712,378,208,236,{fill:DARK,opacity:0.88},g);
    P([[1712,378],[1788,396],[1788,598],[1712,612]],true,
      {fill:'#c2b18c',stroke:INK,'stroke-width':1.8,opacity:0.96},g);
    for(i=0;i<6;i++){
      LN(1722+i*12,394,1722+i*12,602,{stroke:'#8a7a54','stroke-width':0.8,opacity:0.45},g);
    }
    /* the jamb stones, set proud of the wall */
    [[1690,368],[1682,408],[1692,448],[1680,488],[1690,528],[1682,568],[1694,600]].forEach(function(s2){
      R(s2[0],s2[1],26,32,{fill:'#cdc3a6',stroke:INK,'stroke-width':1.1,opacity:0.94},g);
    });
    [[1918,368],[1926,408],[1916,448],[1928,488],[1918,528],[1926,568],[1916,600]].forEach(function(s2){
      R(s2[0],s2[1],26,32,{fill:'#cdc3a6',stroke:INK,'stroke-width':1.1,opacity:0.94},g);
    });
    /* the lintel, one stone, out of true */
    R(1676,338,270,32,{fill:'#d8cdaf',stroke:INK,'stroke-width':1.5,opacity:0.97},g);
    LN(1692,346,1930,344,{stroke:'#8a7a54','stroke-width':0.8,opacity:0.55},g);
    /* the sill, worn hollow in the middle */
    R(1694,616,242,26,{fill:'#cdc3a6',stroke:INK,'stroke-width':1.5,opacity:0.97},g);
    EL(1815,628,70,7,{fill:'#b3a077',opacity:0.55},g);
    EL(1815,628,40,4,{fill:'#9c8b60',opacity:0.5},g);
    /* the latch on the leaf, the staple on the jamb */
    R(1746,468,40,8,{fill:IRON,stroke:INK,'stroke-width':0.9,opacity:0.9},g);
    C(1788,472,8,{fill:'none',stroke:IRON,'stroke-width':2.2,opacity:0.85},g);
    R(1908,460,12,16,{fill:IRON,opacity:0.8},g);
    C(1914,468,3.4,{fill:'#7c7561',opacity:0.7},g);
    /* the flood's line, high on the jamb, with silt in the grain */
    P([[1678,540],[1698,536],[1712,542],[1726,538]],false,{fill:'none',stroke:RED,'stroke-width':1.4,'stroke-dasharray':'3 5',opacity:0.55},g);
    for(i=0;i<8;i++){
      EL(1682+rr(0,40),540+rr(-3,4),rr(1.4,3),rr(0.8,1.6),{fill:SILT,opacity:0.6},g);
    }
    /* the trodden ground before the sill */
    for(i=0;i<26;i++){
      EL(1702+rr(0,226),650+rr(0,14),rr(3,7),rr(1.4,2.6),{fill:'#b3a077',opacity:0.28},g);
    }
    /* a hand's rule in the wall, west of the jamb */
    LN(1638,486,1638,542,{stroke:FADE,'stroke-width':1.1,opacity:0.6},g);
    for(i=0;i<5;i++){
      LN(1632,490+i*12,1644,490+i*12,{stroke:FADE,'stroke-width':0.9,opacity:0.55},g);
    }
  })();

  /* =====================================================================
     PANEL C — the row in section
     ===================================================================== */
  (function(){
    var g=E('g',{},gTerr);
    /* one ground line: the bank, the row's floors, the lane, the road's crown */
    var ground=[[1546,986],[1612,980],[1672,966],[1726,956],[1800,952],[1890,950],
                [1980,948],[2050,942],[2094,912],[2144,904],[2196,910],[2254,922],[2290,926]];
    P(ground.concat([[2290,1092],[1546,1092]]),true,{fill:'#d9cba6',opacity:0.32},g);
    P(jit(ground,1,22),false,{fill:'none',stroke:'#5b523c','stroke-width':2,opacity:0.8},g);
    for(i=0;i<90;i++){
      var hx=rr(1556,2282), hy=rr(966,1084), hd=rr(3,10);
      LN(hx,hy,hx+hd,hy+4,{stroke:'#8b7c57','stroke-width':0.7,opacity:0.26},g);
    }
    /* the river, cut down at the left */
    P([[1546,1004],[1592,1000],[1634,994],[1664,982],[1690,962],[1690,1092],[1546,1092]],true,
      {fill:'url(#watG)',opacity:0.55},g);
    P([[1546,1004],[1592,1000],[1634,994],[1664,982],[1690,962]],false,
      {fill:'none',stroke:'#54675e','stroke-width':1.6,opacity:0.8},g);
    for(i=0;i<9;i++){
      P([[rr(1556,1636),rr(1014,1034)],[rr(1556,1636)+12,rr(1014,1034)]],false,
        {fill:'none',stroke:'#54675e','stroke-width':0.9,opacity:0.35},g);
    }
    /* three houses in section, floors a little stepped */
    [[1726,1806],[1814,1894],[1902,1982]].forEach(function(hs,hi){
      var x0=hs[0], x1=hs[1], fl=956-hi*4;
      P([[x0,fl],[x0,862-hi*4],[x1,862-hi*4],[x1,fl]],true,{fill:'#d3c6a6',stroke:INK,'stroke-width':1.4,opacity:0.5},g);
      LN(x0,fl,x1,fl,{stroke:INK,'stroke-width':1.9,opacity:0.85},g);
      /* the door, open, dark */
      R(x1-42,fl-56,26,56,{fill:DARK,opacity:0.62},g);
      LN(x1-16,fl-56,x1-2,fl-50,{stroke:INK,'stroke-width':1.2,opacity:0.7},g);
      /* the sill, a hand above the trod */
      LN(x0+8,fl,x0+8,fl-12,{stroke:INK,'stroke-width':1.7,opacity:0.8},g);
      LN(x1-8,fl,x1-8,fl-12,{stroke:INK,'stroke-width':1.7,opacity:0.8},g);
      /* the roof, low and pitched */
      LN(x0-8,862-hi*4,x1+8,862-hi*4,{stroke:INK,'stroke-width':1.3,opacity:0.7},g);
      LN(x0-8,862-hi*4,(x0+x1)/2,826-hi*4,{stroke:INK,'stroke-width':1.2,opacity:0.6},g);
      LN(x1+8,862-hi*4,(x0+x1)/2,826-hi*4,{stroke:INK,'stroke-width':1.2,opacity:0.6},g);
    });
    /* the trodden lane between the doors and the road */
    for(i=0;i<20;i++){
      var lx2=rr(1690,2050);
      LN(lx2,952+rr(-2,2),lx2+rr(4,10),952+rr(-2,2),{stroke:'#8d7a4c','stroke-width':0.8,opacity:0.28},g);
    }
    /* the sixteenth's water, standing a hand above the sills */
    var wl=[[1660,1712],[1806,1814],[1894,1902],[1982,2042]];
    wl.forEach(function(seg){
      LN(seg[0],924,seg[1],922,{stroke:RED,'stroke-width':1.7,'stroke-dasharray':'4 6',opacity:0.62},g);
    });
    [[1726,924],[1814,922],[1902,920],[1982,918]].forEach(function(tick){
      LN(tick[0]-6,tick[1],tick[0]+6,tick[1],{stroke:RED,'stroke-width':1.7,opacity:0.6},g);
    });
    for(i=0;i<10;i++){
      EL(rr(1666,2034),922+rr(-2,3),rr(1.4,3),rr(0.8,1.6),{fill:SILT,opacity:0.5},g);
    }
    /* the line of silt under it */
    LN(1680,940,2058,934,{stroke:'#8b7c57','stroke-width':1,'stroke-dasharray':'1 4',opacity:0.5},g);
    /* a hand's measure between the water and a sill */
    LN(1720,926,1720,954,{stroke:FADE,'stroke-width':1,opacity:0.65},g);
    LN(1716,926,1724,926,{stroke:FADE,'stroke-width':1,opacity:0.65},g);
    LN(1716,954,1724,954,{stroke:FADE,'stroke-width':1,opacity:0.65},g);
  })();

  /* =====================================================================
     frames, cartouche and instruments
     ===================================================================== */
  R(46,40,2308,1520,{fill:'none',stroke:INK,'stroke-width':2.4,opacity:0.85},gFrame);
  R(58,52,2284,1496,{fill:'none',stroke:INK,'stroke-width':0.9,opacity:0.55},gFrame);
  for(i=0;i<114;i++){
    var px=58+i*20.15;
    LN(px,40,px,58,{stroke:INK,'stroke-width':1,opacity:0.5},gFrame);
    LN(px,1542,px,1560,{stroke:INK,'stroke-width':1,opacity:0.5},gFrame);
  }
  for(i=0;i<74;i++){
    var py=52+i*20.2;
    LN(40,py,58,py,{stroke:INK,'stroke-width':1,opacity:0.5},gFrame);
    LN(2342,py,2360,py,{stroke:INK,'stroke-width':1,opacity:0.5},gFrame);
  }
  [[46,40,1,1],[2354,40,-1,1],[46,1560,1,-1],[2354,1560,-1,-1]].forEach(function(c){
    E('path',{d:'M'+(c[0]+c[2]*8)+' '+(c[1]+c[3]*44)+' q'+(c[2]*30)+' '+(c[3]*4)+' '+(c[2]*44)+' '+(c[3]*34)
      +' M'+(c[0]+c[2]*44)+' '+(c[1]+c[3]*8)+' q'+(c[2]*4)+' '+(c[3]*30)+' '+(c[2]*34)+' '+(c[3]*44),
      fill:'none',stroke:INK,'stroke-width':1.6,opacity:0.8},gFrame);
  });
  [[96,246,1400,930],[1524,246,788,438],[1524,712,788,420],[1524,1160,788,310],[96,1204,1400,266]].forEach(function(pn){
    R(pn[0],pn[1],pn[2],pn[3],{fill:'none',stroke:INK,'stroke-width':2.1},gFrame);
    R(pn[0]+11,pn[1]+11,pn[2]-22,pn[3]-22,{fill:'none',stroke:INK,'stroke-width':0.9},gFrame);
  });

  /* cartouche */
  R(596,38,1128,172,{fill:PALE,opacity:0.975,stroke:INK,'stroke-width':2.4},gFrame);
  R(608,50,1104,148,{fill:'none',stroke:INK,'stroke-width':1},gFrame);
  [[608,50],[1704,50],[608,198],[1704,198]].forEach(function(c){
    E('path',{d:'M'+c[0]+' '+(c[1]-6)+' L'+(c[0]+6)+' '+c[1]+' L'+c[0]+' '+(c[1]+6)+' L'+(c[0]-6)+' '+c[1]+' Z',
      fill:INK,opacity:0.7},gFrame);
  });
  LN(660,120,1652,120,{stroke:INK,'stroke-width':0.8,opacity:0.3},gFrame);
  LN(660,150,1652,150,{stroke:INK,'stroke-width':0.8,opacity:0.3},gFrame);
  LN(700,186,1024,186,{stroke:INK,'stroke-width':0.8,opacity:0.35},gFrame);
  LN(1296,186,1620,186,{stroke:INK,'stroke-width':0.8,opacity:0.35},gFrame);
  P([[1160,180],[1170,170],[1180,180],[1170,190]],true,{fill:'none',stroke:INK,'stroke-width':1,opacity:0.5},gFrame);

  /* the compass */
  var rx0=1388, ry0=1342;
  C(rx0,ry0,54,{fill:PALE,fillOpacity:0.45,stroke:INK,'stroke-width':1.1,opacity:0.7},gFrame);
  C(rx0,ry0,43,{fill:'none',stroke:INK,'stroke-width':0.7,opacity:0.4},gFrame);
  for(i=0;i<16;i++){
    var a1=i*Math.PI/8, len=(i%2===0)?49:25;
    E('path',{d:'M'+rx0+' '+ry0+' L'+(rx0+Math.sin(a1)*len).toFixed(1)+' '+(ry0-Math.cos(a1)*len).toFixed(1),
      stroke:INK,'stroke-width':i%2===0?1.3:0.8,opacity:i%2===0?0.85:0.5},gFrame);
  }
  E('path',{d:'M'+rx0+' '+(ry0-49)+' L'+(rx0-10)+' '+ry0+' L'+rx0+' '+(ry0+49)+' L'+(rx0+10)+' '+ry0+' Z',
    fill:PALE,stroke:INK,'stroke-width':1.2},gFrame);
  E('path',{d:'M'+rx0+' '+(ry0-49)+' L'+rx0+' '+ry0+' L'+(rx0+10)+' '+ry0+' Z',fill:RED,opacity:0.8},gFrame);

  /* the scale, in paces */
  var sbx=1030, sby=1300, sbw=260;
  R(sbx,sby,sbw,13,{fill:PALE,stroke:INK,'stroke-width':1.4},gFrame);
  E('rect',{x:sbx,y:sby,width:sbw/4,height:13,fill:INK,stroke:INK,'stroke-width':0.8},gFrame);
  R(sbx+sbw/4,sby,sbw/4,13,{fill:PALE,stroke:INK,'stroke-width':0.8},gFrame);
  E('rect',{x:sbx+sbw/2,y:sby,width:sbw/4,height:13,fill:INK,stroke:INK,'stroke-width':0.8},gFrame);
  R(sbx+sbw*0.75,sby,sbw/4,13,{fill:PALE,stroke:INK,'stroke-width':0.8},gFrame);
  for(i=0;i<=4;i++){
    LN(sbx+i*sbw/4,sby-5,sbx+i*sbw/4,sby+18,{stroke:INK,'stroke-width':1.1,opacity:0.7},gFrame);
  }

  /* the engraved latch and staple, in the right margin */
  (function(){
    var lx=2086, ly=96;
    R(lx-64,ly-16,150,108,{fill:'none',stroke:INK,'stroke-width':1.2,opacity:0.5},gFrame);
    R(lx-30,ly+16,86,12,{fill:'#8a8474',stroke:INK,'stroke-width':1.2,opacity:0.85},gFrame);
    LN(lx-30,ly+22,lx-44,ly+22,{stroke:INK,'stroke-width':2,opacity:0.7},gFrame);
    C(lx+46,ly+22,11,{fill:'none',stroke:INK,'stroke-width':2,opacity:0.8},gFrame);
    C(lx+46,ly+22,4,{fill:'none',stroke:INK,'stroke-width':1,opacity:0.6},gFrame);
    R(lx+58,ly+10,12,24,{fill:'#8a8474',stroke:INK,'stroke-width':1.2,opacity:0.8},gFrame);
    C(lx+64,ly+22,3,{fill:PALE,stroke:INK,'stroke-width':0.9,opacity:0.9},gFrame);
    LN(lx+70,ly+12,lx+84,ly+22,{stroke:INK,'stroke-width':1,opacity:0.5},gFrame);
    for(i=0;i<5;i++){
      LN(lx-30,ly+48+i*8,lx+52,ly+48+i*8,{stroke:'#8b7c57','stroke-width':0.7,opacity:0.3},gFrame);
    }
  })();

  /* the engraved empty dish, in the left margin */
  (function(){
    var lx=560, ly=104;
    C(lx,ly+34,26,{fill:'none',stroke:INK,'stroke-width':1.3,opacity:0.55},gFrame);
    E('path',{d:'M'+(lx-26)+' '+(ly+34)+' q26 14 52 0',fill:'none',stroke:INK,'stroke-width':1.3,opacity:0.7},gFrame);
    E('path',{d:'M'+(lx-18)+' '+(ly+46)+' q18 22 36 0',fill:'none',stroke:INK,'stroke-width':1,opacity:0.45},gFrame);
    for(i=0;i<4;i++){
      LN(lx-16+i*10,ly+30,lx-12+i*10,ly+38,{stroke:'#8b7c57','stroke-width':0.6,opacity:0.3},gFrame);
    }
  })();

  /* legend glyphs */
  (function(){
    var g=E('g',{},gFrame), c1=136, c2=596, r0=1274, pit=34;
    /* 1 the ford road: two ruts */
    E('path',{d:'M'+c1+' '+(r0-4)+' q20 10 40 0',fill:'none',stroke:INK,'stroke-width':1.6,
      'stroke-dasharray':'7 5',opacity:0.7},g);
    E('path',{d:'M'+c1+' '+(r0+8)+' q20 10 40 0',fill:'none',stroke:INK,'stroke-width':1.6,
      'stroke-dasharray':'7 5',opacity:0.7},g);
    /* 2 the line of the sixteenth */
    E('path',{d:'M'+c1+' '+(r0+pit-2)+' L'+(c1+40)+' '+(r0+pit-2),fill:'none',stroke:RED,
      'stroke-width':1.8,'stroke-dasharray':'3 6',opacity:0.8},g);
    /* 3 a door standing open */
    R(c1+4,r0+2*pit,16,13,{fill:'none',stroke:INK,'stroke-width':1.1,opacity:0.7},g);
    P([[c1+2,r0+2*pit],[c1+12,r0+2*pit-8],[c1+22,r0+2*pit]],false,{fill:'none',stroke:INK,'stroke-width':1.1,opacity:0.7},g);
    R(c1+10,r0+2*pit+5,4,8,{fill:DARK,opacity:0.7},g);
    E('path',{d:'M'+(c1+14)+' '+(r0+2*pit+7)+' l8 -4',fill:'none',stroke:INK,'stroke-width':1,opacity:0.6},g);
    /* 4 the low ford and its stones */
    EL(c1+6,r0+3*pit+6,5,3,{fill:STONE,stroke:INK,'stroke-width':0.9,opacity:0.9},g);
    EL(c1+20,r0+3*pit+8,5.4,3.2,{fill:STONE,stroke:INK,'stroke-width':0.9,opacity:0.9},g);
    EL(c1+34,r0+3*pit+5,4.6,2.8,{fill:STONE,stroke:INK,'stroke-width':0.9,opacity:0.9},g);
    /* 5 the water */
    E('path',{d:'M'+c1+' '+(r0+4*pit+6)+' q10 -5 20 0 q10 5 20 0',fill:'none',stroke:SEA,'stroke-width':2,opacity:0.85},g);
    /* 6 reeds and withies */
    for(i=0;i<3;i++){
      E('path',{d:'M'+(c2+8+i*11)+' '+(r0+12)+' l-2 -16',fill:'none',stroke:'#6f6b45',
        'stroke-width':1.1,opacity:0.7},g);
    }
    E('path',{d:'M'+c2+' '+(r0+14)+' q20 -3 40 0',fill:'none',stroke:'#8d7a4c','stroke-width':1,opacity:0.5},g);
    /* 7 the fallen wall */
    for(i=0;i<7;i++){
      EL(c2+6+i*6,r0+pit+8+((i%2)*3),4,2.6,{fill:'#c9bb99',stroke:'#7a6b45','stroke-width':0.8,opacity:0.8},g);
    }
    /* 8 the far track */
    E('path',{d:'M'+c2+' '+(r0+2*pit+8)+' l40 0',fill:'none',stroke:'#6f6244','stroke-width':2,
      'stroke-dasharray':'2 8','stroke-linecap':'round',opacity:0.7},g);
    /* 9 the flags of the Clay Yard */
    for(i=0;i<4;i++){
      R(c2+i*11,r0+3*pit+2+((i%2)*3),9,7,{fill:'none',stroke:'#8a7a54','stroke-width':0.8,opacity:0.6},g);
    }
    /* 10 a cold hearth */
    EL(c2+14,r0+4*pit+9,10,4.4,{fill:'#9d9074',stroke:INK,'stroke-width':0.9,opacity:0.8},g);
    for(i=0;i<3;i++){
      LN(c2+8+i*7,r0+4*pit+6,c2+12+i*7,r0+4*pit+3,{stroke:'#8b7c57','stroke-width':0.8,opacity:0.4},g);
    }
  })();

  /* =====================================================================
     lettering — inked last, on top of everything
     ===================================================================== */
  function T(x,y,text,o,p){
    var t=E('text',{x:x,y:y,'font-family':(o&&o.font)||'Cinzel','font-size':(o&&o.size)||20,
      fill:(o&&o.fill)||INK,'letter-spacing':(o&&o.ls)||0,
      'text-anchor':(o&&o.anchor)||'start',opacity:(o&&o.opacity)||1,
      'stroke':(o&&o.halo)?PALE:null,'stroke-width':(o&&o.halo)?4:null,
      'paint-order':(o&&o.halo)?'stroke':null,
      transform:(o&&o.rot)?('rotate('+o.rot+' '+x+' '+y+')'):null},p||gText);
    t.textContent=text; return t;
  }
  function note(x,y,lines,o){
    o=o||{};var lh=o.lh||16;
    lines.forEach(function(ln,kk){
      T(x,y+kk*lh,ln,{font:'FellIt',size:o.size||11.2,fill:o.fill||'#574226',opacity:o.opacity||0.92});
    });
  }
  function leader(x1,y1,x2,y2,faint){
    E('path',{d:'M'+x1+' '+y1+' L'+x2+' '+y2,fill:'none',stroke:faint?RED:FADE,
      'stroke-width':0.9,opacity:faint?0.4:0.55},gText);
  }

  /* the cartouche */
  T(1154,88,'THE LOW ROW',{font:'CinzelDec',size:44,ls:3.6,anchor:'middle'});
  T(1154,126,'the houses at the foot of the ford road \u2014 below Low Kiln, Sill, Grath',{font:'FellIt',size:18,anchor:'middle',fill:FADE});
  T(1154,148,'walked on the second of Silt and inked in the month of Silt, Y.H. 815 \u2014 Day 791',
    {font:'FellSC',size:12,ls:1.2,anchor:'middle',fill:RED});
  T(1154,176,'direction is from the row\u2019s own doors; the ground is measured in paces, and the water in none',
    {font:'FellIt',size:10.6,anchor:'middle',fill:FADE});

  /* the margin, left */
  T(120,86,'A row is not a street.',{font:'FellIt',size:15,fill:'#4f3b24'});
  T(120,108,'No book has a name for it,',{font:'FellIt',size:15,fill:'#4f3b24'});
  T(120,130,'and no door of it is drawn.',{font:'FellIt',size:15,fill:'#4f3b24'});
  T(120,154,'\u2014 said at the row\u2019s trod, and kept',{font:'FellIt',size:9.8,fill:FADE});
  T(120,168,'here because a house is a house',{font:'FellIt',size:9.8,fill:FADE});
  T(120,182,'whether a book has it or no',{font:'FellIt',size:9.8,fill:FADE});
  LN(120,206,510,206,{stroke:FADE,'stroke-width':0.8,opacity:0.45});

  /* the margin, right */
  T(1762,90,'every fire in it went out,',{font:'FellIt',size:12.2,fill:'#4f3b24'});
  T(1762,106,'and not one of them is entered',{font:'FellIt',size:10.2,fill:FADE});
  T(1762,120,'anywhere',{font:'FellIt',size:10.2,fill:FADE});

  /* panel A headings and labels */
  T(120,282,'THE ROW AT THE FOOT OF THE ROAD',{font:'FellSC',size:16.5,ls:3.0});
  T(120,304,'the low houses of Low Kiln, drawn from their own doors; no figure is given for the row\u2019s length',
    {font:'FellIt',size:10.4,fill:FADE});

  T(1462,768,'the flags of the Clay Yard',{font:'FellIt',size:9.4,fill:'#574226',anchor:'end',halo:true});
  T(1462,782,'to the Vail door',{font:'FellIt',size:9,fill:FADE,anchor:'end',halo:true});

  T(1308,508,'the barley field',{font:'FellIt',size:11.2,fill:'#574226',rot:-7,halo:true});

  T(838,600,'THE LOW ROW',{font:'Cinzel',size:13.5,ls:7,fill:'#574226',halo:true});

  T(852,620,'the row\u2019s backs',{font:'FellIt',size:9.8,fill:'#574226',halo:true});
  leader(846,626,818,648);

  T(300,648,'doors open, fires out',{font:'FellIt',size:9.8,fill:FADE});
  T(300,662,'no smoke from any chimney',{font:'FellIt',size:9.8,fill:FADE});

  T(142,962,'the fallen wall',{font:'FellIt',size:10,fill:'#574226'});
  leader(256,956,266,936);

  T(262,820,'the line of the sixteenth',{font:'FellIt',size:10.4,fill:RED,rot:-3,halo:true});
  T(636,884,'where the water stood',{font:'FellIt',size:9.2,fill:RED,opacity:0.75,halo:true});

  T(760,912,'THE FORD ROAD',{font:'FellSC',size:13.5,ls:3.0,fill:'#4f3b24',rot:-5,halo:true});
  T(982,930,'the ruts, dry',{font:'FellIt',size:9.6,fill:FADE,halo:true});

  T(760,1044,'THE ILM',{font:'Cinzel',size:15,ls:8,anchor:'middle',fill:'#3f4f47',halo:true});

  T(240,986,'the low ford',{font:'FellIt',size:12,fill:'#3f4f47',anchor:'middle',halo:true});
  leader(240,996,290,1014);

  T(524,1102,'the stone tongue',{font:'FellIt',size:10.4,fill:'#4f4838',halo:true});
  leader(528,1090,504,1074);

  T(1392,1062,'the south bridge',{font:'FellIt',size:9.6,fill:FADE,anchor:'middle',rot:85});
  T(1452,978,'downriver',{font:'FellIt',size:9.4,fill:FADE,anchor:'middle'});

  T(212,1136,'the far track',{font:'FellIt',size:10.2,fill:'#574226',halo:true});
  T(168,1150,'to the Old Kiln, one league',{font:'FellIt',size:9.4,fill:FADE,halo:true});
  leader(260,1132,284,1122);

  /* panel B lettering */
  T(1548,282,'A DOOR OF THE ROW',{font:'FellSC',size:15,ls:2.6});
  T(1548,302,'at the scale of a hand laid on the jamb',{font:'FellIt',size:10.4,fill:FADE});

  T(1560,322,'no name cut over it',{font:'FellIt',size:10,fill:'#574226',halo:true});
  leader(1690,328,1696,340);
  T(2278,470,'the latch, and its staple',{font:'FellIt',size:10,fill:'#574226',anchor:'end',halo:true});
  leader(1930,470,1956,466);
  T(1626,470,'a hand',{font:'FellIt',size:9.4,fill:FADE,anchor:'end',halo:true});
  T(1548,592,'the sixteenth\u2019s water',{font:'FellIt',size:9.8,fill:RED,halo:true});
  T(1548,606,'in the jamb\u2019s grain',{font:'FellIt',size:9.2,fill:RED,opacity:0.85,halo:true});
  leader(1694,600,1680,546);
  T(2278,650,'the sill, worn in the middle',{font:'FellIt',size:9.8,fill:'#574226',anchor:'end',halo:true});
  leader(1934,644,1926,634);
  T(1548,668,'the leaf stands in, and the room behind it is dark all day',{font:'FellIt',size:9.4,fill:FADE});

  /* panel C lettering */
  T(1548,750,'THE ROW IN SECTION',{font:'FellSC',size:15,ls:2.6});
  T(1548,770,'taken through three doors and the road, at a boot\u2019s height',{font:'FellIt',size:10.2,fill:FADE});
  T(1560,1032,'the Ilm',{font:'FellIt',size:10.8,fill:'#3f4f47',halo:true});
  T(1560,936,'the bank',{font:'FellIt',size:10.2,fill:'#574226'});
  leader(1620,934,1652,968);
  T(1690,802,'the row\u2019s floors, a step apart',{font:'FellIt',size:9.8,fill:'#574226'});
  leader(1832,810,1830,858);
  T(1994,1000,'the lane',{font:'FellIt',size:10.2,fill:'#574226',halo:true});
  T(2196,878,'the ford road',{font:'FellIt',size:10.6,fill:'#574226',halo:true});
  T(2008,886,'the sixteenth\u2019s water',{font:'FellIt',size:9.6,fill:RED,halo:true});
  leader(2050,892,2030,918);
  T(1734,944,'a hand',{font:'FellIt',size:9.4,fill:FADE});
  T(2046,952,'the line of silt',{font:'FellIt',size:9.4,fill:'#6f6244',halo:true});
  leader(2032,948,2012,940);

  /* panel D lettering */
  T(1548,1196,'SURVEYOR\u2019S NOTES',{font:'FellSC',size:15,ls:2.6});
  note(1548,1226,[
    'The row stands on ground the river has made and will take again. It has no',
    'street-name and no door of it is drawn in any Court book: a row is what it is,',
    'and a surveyor does not give a name to a thing because a book has none.',
    'On the sixteenth of Ilmen the water came up over the low ford and stood in the',
    'lane at a boot\u2019s welt; the doors stood open by the grey and every fire in the',
    'row was out. The line dotted in red is drawn where the water was found to',
    'have left it, and not where it was said to have reached.',
    'The paper that went up the flags to the Vail\u2019s dry stone was signed by three',
    'houses of this row \u2014 a cross, a short stroke and a square \u2014 and no figure stood',
    'under any of the three. What a house signs, a house is asked for afterwards.',
    'No house here is named on this sheet. The row gave its names to nobody, and',
    'the surveyor has not written one in their place.'
  ],{size:10.2,lh:18.2});

  /* panel E: the legend and instruments */
  T(120,1240,'A CONVENTION OF SIGNS',{font:'FellSC',size:14,ls:2.6});
  var leg1=['the ford road','the line of the sixteenth','a door standing open','the low ford and its stones','the water'];
  var leg2=['reeds and withies','the fallen wall','the far track','the flags of the Clay Yard','a cold hearth'];
  leg1.forEach(function(s2,ii){ T(180,1279+ii*34,s2,{font:'FellIt',size:11.2,fill:'#574226'}); });
  leg2.forEach(function(s2,ii){ T(652,1279+ii*34,s2,{font:'FellIt',size:11.2,fill:'#574226'}); });

  T(1030,1342,'0',{font:'Fell',size:10,anchor:'middle',fill:FADE});
  T(1160,1342,'100 paces',{font:'Fell',size:10.4,anchor:'middle',fill:FADE});
  T(1290,1342,'200',{font:'Fell',size:10,anchor:'middle',fill:FADE});

  T(1388,1272,'N',{font:'Fell',size:10,anchor:'middle',fill:INK});
  T(1452,1346,'E',{font:'Fell',size:10,anchor:'middle',fill:INK});
  T(1388,1426,'S',{font:'Fell',size:10,anchor:'middle',fill:INK});
  T(1322,1346,'W',{font:'Fell',size:10,anchor:'middle',fill:INK});

  T(1160,1512,'\u2014 the low row, drawn from the trod and not from the road \u2014',
    {font:'FellIt',size:10,anchor:'middle',fill:FADE,opacity:0.7});
})();
