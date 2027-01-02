/* ==================== CHỈ SỐ QUÁI, ĐẠN, NỀN DUNGEON, ĐÒN CỦA BOSS ==================== */
const QUAI={
 /* Chapter 2 */
 keomut:{hp:7,r:8,co:30,mau:'#ff7fa6',ai:AI.rinh(36),nhun:7,tinh:1,loi:['Ơ… mình vừa làm gì vậy?','Đầu mình nhẹ hẳn.']},
 keodeo:{hp:12,r:9,co:32,mau:'#86d993',ai:AI.rinh(26,{gan:46,vl:190,cho:.55,nghi:1.1}),nhun:5,tinh:1,nang:1,loi:['Nó bảo uống vào là hết đau.','Xin lỗi. Hồi trước mình hiền lắm.']},
 banhquy:{hp:8,r:8,co:30,mau:'#d9a566',ai:AI.ban(24,{k:'vun',n:1}),nhun:4,tinh:1,loi:['Mình chỉ định ngủ một chút thôi.','Nó ở trên kia.']},
 /* Chapter 3 */
 linh:{hp:9,r:8,co:32,mau:'#c9384a',ai:AI.ban(30,{k:'vien',n:1,nhip:1.5,vd:95}),nhun:9},
 hopbat:{hp:11,r:9,co:32,mau:'#f2b13c',ai:AI.hop({k:'keo'}),hinh:e=>e.st=='mo'?'mo':'',nang:1,giap:e=>e.hien_lanh,lat:0},
 xe:{hp:9,r:9,co:30,mau:'#e8553f',ai:AI.xe(190),nang:1},
 /* Chapter 4 */
 phongbi:{hp:10,r:8,co:28,mau:'#f2e6cd',ai:AI.rinh(44,{gan:34,cho:.34}),nhun:10},
 hoadon:{hp:7,r:7,co:28,mau:'#fbf7ec',bay:1,ai:AI.ban(38,{k:'dau',n:1,nhip:2.1,xa:50})},
 nguoigiay:{hp:13,r:8,co:32,mau:'#f4efe2',ai:AI.quay(54),hinh:e=>e.nhin?'quay':''},
 /* Chapter 5 */
 manocanh:{hp:15,r:8,co:34,mau:'#e6d3b4',ai:AI.rinh(28,{gan:40,vl:165,cho:.5}),nang:1},
 co:{hp:9,r:7,co:32,mau:'#2a2733',ai:AI.xe(165,{cheo:1}),nhun:8},
 khongmat:{hp:10,r:8,co:32,mau:'#77758a',ai:AI.ban(26,{k:'chi',n:3,xoe:.6,nhip:2.3})},
 /* Chapter 6 */
 tao:{hp:8,r:9,co:28,mau:'#d23a3f',ai:AI.lan(76),lat:0},
 dep:{hp:18,r:10,co:38,mau:'#b0684a',ai:AI.xe(200,{cheo:1}),nang:1},
 kien:{hp:7,r:7,co:26,mau:'#4b3634',ai:AI.rinh(52,{gan:30,cho:.28,nghi:.5}),nhun:12},
 /* Chapter 7 */
 ghe:{hp:13,r:10,co:34,mau:'#c9455c',ai:AI.rinh(30,{gan:36,vl:170,cho:.5}),nang:1},
 mic:{hp:9,r:8,co:32,mau:'#aeb3c0',ai:AI.ban(22,{k:'vong',n:1,nhip:1.7,vd:84})},
 gang:{hp:9,r:8,co:30,mau:'#fbfaf4',bay:1,ai:AI.rinh(46,{gan:42,vl:190,cho:.34}),hinh:e=>e.st=='lao'?'lao':''}
};
/* kẹo tỉnh lại thay vì chết */
for(const k of['keomut','keodeo','banhquy'])QUAI[k].khichet=(tr,e)=>{if(!e.phu&&Math.random()<.75)noi(e.x,e.y-26,e.loi[Math.random()*e.loi.length|0],1900,'nho')};

