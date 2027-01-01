/* ==================== PHÒNG MỚI CHO CHAPTER 3–7 ==================== */
Object.assign(LOOK,{
 sep:{skin:'#f3e2d3',hair:'#59606f',top:'#2b2f47',arm:'#2b2f47',leg:'#23263a',style:'short'},
 mej:{skin:'#e3b795',hair:'#5a3a2c',top:'#d98a78',arm:'#d98a78',leg:'#6a5560',style:'bun'},
 me:{skin:'#f2dccd',hair:'#4b4460',top:'#c8cfda',arm:'#c8cfda',leg:'#6d6a80',style:'long'},
 meh:{skin:'#eebd98',hair:'#8a4a30',top:'#5c7a8c',arm:'#5c7a8c',leg:'#3f3b4a',style:'long'},
 beH:{skin:'#eebd98',hair:'#9a5232',top:'#d9546a',arm:'#d9546a',leg:'#4a5570',style:'be'},
 gv:{skin:'#e6c0a2',hair:'#6b6676',top:'#5f7a66',arm:'#5f7a66',leg:'#3a3340',style:'short'},
 cô2:{skin:'#e9c8b0',hair:'#4a3a42',top:'#8a6a9c',arm:'#8a6a9c',leg:'#3a3340',style:'bob'}
});
const tuong=(g,W,c1,c2,chan,b=12)=>{R(g,c1,0,0,W,48);for(let x=0;x<W;x+=b)R(g,c2,x,0,b*.42,42);R(g,chan,0,42,W,6)};
const gachSan=(g,W,y0,H,a,b,s=16)=>{for(let y=y0;y<H;y+=s)for(let x=0;x<W;x+=s){R(g,((x+y)/s)%2?a:b,x,y,s,s);R(g,'rgba(40,20,40,.1)',x,y+s-1,s,1)}};
/* nhà cũ: đồ đạc ít dần theo năm. ROOM.phongkhach.con = 3 còn đủ, 0 gần như trống */
function phongkhach(g){const W=192,H=160,c=ROOM.phongkhach.con,dem=ROOM.phongkhach.toi;tuong(g,W,'#cfa77e','#d8b48c','#7d5236');wood(g,W,48,H,'#b0805a','#a87954','#8f6346');
 windowArt(g,18,8,34,28,dem);R(g,'#7d5236',14,5,42,3);for(const x of[13,51])for(let i=0;i<6;i++)R(g,i%2?'#c9784a':'#b8643c',x+i,8,1,32);
 box(g,'#6f4630',152,4,26,44);R(g,'#8a5a3e',155,7,20,41);R(g,'#7a4e36',158,11,14,13);R(g,'#7a4e36',158,28,14,15);box(g,'#ffd98a',171,26,3,3);R(g,INK,163,17,2,2);
 if(c>0){box(g,'#8a6a2f',78,8,26,20);R(g,'#b4c0d2',80,10,22,16);R(g,'#c29448',83,18,5,8);R(g,'#e9bd9c',84,14,3,4);R(g,'#c8cfda',93,18,5,8);R(g,'#f2dccd',94,14,3,4);R(g,'#ffd98a',88,20,4,6);R(g,'#f2cdb8',89,17,3,3)}else{R(g,'rgba(255,244,220,.28)',78,8,26,20);R(g,INK,90,7,1,2)}
 if(c>1){shadow(g,110,48,34,3);box(g,'#5f3b2a',110,34,34,13);box(g,'#26202e',115,18,24,17);R(g,'#4a5570',117,20,20,12);R(g,'#8a94b0',119,21,6,9)}else{R(g,'rgba(70,40,30,.25)',110,47,34,2)}
 g.fillStyle='#8f4a42';g.beginPath();g.ellipse(100,108,58,26,0,0,7);g.fill();g.fillStyle='#b0685a';g.beginPath();g.ellipse(100,108,53,22,0,0,7);g.fill();g.strokeStyle='rgba(255,226,180,.35)';g.lineWidth=1;g.beginPath();g.ellipse(100,108,44,17,0,0,7);g.stroke();
 if(c>2){shadow(g,4,122,30,3);box(g,'#6f8a7a',4,70,28,52);R(g,'#7f9a8a',6,72,8,48);for(let i=0;i<2;i++)box(g,'#86a594',14,76+i*22,16,20)}else R(g,'rgba(70,40,30,.18)',4,70,28,52);
 shadow(g,80,122,50,3);box(g,'#a5713f',80,92,50,20);R(g,'#8a5a3e',80,108,50,5);R(g,'#6f4630',83,113,4,9);R(g,'#6f4630',123,113,4,9);if(c>2){box(g,'#f3ecdf',88,95,6,5);box(g,'#f3ecdf',114,95,6,5)}}
