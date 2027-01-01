const boqua=e=>{e.stopPropagation();if(mini)mini.easy=1;$('skip').hidden=true};
const clean=()=>{close();$('act').textContent='Xem';adv=null;clearInterval(typing);$('eyes').hidden=$('phone').hidden=$('item').hidden=$('skip').hidden=true;$('skip').onclick=boqua;HT.tat();document.querySelectorAll('.noi').forEach(b=>b.remove());$('than').hidden=true;iv=mini=TR=null;size()};
function go(n){token++;close();adv=null;busy=true;marker=null;S.scene=n;save();$('fade').classList.add('on');const k=token;setTimeout(async()=>{if(k!=token)return;clean();$('line').classList.remove('on');await scenes[n]();if(k==token)busy=false},650)}
const DAUCH=['','morning','chat','c3morn','c4morn','c5morn','c6morn','c7morn','het-7'],SOCH=7;
const KET={1:t=>[`${NAME[t[0]]} đang nhập…`,''],2:t=>['Trên lịch có một vạch.',`Astra đã nhắn cho ${NAME[t[0]]} và ${NAME[t[1]]}.`],3:()=>['Chưa cái nào được mở.',`Người đi cùng Astra về nhà: ${NAME[S.f.mate]||''}.`],4:()=>['Một phong bì đã được mở.','“Mẹ ơi, hôm nay con được chín điểm.”'],5:()=>['Dưới chiếc mũ không có mặt ai.',S.f.boss?.includes('jarvis')?'Ghế của Jarvis trống. Chỉ còn cái áo hoodie.':'Bức tranh của Jarvis treo ở chỗ tối nhất trong phòng.'],6:()=>['“Mai.”',S.f.boss?.includes('molly')?'Quyển sách của Molly nằm trên bàn không có ai ngồi.':'Molly trả lại một trang sách.'],7:()=>['Hộp sữa đậu vẫn còn ấm.',S.f.boss?.includes('harris')?'Trên tường chỉ còn vết keo.':'Ghế hàng đầu hôm đó có người ngồi.']};
function finish(n){ // hết chapter n
 const t=S.f.told||['harris','takeru'],[a,b]=KET[n](t);S.scene=DAUCH[n+1];save();mode('end');$('fade').classList.remove('on');$('endh').textContent='Hết Chapter '+n;$('next').hidden=n>=SOCH;$('next').textContent='Sang Chapter '+(n+1);$('endt').textContent=a;$('ends').textContent=b}
function mode(m){for(const i of['title','warn','end','chon'])$(i).hidden=i!=m;const p=m=='play';$('hud').hidden=!p;$('pad').classList.toggle('on',p);if(!p){room=null;clean()}size()}
function start(n){initAudio();mode('play');go(n)}
function home(){token++;busy=true;goal('');$('fade').classList.remove('on');$('line').classList.remove('on');clearInterval(typing);adv=null;mode('title');play('title');const s=load();$('cont').hidden=!(s&&scenes[s.scene]&&s.scene!='morning')}
let first='morning';const batdau=n=>{first=n;initAudio();play('title');mode('warn')};
$('new').onclick=()=>batdau('morning');$('chonch').onclick=()=>{initAudio();play('title');mode('chon')};$('chonve').onclick=home;
{const TEN=['','Bảy vạch','Hành tinh socola','Hành tinh đồ chơi','Hành tinh giấy','Hành tinh chưa khô màu','Hành tinh vỏ','Hành tinh vỗ tay'],V=['','morning','recap','recap3','recap4','recap5','recap6','recap7'];for(let n=1;n<=SOCH;n++){const b=document.createElement('button'),s=document.createElement('small');b.className='big alt';b.id='ch'+n;b.textContent='Chapter '+n;s.textContent=TEN[n];b.append(s);b.onclick=()=>batdau(V[n]);$('dsch').append(b)}}
$('next').onclick=()=>start(S.scene);$('cont').onclick=()=>{S=load()||S;S.f=S.f||{};start(scenes[S.scene]?S.scene:'morning')};
$('go').onclick=()=>{S={scene:first,f:{}};start(first)};$('back').onclick=$('again').onclick=$('home').onclick=home;
/* bảng bạn bè: độ thân thiết và kỹ năng */
$('banbe').onclick=()=>{const t=$('than');if(!t.hidden){t.hidden=true;return}t.innerHTML='<h2>Bạn bè</h2>';for(const w of BAN4){const r=document.createElement('div'),c=mk(128,128),p=than(w),ok=p>60,mat=(S.f.mat||[]).includes(w);avatar(w,c);r.className='hang'+(ok&&!mat?' ok':'');const d=document.createElement('div');d.innerHTML=`<b></b><i><u></u></i><small></small>`;d.querySelector('b').textContent=mat?NAME[w]+' …':`${NAME[w]}  ${p}%`;d.querySelector('u').style.width=(mat?0:p)+'%';d.querySelector('small').textContent=mat?'Không gọi được nữa.':ok?`${KY[w].ten}: ${KY[w].moc}`:'Thân hơn 60% thì gọi được vào giấc mơ.';r.append(c,d);t.append(r)}const b=document.createElement('button');b.className='big';b.textContent='Đóng';b.onclick=()=>t.hidden=true;t.append(b);t.hidden=false};
$('snd').onclick=()=>{mute=!mute;$('snd').textContent=mute?'Bật nhạc':'Tắt nhạc'};