/* ---- đạn ---- */
function veDan(g,q,t){const x=q.x,y=q.y,k=q.k;g.save();g.translate(x,y);
 if(k=='dan'){g.fillStyle=INK;g.font='700 15px sans-serif';g.textAlign='center';g.fillText('♪',0,5);g.fillStyle=['#ff7fa6','#ffd34a','#a6e3dc'][(q.vx*7+q.vy|0)&1];g.fillText('♪',-.8,4);g.textAlign='left'}
 else if(k=='tranh'){g.rotate(-t*6);g.fillStyle='#17131c';g.beginPath();g.arc(0,0,6.5,0,7);g.fill();g.strokeStyle='#efe7d6';g.lineWidth=1.3;for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,8-i*1.6,6-i,i,0,4.4);g.stroke()}}
 else if(k=='chi'){g.rotate(Math.atan2(q.vy,q.vx));R(g,INK,-6,-1.5,12,3);R(g,q.me?'#fff':'#6d6872',-5,-.8,9,1.6)}
 else if(k=='vien'||k=='nua'){g.rotate(q.g);R(g,INK,-5.5,-3.5,11,7);R(g,'#d8435c',-4.5,-2.5,4.5,5);R(g,'#f3e7da',0,-2.5,4.5,5)}
 else if(k=='vun'||k=='keo'){R(g,INK,-4,-4,8,8);R(g,k=='vun'?'#d9a566':'#8f5bc4',-3,-3,6,6);R(g,'#fff',-2,-2,1.5,1.5)}
 else if(k=='the'){g.rotate(q.g*.7);R(g,INK,-6,-4,12,8);R(g,'#fbfaf6',-5,-3,10,6);R(g,'#8d2f42',-4,-2,3,2);R(g,'#9a95a5',-4,1,8,.8)}
 else if(k=='dau'){g.rotate(q.g*.3);R(g,INK,-5,-5,10,10);R(g,'#d23b4a',-4,-4,8,8);R(g,'#fff3ea',-2.5,-2.5,5,1);R(g,'#fff3ea',-2.5,0,5,1)}
 else if(k=='thu'){g.rotate(q.g*.4);R(g,INK,-7,-5,14,10);R(g,'#f2e6cd',-6,-4,12,8);g.strokeStyle=INK;g.lineWidth=.8;g.beginPath();g.moveTo(-6,-4);g.lineTo(0,1);g.lineTo(6,-4);g.stroke();R(g,'#d23b4a',2,-3,3,3)}
 else if(k=='mong'){g.rotate(Math.sin(t*9+x)*.3);g.fillStyle=INK;g.beginPath();g.arc(0,-2,8,0,3.14);g.fill();g.fillStyle='#fffdf4';g.beginPath();g.arc(0,-1.3,6.4,0,3.14);g.fill();R(g,'#b32a45',-5.4,.3,10.8,1.5)}
 else if(k=='tao'){g.rotate(q.g*.6);g.fillStyle=INK;g.beginPath();g.arc(0,0,7,0,7);g.fill();g.fillStyle='#d23a3f';g.beginPath();g.arc(0,0,6,0,7);g.fill();R(g,'#fff',-3,-3,2,2);R(g,INK,0,-8,1.2,3)}
 else if(k=='vong'){const a=Math.atan2(q.vy,q.vx);g.rotate(a);g.strokeStyle=INK;g.lineWidth=3.6;for(const w of[1,0]){g.strokeStyle=w?INK:'#ffd34a';g.lineWidth=w?3.6:1.8;g.beginPath();g.arc(-6,0,q.r+4,-.9,.9);g.stroke()}}
 else if(k=='dao'){g.rotate(Math.atan2(q.vy,q.vx));R(g,INK,-8,-2.5,16,5);R(g,'#cfd6dc',0,-1.5,7,3);R(g,'#8a5a3e',-7,-1.5,6,3)}
 else if(k=='giay'){g.rotate(Math.atan2(q.vy,q.vx));g.fillStyle=INK;g.beginPath();g.moveTo(9,0);g.lineTo(-7,-6);g.lineTo(-4,0);g.lineTo(-7,6);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(7,0);g.lineTo(-5,-4);g.lineTo(-3,0);g.lineTo(-5,4);g.fill()}
 else{g.fillStyle='#fff';g.beginPath();g.arc(0,0,q.r,0,7);g.fill()}g.restore()}