function phongve(g){const W=224,H=176;tuong(g,W,'#9fb0a4','#a9baae','#5f6d60',16);wood(g,W,48,H,'#a58d70','#9c8468','#856f56');windowArt(g,20,6,48,30);windowArt(g,82,6,48,30);for(let i=0;i<5;i++){const x=142+i*15;box(g,'#f6f3ea',x,8+(i%2)*6,11,14);R(g,['#5b5860','#a3324f','#4a6f9c','#5f8a63','#2a2733'][i],x+3,11+(i%2)*6,5,7)}box(g,'#c8cfd6',146,30,34,14);R(g,'#9aa5b0',150,33,26,6);R(g,INK,162,27,2,6);
 for(let i=0;i<26;i++)R(g,['#a3324f','#4a6f9c','#e0b93a','#2a2733','#5f8a63'][i%5],hash(i)*210|0,54+hash(i*3)*112|0,2+hash(i*5)*4|0,1+(i%2))}
const giaVe=(g,x,y,k=0)=>{R(g,INK,x+2,y-10,2,24);R(g,INK,x+12,y-10,2,24);box(g,'#f6f3ea',x+1,y-12,14,17);if(k==1){R(g,'#433a58',x+5,y-9,6,5);R(g,'#faf1ea',x+6,y-6,4,4);R(g,'#5b5860',x+5,y-2,6,5)}if(k==2)R(g,'#2a2733',x+4,y-8,8,9);R(g,'#8a5a3e',x,y+5,16,2)};
Object.assign(TOY,{gia(g,x,y){giaVe(g,x,y)},gia1(g,x,y){giaVe(g,x,y,1)},gia2(g,x,y){giaVe(g,x,y,2)},
 nhua(g,x,y){for(let i=0;i<2;i++){R(g,INK,x+1,y+4+i*5,14,6);R(g,['#4f9fb5','#d9546a'][i],x+2,y+5+i*5,12,4)}},
 bong(g,x,y){g.fillStyle=INK;g.beginPath();g.arc(x+8,y+9,6.5,0,7);g.fill();g.fillStyle='#e8553f';g.beginPath();g.arc(x+8,y+9,5.5,0,7);g.fill();R(g,'#8f2b1f',x+3,y+8,10,1)},
 tap(g,x,y){R(g,INK,x+2,y+2,12,13);R(g,'#efe7d6',x+3,y+3,10,11);R(g,'#9a93a4',x+5,y+5,6,1);R(g,'#9a93a4',x+5,y+8,5,1)},
 hoodie(g,x,y){TOY.chair(g,x,y);R(g,INK,x-1,y-5,18,13);R(g,'#5f7a66',x,y-4,16,11);R(g,'#4f6b58',x+4,y-4,8,5);R(g,'#efe9dc',x+6,y,1,4);R(g,'#efe9dc',x+9,y,1,4)},
 khung(g,x,y){R(g,INK,x+1,y-3,14,18);R(g,'#c79a45',x+2,y-2,12,16);R(g,'#d8cbb6',x+4,y,8,12);R(g,'#5f7a66',x+6,y+6,4,6);R(g,'#c99a7b',x+6,y+3,4,3)},
 nen(g,x,y){R(g,INK,x+2,y+4,12,11);R(g,'#8a5a3e',x+3,y+5,10,9);R(g,'#ffd98a',x+6,y-2,4,6)},
 taoR(g,x,y){g.fillStyle=INK;g.beginPath();g.arc(x+8,y+9,6,0,7);g.fill();g.fillStyle='#d23a3f';g.beginPath();g.arc(x+8,y+9,5,0,7);g.fill();R(g,INK,x+8,y+1,1,3);R(g,'#fff',x+5,y+6,2,2)},
 guitarcase(g,x,y){TOY.chair(g,x,y);R(g,INK,x+2,y-14,9,26);R(g,'#2a2730',x+3,y-13,7,24);R(g,INK,x,y+1,14,11);R(g,'#2a2730',x+1,y+2,12,9);R(g,'#8c8796',x+6,y+5,2,2)},
 xeoto(g,x,y){R(g,INK,x-2,y+2,52,24);R(g,'#8a94b0',x-1,y+3,50,15);R(g,'#bcd6dc',x+6,y+5,16,7);R(g,'#bcd6dc',x+26,y+5,14,7);R(g,INK,x+4,y+20,9,8);R(g,INK,x+36,y+20,9,8);R(g,'#ffe9b0',x+45,y+13,3,4)}});
