// Gói cả bản RPG Maker (thư mục ../out) thành một file HTML chơi được khi không có mạng
const fs=require('fs'),path=require('path'),OUT=path.resolve(__dirname,process.env.GAME||'../rpgmaker'),DICH=process.argv[2];
const F={},di=d=>{for(const n of fs.readdirSync(path.join(OUT,d))){const p=d+'/'+n;if(fs.statSync(path.join(OUT,p)).isDirectory())di(p);else if(/\.(png|json|ogg|m4a)$/.test(n))F[p]=fs.readFileSync(path.join(OUT,p)).toString('base64')}};['data','img','audio'].forEach(di);
const js=p=>'<script>\n'+fs.readFileSync(path.join(OUT,p),'utf8').replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--')+'\n</script>\n',b64=p=>fs.readFileSync(path.join(OUT,p)).toString('base64');
const phong='data:font/ttf;base64,'+b64('fonts/PatrickHand-Regular.ttf');
const nap=`<script>(function(){var K=window.__kho,M={png:'image/png',json:'application/json',ogg:'audio/ogg',m4a:'audio/mp4'},B={};
var ten=function(u){try{u=decodeURIComponent(String(u).split('?')[0])}catch(e){u=String(u)}u=u.replace(/^\\.\\//,'');return K.hasOwnProperty(u)?u:null};
var byte=function(k){var s=atob(K[k]),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a};
var link=function(u){var k=ten(u);if(!k)return u;return B[k]||(B[k]=URL.createObjectURL(new Blob([byte(k)],{type:M[k.split('.').pop()]})))};
[HTMLImageElement,HTMLMediaElement].forEach(function(T){var d=Object.getOwnPropertyDescriptor(T.prototype,'src');Object.defineProperty(T.prototype,'src',{configurable:true,enumerable:true,get:d.get,set:function(v){d.set.call(this,link(v))}})});
var X=window.XMLHttpRequest;window.XMLHttpRequest=function(){var x=new X(),mo=x.open;this._x=x;var t=this;t.status=0;t.responseType='';t.open=function(m,u){t._k=ten(u);t._u=u;if(!t._k)mo.call(x,m,u)};t.overrideMimeType=function(){};t.setRequestHeader=function(){};
t.send=function(){if(!t._k){setTimeout(function(){t.status=404;t.onerror?t.onerror():t.onload&&t.onload()},0);return}setTimeout(function(){var a=byte(t._k);t.status=200;t.readyState=4;if(t.responseType=='arraybuffer')t.response=a.buffer;else t.response=t.responseText=new TextDecoder('utf-8').decode(a);t.onload&&t.onload()},0)}};
})();</script>\n`;
const L=fs.readFileSync(OUT+'/index.html','utf8').match(/src="(js[^"]+)"/g).map(s=>s.slice(5,-1)).filter(p=>p!='js/main.js');
const mini=js('js/plugins/AstraMini.js'),dem=mini.split('fonts/PatrickHand-Regular.ttf').length-1;if(dem!=1)throw 'phông mini '+dem;
const h=`<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,user-scalable=no"><title>Astra và phi hành gia</title>
<link rel="icon" href="data:image/png;base64,${b64('icon/icon.png')}"><style>@font-face{font-family:GameFont;src:url("${phong}")}</style></head>
<body style="background-color:black">
<script>window.__kho=${JSON.stringify(F)};</script>
${nap}${L.map(js).join('')}<script>PluginManager.loadScript=function(){};</script>
${js('js/main.js')}${js('js/plugins/Astra.js')}${mini.replace('fonts/PatrickHand-Regular.ttf',()=>phong)}</body></html>`;
fs.writeFileSync(DICH,h);console.log(DICH,(h.length/1048576).toFixed(1)+' MB',Object.keys(F).length,'file');