/* ---- nền ---- */
const hs=(i,j,k=0)=>hash(i*13.7+j*5.3+k);
const NEN={
 choc:{ngoai:'#2a1420',
  san(g,x,y,i,j){R(g,(i+j)%2?'#e7b98d':'#e2b184',x,y,16,16);R(g,'#c99467',x,y+15,16,1);R(g,'#c99467',x+15,y,1,16);R(g,'#f3cfa6',x,y,15,.5);if(hs(i,j)>.8){R(g,'#ff9fb8',x+4+hs(i,j,1)*7,y+5+hs(i,j,2)*6,3,1.5)}if(hs(i,j,3)>.86)R(g,'#a6e3dc',x+9,y+4,1.5,3)},
  tuong(g,x,y,i,j,a){R(g,'#4a2418',x,y,16,16);box(g,'#6b3a26',x+1,y+1,14,13);R(g,'#8a5236',x+2,y+2,12,2);R(g,'#56301f',x+4,y+6,8,5);R(g,'#7d4730',x+4,y+6,8,1);if(a(i,j-1)!='#'){R(g,'#fff6e8',x,y-2,16,4);R(g,'#fff6e8',x+2+hs(i,j)*6,y+2,4,3+hs(i,j,1)*4)}},
  vuc(g,x,y,i,j){R(g,'#5b2e1e',x,y,16,16);R(g,'#74402a',x+hs(i,j)*8,y+4,7,1);R(g,'#8a5236',x+hs(j,i)*6,y+11,8,1)},
  cong(g,x,y,t){for(let i=0;i<2;i++){R(g,INK,x+1+i*8,y-8,6,22);R(g,i?'#ff7fa6':'#fff2ee',x+2+i*8,y-7,4,20);for(let k=0;k<4;k++)R(g,i?'#fff2ee':'#ff7fa6',x+2+i*8,y-5+k*5,4,2)}}},
 do:{ngoai:'#241833',
  san(g,x,y,i,j){R(g,(i+j)%2?'#7f6fae':'#8678b6',x,y,16,16);R(g,'#6c5d9a',x,y+15,16,1);if((i+j*3)%7==0){R(g,'#ffe07a',x+6,y+6,4,4)}if((i*2+j)%9==0){R(g,'#a796d4',x+3,y+7,10,1.5)}},
  tuong(g,x,y,i,j,a){const c=['#e0b070','#8fb4d0','#d98a92','#9ec48f'][(i*3+j*5)%4];R(g,INK,x,y-2,16,18);box(g,c,x+1,y-1,14,13);R(g,tint(c,.7),x+1,y+12,14,3);R(g,'rgba(255,250,240,.7)',x+3,y+1,10,9);g.fillStyle=INK;g.font='700 10px Mali,sans-serif';g.textAlign='center';g.fillText('ABCKSTRM'[(i*7+j*3)%8],x+8,y+9.2);g.textAlign='left'},
  vuc(g,x,y){R(g,'#1b1230',x,y,16,16)},
  cong(g,x,y,t){R(g,INK,x,y+2,16,9);R(g,'#c9384a',x,y+3,16,3);R(g,'#fff3dc',x,y+6,16,3);R(g,INK,x+5,y-6,6,20);R(g,'#ffd34a',x+6,y-5,4,18)}},
 giay:{ngoai:'#1a1626',
  san(g,x,y,i,j){R(g,'#d8d0c0',x,y,16,16);R(g,'#a9b6c9',x,y+5,16,.7);R(g,'#a9b6c9',x,y+12,16,.7);if(i%6==2)R(g,'#d98a92',x+3,y,.7,16);if(hs(i,j)>.84){R(g,'#efe8da',x+2,y+3,11,8);R(g,'#9a93a4',x+4,y+5,7,.8);R(g,'#9a93a4',x+4,y+7.5,5,.8)}if(hs(i,j,4)>.93){R(g,'rgba(210,59,74,.75)',x+4,y+4,8,8);R(g,'#f6ded8',x+6,y+6,4,1);R(g,'#f6ded8',x+6,y+9,4,1)}},
  tuong(g,x,y,i,j,a){R(g,INK,x,y-3,16,19);for(let k=0;k<5;k++){R(g,k%2?'#efe4cd':'#dccdb0',x+(k%2)*.8,y+12-k*3.6,15,3.1);R(g,'#b8a888',x+(k%2)*.8,y+14.6-k*3.6,15,.5)}if(hs(i,j)>.55){R(g,'#d23b4a',x+9,y-1,4,4)}R(g,'#fffaf0',x,y-3,16,.8)},
  vuc(g,x,y){R(g,'#110d1b',x,y,16,16)},
  cong(g,x,y,t){R(g,INK,x,y-7,16,21);R(g,'#7c4b34',x+.5,y-6,15,19);R(g,'#5d3626',x+2,y-3,12,14);R(g,'#caa35a',x+6,y,4,4);R(g,INK,x+7,y+1,2,2)}},
 chi:{ngoai:'#f6f4ee',
  san(g,x,y,i,j){R(g,'#b9d3b4',x,y,16,16);R(g,(i+j)%2?'#a9c8a6':'#c2d9ba',x+1,y+1,14,14);if(hs(i,j)>.75){R(g,'#ffb0c4',x+4+hs(i,j,1)*6,y+5,2.5,2.5);R(g,'#ffe07a',x+4.8+hs(i,j,1)*6,y+5.8,1,1)}if(hs(i,j,2)>.7)for(let k=0;k<3;k++)R(g,'#86ad84',x+3+k*3,y+9-k%2,1,4)},
  tuong(g,x,y,i,j,a){R(g,INK,x,y-5,16,21);R(g,'#c79a45',x+1,y-4,14,17);R(g,['#8fb4d0','#e7b6a0','#b6a3d4','#a8c3a0'][(i*3+j)%4],x+3,y-2,10,12);R(g,'#4a3a42',x+5,y+6,6,4);R(g,'#e9bd9c',x+6,y+1,4,4);R(g,'#8a6a2f',x+1,y+13,14,2)},
  vuc(g,x,y,i,j){R(g,'#faf8f3',x,y,16,16);if(hs(i,j)>.6)R(g,'rgba(40,34,52,.14)',x+3,y+8,9,.7)},
  cong(g,x,y,t){for(let k=0;k<4;k++){const u=(hash(k+(t*4|0)%3)-.5)*1.4;g.strokeStyle='#2a2733';g.lineWidth=1.2;g.beginPath();g.moveTo(x+u,y-4+k*5);g.lineTo(x+16-u,y-2+k*5+u);g.stroke()}g.beginPath();g.moveTo(x+4,y-6);g.lineTo(x+5,y+14);g.moveTo(x+12,y-6);g.lineTo(x+11,y+14);g.stroke()}},
 nha:{ngoai:'#1d1216',
  san(g,x,y,i,j){const c=Math.floor(i/3)%2?'#b98258':'#b07a52';R(g,c,x,y,16,16);if(i%3==0)R(g,'#7d5236',x,y,1.5,16);R(g,'rgba(90,50,30,.3)',x+4+hs(i,j)*7,y,1,16);if((j+Math.floor(i/3)*4)%9==0)R(g,'#7d5236',x,y,16,1.5);if(hs(i,j,3)>.93){R(g,'#e6d5b8',x+5,y+6,4,3)}},
  tuong(g,x,y,i,j,a){R(g,'#3f2619',x,y-6,16,22);R(g,'#6b4029',x+1,y-6,14,20);R(g,'#8a5738',x+3,y-6,3,20);R(g,'#55301f',x+12,y-6,2,20)},
  gam(g,x,y,i,j){NEN.nha.san(g,x,y,i,j);R(g,'rgba(20,8,14,.45)',x,y,16,16)},
  vuc(g,x,y){R(g,'#120a0e',x,y,16,16)},
  cong(g,x,y,t){R(g,INK,x,y-10,16,24);R(g,'#e9dcc6',x+.5,y-9,15,22);R(g,'#c9b79a',x+2,y-6,12,16);R(g,'#8a6a4a',x+12,y+1,2,3)}},
 hat:{ngoai:'#12080f',
  san(g,x,y,i,j){R(g,(i+j)%2?'#7a2338':'#82283e',x,y,16,16);R(g,'#64192c',x,y+15,16,1);if((i+j)%4==0){R(g,'#b8893f',x+7,y+7,2,2)}},
  tuong(g,x,y,i,j,a){R(g,INK,x,y-6,16,21);R(g,'#a02b43',x+1,y-5,14,12);R(g,'#c9455c',x+2,y-4,12,2);R(g,'#64192c',x+1,y+7,14,7);R(g,'#4a1422',x+1,y+7,14,1.5);R(g,'#caa35a',x+6.5,y+9,3,2)},
  vuc(g,x,y){R(g,'#0a0408',x,y,16,16)},
  cong(g,x,y,t){const u=Math.sin(t*2+x*.1)*1;for(let k=0;k<4;k++)R(g,k%2?'#a3324f':'#7c1f38',x+k*4,y-12+u*(k%2),4,26);R(g,'#caa35a',x,y-13,16,2)}},
 /* ngoài đời thật */
 xuongve:{ngoai:'#15130f',san(g,x,y,i,j){R(g,j%2?'#8d7c66':'#86765f',x,y,16,16);R(g,'#6f614e',x,y+15,16,1);if((i*5+j*3)%7==0)R(g,'#6f614e',x+6,y,1,16);if(hs(i,j)>.8)R(g,['#5f7a66','#a3324f','#4a5a8a','#2a2733'][(i+j)%4],x+3+hs(i,j,2)*8,y+4+hs(i,j,1)*8,3,2)},
  tuong(g,x,y,i,j,a){R(g,'#4e5a50',x,y-6,16,22);R(g,'#5f6d60',x,y-6,16,16);R(g,'#3d463f',x,y+10,16,5)},vuc(g,x,y){R(g,'#000',x,y,16,16)},cong(g,x,y){R(g,'#5a3428',x,y-8,16,22)}},
 cauvuot:{ngoai:'#0d1024',san(g,x,y,i,j){R(g,(i+j)%2?'#565a72':'#5b5f78',x,y,16,16);R(g,'#4a4e66',x,y+15,16,1);if(hs(i,j)>.68){g.fillStyle='rgba(190,205,255,.18)';g.beginPath();g.ellipse(x+8,y+9,6,2.6,0,0,7);g.fill()}},
  tuong(g,x,y,i,j,a){if(a(i,j+1)=='.'||a(i,j-1)=='.'){R(g,'#2a2d44',x,y,16,16);R(g,'#9aa3bd',x,y+1,16,2);R(g,'#9aa3bd',x,y+8,16,1.5);for(let k=0;k<4;k++)R(g,'#7f88a4',x+1+k*4,y+2,1.2,13)}else R(g,'#15182e',x,y,16,16)},vuc(g,x,y){R(g,'#0d1024',x,y,16,16)},cong(g,x,y){R(g,'#9aa3bd',x,y,16,4)}},
 sankhau:{ngoai:'#0b0c1a',san(g,x,y,i,j){R(g,j%2?'#6d5a4c':'#675547',x,y,16,16);R(g,'#4f4136',x,y+15,16,1);if((i*3+j)%5==0)R(g,'#4f4136',x+7,y,1,16);if(hs(i,j)>.86)R(g,'#7f8a5a',x+4,y+6,6,2)},
  tuong(g,x,y,i,j,a){R(g,INK,x,y-5,16,21);R(g,'#2c2833',x+1,y-4,14,18);g.fillStyle='#4d4858';g.beginPath();g.arc(x+8,y+5,5,0,7);g.fill();g.fillStyle='#1a1720';g.beginPath();g.arc(x+8,y+5,2.4,0,7);g.fill()},vuc(g,x,y){R(g,'#0b0c1a',x,y,16,16)},cong(g,x,y){R(g,'#333',x,y,16,10)}}
};

