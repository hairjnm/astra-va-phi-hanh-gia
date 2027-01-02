Object.assign(scenes,{
/* ==================== CHAPTER 3: HÀNH TINH ĐỒ CHƠI ==================== */
async recap3(){ // chỉ chạy khi vào thẳng Chapter 3
 S.f={song:'Bảy ngày',har:1,tak:1,mol:1,jar:0,book:true};marks=3;enter('night',1.2,4,'down');hero.lie=1;play('night');goal('');await light();await talk('Nhắc lại Chapter 2 một chút.');
 const W=['harris','takeru','molly','jarvis'],a=W[await ask('astra','ok','Đêm đó, Astra nhắn cho ai trước?',W.map(w=>NAME[w]))],L=W.filter(w=>w!=a),b=L[await ask('astra','ok','Rồi nhắn tiếp cho ai?',L.map(w=>NAME[w]))];S.f.told=[a,b];
 const c=W[await ask('astra','ok','Trong bốn người, Astra thân nhất với ai?',W.map(w=>NAME[w]))];S.f[c.slice(0,3)]=3;go('c3morn');
},
async c3morn(){
 const t=S.f.told||(S.f.told=['harris','takeru']),H=told('harris');marks=4;enter('bed',4,7);play('morning');goal('Đi học');let env=0;
 const look={harris:()=>talk('Cây đàn vẫn dựa vào tường.'),takeru:()=>talk('Ban ngày nó chỉ là một miếng nhựa màu xanh.'),molly:()=>talk('Quyển sách của Molly.'),jarvis:()=>talk('Bức tranh của Jarvis.')};
 t.slice(0,2).forEach((w,i)=>{const o=w=='harris'?[3,7,{}]:[i&&t[0]!='harris'?9:6,3.5,{top:{takeru:'Chiếc móc khoá',molly:'Quyển sách',jarvis:'Bức tranh'}[w]}];thing(o[0],o[1],1,1,async()=>{await look[w]();await inspect(GIFT[w].make())},{pic:GIFT[w].pic,...o[2]})});
 const put=async()=>{env=2;marker=null;goal('');await talk('Hai lớp băng keo. Astra bóc một bên ra.');await work(pushWork());goal('Đi học');marker={x:5,y:10}};
 thing(7,0,1,3,()=>talk('Bốn vạch.'),{top:'Cuốn lịch'});
 thing(8,0,2,3,()=>talk(['astra','ok','Chỉ là một ngày thôi.'],['astra','blank','…'],['astra','ok','Ừ.']),{top:'Cái gương'});
 thing(6,3,4,1,()=>env==1?put():talk('Hai lớp băng keo.'),{top:'Ngăn kéo'});
 thing(6,4,4,1,()=>talk('Harris gửi thêm mười một tin nữa. Tin nào cũng là giờ diễn.'),{desktop:'Máy tính'});
 thing(4,1,2,2,()=>talk('Trời sáng. Dưới đường có người dắt chó.'));thing(0,1,4,2,()=>talk('Góc poster được dán lại bằng băng keo trong.'));thing(0,3,3,4,()=>talk('Chăn gấp làm tư.'));thing(0,9,2,2,()=>talk('Kệ sách.'));
 thing(4,10,2,1,0,{solid:0,step:async()=>{
  if(env==1)return talk(['astra','down','Cất đi đã.']);
  if(!env){env=1;marker=null;await black('Hòm thư dưới cầu thang.');Object.assign(hero,{x:5,y:9,fx:5,fy:9,t:1,dir:'up'});await light();song=null;await inspect(letterItem());play('morning');goal('Cất phong bì vào ngăn kéo');marker={x:7,y:3};return}
  if(H){await talk('Astra đeo cây đàn lên vai.')}go('c3hall')}});marker={x:5,y:10};
 await light();await talk('Thứ Năm.');for(let i=0;i<4;i++){blip(88,.09,.05);await sleep(260)}await talk('Điện thoại rung. Bốn lần liền.');await CHAT.moi(H);
},
async c3hall(){
 enter('hall',1,5,'right');if(told('harris'))hero.carry='guitar';play('school');goal('Tới lớp');const M=told('molly'),K=told('takeru'),J=told('jarvis');let met=0;
 const g=bgc.getContext('2d');for(const[x,y,s]of[[4,12,1],[48,8,1],[100,13,.9],[162,10,1],[232,9,1],[252,15,.8],[280,8,1],[298,24,.8],[338,12,.9]])gigPoster(g,x,y,s);
 thing(0,0,4,3,()=>talk('HARRIS. THỨ SÁU. 7 GIỜ.','Ở dưới, chữ nhỏ: “một mình”.'));thing(4,0,2,3,()=>talk(J?'Con mèo trên tủ giờ ngồi một mình. Cái vòng tròn quanh đầu đã được tô đen.':'Con mèo trên tủ có thêm một cây guitar.'));
 thing(11,0,3,3,()=>talk('Tờ poster này dán đè lên tờ poster khác. Cả hai đều là Harris.'));thing(9,3,1,1,()=>talk('Lá mới đã to bằng lá cũ.'));thing(15,3,2,1,()=>talk('Ghế dài. Trống.'));
 const P=(w,x,y,d,...L)=>person(w,x,y,d,()=>talk(...L.map(t=>[w,'',t])),{stay:1});
 if(M){const A=[P('girlA',4,6,'down','Chào Astra.'),P('stB',5,6,'down','…Wifi trường chán ghê.'),P('stC',10,4,'down','Mai có đi không mày?'),P('girlC',11,4,'down','Chắc có.')];
  const z=(x,L)=>{let d=0;thing(x,3,1,5,0,{solid:0,step:async()=>{if(d)return;d=1;for(const p of L){sfx('ting',30+hash(p.x)*40,26+hash(p.y+p.x)*16);blip(88,.12,.06,'sine');await sleep(260)}await sleep(500);for(const p of L)face2(p,hero.x,hero.y);await sleep(900);for(const p of L)p.dir='down';await sleep(300)}})};z(3,A.slice(0,2));z(8,A.slice(2))}
 else{P('girlA',4,6,'up','Mai Astra ngồi hàng đầu hả? Sướng nha.');P('girlB',5,6,'up','Ê, chụp chung tấm poster không?');P('stC',10,4,'down','Nghe nói ổng sẽ chơi bài tự viết.')}
 const tk=person('takeru',14,5,'up',async()=>{
  if(met)return talk(['takeru','ok','Mai… bảy giờ. Tớ tới lúc sáu giờ.']);met=1;marker=null;
  if(M){tk.dir='up';await sleep(400);const q={draw:shotCorner,cut:1,t0:tick};iv=q;$('item').hidden=false;$('item').classList.add('cut');$('itxt').textContent='';$('iopt').innerHTML='';await sleep(2000);blip(45,.07,.1);await sleep(900);noPicture();tk.dir='left';await talk(['takeru','panic','A!'],['astra','ok','Gì đó?'],['takeru','worry','Quảng cáo. Dạo này nhiều… nhiều quảng cáo lắm.'],['astra','ok','Chặn đi.'],['takeru','worry','Tớ đang chặn.'])}
  else await talk(['takeru','smile','Chào cậu. Hôm nay cậu tới sớm bốn phút.'],['astra','ok','Cậu đếm à?'],['takeru','panic','Không! Tại… đồng hồ trường to quá.']);
  if(K)await talk('Takeru đưa ra một hộp sữa đậu.',['astra','ok','Trong túi cậu còn một hộp nữa kìa.'],['takeru','worry','Cái đó… cái đó cũng của cậu. À không. Của tớ. Tớ uống.'],['takeru','smile','…']);
  await pick('takeru','ok','Đêm nhạc ấy. Cậu có tới không?','tak',[['Có. Cậu ngồi cạnh tớ nha.',[1,1],['takeru','panic','Cạnh…'],['takeru','smile','Ừ. Cạnh.']],['Chắc tớ đứng gần cửa.',0,['takeru','ok','Gần cửa thì… tớ cũng đứng được.']],['Ồn quá thì tớ về.',0,['takeru','ok','Vậy tớ về cùng.'],['takeru','panic','Nếu cùng đường!']]]);goal('Tới lớp');marker={x:20.2,y:1}},{stay:1});
 thing(19,2,2,1,async()=>{if(!met)return talk('Takeru đang đứng một mình ở giữa hành lang.');goal('');go('c3klass')});marker={x:14,y:5};
 await light();
},
async c3klass(){ // thứ Năm: Harris rủ mọi người
 const M=told('molly'),H=told('harris'),K=told('takeru'),J=told('jarvis');const g0=hero.carry;enter('klass',11,4,'down');hero.carry=H?'guitar':null;play('school');goal('Về chỗ ngồi');let sat=0;
 desks(Object.assign(['','','','','','',''],{nomilk:1}));const seat=things.find(o=>o.x==2&&o.y==9);marker={x:2,y:9};
 gigPoster(bgc.getContext('2d'),16*9,8,.8);thing(3,0,6,3,()=>talk('Bài hôm qua chưa ai lau.'));thing(9,0,2,3,()=>talk('Poster của Harris dán đè lên góc bảng.'));thing(5,3,3,1,()=>talk('Bàn giáo viên.'));
 const P=(w,x,y,d,...L)=>person(w,x,y,d,()=>talk(...L),{stay:1});
 const molly=P('molly',5,7,'up',['molly','ok','Chào cậu.'],['molly','smile',M?'Hôm nay cậu vui ha.':'Cậu chưa uống nước à? Môi khô kìa.']),takeru=P('takeru',5,10,'up',['takeru','smile','Cậu… vào lớp rồi.'],['takeru','panic','Ý tớ là chào cậu.']),jarvis=P('jarvis',8,10,'up','Jarvis ngẩng lên, nhìn một lúc, rồi cúi xuống vẽ tiếp.');
 seat.act=async()=>{if(sat)return;sat=1;marker=null;goal('');await goTo(hero,2,10,1.4);hero.dir='up';await talk('Hết tiết bốn.');
  const harris=person('harris',11,4,'down',0,{solid:0});play('morning');await talk(['harris','smile','Không ai được về! Đứng lại hết!']);await goTo(harris,3,9,2);harris.dir='left';
  await Promise.all([goTo(takeru,4,10,1.3),goTo(molly,4,8,1.3),goTo(jarvis,5,11,1.2)]);for(const p of[takeru,molly,jarvis])face2(p,3,9);
  if(H){await talk(['harris','smile','Trước hết. Đàn của tớ.']);hero.carry=null;harris.axe=1;blip(52,.6,.1,'sawtooth');await talk(['harris','ok','Dây số 1 chùng rồi. Cậu gảy à?'],['astra','ok','Gảy thử.'],['harris','ok','Để tớ căng lại. Dây cũ rồi, hơi giòn.'])}
  await talk(['harris','smile','Mai. Bảy giờ tối. Hội trường. Tớ.'],['takeru','ok','Sáng nay cậu nhắn rồi mà…'],['harris','ok','Nhắn là báo. Đây mới là mời.'],'Harris đặt bốn tấm vé lên bàn Astra. Hàng đầu.');
  await talk(['molly','ok','Bài có lời cậu đang viết đó hả?'],['harris','ok','Bỏ lời rồi. Hát thì người ta nhìn miệng.'],['harris','smile','Solo. Sáu phút. Không nghỉ.'],['jarvis','cold','Sáu phút.'],['harris','smile','Sáu phút.']);
  await talk('Ba đầu ngón tay trái của cậu ấy quấn băng cá nhân.',['takeru','worry','Cậu… hay là tối nay nghỉ tay một hôm?'],['harris','ok','Nghỉ thì ai chơi?']);
  await pick('harris','ok','Sao? Khán giả số một nói gì đi.','har',[['Tớ sẽ ngồi đúng hàng đầu.',1,['harris','smile','Đương nhiên. Ghế đó tên cậu mà.']],['Tay cậu ổn không?',[1,-1],['harris','smile','Nhìn ngầu mà.'],['astra','ok','Tớ hỏi có ổn không.'],['harris','ok','…Nhìn ngầu mà.']],['Nếu dở thì tớ về sớm nha.',[0,1],['harris','ok','Dở? Từ đó nghĩa là gì?'],['harris','worry','…Cậu đùa đúng không?']]]);
  await talk(['molly','smile',M?'Tớ giữ chỗ cho cậu nhé. Như mọi khi.':'Tớ bán vé ở cửa. Nên chắc tớ vào sau.'],['jarvis','cold',J?'Phông tớ vẽ. Gần xong.':'Tớ vẽ phông.'],['takeru','ok','Tớ… tớ lo ghế ngồi.'],['harris','smile','Thấy chưa. Cả đội luôn. Mai gặp!']);
  await walk(harris,'right',1.6);await goTo(harris,11,4,2);harris.hide=1;await sleep(400);await talk('Trên mỗi tấm vé, tên HARRIS được tô đậm bằng tay.');await black('Hôm sau.','5 giờ chiều.');go('c3back')};
 await light();
},
async c3back(){
 const M=told('molly'),H=told('harris'),K=told('takeru'),J=told('jarvis');enter('back',11,10,'up');play('school');goal('Giúp một người chuẩn bị');S.f.help=null;
 const KEYOF={harris:'har',takeru:'tak',molly:'mol',jarvis:'jar'};const who={};let met={};
 thing(0,3,1,1,()=>talk('Cái loa cao gần bằng Astra.'),{pic:'speaker'});thing(1,3,1,1,()=>talk('Dây loa quấn băng keo đen ba chỗ.'),{pic:'amp'});
 [6,7,8,9].forEach(x=>thing(x,9,1,1,()=>talk(S.f.help=='takeru'?'Ghế đã có tên.':'Ghế chưa có tên.'),{pic:'chair'}));thing(10,9,1,1,()=>talk('Trên ghế có một cái túi đàn rỗng.'),{pic:'chair'});
 thing(11,7,3,1,()=>talk('Xấp vé màu hồng, xếp rất thẳng.'),{pic:'table'});thing(5.5,0,6,3,()=>talk(J?'Bầu trời. Không có ngôi sao nào.':'Bầu trời đêm, còn một góc chưa sơn.'));
 const exit=thing(12,2,2,1,()=>S.f.help?start_():talk('Cửa ra sân khấu. Chưa tới giờ.'));
 const start_=async()=>{goal('');marker=null;if(!M){ // Molly hỏi
   await goTo(hero,12,4,1.4);hero.dir='down';await goTo(who.molly,12,5,1.3);who.molly.dir='up';await talk(['molly','ok','Astra này.'],['molly','smile','Dạo này cậu hay thức khuya ha.']);
   const[a,b]=S.f.told,i=await ask('molly','ok','Cậu kể với ai rồi?',[`${NAME[a]} với ${NAME[b]}.`,'Kể gì cơ?','(Nhìn sang chỗ khác)']);S.f.mtold=i==0;
   await talk(...(i==0?[['molly','smile','À.'],['molly','cold','…'],['molly','smile','Không có gì. Tớ hỏi vậy thôi.']]:i==1?[['molly','ok','Không. Tớ tưởng có chuyện gì.'],['molly','smile','Không có thì tốt.']]:[['molly','cold','…'],['molly','ok','Ừm. Vào thôi, sắp tới giờ rồi.']]))}
  await black('6 giờ 58.');go('c3show')};
 const helped=async w=>{S.f.help=w;inc(KEYOF[w]);goal('Vào chỗ ngồi');marker={x:13,y:1.6};};
 const offer=async(w,text,fn)=>{const i=await ask(w,'ok',text,['Để tớ giúp.','Lát tớ quay lại.']);if(i)return;await fn();await helped(w)};

 /* HARRIS */
 const harris=who.harris=person('harris',3,5,'down',async()=>{
  if(S.f.help)return talk(['harris','ok','Nhớ vỗ tay nha. Đoạn cuối ấy. Vỗ to vào.']);
  if(!met.harris){met.harris=1;
   await talk(['harris','ok','Hai trăm người. Hai trăm luôn đó. Hôm qua tớ nói một trăm đúng không? Hai trăm.'],...(H&&has('har')>=2?[['harris','smile','Mà tớ chỉ chơi cho một người nghe thôi. Biết ai không?'],['astra','smile','Ai?'],['harris','smile','Lên đó rồi biết.']]:[]));
   await talk('Tay cậu ấy đang rung trên cần đàn.',['harris','ok','Tớ không run. Đây là rung kiểu kỹ thuật.']);
   await pick('harris','ok','Nhìn chuyên nghiệp không?','har',[['Ngầu đó.',1,['harris','smile','Biết mà. Nói lại lần nữa coi.'],['astra','smile','Ngầu đó.'],['harris','smile','Đó.']],['Nhìn tớ thôi, đừng nhìn khán giả.',1,['harris','ok','…Ừ.'],['harris','smile','Mà khán giả vẫn phải nhìn tớ chứ.']],['Bố mẹ cậu có tới không?',0,['harris','ok','…'],'Harris chỉnh lại một sợi dây đã chuẩn.',['harris','ok','Ghế đó tớ để túi đàn.']]])}
  await offer('harris',H?'Dây lệch hết rồi. Lên giùm tớ với, tớ phải… tớ phải giữ tay.':'Lên dây giùm tớ với. Tớ phải giữ tay.',async()=>{await work(tuneWork(1));await talk(['harris','smile','Chuẩn. Cậu có tai đó. Gần bằng tớ.'],['astra','ok','Dây số 1 mòn rồi. Thay không?'],['harris','ok','Không kịp. Sáu phút thôi mà.'],'Harris gỡ băng cá nhân trên ba đầu ngón tay. “Vướng lắm.”')})},{stay:1,axe:1});

 /* TAKERU */
 who.takeru=person('takeru',5,9,'right',async()=>{
  if(S.f.help)return talk(...(S.f.help=='takeru'?[['takeru','ok','Cậu đừng lo mấy tấm kia. Tớ… tớ cất rồi.']]:[['takeru','ok','Tớ dán xong rồi. Chỗ cậu ở giữa.'],'Bên cạnh là bảng tên của Takeru.']));
  if(!met.takeru){met.takeru=1;await talk(['takeru','smile','Cậu tới rồi.'],['takeru','ok','Hàng đầu có năm ghế. Harris nói ghế cuối phải chừa ra.'],...(K?[['takeru','worry','Cậu uống sữa đậu chưa?'],['astra','ok','Rồi.'],['takeru','smile','Ừ. Tớ thấy vỏ hộp rồi.']]:[]))}
  await offer('takeru','Cậu dán bảng tên với tớ nha?',async()=>{const w=await work(tagWork()),a=w.at.indexOf('Astra'),b=w.at.indexOf('Takeru');await talk(['astra','ok','Sao nhiều tấm ghi tên tớ vậy?'],['takeru','panic','Tớ viết hỏng mấy tấm!'],['astra','ok','Tấm nào cũng đẹp mà.'],['takeru','worry','…Tấm này thì được.']);if(Math.abs(a-b)==1)await talk(['takeru','smile','Ơ. Mình ngồi cạnh nhau. Ngẫu nhiên ghê.']);else await talk(['takeru','worry','Cái này hơi lệch. Để tớ dán lại.'],'Khi cậu ấy xong, hai bảng tên đã nằm cạnh nhau.')})},{stay:1});

 /* JARVIS */
 who.jarvis=person('jarvis',8,4,'up',async()=>{
  if(S.f.help)return talk(...(S.f.help=='jarvis'?[['jarvis','ok','Khô rồi.']]:['Jarvis nhìn sang, rồi cúi xuống sổ.',['jarvis','cold','Đứng đó thêm chút.'],['astra','ok','Hả?'],['jarvis','cold','Xong rồi.']]));
  if(!met.jarvis){met.jarvis=1;await talk(...(J?[['astra','ok','Trời này không có sao à?'],['jarvis','cold','Không.'],['astra','ok','Cậu quên hay cố ý?'],['jarvis','ok','Cậu thích có không?']]:[['astra','ok','Đẹp ghê.'],['jarvis','cold','Xanh quá. Thiếu đen.']]))}
  await offer('jarvis','Còn một góc.',async()=>{await work(paintWork(!J));await talk(['jarvis','cold','Đứng yên đó.'],['astra','worry','…Sao vậy?'],['jarvis','cold','Ba mươi giây.']);song=null;for(let i=0;i<5;i++){blip(90-i%2*3,.14,.02,'sawtooth');await sleep(320)}picture(studies);await sleep(700);await talk(['astra','worry','Cậu vẽ tớ hả?'],['jarvis','cold','Lúc nào cậu cũng chọn chỗ nhìn thấy cửa.'],['astra','ok','…Vậy à.'],['jarvis','ok','Ừ. Đừng đổi.']);noPicture();play('school')})},{stay:1});

 /* MOLLY */
 const molly=who.molly=person('molly',12,6,'down',async()=>{
  if(S.f.help)return talk(['molly','ok',M?'Tớ giữ chỗ cho cậu rồi. Như mọi khi.':'Bán hết rồi. Chắc nhờ cậu đứng gần.']);
  if(!met.molly){met.molly=1;await talk(...(M?[['molly','smile','Astra. Tớ để quyển sách lên ghế giữ chỗ cho cậu rồi đó.'],['astra','ok','Cảm ơn nha.'],['molly','smile','Có gì đâu. Bạn bè mà.']]:[['molly','ok','Tớ ngồi đây từ ba giờ. Bán được bốn vé.'],['astra','ok','Bốn là nhiều mà.'],['molly','smile','Ừm.']]))}
  await offer('molly','Cậu đứng đây bán với tớ một lát nhé?',async()=>{await work(ticketWork(M));await talk(...(M?[['molly','smile','Cậu nghỉ đi. Để tớ bán nốt cho.'],['astra','ok','Tớ làm gì sai à?'],['molly','smile','Không. Chắc mọi người quen tớ hơn.']]:[['astra','smile','Sáu vé rồi nè.'],['molly','ok','Ừ. Năm phút.'],['molly','smile','Cậu giỏi ghê ha.'],'Molly vuốt phẳng mấy tờ tiền. Từng tờ một.']))})},{stay:1});
 await light();
},
async c3show(){
 const M=told('molly'),H=told('harris'),T_=S.f.told||[],sg=S.f.song||'Bảy ngày';enter('back',5,8,'up');hero.hide=1;goal('');song=null;const st={i:0};const m=stageShow(st),k=token;$('act').textContent='…';
 await light();await sleep(700);if(M)await talk(['molly','smile','Ngồi đây nè.']);
 await talk(['harris','smile','Chào mọi người! Tên tôi là Harris. Ai chưa biết thì giờ biết rồi đó.']);if(H&&has('har')>=2)await talk(['harris','smile','Bài này tôi viết tặng…'],['harris','ok','…'],['harris','smile','…tất cả mọi người ở đây!']);
 await talk(['harris','ok',`Bài này tên là “${sg}”. Không có lời. Ai muốn hát thì về nhà hát.`]);
 const r={'Bảy ngày':52,'Mèo trên tủ sắt':54,'Harris vĩ đại':50}[sg]||52;for(const q of['A','B','C','D'])SONGS['solo'+q]=solo(r,q);
 /* đoạn đầu: sạch, nhanh */
 st.clap=1;$('act').textContent='Vỗ tay';goal('Vỗ tay theo Harris');st.i=.55;play('soloA');await sleep(6400);picture((g,t)=>fretHand(g,t,0));await sleep(2600);noPicture();
 st.i=1;play('soloB');goal('');for(let i=0;i<5;i++){sfx('bộp',20+hash(i*3)*60,76+hash(i*5)*12);await sleep(300)}await sleep(1500);canhWide('dien');await sleep(4200);picture((g,t)=>fretHand(g,t,0));await sleep(1700);
 /* đứt dây */
 song=null;st.clap=0;$('act').textContent='…';sfx('PHỰT',54,24);blip(98,.12,.22,'square');blip(62,.5,.2,'sawtooth');blip(61,.5,.14,'square');st.i=.1;const F0=tick;iv.draw=(g,t)=>fretHand(g,t,1,t-F0);await sleep(1900);noPicture();st.hurt=1;
 await sleep(500);await talk(['harris','worry','…']);play('soloC');st.i=.85;await sleep(3600);
 /* Astra vẫn ngồi đó */
 st.dark=1;st.pt=0;song='soloD';canhWide('ghe');for(let i=0;i<8;i++){blip(31,.16,.26,'triangle');setTimeout(()=>k==token&&blip(29,.14,.17,'triangle'),190);await sleep(780)}
 noPicture();st.dark=0;play('soloC');st.look={};
 for(const w of T_.slice(0,2)){if(w=='harris'){st.hd='left';await sleep(700);st.hd=null;continue}st.look={[w]:w=='molly'?'right':'left'};if(w=='jarvis'){sfx('soạt',72,54);blip(90,.14,.03,'sawtooth')}if(w=='takeru'){sfx('…',56,50)}if(w=='molly'){sfx('bộp',24,56);blip(44,.08,.12,'triangle')}await sleep(1900)}st.look=null;
 await sleep(1500);song=null;st.i=.3;for(const[n,d]of[[76,210],[77,160],[0,340],[72,240],[71,240],[0,520],[69,420],[64,300],[65,700]]){if(n)blip(n,.3,.09,'sawtooth');await sleep(d)}for(const n of[40,47,52,56])blip(n,1.6,.1,'sawtooth');st.i=0;await sleep(2300);
 for(let i=0;i<3;i++){sfx('bộp',66+i*7,80);blip(58,.04,.1);await sleep(620-i*120)}for(let i=0;i<16;i++){sfx('bộp',8+hash(i*3+1)*84,70+hash(i*5+2)*20);blip(56+i%4,.04,.08);await sleep(110)}
 await sleep(900);await talk(['harris','smile','Cảm ơn! Cảm ơn! Còn ai chưa nhớ tên tôi không?'],'Cậu ấy cúi chào, một tay giấu sau lưng.',['astra','blank','…']);
 await black('Ghế trống dần.');go('c3after');
},
async c3after(){
 const M=told('molly'),J=told('jarvis');enter('back',7,6,'left');play('title');goal('Lại chỗ Harris');marker={x:3,y:5};let q=0;const who={},KEYOF={harris:'har',takeru:'tak',molly:'mol',jarvis:'jar'};
 thing(0,3,1,1,()=>talk('Loa đã tắt. Sờ vào vẫn còn nóng.'),{pic:'speaker'});thing(1,3,1,1,()=>talk('Cái ampli.'),{pic:'amp'});thing(2,6,1,1,()=>talk('Trên đàn còn năm sợi dây. Ai đó đã lau mặt đàn, lau chưa sạch.'),{pic:'guitar'});
 [6,7,8,9].forEach(x=>thing(x,9,1,1,()=>talk('Ghế đã xếp lại.'),{pic:'chair'}));thing(10,9,1,1,()=>talk('Túi đàn rỗng vẫn nằm trên ghế.'),{pic:'chair'});thing(11,7,3,1,()=>talk('Còn lại một tấm vé.'),{pic:'table'});thing(5.5,0,6,3,()=>talk('Bầu trời của Jarvis.'));
 thing(12,2,2,1,()=>talk(q?'Về với ai đó đi.':'Harris vẫn còn ngồi đằng kia.'));
 const choose=async(w,text)=>{const i=await ask(w,'ok',text,['Về cùng tớ nhé.','Lát nữa.']);if(i)return;S.f.mate=w;inc(KEYOF[w]);goal('');marker=null;
  await talk({harris:['harris','smile','Khán giả số một đưa tớ về hả? Đi.'],takeru:['takeru','panic','Tớ á? Tớ… đi chứ!'],molly:['molly','smile','Ừ. Đợi tớ cất tiền vé.'],jarvis:['jarvis','cold','Ừ.']}[w]);
  const rest=(S.f.told||[]).filter(a=>a!=w);for(const a of rest){face2(who[a],hero.x,hero.y);await sleep(300);await talk(...{harris:[['harris','ok','Ờ, về trước đi. Chắc lát có người xin chụp hình.'],'Harris nhìn ra cửa. Không có ai.'],takeru:[['takeru','ok','Ừ. Vậy… cậu về cẩn thận.'],'Takeru cất cái ô thứ hai lại vào cặp.'],molly:[['molly','smile','Hai người về chung à?'],['molly','ok','Vui nhỉ.']],jarvis:['Jarvis gấp sổ lại.']}[a])}
  await black();go('c3road')};
 const harris=who.harris=person('harris',3,5,'right',async()=>{
  if(q)return choose('harris','Tớ ngồi thêm chút cũng được. Mà về cũng được.');marker=null;goal('');
  await talk('Harris giấu bàn tay trái xuống dưới đùi.',['harris','smile','Sao?'],['harris','ok','Hay không?']);
  const i=await pick('harris','ok','Nói đi. Tớ chơi hay không?','har',[['Hay.',1,['harris','smile','Thật không?']],['Đoạn sau cậu chơi sai nhiều.',0,['harris','cold','…'],['harris','ok','Mấy người ngồi dưới có nhận ra không?']],['Tay cậu chảy máu kìa.',0,['harris','ok','Tớ hỏi bài cơ mà.']]]);let wrap=0;
  if(i==0)await pick('harris','ok','Đoạn nào hay?','har',[['Đoạn đầu.',0,['harris','ok','…Ừ. Đoạn đầu.'],['harris','smile','Đoạn đầu thì hay thật.']],['Đoạn sau.',1,['harris','worry','Đoạn sau tớ sai mười bốn nốt.'],['astra','ok','Cậu đếm à?'],['harris','ok','Cậu không đếm à?']],['Cả bài.',0,['harris','smile','Biết mà!'],['harris','ok','…Cậu nói vậy để tớ vui đúng không?']]]);
  if(i==1)await pick('harris','ok','Mười bốn nốt thôi mà.','har',[['Chắc họ không nhận ra đâu.',1,['harris','smile','Đúng không? Họ vỗ tay mà.']],['Có người nhận ra chứ.',0,['harris','cold','Ai?'],['harris','ok','…Thôi, đừng nói.']],['Họ nhận ra thì sao?',0,['harris','ok','Thì họ sẽ nhớ cái đó.'],['harris','worry','Người ta toàn nhớ cái đó.']]]);
  if(i==2){const j=await pick('harris','ok','Dây đứt thôi. Chuyện nhỏ.','har',[['Sao cậu không dừng lại?',0,['harris','ok','Dừng thì người ta nhớ là tớ dừng.']],['Đưa tay đây.',1,['harris','worry','…']],['Hay. Bài hay lắm.',1,['harris','smile','Đó. Vậy từ đầu có phải nhanh không.']]]);wrap=j==1}
  if(!wrap){const j=await ask('astra','ok','(Tay cậu ấy vẫn chưa băng.)',['Đưa tay đây.','Cậu nhớ băng lại nha.']);if(j)await talk(['harris','ok','Lát tớ băng. Nhìn vậy cho ngầu.']);else{wrap=1;await talk(['harris','worry','…'])}}
  if(wrap){await work(wrapWork());await talk(['harris','ok','Cậu quấn nhanh ghê.'],['harris','smile','Khéo tay dữ. Học ở đâu vậy?'],['astra','blank','…'],['astra','smile','Trên mạng.'])}
  q=1;goal('Chọn một người để về cùng');marker=null},{stay:1});
 who.takeru=person('takeru',5,9,'up',async()=>q?choose('takeru','Muộn rồi. Cậu… cậu về bằng gì?'):talk(['takeru','worry','Lúc nãy cậu có sao không?'],['astra','ok','Có sao đâu.'],['takeru','ok','Ừ. Tại… cậu ngồi yên lâu quá.']),{stay:1});
 who.jarvis=person('jarvis',8,4,'down',async()=>q?choose('jarvis','Tớ về đây.'):talk('Trong sổ là một hàng ghế. Cả hàng đang vỗ tay, trừ một người.',['jarvis','cold','Chưa xong.']),{stay:1});
 who.molly=person('molly',12,6,'down',async()=>q?choose('molly',M?'Cậu về một mình à?':'Cậu chưa về hả?'):talk(['molly','ok','Ồn ghê ha. Cậu ngồi im suốt.'],['molly','smile','Tớ tưởng cậu không thích.']),{stay:1});
 await light();
},
async c3road(){
 const w=S.f.mate||'takeru';enter('road',2,5,'right');play('title');goal('Về nhà');const done={},p=person(w,2,6,'right',0,{solid:0});pal={o:p,gap:0,q:[]};
 thing(0,7,34,1,0,{});thing(14,2,2,2,()=>talk('Máy bán nước. Hàng sữa đậu báo đèn đỏ.'));thing(9,2,2,2,()=>talk('HARRIS. THỨ SÁU. 7 GIỜ.'));thing(21,2,2,2,()=>talk('Poster bị gió xé một góc.'));
 const at_=(x,fn)=>thing(x,4,1,3,0,{solid:0,step:async()=>{if(done[x])return;done[x]=1;const d=p.dir;face2(p,hero.x,hero.y);await fn();p.dir=d}});
 const L={
 takeru:[async()=>talk(['takeru','ok','Tớ đi cùng đường.'],['astra','ok','Nhà cậu hướng kia mà.'],['takeru','ok','Ừ. Tớ đi cùng đường.']),
  async()=>{await pick('takeru','ok','…','tak',[['Cậu muốn hỏi gì thì hỏi đi.',0,['takeru','worry','Tớ có viết ra mấy câu.'],['takeru','ok','Mà thôi. Hôm khác.']],['(Đi chậm lại)',1,'Takeru cũng đi chậm lại.'],['Lạnh không?',0,['takeru','panic','Không!'],'Takeru hắt hơi.']])},
  async()=>talk(['takeru','ok','Cậu lên đi. Đèn cầu thang hỏng, cậu đi sát bên phải.'],['astra','ok','Ừ.'],['takeru','smile','Mọi hôm giờ này cửa sổ phòng cậu sáng rồi.'],['astra','worry','…Mọi hôm?'],['takeru','panic','Tớ… tớ đoán vậy!'])],
 harris:[async()=>talk(['harris','ok','Hai trăm người. Cậu thấy không?'],['harris','ok','À không. Trừ mấy đứa về sớm. Một trăm chín mươi.']),
  async()=>{await pick('harris','ok','Mai trường mình sẽ nói gì về tớ?','har',[['Nói cậu chơi hay.',1,['harris','smile','Ừ. Cậu nói với họ vậy nha.']],['Nói cậu lì.',0,['harris','smile','Lì nghe cũng được.'],['harris','ok','Hay thì tốt hơn.']],['Mai Chủ nhật mà. Không ai nói gì đâu.',0,['harris','ok','Mai thứ Bảy.'],['harris','worry','…Vậy tới thứ Hai họ quên hết rồi.']]])},
  async()=>talk(['harris','ok','Cái ghế cuối hàng đầu ấy.'],['astra','ok','Ghế để túi đàn?'],['harris','smile','Ừ. Túi đàn ngồi ngoan ghê.'],['harris','ok','…Ngủ ngon nha, khán giả số một.'])],
 molly:[async()=>talk(['molly','ok','Lúc Harris bị thương, ai cũng nhìn lên sân khấu.'],['molly','ok','Có mấy người lại nhìn cậu.'],['astra','worry','…Vậy à.'],['molly','smile','Tớ ngồi ngay cạnh nên tớ thấy.']),
  async()=>{await pick('molly','ok','Không phải tớ trách gì đâu.','mol',[['Tớ có thấy cậu mà.',1,['molly','worry','…'],['molly','smile','Cậu có quay sang đâu.']],['Tớ đâu muốn họ nhìn.',0,['molly','cold','…Ừm.'],['molly','ok','Chắc vậy.']],['Xin lỗi.',0,['molly','smile','Sao cậu lại xin lỗi.']]])},
  async()=>talk(['molly','ok','Tớ rẽ ở đây.'],['molly','smile','Thứ Hai mọi người sẽ hỏi tớ về cậu cho coi.'],['astra','worry','Cậu sẽ nói gì?'],['molly','smile','Nói là cậu mệt.'])],
 jarvis:[async()=>{await talk('Jarvis đi bên phía lòng đường.');await sleep(600);await talk(['jarvis','cold','…'],['astra','ok','Gì vậy?'],['jarvis','cold','Đừng đi vội. Chỗ đèn đó.'],['astra','worry','…'],['jarvis','ok','Rồi. Đi tiếp đi.'])},
  async()=>{await pick('jarvis','cold','…','jar',[['Lúc đó sao cậu không nhìn sân khấu?',0,['jarvis','cold','Hai trăm người vỗ tay. Có mỗi cậu không.']],['(Im lặng đi tiếp)',1,'Jarvis cũng im lặng.'],['Cậu đang vẽ tớ trong đầu hả?',0,['jarvis','cold','Ừ.']]])},
  async()=>talk(['jarvis','ok','Mai tớ xong bức kia.'],['astra','ok','Bức nào?'],['jarvis','cold','Một người đang ngồi yên.'],['jarvis','ok','…Ngủ ngon.'])]}[w];
 at_(10,L[0]);at_(19,async()=>{canhWide('duong',{mate:w});await sleep(900);await pause(2400);noPicture();await L[1]()});at_(29,async()=>{await L[2]();goal('');marker=null;pal=null;await sleep(200);await walk(hero,'right right right',1);hero.hide=1;blip(40,.12,.14,'triangle');await sleep(900);p.dir='up';await sleep(1700);await black('Đèn cầu thang không sáng.');go('c3bed')});marker={x:29,y:5};
 await light();
},
async c3bed(){ // về phòng, rồi ngủ: từ đây là giấc mơ
 marks=5;enter('night',5,9,'up');play('night');goal('Đi ngủ');marker={x:1.5,y:4.5};
 thing(0,3,3,4,async()=>{marker=null;goal('');await goTo(hero,3,4,1.3);Object.assign(hero,{x:1.2,y:4,fx:1.2,fy:4,t:1,dir:'down',lie:1});await sleep(900);await talk(['astra','down','…']);song=null;await sleep(900);await talk('Tiếng đàn vẫn còn trong tai cô.','Rồi nhỏ dần.');await sleep(900);await black();go('c3toys')});
 thing(7,0,1,3,()=>talk('Năm vạch.',['astra','down','Mai là sáu.']),{top:'Cuốn lịch'});thing(8,0,2,3,()=>talk('Trên tay áo có một vệt đỏ nhỏ. Của Harris.',['astra','blank','…'],'Astra thay áo.'),{top:'Cái gương'});
 thing(6,3,4,1,()=>talk('Ngăn kéo đóng. Một góc băng keo bong ra.'),{top:'Ngăn kéo'});thing(6,4,4,1,()=>talk('Nhóm chat đổi tên thành “HARRIS LIVE”. 38 tin nhắn. 30 tin là của Harris.'),{desktop:'Máy tính'});
 thing(4,1,2,2,()=>talk('Ngoài cửa sổ không có ai.'));thing(0,1,4,2,()=>talk('Poster ban nhạc. Người chơi guitar cũng không cười.'));thing(0,9,2,2,()=>talk('Kệ sách.'));thing(4,10,2,1,()=>talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.'));
 await light();await talk('10 giờ 20.');
},
async c3toys(){ // phòng ngủ ngày xưa, phóng to: lên dây cót cho con thỏ
 enter('toys',6,19,'up');hero.who='suit';goal('');song=null;let step_=0;
 TOYMAP.forEach((r,j)=>[...r].forEach((c,i)=>{const y=j+4;if(c=='#')thing(i,y,1,1,()=>talk(['Khối gỗ có chữ A.','Khối gỗ có hình một cái mũ. Sơn đã tróc.','Quả bóng xì một nửa.'][(i*3+y)%3]),{pic:['blockA','blockB','ball'][(i*3+y)%3]});if(c=='o'){const k=(i*5+y*3)%4;thing(i,y,1,1,()=>{sfx(['QUÉC','TÙNG','RÈ RÈ','KENG'][k],50,46);blip([86,38,47,91][k],.3,.2,k==1?'triangle':'square');return sleep(400)},{solid:0,pic:['duck','drum','car','xylo'][k]})}}));
 const bun=person('bunny',6.9,17,'down',0,{solid:0,hide:1});
 const astro=person('astro',6,17,'up',async()=>{
  if(!step_){step_=1;marker=null;goal('');await talk(['astra','ok','Cậu về được rồi à.']);await sleep(1200);await talk(['astra','worry','…'],['astra','ok','Hôm nay cậu không rè nữa à?']);await sleep(1500);hero.dir='up';await talk('Trong tay cậu ấy là một con thỏ hết dây cót.',['astra','down','…'],['astra','ok','…Để tớ lên dây cho.']);
   await work(windWork());bun.hide=0;Object.assign(bun,{x:7,y:17,fx:7,fy:17});for(let i=0;i<13;i++){blip(i%2?79:84,.05,.05);await walk(bun,i==12?'left':'up',1.5)}bun.dir='down';await sleep(500);bun.hide=1;
   await talk(['astra','ok','Nó chạy mất rồi kìa.']);await sleep(900);await talk(['astra','worry','Cậu không đi à?']);await sleep(1400);
   blip(57,.3,.05,'triangle');blip(41,.4,.05,'sawtooth');await talk('Bên kia cánh cửa có tiếng đồ chơi chạy lách cách.');goal('Đi theo con thỏ');marker={x:6,y:3.6};return}
  await talk(['astra','ok','Này.']);await sleep(900);await talk(['astra','down','…'])},{stay:1,sit:1});
 thing(5,3,3,1,async()=>{if(!step_)return talk('Một cánh cửa rất to.');marker=null;goal('');await black();go('c3choi')});
 marker={x:6,y:17};canhWide('cua');await light();await sleep(800);await pause(3600);noPicture();await talk('Trần nhà cao quá. Không món đồ chơi nào còn dây cót.');goal('Lại gần cậu ấy');
},
async c3choi(){ // hành tinh đồ chơi, THE BUSINESSMAN
 goal('');const di=nguoiTruoc('bunny',choDoi(BAN.dochoi),{v:170});
 const p=tran({ban:BAN.dochoi,chu:{a:'linh',b:'hopbat',c:'xe'},nen:'do',boss:'businessman',nhac:'giay',nguoi:()=>[di],luat:(tr,dt)=>di.buoc(tr,dt),vaovung(tr,z){goal(['Đuổi theo con thỏ','Đuổi theo con thỏ','Con thỏ chạy chậm lại rồi','Bắt con thỏ','Có tiếng giày da ở phía trên',''][z]||'')},
  manh:{1:()=>talk('Một hộp lính chì. Mười hai ngăn, mỗi ngăn ghi một tháng.',['dad','','Ba lãnh lương rồi nè. Đoán coi trong túi có gì?'],'Từ tháng Chín trở đi, ngăn nào cũng trống.'),
   2:()=>talk('Một tấm thẻ nhựa to bằng cái bàn. Tên và ảnh đã bị cạo mất.','Chỉ còn đọc được hai chữ “NHÂN VIÊN”.'),
   3:()=>talk('Một chiếc điện thoại đồ chơi. Ống nghe để lệch ra ngoài.',['dad','','Dạ. Dạ, em hiểu.'],['dad','','Dạ tại nhà em còn cháu nhỏ…'],'Tút. Tút. Tút.',['astra','worry','Ba đang nói với ai vậy?']),
   4:()=>talk('Một cái đồng hồ đồ chơi. Hai kim dán cứng ở năm giờ rưỡi.',['kid','smile','Năm giờ rưỡi là ba về!'],'Astra thử xoay kim. Nó không nhúc nhích.'),
   P:()=>talk('Con thỏ chạy chậm dần. Rồi đứng hẳn.',['astra','ok','Bắt được rồi.'],'Bụng nó vẫn còn ấm.')},
  hinhmanh:{1(g,x,y){R(g,INK,x-10,y-9,20,10);R(g,'#8a5a3e',x-9,y-8,18,8);for(let i=0;i<8;i++)R(g,i<5?'#c9384a':'#4a2e22',x-8+i%4*4.3,y-7+(i/4|0)*4,3,3)},2(g,x,y){R(g,INK,x-8,y-12,16,13);R(g,'#f3ecdf',x-7,y-11,14,11);R(g,'#9a93a4',x-5,y-9,5,6);R(g,'#8d2f42',x+1,y-8,5,1);R(g,'#8d2f42',x+1,y-5,5,1)},3(g,x,y){R(g,INK,x-8,y-8,16,9);R(g,'#c8313f',x-7,y-7,14,7);R(g,'#fff',x-3,y-6,6,5);R(g,INK,x+7,y-4,7,4);R(g,'#ffd34a',x+8,y-3,5,2)},4(g,x,y){g.fillStyle=INK;g.beginPath();g.arc(x,y-7,8.5,0,7);g.fill();g.fillStyle='#ffd34a';g.beginPath();g.arc(x,y-7,7.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y-7,5.6,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.moveTo(x,y-2.4);g.lineTo(x,y-7);g.lineTo(x+1.4,y-4);g.stroke();R(g,INK,x-7,y-16,4,3);R(g,INK,x+3,y-16,4,3)},P(g,x,y,t){pic(g,'bunny',x-8,y-13,t)}}}),tr=TR;
 tr.dung++;await light();if(!tr.tiep){await talk(['astra','worry','Con thỏ chạy lối này mà.'],'Mấy món đồ chơi tự lên dây cót cho mình.');goal('Đuổi theo con thỏ')}tr.dung--;
 await p;go('c3sep');
},
async c3sep(){ // ba còn sống, Astra còn bé: ông sếp tới nhà
 ROOM.phongkhach.con=3;ROOM.phongkhach.toi=0;enter('phongkhach',4,8,'up');hero.who='kid';hero.carry='bunny';play('papa');goal('');
 const ba=person('dad',7,8,'up',0,{solid:0}),sep=person('sep',10,3,'down',0,{hide:1,solid:0});await light();await sleep(500);
 await talk(['kid','smile','Tàu sắp hạ cánh!'],['dad','','Khoan. Trạm vũ trụ chưa dọn xong.']);song=null;blip(83,.25,.12,'sine');setTimeout(()=>blip(79,.4,.12,'sine'),260);await sleep(1100);ba.dir='up';await sleep(500);await talk(['dad','','…'],'Ba vuốt lại cổ áo. Hai lần.');
 await walk(ba,'right right up up up',1.2);ba.dir='right';sep.hide=0;blip(46,.15,.1,'triangle');await sleep(500);hero.dir='right';await talk(['dad','','Dạ, mời anh vào nhà. Nhà hơi bừa.'],['sep','smile','Không sao, không sao. Tiện đường thôi mà.']);play('night');
 await walk(sep,'down left left down down',.9);sep.dir='left';ba.dir='left';await walk(hero,'right',1);await talk(['sep','smile','Cháu mấy tuổi rồi?']);await ask('kid','ok','(…)',['Dạ bảy.','(Giơ bảy ngón tay)','(Ôm chặt con thỏ)']);await talk(['sep','shut','Ngoan quá. Giống ba.'],['dad','','Con vô phòng chơi nha.'],['kid','ok','Con chơi ở đây cũng được mà.']);
 await black();canhWide('sepnha');await light();await sleep(1000);
 await talk(['sep','ok','Trà thơm đấy.'],['dad','','Dạ, trà của vợ em.'],['sep','ok','Anh làm với chúng tôi được mấy năm rồi nhỉ?'],['dad','','Dạ tới tháng Chín này là chín năm.'],['sep','smile','Chín năm. Nhanh thật.']);await sleep(900);
 await talk(['sep','ok','Năm nay thì anh cũng biết rồi.'],['sep','shut','Chuyện này không có gì cá nhân cả.'],'Một tờ giấy được đẩy qua bàn. Nhẹ hều.');song=null;await sleep(1500);await talk(['dad','','…'],['dad','','Dạ. Em hiểu.'],['sep','smile','Tôi biết là anh sẽ hiểu mà.']);await black();noPicture();
 Object.assign(ba,{x:7,y:5,fx:7,fy:5,dir:'down'});Object.assign(sep,{x:9,y:4,fx:9,fy:4,dir:'left'});Object.assign(hero,{x:5,y:8,fx:5,fy:8,dir:'up'});await light();await talk(['sep','smile','Cảm ơn cháu đã dành thời gian nhé.']);await walk(sep,'right up',1);sep.hide=1;blip(40,.2,.12,'triangle');await sleep(1100);
 await goTo(hero,7,8,1.3);hero.dir='up';await hoi('kid','ok','Ba ơi.',[['Ông đó là ai vậy?',['dad','','Bạn của ba.'],['kid','smile','Bạn ba lịch sự ghê.'],['dad','','Ừ.']],['Tờ giấy gì vậy ba?',['dad','','Giấy khen.'],['kid','smile','Dán lên tường đi ba!'],['dad','','…Để ba cất kỹ đã.']],['Tàu hạ cánh được chưa?',['dad','','Chưa. Trạm vũ trụ đang bận một chút.']]],'(Ngồi xuống bên cạnh ba)');
 await talk('Hai ly trà. Một ly chưa ai uống.');await black('Tối hôm đó.');go('c3mem');
},
async c3mem(){
 enter('kidhall',2,5,'right');hero.who='kid';hero.carry='bunny';goal('Gõ cửa (0/3)');song=null;marker={x:5,y:3.4};let n=0;room.lit=1;room.shade=null;
 thing(1,1,2,2,()=>talk('Một tấm ảnh. Ba người.'));thing(7,0,2,3,()=>talk('Phòng của Astra.'));
 thing(4,1,2,2,async()=>{if(n>=3)return;marker=null;sfx('cốc',40+n*10,26);blip(53,.16,.26,'triangle');blip(65,.05,.1,'square');n++;goal(n<3?`Gõ cửa (${n}/3)`:'');await sleep(500);if(n<3)return;
  await sleep(1300);await talk(['kid','ok','Ba ơi.']);await sleep(900);await talk(['kid','smile','Hôm nay ba kể tiếp nha?']);await sleep(900);await talk(['kid','worry','Ba nói mai mà.']);await sleep(700);
  for(let x=58;x<=78;x++){room.shade=x;await sleep(60)}await sleep(1900);await talk(['dad','','Khuya rồi.']);await sleep(700);room.lit=0;blip(40,.08,.16,'triangle');await sleep(2600);await black();go('c3night')});
 await light();
},
async c3night(){
 marks=5;enter('night',1.2,4,'down');hero.lie=1;goal('');song=null;const T_=(S.f.told||[]).slice(0,2).filter(w=>w!='harris');
 T_.forEach((w,i)=>thing(i?9:6,3.5,1,1,async()=>{await talk({takeru:'Trong tối, chiếc móc khoá phát sáng mờ mờ.',molly:'Quyển sách.',jarvis:'Bức tranh.'}[w]);await inspect(GIFT[w].make())},{pic:GIFT[w].pic,top:{takeru:'Chiếc móc khoá',molly:'Quyển sách',jarvis:'Bức tranh'}[w]}));
 if(told('harris'))thing(3,7,1,1,()=>talk('Chỗ dựng đàn còn một vệt bụi.'),{solid:0});
 thing(7,0,1,3,()=>talk('Năm vạch.'),{top:'Cuốn lịch'});thing(8,0,2,3,()=>talk(['astra','blank','…']),{top:'Cái gương'});
 thing(6,3,4,1,async()=>{marker=null;goal('');await work(pullWork());await talk(['astra','blank','…'],['astra','down','…']);await black();finish(3)},{top:'Ngăn kéo'});
 thing(6,4,4,1,()=>talk('Harris vẫn đang thức. “có ai quay lại đoạn đầu không”'),{desktop:'Máy tính'});
 thing(4,1,2,2,()=>talk('Ngoài cửa sổ không có ai.'));thing(0,1,4,2,()=>talk('Poster.'));thing(0,3,3,4,()=>talk(['astra','down','Chưa ngủ lại được.']));thing(0,9,2,2,()=>talk('Kệ sách.'));thing(4,10,2,1,()=>talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.'));
 await light();await sleep(600);await talk('3 giờ sáng.');Object.assign(hero,{x:3,y:4,fx:3,fy:4,lie:0,dir:'down',t:1});await sleep(700);await talk('Hai bàn tay cô đang nắm chặt. Bên trong không có gì.',['astra','worry','…']);play('night');goal('Ngăn kéo');marker={x:7,y:3};
}
});