/* ---------- INPUT ---------- */
const held=[];
const press=()=>{if(!$('eyes').hidden){$('eyes').querySelector('button')?.click();return}if(mini&&!adv&&!optBox()){mini.jump();return}const o=optBox();if(o){o.children[optI]?.click();return}if(adv)adv();else interact()};
const optBox=()=>!$('dlg').hidden?($('opts').children.length?$('opts'):null):!$('phone').hidden&&$('popt').children.length?$('popt'):!$('item').hidden&&$('iopt').children.length?$('iopt'):null;
const opt=d=>{const bx=optBox();if(!bx)return false;const o=[...bx.children];let n=optI;do n=(n+d+o.length)%o.length;while(o[n].classList.contains('fall')&&n!=optI);optI=n;o.forEach((b,i)=>b.classList.toggle('on',i==n));return true};
const down=d=>{if(mini&&!optBox()){if(mini.pad){if(!held.includes(d))held.unshift(d)}else if(d=='up')mini.jump();return}if((d=='up'||d=='down'||optBox()==$('iopt'))&&opt(d=='up'||d=='left'?-1:1))return;path=want=null;if(!held.includes(d))held.unshift(d)},up=d=>{const i=held.indexOf(d);if(i>=0)held.splice(i,1);if(mini)mini.hold=0};
const DANH={j:()=>{if(TR){held.danh=1;TR.danh()}},k:()=>TR.luot(),shift:()=>TR.luot(),q:()=>TR.doi(),1:()=>TR.goi(0),2:()=>TR.goi(1),3:()=>TR.goi(2),4:()=>TR.goi(3)};
const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
addEventListener('keydown',e=>{if(!room)return;if(!$('than').hidden){if(['Escape','Enter',' ','z'].includes(e.key)){e.preventDefault();$('than').hidden=true}return}if(TR&&!optBox()&&!adv){const f=DANH[e.key.toLowerCase()];if(f){e.preventDefault();if(!e.repeat)f();return}if([' ','Enter','z','Z'].includes(e.key)&&!document.activeElement?.closest?.('#hud')){e.preventDefault();held.danh=1;if(!e.repeat)TR.danh();return}}const d=KEYS[e.key]||KEYS[e.key.toLowerCase()];if(d){e.preventDefault();if(!e.repeat)down(d)}else if(['Enter',' ','z','Z','e','E'].includes(e.key)){if(document.activeElement?.closest?.('#hud'))return;e.preventDefault();if(!e.repeat)press()}});
addEventListener('keyup',e=>{if(mini)mini.hold=0;if(['j','J',' ','Enter','z','Z'].includes(e.key))held.danh=0;const d=KEYS[e.key]||KEYS[e.key.toLowerCase()];if(d)up(d)});addEventListener('blur',()=>{held.length=0;held.danh=0});
for(const b of document.querySelectorAll('#cross button')){const d=b.dataset.d;b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('down');b.setPointerCapture(e.pointerId);down(d)});for(const v of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('down');up(d)})}
$('act').addEventListener('pointerdown',e=>{e.preventDefault();$('act').classList.add('down');if(TR&&!adv&&!optBox())held.danh=1;press()});for(const v of['pointerup','pointercancel','pointerleave'])$('act').addEventListener(v,()=>{$('act').classList.remove('down');held.danh=0;if(mini)mini.hold=0});
for(const v of['pointerup','pointercancel'])$('stage').addEventListener(v,()=>{held.danh=0;if(mini)mini.hold=0});
$('stage').addEventListener('pointerdown',e=>{if(!room||e.target.closest('button'))return;if(adv){adv();return}if(!$('than').hidden)return;if(mini){if(!optBox()){if(TR)held.danh=1;mini.jump()}return}if(busy||!$('dlg').hidden)return;
 const r=$('view').getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*vw/r.width/T+cam.x/T),y=Math.floor((e.clientY-r.top)*vh/r.height/T+cam.y/T);let o=at(x,y);if(!(o&&o.act)){const o2=folk.find(o=>!o.hide&&inside(o,x,y+1));if(o2)o=o2}
 if(o&&o.act){const p=findPath((a,b)=>near(o,a,b));if(p){path=p;want=o}}else{const p=findPath((a,b)=>a==x&&b==y);if(p){path=p;want=null}}});

