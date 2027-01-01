function afterRoom(){ // phòng Astra lúc gần sáng
 thing(4,10,2,1,()=>talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.'));thing(0,3,3,4,()=>talk(['astra','ok','Lát nữa.']));thing(7,0,1,3,()=>talk('Chưa có vạch nào.'),{top:'Cuốn lịch'});thing(8,0,2,3,()=>talk(['astra','ok','…']),{top:'Cái gương'});thing(0,1,4,2,()=>talk('Góc poster bong hẳn ra rồi.'));thing(0,9,2,2,()=>talk('Kệ sách.'));
 thing(6,3,4,2,()=>talk('Băng keo trên ngăn kéo vẫn còn nguyên.'),{desktop:'Bàn học'});thing(4,1,2,2,()=>talk('Cửa sổ đóng. Chốt cài bên trong.'));
 (S.f.told||[]).slice(0,2).forEach((w,i)=>thing([3,7][i],7,1,1,()=>talk({harris:'Cây đàn dựa vào tường.',takeru:'Nó vẫn còn sáng mờ mờ.',molly:'Quyển sách của Molly.',jarvis:'Bức tranh của Jarvis.'}[w]),{pic:GIFT[w].pic}))}

/* ---------- CHAPTER 2: TIN NHẮN. n=0 là người đầu tiên, n=1 là người thứ hai ---------- */
const hello=n=>n?['cậu còn thức không','tớ kể cái này nghe hơi kỳ nha. tớ hay thấy một phi hành gia']:['cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu'];
const CHAT={
/* Chapter 3: Harris rủ cả nhóm */
async moi(H){const p=phone,h=(...a)=>p.say('harris',...a),t=(...a)=>p.say('takeru',...a),m=(...a)=>p.say('molly',...a),j=(...a)=>p.say('jarvis',...a);p.group('4 người và 1 con mèo','6:32');
 await h('dậy chưa','dậy chưa','có tin vui');await t('Cậu nhắn từ 5 giờ rồi đó');await h('tin vui thì phải nhắn sớm');await p.typing(900);
 await h('mai. thứ sáu. 7 giờ tối. hội trường','tớ diễn','một mình tớ. cả buổi');await m('Chúc mừng cậu.');await p.sys('Jarvis đã xem',1000);
 await h('jarvis','jarvis tớ thấy cậu xem rồi nha');await j('biết rồi','phông tớ vẽ');await t('Mai tớ có lớp học thêm…');await h('astra đâu','khán giả số một đâu');
 const i=await menu($('popt'),['đi chứ. tớ ngồi đâu','mới 6 rưỡi sáng đó harris','để tớ xem đã']);await p.me(['đi chứ. tớ ngồi đâu','mới 6 rưỡi sáng đó harris','để tớ xem đã'][i]);if(!i)inc('har');
 await h(...[['hàng đầu. chính giữa','tớ nhìn xuống là phải thấy cậu'],['người nổi tiếng không ngủ','vậy là đi ha'],['xem gì','xem tớ hả','đúng rồi. mai xem']][i]);
 await t('Vậy tớ cũng đi');await h('cậu có lớp học thêm mà');await t('Hết rồi');await m('Astra đi là đông đủ rồi.','Hôm qua ai cũng hỏi tớ Astra có tới không.');await h('hỏi astra á','không ai hỏi tớ có diễn không hả');await m('Cũng có.');await p.typing(1300);
 await h('hàng đầu có 5 ghế','ghế cuối chừa ra nha','có người ngồi rồi');await t('Ai vậy');await h('người quan trọng');
 const k=await menu($('popt'),['ok. mai gặp','tập ít thôi. tay cậu đó']);await p.me(['ok. mai gặp','tập ít thôi. tay cậu đó'][k]);await h(...[['đúng giờ nha','đừng ai bận đó'],['tay tớ khoẻ lắm','lo mà vỗ tay đi']][k]);
 if(H)await h('à astra nay mang đàn lên trường nha','của tớ mà :)');await p.sys('Jarvis đã gửi một con mèo',1500);p.shut()},
async harris(n){const hi=has('har')>=2,p=phone;p.open('harris',n?'2:33':'2:14');await p.me(...hello(n));
 await p.them('hả','phi hành gia nào');
 await p.pick(['người mặc đồ phi hành gia. đứng trong phòng tớ'],['kiểu tớ nhìn thấy một thứ chắc không ai thấy'],['thôi quên đi','ê khoan','nói rồi thì nói cho hết']);
 if(hi){await p.them('ok vừa ngầu vừa ghê','nó có làm gì cậu không');await p.pick(['không. chỉ đứng đó'],['nó dẫn tớ đi chỗ nào toàn nước'],['nó hỏi tớ về con ốc sên','ốc sên???']);
  await p.them('nghe nè','mai cậu cứ dính lấy tớ là được','có tớ ở đó thì phi hành gia hay người ngoài hành tinh gì cũng phải xếp hàng','cậu có tớ rồi thì cần gì nghĩ nhiều');
  await p.pick(['ừ. có cậu là đủ','đó','tớ biết mà'],['lỡ lúc đó không có cậu thì sao','thì ráng đợi tớ tới','tớ chạy nhanh lắm'],['cậu đâu có ở đây lúc ba giờ sáng','ờ thì','ba giờ sáng cậu cứ nghĩ tới tớ là được']);
  await p.them('ngủ đi khán giả số một','mai tớ cho nghe cái này')}
 else{await p.them('à','chắc thiếu ngủ đó','tớ từng thức hai đêm liền xong thấy cái ampli nó thở');await p.pick(['ừ chắc vậy'],['tớ ngủ đủ mà','ờ'],['nó gõ cửa kính nhà tớ','gió đó']);await p.them('mai kể tiếp nha tớ đang dở khúc này');await p.sys('Harris đang hoạt động',1500);await p.me('ừ. ngủ ngon');await p.sys('Đã xem',1600)}
},
async takeru(n){const hi=has('tak')>=2,p=phone;p.open('takeru',n?'2:33':'2:14');await p.me(...hello(n));
 await p.them('Astra?','Cậu còn thức à','Cậu có sao không','Cậu đang ở nhà đúng không');
 await p.pick(['ở nhà. tớ ổn','Ổn là ổn thật hay ổn như hôm qua'],['ở nhà','Ừ. Vậy là tốt rồi'],['cậu hỏi nhiều quá','Xin lỗi','Tớ hỏi từng câu thôi']);
 await p.them('Cậu nhìn thấy từ khi nào vậy','Có hay thấy không','Lúc đó cậu có sợ không');
 await p.pick(['không sợ. nó hiền'],['sợ lúc nó đi mất','…','Ừ. Tớ hiểu. À không, tớ chưa hiểu. Nhưng tớ đang nghe'],['lâu rồi. tớ không nhớ']);
 await p.them('Giờ cậu có đang an toàn không');await p.pick(['có'],['có. đang nói chuyện với cậu mà']);await p.typing(1800);await p.typing(1500);
 if(hi){await p.them('Tớ không muốn nói là sẽ ổn thôi','Vì tớ không biết','Nhưng mai tớ đi với cậu lên phòng tư vấn được không','Cậu không muốn nói thì để tớ nói giúp. Tớ tập trước cũng được');
  await p.pick(['cậu tập nói á','Ừ. Tớ viết ra giấy'],['để tớ nghĩ đã','Ừ. Bao lâu cũng được'],['cậu ngồi ngoài đợi thật hả','Thật','Tớ mang bài tập theo làm']);await p.them('Cậu ngủ trước đi. Tớ tắt máy sau')}
 else{await p.them('Chắc là… mọi chuyện sẽ ổn thôi','Ngủ một giấc là ổn');await p.pick(['ừ','Ừm'],['cậu nghĩ vậy thật không','Tớ… tớ mong vậy']);await p.them('Sẽ ổn mà');await p.sys('Takeru đã thu hồi một tin nhắn',1700);await p.them('Ngủ ngon nhé')}
},
async molly(n){const p=phone;p.open('molly',n?'2:33':'2:14');await p.me(...hello(n));
 await p.them('Tớ đây.','Cậu kể đi, tớ nghe.');
 await p.pick(['nó hay đứng ở cửa sổ. không nói gì nhiều'],['tớ chưa kể ai hết'+(n?'. gần như chưa':''),'Ừm. Không sao, cứ từ từ.'],['cậu đừng cười nha','Tớ không cười.']);
 await p.them('Nó trông thế nào?');await p.pick(['không thấy mặt. chỉ thấy tớ trong kính'],['giống đồ chơi hồi nhỏ. mà to bằng người thật']);
 await p.them('Cậu hay thấy lúc nào?');await p.me('lúc ở một mình. lúc tớ');await pause(700);
 $('pflash').classList.add('on');blip(90,.05,.12);blip(70,.09,.1);await sleep(120);$('pflash').classList.remove('on');await p.sys('Molly đã chụp màn hình',2400);
 const i=await p.pick(['cậu vừa chụp màn hình à'],['…'],['lúc tớ mệt thôi. không có gì đâu']);await p.typing(1700);await p.them(...(i==0?['À, tớ ấn nhầm.','Máy tớ hay bị vậy.']:['Tớ ấn nhầm đấy. Máy tớ hay bị vậy.','Cậu đừng để ý.']),'Rồi sao nữa? Cậu kể tiếp đi.');
 await p.pick(['hết rồi'],['để hôm khác nha']);await p.them('Ừm.','Cậu chỉ kể với mình tớ thôi à?');
 await p.pick(...(n?[['cậu với một người nữa','À. Tớ là người thứ hai.'],['ừ. chỉ cậu','Vậy à.']]:[['ừ. chỉ cậu','Vậy thì tốt.'],['tớ chưa biết nữa','Ừm.']]));
 await p.them(has('mol')>=2?'Ngủ đi. Cậu dùng nhiều sức rồi.':'Ngủ ngon, Astra.')
},
async jarvis(n){const p=phone;p.open('jarvis',n?'2:33':'2:14');await p.me(...hello(n));await p.sys('Đã xem',1500);await p.them('nghe');
 await p.pick(['nó tới lúc tớ ở một mình'],['tớ không biết bắt đầu từ đâu','giữa cũng được']);await p.sys('Đã xem',1100);
 await p.pick(['hôm nay nó dẫn tớ tới một chỗ toàn nước'],['nó gõ cửa kính. ba cái'],['có con chó của cậu ở đó nữa']);await p.sys('Đã xem',1100);
 await p.pick(['tớ bước qua được hàng rào'],['cậu không hỏi gì à','không'],['tớ bị điên rồi phải không','không']);await p.typing(2400);await p.sys('Đã xem',1400);
 await p.them('cảm ơn đã kể','ngủ ngon, Astra')
}};
