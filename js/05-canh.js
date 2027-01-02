/* ==================== TRANH MINH HOẠ CHO CHAPTER 2–7 (khung 272x208) ==================== */
const nenC=(...S)=>{G.fillStyle=grad(0,0,0,208,...S);G.fillRect(0,0,272,208)};
const mat_=(w,m,x,y,s=.9,r=0,flip)=>put_(x,y,s,r,()=>face_(w,m),flip);
const ghe_=(x,y,s=1,c='#a02b43')=>{to([[x-13*s,y-34*s],[x+13*s,y-34*s],[x+14*s,y-10*s],[x-14*s,y-10*s]],c,{lw:2.2});to([[x-15*s,y-10*s],[x+15*s,y-10*s],[x+17*s,y,1],[x-17*s,y,1]],tint(c,1.2),{lw:2.2});ink([[x-13*s,y],[x-13*s,y+16*s]],2.2);ink([[x+13*s,y],[x+13*s,y+16*s]],2.2)};
const bongNguoi=(x,y,s,c='#14101e',o={})=>{G.save();G.translate(x,y);G.scale(s,s);blob([[-22,0],[-26,-50],[-20,-76],[-8,-84],[8,-84],[20,-76],[26,-50],[22,0]],c,{lw:2,clean:1,col:o.v||'#07050d'});blob(E_(0,-102,16,19,9),c,{lw:2,clean:1,col:o.v||'#07050d'});o.f&&o.f();G.restore()};
/* rút màu một vùng, chạy được trên mọi trình duyệt */
const xam_=(g=G,a=1)=>{g.save();g.globalAlpha=a;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,272,208);g.restore()};
function backAstra_(x,y,s){backSuit(x,y,s,{toc:1})}
NAME.sep='Sếp của ba';NAME.mej='Mẹ Jarvis';NAME.me='Mẹ';NAME.sepl='Người khách';
FACES.push('sep','mej');BG.sep=['#b4bcd0','#8f9ab6'];BG.mej=['#eec9b8','#d9a08c'];BG.me=['#c9c4dc','#a49cc0'];VOICE.sep=53;VOICE.mej=70;VOICE.me=71;
Object.assign(NAME,{meh:'Người phụ nữ',beH:'Cậu bé',gv:'Thầy giáo',cô2:'Cô giáo'});Object.assign(VOICE,{meh:69,beH:86,gv:52,cô2:64});
