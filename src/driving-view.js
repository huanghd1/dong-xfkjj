// J switches to a sparse live telemetry display. B and Z change only the lens,
// so looking back cannot reverse steering or change the flight aim.
export function drivingView(game){
  const strip=document.createElement('canvas');
  strip.id='compact-flight';strip.width=1920;strip.height=1080;strip.hidden=true;
  document.body.append(strip);
  const ctx=strip.getContext('2d');
  const fmt=n=>Math.round(Math.max(0,n)).toString().padStart(3,'0');
  let active=false;
  game.hud.callbacks.compact=()=>{
    active=!active;strip.hidden=!active;document.body.classList.toggle('compact-flight',active);
    if(active)game.hud._closeSensPanel();
  };
  game.drawFlight=()=>{
    if(!active)return;
    const show=game.show,watch=show?.watching;
    const p=watch?show.focus:game.player;
    const speed=watch?show.speed*3.6:p.speedKmh;
    const air=watch?show.flying:p.flightMode;
    const name=watch?(air?'F-22  /  '+show.phase.replace('F-22 ',''):'五车竞速'):p.vehicleMode==='truck'?'越野皮卡':p.overWater?'主舰巡航':'主舰飞行';
    ctx.clearRect(0,0,1920,1080);
    ctx.save();
    ctx.shadowColor='rgba(0,7,14,.78)';ctx.shadowBlur=6;ctx.shadowOffsetY=1;
    const label=(str,x,y,size,weight=500,fill='#fff',align='right')=>{
      ctx.font=weight+' '+size+'px "Bahnschrift","Microsoft YaHei UI",sans-serif';
      ctx.textAlign=align;ctx.fillStyle=fill;ctx.fillText(str,x,y);
    };
    const color='#b0ebfa';
    label(name,1861,931,19,600);
    label(fmt(speed),1780,997,65,600);
    label('KM/H',1861,993,23,500);
    ctx.fillStyle='#ffffff6b';ctx.fillRect(1664,1010,197,3);
    ctx.fillStyle=color;ctx.fillRect(1664,1010,Math.max(1,197*Math.min(1,speed/(watch&&air?800:440))),3);
    label('ALT   '+fmt(p.altitude)+' M',1861,1041,20,500);
    ctx.globalAlpha=.85;
    ctx.drawImage(game.hud.minimapCanvas,42,889,151,151);
    ctx.restore();
  };
}