/* ---------- DRAW ---------- */
const cv=$('view'),X=cv.getContext('2d');let vw=180,vh=240,low=mk(1,1),lx=low.getContext('2d'),K=1;
let LW=1,LH=1;const rh_=v=>Math.round(v*2)/2;
function size(){const r=$('stage').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3),w=Math.max(1,r.width*d|0),h=Math.max(1,r.height*d|0);K=Math.max(2,2*Math.round(Math.min(w,h*1.1)/352));if(TR)K=Math.max(2,Math.floor(Math.min(w/188,h/205)));else if(room&&!mini)K=Math.max(K,2*Math.floor(Math.min(h/(room.h*T+36),w/128)/2));cv.width=w;cv.height=h;vw=w/K;vh=h/K;LW=Math.ceil(vw);LH=Math.ceil(vh);low.width=LW*2;low.height=LH*2;lx.setTransform(2,0,0,2,0,0);lx.imageSmoothingEnabled=false}
/* phủ màu cuối: bớt gắt, màu đen ngả tím */
function grade(g,x,y,w,h,f='#1f1730'){if(w<=0||h<=0)return;g.globalCompositeOperation='saturation';R(g,'rgba(128,128,128,.14)',x,y,w,h);g.globalCompositeOperation='lighten';R(g,f,x,y,w,h);g.globalCompositeOperation='source-over'}
const ro=new ResizeObserver(size);ro.observe($('stage'));
function drawDog(g,x,y,a){g.save();g.translate(x,y);const c='#e9e2d6';if(a){R(g,INK,1,3,14,9);R(g,c,2,5,9,5);R(g,INK,10,0,6,8);R(g,c,11,1,4,6);R(g,INK,13,3,1,1);R(g,c,3,10,2,4);R(g,c,9,10,2,4);R(g,INK,0,1,2,5)}else{R(g,INK,0,7,16,8);R(g,c,1,8,14,6);R(g,INK,9,5,7,8);R(g,c,10,6,5,6);R(g,INK,10,5,2,4);R(g,INK,13,9,1,1);R(g,'#bdb4b0',1,12,8,2)}g.restore()}
function sea(g,t){
 const cx=rh_(cam.x),cy=rh_(cam.y),hz=room.wall*T-cy;
 const s=g.createLinearGradient(0,hz-150,0,hz);s.addColorStop(0,'#0d1133');s.addColorStop(.6,'#3a2a6b');s.addColorStop(1,'#e8708f');R(g,s,0,0,LW,Math.max(0,hz));
 for(let i=0;i<70;i++){const y=hz-20-hash(i+5)*130|0;if(y<hz)R(g,hash(i)>.8?'#ffd39a':'#fff',(hash(i*3)*340-cx*.3+400)%340|0,y,1,1)}
 const mx=190-cx,my=hz-52;g.fillStyle='#f6c9a0';g.beginPath();g.arc(mx,my,38,0,7);g.fill();g.save();g.clip();g.fillStyle='#e79a86';g.beginPath();g.arc(mx+16,my+12,42,0,7);g.fill();g.restore();g.strokeStyle='#fff';g.globalAlpha=.8;g.lineWidth=2;g.beginPath();g.ellipse(mx,my,62,11,-.25,0,7);g.stroke();g.globalAlpha=1;
 const w=g.createLinearGradient(0,hz,0,hz+320);w.addColorStop(0,'#d9688a');w.addColorStop(.1,'#5b4d8c');w.addColorStop(.32,'#1f6f7f');w.addColorStop(1,'#0f3f4a');R(g,w,0,hz,LW,LH-hz);
 for(let i=0;i<150;i++){const y=hz+4+(i*i%320)*1.02,d=(y-hz)/320,a=Math.sin(t*1.3+i*1.7);if(a>-.1)R(g,`rgba(255,240,225,${.12+.3*a*(1-d*.6)})`,(hash(i)*300-cx+a*4+600)%300|0,y|0,3+a*(3+d*9)|0,1)}
 for(let i=0;i<16;i++){const y=hz+3+i*5;R(g,'rgba(255,211,160,.45)',mx-20+Math.sin(t*2+i)*4+i*.6|0,y,40-i*2,1)}
 for(const r of ripples){r.t+=.016;g.strokeStyle=`rgba(255,255,255,${Math.max(0,.7-r.t*.7)})`;g.lineWidth=1;g.beginPath();g.ellipse(r.x-cx,r.y-cy,4+r.t*16,(4+r.t*16)*.38,0,0,7);g.stroke()}ripples=ripples.filter(r=>r.t<1);
}
let tick=0,last=0;
const lerp=o=>{const e=o.t;return[(o.fx+(o.x-o.fx)*e)*T,(o.fy+(o.y-o.fy)*e)*T]};
function drawPerson(g,o,t){const[x,y]=lerp(o),cx=rh_(cam.x),cy=rh_(cam.y);if(o.hide)return;if(o.lie){g.drawImage(sprite(o.who||'astra','down',0),0,0,44,36,rh_(x)-3-cx,rh_(y)-12-cy,22,18);return}if(o.who=='bunny'){pic(g,'bunny',rh_(x)-cx,rh_(y)-cy-(o.t<1?Math.sin(o.t*3.1)*6|0:0));return}if(o.who=='dog'){drawDog(g,rh_(x)-cx,rh_(y)-cy-(o.t<1?Math.sin(o.t*3.1)*7|0:0),o.awake);return}
 if(o.sit){R(g,'rgba(23,19,28,.3)',rh_(x)-3-cx,rh_(y)+11-cy,22,4);g.drawImage(sprite(o.who,o.dir,0),0,0,44,46,rh_(x)-3-cx,rh_(y)-8-cy,22,23);R(g,INK,rh_(x)-1-cx,rh_(y)+10-cy,18,5);R(g,'#eef0ea',rh_(x)-cx,rh_(y)+11-cy,16,3);return}
 const mv=o.t<1,fr=mv?((o.t*2|0)^((o.x+o.y)&1)?1:2):0,s=sprite(o.who||'astra',o.dir,fr),px=rh_(x)-3-cx,b=!mv&&!calm&&Math.sin(t*2.4+(o.x||0))>.6?.5:0,py=rh_(y)-12-cy;
 if(room.sea){g.save();g.globalAlpha=.28;g.translate(0,py*2+53);g.scale(1,-1);g.drawImage(s,px+Math.round(Math.sin(t*3)),py,22,30);g.restore();g.drawImage(s,0,0,44,48,px,py,22,24);R(g,'rgba(255,255,255,.55)',px+5,py+24,12,1)}
 else{R(g,'rgba(23,19,28,.28)',px+5,py+25,12,3);const ax=()=>pic(g,o.carry,px+3,py+10+b,t);if(o.carry&&o.dir!='up')ax();g.drawImage(s,px,py+b,22,30);if(o.carry&&o.dir=='up')ax();if(o.axe)axePic(g,px,py+b,o.dir=='left')}}