/* ---- nhạc đánh nhau ---- */
Object.assign(SONGS,{
 boss:{bpm:142,w:'sawtooth',v:.045,len:1.6,a:[45,45,57,45,48,45,56,45,45,45,57,45,52,51,48,47,41,41,53,41,45,41,52,41,43,43,55,43,50,48,47,44],pad:[[57,60],[57,63],[53,57],[55,58]]},
 that:{bpm:96,w:'sine',v:.17,len:3,a:[33,0,0,33,0,0,34,0,33,0,0,33,0,0,32,0],pad:[[57,58],[56,62]]},
 giay:{bpm:112,w:'triangle',v:.09,a:[52,0,55,59,0,58,55,0,50,0,53,57,0,56,53,0,48,0,52,55,0,54,52,0,47,0,50,54,0,53,50,0],pad:[[40,47],[38,45],[36,43],[35,42]]},
 chi:{bpm:88,w:'sine',v:.13,a:[64,0,71,0,69,67,0,0,62,0,69,0,67,66,0,0,60,0,67,0,66,64,0,0,59,0,66,0,64,63,0,0],pad:[[45,52],[43,50],[41,48],[40,47]]},
 nha:{bpm:104,w:'square',v:.032,a:[45,0,0,52,51,0,0,45,0,0,50,49,0,0,45,44,0,0,48,0,47,0,0,44,0,0,45,0,40,0,39,0],pad:[[33,40],[32,39]]},
 hat:{bpm:100,w:'square',v:.04,a:[60,0,64,0,67,0,64,0,59,0,62,0,67,0,62,0,57,0,60,0,64,0,60,0,55,0,59,0,62,65,62,59],pad:[[48,55],[47,55],[45,52],[43,50]]}});

/* ==================== BOSS ==================== */
/* màn boss hiện hình. Lần đầu: điềm báo bò lại gần, tim đập → tối → áp sát → im → đập thẳng vào mặt, tên cào lên. Gặp lại thì chỉ còn cú đập cuối.
   Không quá ba lần đổi sáng tối một giây; ai tắt hiệu ứng chuyển động thì chỉ có tranh đứng yên đổi nhau. */
