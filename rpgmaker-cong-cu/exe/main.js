// Cửa sổ Windows cho "Astra và phi hành gia"
const {app,BrowserWindow,Menu,screen}=require('electron'),path=require('path');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('disable-component-update');app.commandLine.appendSwitch('disable-background-networking');
let w=null;
if(!app.requestSingleInstanceLock())app.quit();
else{
 app.on('second-instance',()=>{if(w){if(w.isMinimized())w.restore();w.focus()}});
 app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  const s=screen.getPrimaryDisplay().workAreaSize,k=Math.max(.6,Math.min(1.5,(s.height-60)/624,(s.width-40)/816));
  w=new BrowserWindow({width:Math.round(816*k),height:Math.round(624*k),useContentSize:true,minWidth:500,minHeight:400,backgroundColor:'#000000',title:'Astra và phi hành gia',icon:path.join(__dirname,'icon.png'),show:false,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,spellcheck:false}});
  w.once('ready-to-show',()=>w.show());
  // F4 hoặc F11: toàn màn hình (Esc vẫn là phím menu của game)
  w.webContents.on('before-input-event',(e,i)=>{if(i.type=='keyDown'&&!i.alt&&(i.key=='F4'||i.key=='F11')){e.preventDefault();if(!i.isAutoRepeat)w.setFullScreen(!w.isFullScreen())}});
  w.webContents.setWindowOpenHandler(()=>({action:'deny'}));w.webContents.on('will-navigate',e=>e.preventDefault());
  w.loadFile('game.html');w.on('closed',()=>{w=null});
 });
 app.on('window-all-closed',()=>app.quit());
}