function frame(ms){
 requestAnimationFrame(frame);const dt=Math.min(.05,(ms-last)/1000);last=ms;const t=tick+=dt;
 if(face){const g=$('face').getContext('2d');g.setTransform(2,0,0,2,0,0);portrait(g,face[0],face[1],t)}
 if(iv){const g=$('icv').getContext('2d');{const k=iv.wide?4:3.2;g.setTransform(k,0,0,k,0,0)}G=g;seed=calm?0:Math.floor(t*4)%3;cnt=0;iv.draw(g,t)}
 if(!room){if(!$('title').hidden)poster(t);return}
 if(mini){mini.step(dt);if(!mini)return;mini.draw(lx,t);if(!mini)return;grade(lx,0,0,LW,LH,'#08060e');X.imageSmoothingEnabled=K%2==1;X.drawImage(low,0,0,LW*K,LH*K);return}
 for(const o of[hero,...folk])if(o.t<1){o.t=Math.min(1,o.t+dt*5.6*(o.sp||1));if(o==hero&&o.t==1&&!busy)arrived()}
 if(!busy&&hero.t==1){if(held.length)tryStep(held[0]);else if(path){if(path.length){if(!tryStep(path.shift()))path=null}else{path=null;const o=want;want=null;if(o){const d=reach(o);if(d){hero.dir=d;use(o)}}}}}
 const[hx,hy]=lerp(hero),rw=room.w*T,rh=room.h*T,a=54*vh/cv.clientHeight,A=vh-a-($('dlg').hidden?6:($('box').offsetHeight+20)*vh/cv.clientHeight);
 const tx=rw<=vw?(rw-vw)/2:Math.max(0,Math.min(rw-vw,hx+8-vw/2)),ty=rh<=A?rh/2-a-A/2:Math.max(-a,Math.min(rh-a-A,hy+4-a-A/2));
 if(!cam.set){cam.x=tx;cam.y=ty;cam.set=1}else{const k=Math.min(1,dt*7);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k}
 if(!Number.isFinite(cam.x+cam.y)){cam.x=cam.y=cam.set=0;return}
 const g=lx,cx=rh_(cam.x),cy=rh_(cam.y);R(g,'#000',0,0,LW,LH);
 if(room.sea)sea(g,t);else{g.drawImage(bgc,-cx,-cy,rw,rh)}
 if(ghost){const s=sprite('astro','down',0),x={hall:264,klass:23}[room.name]||80;g.globalAlpha=.75;g.drawImage(s,6,2,32,40,x-8-cx,(room.name=='hall'?10:12)-cy,16,20);g.globalAlpha=1}
 for(const o of things){if(o.gone)continue;const x=o.x*T-cx,y=o.y*T-cy;if(o.pic){const nr=o.noisy&&Math.abs(o.x-hero.x)+Math.abs(o.y-hero.y)<2;R(g,'rgba(23,19,28,.25)',x+1,y+13,14,3);pic(g,o.pic,x+(nr&&!calm?Math.round(Math.sin(t*26)):0),y,t);if(nr){R(g,'#ffe2b8',x+2,y-4,2,3);R(g,'#ffe2b8',x+7,y-6,2,4);R(g,'#ffe2b8',x+12,y-4,2,3)}}
  if(o.mark){const b=Math.sin(t*2+o.x)*2|0;g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(x+8,y+12,9,4,0,0,7);g.fill();R(g,INK,x+6,y-1+b,4,14);R(g,'#eef6ff',x+7,y+b,2,12);R(g,'#ffd39a',x+7,y+b,2,3)}
  if(o.desk){R(g,INK,x-1,y+2,18,11);R(g,'#e0bd8c',x,y+3,16,6);R(g,'#b98f66',x,y+9,16,3);R(g,'rgba(255,255,255,.5)',x-3,y+13,22,1)}
  if(o.phone){const b=Math.sin(t*2)*1.5|0;g.fillStyle='rgba(255,155,74,.28)';g.beginPath();g.ellipse(x+8,y+8,16+Math.sin(t*3)*2,9,0,0,7);g.fill();R(g,INK,x+3,y+1+b,10,14);R(g,'#fff4d6',x+4,y+2+b,8,11);R(g,PINK,x+5,y+4+b,5,1);R(g,INK,x+5,y+7+b,3,1)}}
 const f=things.find(o=>o.fence),ff=()=>{if(!f)return;const y=13*T-cy;for(let x=0;x<17;x++){R(g,INK,x*T+5-cx,y+1,6,15);R(g,'#f3ecdf',x*T+6-cx,y+2,4,13)}R(g,INK,-cx,y+4,17*T,5);R(g,'#f3ecdf',-cx,y+5,17*T,3)};
 const all=[...folk,hero].sort((a,b)=>lerp(a)[1]-lerp(b)[1]);let fd=0;for(const o of all){if(!fd&&lerp(o)[1]>13*T){ff();fd=1}drawPerson(g,o,t)}if(!fd)ff();
 if(room.dark){g.fillStyle='rgba(16,14,52,.55)';g.fillRect(0,0,LW,LH);g.globalCompositeOperation='lighter';const l=g.createRadialGradient(117-cx,60-cy,2,117-cx,60-cy,54);l.addColorStop(0,'rgba(110,140,255,.55)');l.addColorStop(1,'rgba(110,140,255,0)');g.fillStyle=l;g.fillRect(0,0,LW,LH);g.globalCompositeOperation='source-over';g.fillStyle='rgba(190,200,255,.10)';g.beginPath();g.moveTo(64-cx,48-cy);g.lineTo(96-cx,48-cy);g.lineTo(112-cx,150-cy);g.lineTo(60-cx,150-cy);g.fill()}
 if(room.night){g.fillStyle=`rgba(14,12,46,${room.night})`;g.fillRect(0,0,LW,LH);g.globalCompositeOperation='lighter';for(const[x,y,r,c]of room.lamps||[]){const l=g.createRadialGradient(x-cx,y-cy,2,x-cx,y-cy,r);l.addColorStop(0,`rgba(${c},.42)`);l.addColorStop(1,`rgba(${c},0)`);g.fillStyle=l;g.fillRect(x-cx-r,y-cy-r,r*2,r*2)}g.globalCompositeOperation='source-over'}
 if(room.slit&&room.lit){R(g,'#ffe2a0',66-cx,47-cy,28,2);g.fillStyle='rgba(255,214,140,.22)';g.beginPath();g.moveTo(66-cx,49-cy);g.lineTo(94-cx,49-cy);g.lineTo(106-cx,76-cy);g.lineTo(54-cx,76-cy);g.fill();if(room.shade!=null){R(g,'#4a2e22',room.shade-cx,47-cy,5,2);R(g,'#4a2e22',room.shade+8-cx,47-cy,5,2);R(g,'rgba(40,20,30,.35)',room.shade-2-cx,49-cy,17,20)}}
 if(hush){if(!busy)hushStep(dt);if(hush)hushDraw(g,t)}
 if(room.warm){if(room.dim){R(g,'rgba(20,12,40,.72)',0,0,LW,LH);R(g,'rgba(255,214,140,.5)',67-cx,173-cy,26,2)}else{const l=g.createRadialGradient(68-cx,58-cy,6,68-cx,58-cy,120);l.addColorStop(0,'rgba(255,226,150,.28)');l.addColorStop(.5,'rgba(120,50,30,.18)');l.addColorStop(1,'rgba(40,16,40,.62)');g.fillStyle=l;g.fillRect(0,0,LW,LH)}}
 if(room.sea)grade(g,0,0,LW,LH,'#1c1838');else grade(g,-cx,-cy,rw,rh,room.dark||room.night?'#17122a':'#2a1f35');if(!room.sea){R(g,'#000',0,0,LW,-cy);R(g,'#000',0,rh-cy,LW,LH);R(g,'#000',0,0,-cx,LH);R(g,'#000',rw-cx,0,LW,LH)}
 if(marker&&!busy){const x=marker.x*T+(Number.isInteger(marker.x)?8:0)-cx|0,y=marker.y*T-14-cy+Math.sin(t*4)*2|0;for(let i=0;i<5;i++){R(g,INK,x-6+i,y-1+i,13-i*2,3)}for(let i=0;i<4;i++)R(g,VISOR,x-4+i,y+i,9-i*2,1)}
 else if(!busy){const[a,b]=D[hero.dir],o=hero.t==1&&at(hero.x+a,hero.y+b);if(o&&o.act){const x=hx+8-cx|0,y=hy-19-cy|0;R(g,INK,x-6,y-1,13,8);R(g,PAPER,x-5,y,11,6);R(g,INK,x-3,y+2,1,2);R(g,INK,x,y+2,1,2);R(g,INK,x+3,y+2,1,2)}}
 X.imageSmoothingEnabled=false;X.drawImage(low,0,0,LW*K,LH*K);
}
function poster(t){ // tranh bìa: khoảng trắng, chiếc mũ phác chì, trong kính là Astra
 const w=cv.width,h=cv.height,g=X,wide=w>h*.9,u=Math.min(w/390,h/700),r=Math.min(w*.44,h*(wide?.36:.27)),cx=w/2,cy=h*(wide?.56:.45),fr=calm?0:Math.floor(t*3.4)%3;g.setTransform(1,0,0,1,0,0);
 g.fillStyle='#f7f4f8';g.fillRect(0,0,w,h);G=g;seed=fr;cnt=0;
 for(let i=0;i<46;i++){const x=hash(i*2+1)*w,y=hash(i*5+2)*h,z=(2+hash(i)*5)*u,a=.25+.4*Math.abs(Math.sin(t*.7+i));g.strokeStyle=`rgba(42,31,53,${a})`;g.lineWidth=1.3*u;g.beginPath();g.moveTo(x-z,jit(y));g.lineTo(x+z,jit(y));g.moveTo(jit(x),y-z);g.lineTo(jit(x),y+z);if(i%3==0){g.moveTo(x-z*.6,y-z*.6);g.lineTo(x+z*.6,y+z*.6)}g.stroke()}
 g.save();g.translate(w*(wide?.83:.85),h*(wide?.3:.27));g.scale(u,u);g.strokeStyle='#2a1f35';g.lineWidth=1.6;g.beginPath();for(let a=0;a<46;a+=.22){const q=(6+a*.62)*(1+.1*hash(a*9+seed));g.lineTo(Math.cos(a+t*.25)*q,Math.sin(a+t*.25)*q*.9)}g.stroke();g.fillStyle='#17122a';g.beginPath();g.ellipse(0,0,13,12,0,0,7);g.fill();g.restore();
 const k=r/100;g.save();g.translate(cx,cy+(calm?0:Math.sin(t*1.1)*3*u));g.scale(k,k);g.translate(-103,-88);
 blob([[-6,236,1],[2,202],[36,176],[72,164],[134,164],[170,176],[204,202],[212,236,1]],'#fdfdfb',{lw:3,in(){hatch(110,166,110,70,'rgba(42,31,53,.3)',5,1.3);hatch(0,200,210,40,'rgba(42,31,53,.16)',7,1.2)}});blob([[52,152],[152,152],[162,174],[42,174]],'#e4dfe8',{lw:2.8,in(){hatch(90,150,80,26,'rgba(42,31,53,.35)',4.5,1.2)}});ink([[26,200],[30,218],[28,236]],2.2);ink([[180,200],[176,218],[178,236]],2.2);blob([[62,196],[92,194],[93,212],[63,214]],'#fff',{lw:2.2});ink([[68,202],[86,201]],1.8);ink([[68,207],[80,206.5]],1.8);blob([[128,196],[146,196],[146,210],[128,210]],PINK,{lw:2.2});
 blob([[18,92],[28,40],[62,6],[102,-4],[143,6],[178,40],[186,92],[174,138],[142,164],[62,164],[30,138]],'#fdfdfb',{lw:3.4,in(){G.fillStyle='#e9e4ee';G.beginPath();G.ellipse(192,104,50,94,.1,0,7);G.fill();hatch(112,0,90,170,'rgba(42,31,53,.24)',6,1.3)}});
 blob([[174,78],[196,78],[198,112],[174,114]],'#e4dfe8',{lw:2.6});
 const vis=[[32,92],[39,54],[66,30],[103,24],[140,30],[166,54],[172,92],[162,128],[136,148],[69,148],[42,128]];
 blob(vis,'#ffb877',{lw:3.4,in(){const q=G.createLinearGradient(0,26,0,150);q.addColorStop(0,'#ffd58a');q.addColorStop(.55,VISOR);q.addColorStop(1,PINK);G.fillStyle=q;G.fillRect(20,16,166,140);G.save();G.translate(14,14);G.scale(.86,.86);const m=t%4.6<.14?'shut':'down',c=facePic['cut'+fr+m]||cutFace(fr,m);G.drawImage(c,0,0,200,200);G.restore();const z=G.createLinearGradient(30,24,170,150);z.addColorStop(0,'rgba(255,190,110,.42)');z.addColorStop(.5,'rgba(255,150,90,.08)');z.addColorStop(1,'rgba(255,92,138,.34)');G.fillStyle=z;G.fillRect(20,16,166,140);hatch(120,30,60,120,'rgba(160,50,80,.25)',6,1.2)}});
 ink([[48,82],[54,62],[72,46]],7,{col:'rgba(255,255,255,.92)'});ink([[80,41],[88,38.5]],5.5,{col:'rgba(255,255,255,.92)'});g.restore();
}
function cutFace(f,m){const c=mk(400,400),o=G,s0=seed,n0=cnt;G=c.getContext('2d');G.scale(2,2);seed=f;cnt=0;face_('astra',m);G=o;seed=s0;cnt=n0;return facePic['cut'+f+m]=c}
/* hàng tim luôn nằm dưới ô nhắc việc, kể cả khi chữ xuống dòng */
if(window.ResizeObserver)new ResizeObserver(()=>{const g=$('goal').getBoundingClientRect(),q=$('stage').getBoundingClientRect();$('stage').style.setProperty('--goal',(g.height?g.bottom-q.top+8:0)+'px')}).observe($('goal'));
/* chờ hình và phông chữ rồi mới mở màn hình chính */
const napPhong=Promise.race([Promise.all(['20px "Itim"','700 20px Mali'].map(f=>document.fonts.load(f,'Hà ơờệữ'))).catch(()=>0),new Promise(r=>setTimeout(r,4000))]);
Promise.all([napHinh,napPhong]).then(()=>{size();home();requestAnimationFrame(frame);});
window.claude?.hot?.snapshot?.(()=>({S:room&&load()||S,on:!!room}));
const boot=d=>{if(d&&d.on&&d.S&&scenes[d.S.scene]){S=d.S;mode('play');go(S.scene)}};window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
if(location.hash=='#test')window.__t={sprite,setG(g){G=g;seed=1;cnt=0},go:n=>{mode('play');go(n)},hero,cam,portrait,get busy(){return busy},get folk(){return folk},get things(){return things},get marker(){return marker},use:o=>use(o),step:o=>{run(o.step)},press,LOOK,enter,moveTo,get S(){return S},set S(v){S=v},get mini(){return mini},get iv(){return iv},get hush(){return hush},get pal(){return pal},get room(){return room},free,optBox,CHAT,GIFT,tale,blackhole,findPath,near,scale:()=>K};