const DAGAP={},TIENGBOSS={med:[['sine',74,.05],['sine',78,.05]],businessman:[['square',40,.03],['square',46,.03]],collector:[['triangle',88,.06],['square',34,.03]],portrait:[['triangle',83,.07],['triangle',82,.07]],vermin:[['sawtooth',45,.05],['sawtooth',46,.05]],audience:[['square',52,.03],['triangle',64,.05]]};
const gamRu=(v=1)=>{if(!ac||mute)return;const t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o2.type='sawtooth';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(34,t+1.1);o2.frequency.setValueAtTime(159,t);o2.frequency.exponentialRampToValueAtTime(37,t+1.2);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.26*v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+1.5);o.connect(g);o2.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+1.6);o2.stop(t+1.6);hit(t,.5*v,.5)};
const TENBOSS=(g,t,ten)=>{ // tên cào lên từng chữ
 const s='THE '+ten.toUpperCase(),w=Math.min(20,216/s.length);g.save();g.translate(136,184);g.rotate(-.025);const W=s.length*w/2+12,k=calm?1:Math.min(1,t/.16);g.fillStyle='#07050a';g.beginPath();for(let i=0;i<=24;i++)g.lineTo(-W+2*W*k*i/24,-14+Math.sin(i*2.3)*2.2);for(let i=24;i>=0;i--)g.lineTo(-W+2*W*k*i/24,13+Math.sin(i*1.9+1)*2.4);g.fill();
 g.textAlign='center';g.textBaseline='middle';const n=calm?99:(t-.14)/.05;for(let i=0;i<s.length&&i<n;i++){const j=calm?0:seed,x=(i-(s.length-1)/2)*w;g.save();g.translate(x+Math.sin(i*7+j*5)*.5,Math.sin(i*5+j*3)*.9);g.rotate(Math.sin(i*3.7+j*2)*.06);g.font=`700 ${w*1.28+Math.sin(i*4)*2}px Mali`;g.fillStyle='#e02a4a';g.fillText(s[i],1,.9);g.fillStyle='#fff6ea';g.fillText(s[i],0,0);g.restore()}
 g.strokeStyle='#07050a';g.lineWidth=.7;g.beginPath();for(let i=0;i<5;i++){const x=-W*.8+i*W*.4;if(t>.3+i*.05||calm){g.moveTo(x+8,-11);g.lineTo(x-5,11)}}g.stroke();g.restore()};
const gioithieu=async(ten,...loi)=>{const f=(a,t,p,x,y)=>ongkinh(g_,a,t,p,x);let g_;const den=()=>{g_.fillStyle='#050308';g_.fillRect(0,0,272,208)},bat=()=>performance.now()/1000;const cu=DAGAP[ten];DAGAP[ten]=1;
 const dat=ve=>{const t0=bat();picture((g,t)=>{g_=g;g.save();g.beginPath();g.rect(0,0,272,208);g.clip();ve(t,bat()-t0);g.restore()},1);$('item').classList.add('tran')};
 const tim=(m=31,v=.3)=>{blip(m,.15,v,'triangle');setTimeout(()=>blip(m-2,.13,v*.66,'triangle'),170)};
 song=null;
 if(!cu){
  const L=2.5;dat((t,u)=>{const k=Math.min(1,u/L);ongkinh(g_,'b'+ten+'1',t,[.5,.5,calm?1:1.02+.26*k*k]);if(!calm){const a=Math.max(0,1-u/.5);g_.globalAlpha=a;den();g_.globalAlpha=Math.max(0,Math.min(1,(u-L+.1)/.1));den();g_.globalAlpha=1}});
  tim();await sleep(900);tim(31,.34);for(const[w,m,v]of TIENGBOSS[ten]||[])blip(m,1.5,v,w);await sleep(760);tim(32,.38);await sleep(560);tim(33,.42);await sleep(330);
  dat(()=>den());await sleep(520);
  const g0=.95;dat((t,u)=>{const k=Math.min(1,u/g0),r=calm?0:.5+k*1.6;g_.save();g_.translate(Math.sin(u*61)*r,Math.cos(u*53)*r);ongkinh(g_,'b'+ten+'2',t,[.5,.5,calm?1:1.05+.5*k*k]);g_.restore()});blip(91,.9,.05,'sawtooth');blip(90,.9,.05,'sawtooth');blip(28,.9,.2,'sawtooth');await sleep(g0*1000);
  dat(()=>den());await sleep(620)}
 /* cú đập */
 dat((t,u)=>{const k=calm?1:Math.min(1,u/.14),z=1.02+.8*(1-k)*(1-k)+(calm?0:.008*Math.sin(u*1.9)),r=calm?0:Math.max(0,1-u/.75)*5;g_.save();g_.translate(Math.sin(u*70)*r,Math.cos(u*57)*r*.8);ongkinh(g_,'boss'+ten,t,[.5,.5,z],calm?0:Math.sin(u*41)*r*.0035);g_.restore();if(!calm&&u<.12){g_.globalAlpha=.85*(1-u/.12);g_.fillStyle='#fff0e6';g_.fillRect(0,0,272,208);g_.globalAlpha=1}if(u>.55)TENBOSS(g_,u-.55,ten)});
 gamRu(cu?.7:1);blip(26,1.6,.24,'sawtooth');blip(27,1.5,.16,'sawtooth');await sleep(560);for(let i=0;i<4;i++){blip(70+i*3,.03,.06,'square');await sleep(75)}await sleep(cu?500:900);$('item').classList.remove('tran');for(const l of loi)await talk(l);if(!loi.length)await pause(1500);noPicture()};
