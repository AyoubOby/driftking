const {app,BrowserWindow,Menu,dialog,shell}=require('electron');
const path=require('path');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('force_high_performance_gpu');
if(!app.requestSingleInstanceLock())app.quit();
let win,leaving=false;
app.whenReady().then(()=>{
  // downloads a newer release in the background and installs it when the game closes
  if(app.isPackaged)require('electron-updater').autoUpdater.checkForUpdatesAndNotify().catch(()=>{});
  Menu.setApplicationMenu(null);
  win=new BrowserWindow({width:1280,height:720,minWidth:800,minHeight:450,fullscreen:true,backgroundColor:'#10121f',title:'Drift King',icon:path.join(__dirname,'icon.png')});
  win.loadFile('index.html');
  const web=url=>{if(url.startsWith('https://'))shell.openExternal(url)};
  win.webContents.setWindowOpenHandler(({url})=>{web(url);return{action:'deny'}});
  win.webContents.on('will-navigate',(e,url)=>{e.preventDefault();web(url)});
  win.webContents.on('before-input-event',(e,i)=>{
    if(i.type==='keyDown'&&i.key==='F11'){e.preventDefault();win.setFullScreen(!win.isFullScreen())}
  });
  win.on('close',e=>{
    if(leaving)return;
    e.preventDefault();
    const pick=dialog.showMessageBoxSync(win,{type:'question',buttons:['Stay','Exit'],defaultId:0,cancelId:0,title:'Drift King',message:'Exit Drift King?'});
    if(pick===1){leaving=true;app.quit()}
  });
});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