function nhathi(g){const W=256,H=176;tuong(g,W,'#c9b08a','#d1b892','#8a6a48',20);wood(g,W,48,H,'#d0a36c','#c89a63','#b0834e');for(const x of[60,160]){windowArt(g,x,4,40,20)}box(g,'#f3ecdf',112,8,32,26);R(g,'#c8313f',122,18,12,9);g.strokeStyle='#8a5a3e';g.lineWidth=2;g.strokeRect(118,32,20,2);g.strokeStyle='#f6efe0';g.lineWidth=2;g.strokeRect(10,62,W-20,104);g.beginPath();g.moveTo(W/2,62);g.lineTo(W/2,166);g.stroke();g.beginPath();g.arc(W/2,114,22,0,7);g.stroke()}
function nhave(g){const W=160,H=128;R(g,'#a9bec6',0,0,W,48);for(let y=0;y<48;y+=8)for(let x=0;x<W;x+=8)R(g,(x+y)/8%2?'#b4c8cf':'#aec2ca',x,y,7.5,7.5);gachSan(g,W,48,H,'#cdd6d8','#bfcacd',16);box(g,'#dfe9ee',14,6,66,24);R(g,'#c3d6de',17,9,60,18);g.globalAlpha=.5;poly_(g,'#fff',[[30,9],[38,9],[24,27],[18,27]]);g.globalAlpha=1;box(g,'#f6f6f4',12,34,70,11);for(const x of[24,56]){R(g,'#b9c6cc',x,36,14,6);R(g,INK,x+6,31,2,5)}for(const x of[96,126]){box(g,'#7f93a0',x,8,26,39);R(g,'#8fa3b0',x+2,10,22,35);R(g,INK,x+20,27,2,3)}for(let i=0;i<4;i++)R(g,'rgba(60,40,70,.2)',98+hash(i)*20,14+i*7,6,.7)}
const poly_=(g,c,P)=>{g.fillStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()};
function cauvuotArt(g){const W=416,H=128;const s=g.createLinearGradient(0,0,0,64);s.addColorStop(0,'#0e1130');s.addColorStop(1,'#3a3560');g.fillStyle=s;g.fillRect(0,0,W,64);for(let i=0;i<14;i++){const x=i*31,h=20+hash(i)*30|0;R(g,'#181a38',x,58-h,25,h);for(let k=0;k<7;k++)if(hash(i*9+k)>.5)R(g,'#ffd98a',x+3+(k%3)*7,62-h+(k/3|0)*8,3,4)}for(let i=0;i<22;i++)R(g,i%2?'#ff6a5a':'#ffe9b0',i*19+hash(i)*8,58+i%2*3,4,2);R(g,'#4a4e66',0,64,W,50);for(let x=0;x<W;x+=16)R(g,'#555a74',x,64,15,50);for(const y of[48,110]){R(g,INK,0,y,W,3);R(g,'#8a93b0',0,y+.5,W,2);for(let x=4;x<W;x+=12){R(g,INK,x,y,2.5,16);R(g,'#7a84a4',x+.5,y,1.5,16)}}for(let i=0;i<26;i++){g.fillStyle='rgba(190,205,255,.16)';g.beginPath();g.ellipse(hash(i)*W,72+hash(i*3)*34,8+hash(i*5)*9,2.4,0,0,7);g.fill()}for(const x of[60,210,350]){R(g,INK,x-1,10,4,56);R(g,'#5a5468',x,11,2,54);box(g,'#ffe9b0',x-6,7,14,5)}}
function nhajarvis(g){const W=176,H=160;tuong(g,W,'#b7a7a0','#c0b0a8','#6a5148',14);wood(g,W,48,H,'#94725a','#8b6a53','#735643');for(let i=0;i<7;i++){const x=8+i*23,y=5+(i%3)*3;box(g,'#c79a45',x,y,17,22);R(g,'#f6f3ea',x+2,y+2,13,18);R(g,'#433a58',x+5,y+5,7,5);R(g,'#faf1ea',x+6,y+8,5,5);R(g,'#5b5860',x+5,y+13,7,7)}box(g,'#6a5148',76,26,24,22);R(g,'#86685a',79,28,18,20);R(g,'#ffd98a',94,38,2,3);g.fillStyle='#4f6b58';g.fillRect(30,80,116,56);g.fillStyle='#5f7a66';g.fillRect(34,84,108,48)}
function sanbo(g){const W=240,H=160;const s=g.createLinearGradient(0,0,0,48);s.addColorStop(0,'#0c0e26');s.addColorStop(1,'#2a2a50');g.fillStyle=s;g.fillRect(0,0,W,48);for(let i=0;i<40;i++)R(g,'#fff',hash(i)*W|0,hash(i*3)*34|0,1,1);box(g,'#3a3340',34,8,172,40);for(let i=0;i<14;i++)R(g,i%2?'#4a2a38':'#562f40',38+i*12,12,11,36);R(g,'#2a2430',34,8,172,5);for(let i=0;i<6;i++)R(g,'#6a6478',50+i*28,10,5,2);for(let y=48;y<H;y+=16)for(let x=0;x<W;x+=16){R(g,(x+y)/16%2?'#4a4f58':'#454a53',x,y,16,16);if(hash(x*y+x)>.7){R(g,'#6f7f5a',x+4,y+7,5,2);R(g,'#6f7f5a',x+6,y+5,1,4)}}R(g,'#33303a',34,48,172,5)}
function hanhlang(g){const W=192,H=112;tuong(g,W,'#7a7c94','#8486a0','#4f5168',18);gachSan(g,W,48,H,'#8f8da2','#868499',16);for(let i=0;i<3;i++){const x=14+i*64;box(g,'#4a3c46',x,6,26,42);R(g,'#665260',x+3,9,20,39);R(g,'#ffd98a',x+19,28,2,3);box(g,PAPER,x+9,13,8,5)}box(g,'#dfe3f0',90,2,16,4)}
function nhahat(g){const W=272,H=208;R(g,'#3a1624',0,0,W,64);for(let i=0;i<34;i++)R(g,i%2?'#7c1f38':'#8f2b45',i*8,0,8,58);R(g,'#caa35a',0,56,W,3);R(g,'#8a5a3e',0,59,W,5);for(let y=64;y<H;y+=16)for(let x=0;x<W;x+=16)R(g,(x+y)/16%2?'#5a2434':'#522030',x,y,16,16)}
const canghe=(g,x,y,quay)=>{R(g,INK,x+1,y-4,14,18);R(g,quay?'#7c1f38':'#a02b43',x+2,y-3,12,quay?14:8);if(!quay)R(g,'#c9455c',x+2,y+6,12,5);R(g,'#4a1422',x+3,y+12,2,2);R(g,'#4a1422',x+11,y+12,2,2)};
Object.assign(TOY,{ghe1(g,x,y){canghe(g,x,y,1)},ghe2(g,x,y){canghe(g,x,y,0)}});
Object.assign(ROOM,{
 trong:{w:10,h:12,wall:0,art:g=>R(g,'#000',0,0,160,192)},
 phongkhach:{w:12,h:10,wall:3,art:phongkhach,con:3},
 phongve:{w:14,h:11,wall:3,art:phongve},
 nhathi:{w:16,h:11,wall:3,art:nhathi},
 nhave:{w:10,h:8,wall:3,art:nhave},
 cau:{w:26,h:7,wall:4,art:cauvuotArt,night:.28,lamps:[60,210,350].map(x=>[x,40,70,'190,200,255']),mua:1},
 nhajarvis:{w:11,h:10,wall:3,art:nhajarvis,night:.2,lamps:[[88,60,80,'255,200,120']]},
 sanbo:{w:15,h:10,wall:3,art:sanbo,night:.3,lamps:[[120,70,90,'190,200,255']]},
 hanhlang:{w:12,h:7,wall:3,art:hanhlang,night:.34,lamps:[[98,20,90,'210,220,255']]},
 nhahat:{w:17,h:13,wall:4,art:nhahat,night:.34,lamps:[[136,50,100,'255,214,150']]}
});
const chiTranhThoi=()=>{enter('trong',5,6);hero.hide=1;marker=null;goal('')}; // cảnh chỉ có tranh, không có phòng