const BOSS={
 /* ---- Chapter 2 ---- */
 med:{ten:'THE MED',hinh:'med',hp:150,r:24,cao:40,co:104,mau:'#d8435c',nhun:3,canh:b=>b.hp<b.max*.5?'nut':'',
  async mo(b,tr){b.lo=1;await sleep(500);await gioithieu('med','Một viên thuốc rất to.',['astra','worry','…Cậu là thứ mọi người uống vào hả?']);await talk('Nó cười. Mấy cái kẹo phía sau đứng thẳng dậy cùng một lúc.')},
  don:function*(b,tr){const nut=()=>b.hp<b.max*.5;for(;;){
   yield DON.toi(b,...DON.gioihan(tr,tr.P.x+(Math.random()-.5)*60,tr.P.y-58),.9);DON.tron(tr,b.x,b.y-34,nut()?16:11,nut()?82:68,'vien');blip(50,.2,.1);yield .8;if(nut()){DON.tron(tr,b.x,b.y-34,14,60,'vien',{a:.2});yield .6}
   DON.nói(b,['Hết đau rồi.','Ngoan nào.','Thêm một viên nữa nhé.'][b.t%3|0]);for(let i=0;i<(nut()?10:7);i++){const[x,y]=DON.quanh(tr,56);DON.roi(tr,x,y,{r:14,T:.95,c:'#d8435c',roi:(g,z,u)=>{g.save();g.translate(z.x,z.y-70*(1-u));g.scale(1.5,1.5);veDan(g,{x:0,y:0,vx:0,vy:0,k:'vien',g:u*6},0);g.restore()}});yield .2}yield .9;
   if(tr.E.filter(e=>!e.chet).length<2){DON.nói(b,'Dậy. Uống đi.');for(const k of nut()?['keomut','keodeo','keomut']:['keomut','banhquy']){const[x,y]=DON.quanh(tr,70);tr.taoQ(k,x,y)}for(let i=0;i<4;i++)blip(60+i*3,.16,.07,'sine');yield 1.4}
   for(let j=0;j<(nut()?3:2);j++){const a=Math.atan2(tr.P.y-b.y,tr.P.x-b.x);b.ldx=2;yield .32;b.ldx=0;yield DON.toi(b,...DON.gioihan(tr,b.x+Math.cos(a)*120,b.y+Math.sin(a)*120),.42,0);tr.rung=.25;blip(30,.2,.14,'triangle');yield .4}yield .7}},
  async sau(b,tr){for(const e of tr.E)e.chet=e.chet||1;await talk('Lớp vỏ nứt ra. Bên trong chỉ toàn bột trắng.','Mấy cái kẹo nhìn nhau. Rồi chúng nhìn xuống tay mình.',['astra','down','…Không phải lỗi của mấy cậu đâu.'])}},
 /* ---- Chapter 3 ---- */
 businessman:{ten:'THE BUSINESSMAN',hinh:'businessman',hp:165,r:18,cao:44,co:112,mau:'#2b2f47',quay:1,canh:b=>b.hp<b.max*.5?'nut':'',
  async mo(b,tr){b.lo=1;await sleep(500);await gioithieu('businessman','Một người đàn ông mặc vest, rất cao. Ông ta cúi chào.');noi(b.x,b.y-100,'Mời cháu ngồi.',1800,'boss');await sleep(1200);await talk(['astra','ok','…Không có cái ghế nào hết.'])},
  don:function*(b,tr){const nut=()=>b.hp<b.max*.5,L=['Công ty rất tiếc.','Anh đừng hiểu lầm.','Chuyện này không có gì cá nhân.','Mong anh thông cảm.','Chúng tôi sẽ liên lạc lại.'];let i=0;for(;;){
   b.nghieng=.12;yield .35;b.nghieng=0;DON.nói(b,L[i++%5]);for(let j=0;j<(nut()?4:3);j++){DON.nham(tr,b.x,b.y-46,nut()?7:5,1.2,104,'the');blip(66,.06,.06);yield .55}yield .5;
   yield DON.toi(b,...DON.gioihan(tr,tr.P.x+(Math.random()<.5?-64:64),tr.P.y-10),.8);/* đóng dấu */
   for(let j=0;j<(nut()?9:6);j++){const[x,y]=DON.quanh(tr,j%3?52:4);DON.roi(tr,x,y,{w:26,h:22,T:.8,c:'#d23b4a',tieng:33});yield .16}yield .9;
   DON.nói(b,'Bắt tay nào.');const P=tr.P,ng=Math.abs(P.x-b.x)>Math.abs(P.y-b.y);/* cánh tay vươn dài */
   for(let j=0;j<(nut()?2:1);j++){const a=Math.atan2(P.y-b.y,P.x-b.x),z=[];for(let n=1;n<=9;n++)z.push(DON.roi(tr,b.x+Math.cos(a)*n*19,b.y+Math.sin(a)*n*19,{r:10,T:.75+n*.02,keo:.3,tieng:0,c:'#fbfaf6',ve:(g,z_,u)=>{g.globalAlpha=z_.no?1:.2+.3*u;g.strokeStyle=z_.no?'#2b2f47':'#fff';g.lineWidth=z_.no?9:3;if(n==9&&z_.no){g.fillStyle='#fbfaf6';g.beginPath();g.arc(z_.x,z_.y-12,8,0,7);g.fill()}else{g.beginPath();g.moveTo(z_.x-Math.cos(a)*10,z_.y-Math.sin(a)*10-12);g.lineTo(z_.x+Math.cos(a)*10,z_.y+Math.sin(a)*10-12);g.stroke()}g.globalAlpha=1}}));yield 1.3}
   if(tr.E.filter(e=>!e.chet).length<2){DON.nói(b,'Mấy món này hết hạn hợp đồng rồi.');for(const k of nut()?['linh','xe','linh']:['linh','xe']){const[x,y]=DON.quanh(tr,80);tr.taoQ(k,x,y)}yield 1}yield .5}},
  async sau(b,tr){await talk('Ông ta phủi vai áo, nhặt cặp lên.');noi(b.x,b.y-60,'Cảm ơn cháu đã dành thời gian.',2000,'boss');await sleep(1600)}},
 /* ---- Chapter 4 ---- */
 collector:{ten:'THE COLLECTOR',hinh:'collector',hp:175,r:20,cao:46,co:118,mau:'#f1e7d2',nhun:1.4,canh:b=>b.soi?'mo':'',
  async mo(b,tr){b.lo=1;await sleep(500);await knock();await gioithieu('collector','Giấy xếp chồng lên giấy, cao tới trần.',['astra','panic','…']);await talk('Con mắt nhìn qua cái lỗ. Nó tìm xem trong nhà có ai không.')},
  don:function*(b,tr){const nut=()=>b.hp<b.max*.5;let n=0;for(;;){
   for(let j=0;j<(nut()?5:4);j++){DON.nham(tr,b.x+(j%2?30:-30),b.y-50,nut()?4:3,.7,92,'thu');blip(62,.05,.05);yield .5}yield .5;
   /* gõ cửa: đứng yên */
   tr.gocua&&tr.gocua(nut()?2.6:2.2);yield 1.5;b.soi=1;yield nut()?2.8:2.4;b.soi=0;yield .5;
   if(n++%2==0){DON.nói(b,'Tịch thu.');const P=tr.P;yield .5;tr.khoa=nut()?11:8;HT.ve(tr);sfx('XOẸT',50,40);blip(36,.3,.16,'sawtooth');yield .7}
   yield DON.toi(b,...DON.gioihan(tr,tr.P.x,tr.P.y-54),1);for(let k=0;k<(nut()?3:2);k++){const y=tr.P.y-4,q=tr.phong;for(let x=q.x0;x<=q.x1;x+=2)DON.roi(tr,x*T+16,y,{w:32,h:15,T:.85,c:'#d23b4a',tieng:x==q.x0?35:0});yield .8}yield .6;
   if(tr.E.filter(e=>!e.chet).length<2){for(const k of['phongbi','hoadon']){const[x,y]=DON.quanh(tr,80);tr.taoQ(k,x,y)}yield .7}yield DON.toi(b,b.x0,b.y0,.8)}},
  async sau(b,tr){await talk('Từng tờ rơi xuống. Trên tờ nào cũng có cùng một cái tên. Nét mực nhoè, không đọc được.')}},
 /* ---- Chapter 5 ---- */
 portrait:{ten:'THE PORTRAIT',hinh:'portrait_',hp:180,r:30,cao:44,co:122,mau:'#e6bd63',canh:b=>String(b.pha),
  async mo(b,tr){b.lo=1;await sleep(500);await gioithieu('portrait','Một tấm ảnh gia đình. To hơn cả bức tường treo nó.');DON.nói(b,'Cười lên.',1800);await sleep(1500)},
  moi(b,tr){const u=b.hp/b.max,p=u>.74?0:u>.48?1:u>.22?2:3;if(p>b.pha){b.pha=p;sfx('RẸT',50,30);blip(85,.3,.12,'sawtooth');tr.B=[];for(let i=0;i<14;i++)tr.Q.push({x:b.x,y:b.y-60,vx:(Math.random()-.5)*160,vy:-60*Math.random(),t:.9,c:'#fffdf4'})}},
  don:function*(b,tr){for(;;){const n=b.pha;
   /* chụp hình: đứng yên là bị đóng khung */
   DON.nói(b,['Cười lên.','Nhìn vào đây nào.','Đừng có khóc.','Cười lên.'][n]);for(let j=3;j>0;j--){sfx(String(j),50,26);blip(70,.1,.09);yield .55}tr.chop=.35;blip(92,.25,.16);if(!(tr.P.dx||tr.P.dy)&&tr.P.lu<=0){if(tr.dau(1))tr.P.dongbang=1.1}yield .7;
   for(let j=0;j<2+n;j++){DON.nham(tr,b.x,b.y-50,3+n,1+n*.2,80+n*6,'mong',{r:6});yield .55}yield .4;
   yield DON.toi(b,...DON.gioihan(tr,tr.P.x,tr.P.y-52,34),.9);for(let j=0;j<4+n*2;j++){const[x,y]=DON.quanh(tr,60);DON.roi(tr,x,y,{w:30,h:24,T:.85,c:'#c79a45',roi:(g,z,u)=>{const yy=z.y-80*(1-u);R(g,INK,z.x-13,yy-20,26,21);R(g,'#c79a45',z.x-12,yy-19,24,19);R(g,'#d8cbb6',z.x-9,yy-16,18,13)}});yield .2}yield .9;
   DON.tron(tr,b.x,b.y-50,10+n*3,66,'mong',{r:6});yield .9;
   if(tr.E.filter(e=>!e.chet).length<1&&n<3){const[x,y]=DON.quanh(tr,80);tr.taoQ(['khongmat','manocanh','co'][n],x,y);yield .5}yield DON.toi(b,b.x0,b.y0,.7)}},
  async sau(b,tr){await talk('Khung ảnh ngã úp mặt xuống sàn.',['astra','blank','…'],['astra','ok','Chụp xong rồi đó.'])}},
 /* ---- Chapter 6 ---- */
 vermin:{ten:'THE VERMIN',hinh:'vermin',hp:185,r:24,cao:34,co:112,mau:'#6d4433',nhun:0,canh:b=>b.got?'got':'',
  async mo(b,tr){b.lo=1;await sleep(500);await gioithieu('vermin','Một con bọ rất to, mặc áo sơ mi của người.','Cái áo đó Astra từng thấy treo ở đâu rồi.');blip(40,.5,.1,'sawtooth');await talk('Nó nói gì đó. Nghe không ra chữ.')},
  don:function*(b,tr){const nut=()=>b.hp<b.max*.5;for(;;){
   for(let j=0;j<(nut()?6:4);j++){const[x,y]=j%2?DON.quanh(tr,40):[tr.P.x,tr.P.y];DON.roi(tr,x,y,{r:15,T:.85,c:'#d23a3f',khi:z=>{if(nut())DON.tron(tr,z.x,z.y-6,5,64,'tao',{r:5,t:1.2})},roi:(g,z,u)=>{const q={x:b.x+(z.x-b.x)*u,y:b.y-50+(z.y-b.y+50)*u-Math.sin(u*3.14)*46,k:'tao',g:u*8};veDan(g,q,0)}});blip(54,.06,.06);yield .32}yield .7;
   for(let j=0;j<(nut()?3:2);j++){const a=Math.atan2(tr.P.y-b.y,tr.P.x-b.x);b.ldx=1.5;yield .45;b.ldx=0;yield DON.toi(b,...DON.gioihan(tr,b.x+Math.cos(a)*130,b.y+Math.sin(a)*130),.46,0);tr.rung=.3;blip(28,.25,.16,'triangle');
    const c=tr.co(tr.P.x,tr.P.y)=='u';if(c){tr.lat=.3;tr.dau(1);setTimeout(()=>tr.lat=0,300)}yield .45}
   DON.nói(b,['…ẹc… ẹc…','…on… on…','…ải… ba…'][b.t%3|0]);for(let j=0;j<(nut()?3:2);j++){DON.tron(tr,b.x,b.y-30,8,58,'tao',{r:6,them:{nay:1,t:3.4}});yield .8}
   if(tr.E.filter(e=>!e.chet).length<2){for(const k of['kien','kien']){const[x,y]=DON.quanh(tr,80);tr.taoQ(k,x,y)}yield .6}yield .6}},
  async truochet(b,tr){song=null;for(const e of tr.E)e.chet=e.chet||1;b.got=1;await sleep(900);await talk('Nó dừng lại.','Nó nhặt một quả táo dưới sàn lên. Chùi vào vạt áo. Rồi gọt.');for(let i=0;i<4;i++){sfx('xoẹt',46+i*3,44);blip(84,.14,.05,'sawtooth');await sleep(560)}await talk('Vỏ táo dài, không đứt.','Nó đưa quả táo về phía cô.',['astra','worry','…'],['astra','down','Cho tớ hả?']);
   await sleep(700);tr.tayao=1;await sleep(900);sfx('…',50,30);blip(26,1.2,.2,'triangle');await sleep(300);tr.toi=1;await sleep(1700);await talk('Một ống tay áo dài. Chỉ thấy tới đó.');tr.tayao=0},
  async sau(b,tr){await talk(['astra','blank','…Tớ có làm gì đâu.'])}},
 /* ---- Chapter 7 ---- */
 audience:{ten:'THE AUDIENCE',hinh:'audience',hp:165,r:30,cao:40,co:122,mau:'#c9455c',canh:b=>b.hp<b.max*.4?'nut':'',
  async mo(b,tr){b.lo=1;await sleep(500);await gioithieu('audience','Cả khán đài quay lại.','Họ vỗ tay. Đều lắm.');await talk(['astra','ok','…Mình đã làm gì đâu mà vỗ.'],'Tiếng vỗ tay làm nó khoẻ lên. Đánh đúng nhịp thì mới đau.')},
  don:function*(b,tr){const nut=()=>b.hp<b.max*.4,choNhip=function*(){const q=tr.nhip;do yield .03;while(tr.nhip==q)};let da=0;for(;;){
   if(nut()&&!da){da=1;tr.lech=1;song=null;DON.nói(b,'HAY! HAY! HAY!');yield .5;if(!tr.dalech){tr.dalech=1;tr.dung++;talk('Đánh đúng nhịp không còn tác dụng nữa.','Ở hàng ghế cuối, có ai đó đang vỗ tay. Lệch hẳn.').then(()=>tr.dung--)}yield .2;play('hat')}
   for(let j=0;j<4;j++){yield* choNhip();DON.tron(tr,b.x,b.y-36,nut()?13:10,74,'vong',{a:j*.3,r:6});if(!nut())b.hp=Math.min(b.max,b.hp+1.2)}yield .4;
   for(let j=0;j<5;j++){yield* choNhip();const P=tr.P;DON.roi(tr,P.x+P.dx*18,P.y+P.dy*14,{r:20,T:.72,c:'#fff6cf',keo:.3,tieng:70})}yield .5;
   yield DON.toi(b,...DON.gioihan(tr,tr.P.x,tr.P.y-60,34),1);for(let j=0;j<2;j++){yield* choNhip();const q=tr.phong;for(let x=0;x<=q.x1-q.x0;x+=2)if((x+j*2)%4<2)DON.roi(tr,(q.x0+x)*T+16,(q.y0+q.y1+1)*T/2,{w:28,h:(q.y1-q.y0)*T,T:1.05,c:'#b8364d',tieng:x<3?34:0});yield 1}yield .4;
   if(tr.E.filter(e=>!e.chet).length<2){for(const k of['gang','ghe']){const[x,y]=DON.quanh(tr,80);tr.taoQ(k,x,y)}}yield DON.toi(b,b.x0,b.y0,.8);yield .4}},
  async sau(b,tr){await talk('Đèn khán đài tắt từng hàng một.','Chỉ còn một người ở hàng cuối. Người đó vẫn vỗ, chậm, sai nhịp.')}}
};
