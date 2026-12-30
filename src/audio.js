import {bytes,retryAsset} from './load.js';
export class BajaAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.initialized = false;

    this.banks = null;
    this.engineFilter = null;
    this.engineGain = null;

    this.rushFilter = null;
    this.rushGain = null;

    this.boostFilter = null;
    this.boostGain = null;
    this.noiseBuffer = null;
  }

  suspendForBackground() {
    this.wasRunning = this.ctx?.state === 'running';
    if (this.wasRunning) this.ctx.suspend().catch(()=>{});
  }

  resumeFromBackground() {
    if (this.wasRunning) this.ctx.resume().catch(()=>{});
    this.wasRunning = false;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.ratio.value = 6;
      compressor.connect(ctx.destination);

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.42;
      master.connect(compressor);
      this.master = master;

      // 2-second textured pink/white noise buffer for desert wind, water spray & afterburner
      const sampleRate = ctx.sampleRate;
      const bufLen = sampleRate * 2;
      const buf = ctx.createBuffer(1, bufLen, sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufLen; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.22) * 1.55));
      }
      this.noiseBuffer = buf;

      // Truck exhaust, two uneven banks. Jitter each ignition pulse, with
      // a short, damped exhaust response and intake noise under load.
      const cylinders=ctx.createBuffer(1,sampleRate*2,sampleRate);
      const bank=cylinders.getChannelData(0), n=bank.length;
      const sequence=[1,.51,.75,.47,.93,.68,.42,.76];
      for(let k=0;k<304;k++){
        const at=Math.round((k+.14*(Math.random()-.5))*n/304);
        const amplitude=sequence[k%8]*(.54+.66*Math.random());
        for(let j=0;j<sampleRate*.031;j++){
          const t=j/sampleRate;
          const value=Math.exp(-t*175)*Math.sin(t*710)+.52*Math.exp(-t*216)*Math.sin(t*1470)
            +(.32*Math.random()-.16)*Math.exp(-t*195);
          bank[(at+j+n)%n]+=amplitude*value;
        }
      }
      let prev=0;
      for(let i=0;i<n;i++){prev=.992*prev+.008*bank[i];bank[i]=Math.tanh(1.64*(bank[i]-prev));}
      const engineFilter=ctx.createBiquadFilter();
      engineFilter.type='lowpass';engineFilter.frequency.value=455;engineFilter.Q.value=-1;
      const engineGain=ctx.createGain();engineGain.gain.value=0;
      engineFilter.connect(engineGain).connect(master);
      this.banks=[0,.548].map(offset=>{
        const motor=ctx.createBufferSource();motor.buffer=cylinders;motor.loop=true;
        motor.connect(engineFilter);motor.start(0,offset);return motor;
      });
      this.engineGain=engineGain;this.engineFilter=engineFilter;

      // 2. Adaptive Surface Rush (Oasis Water Spray vs Sand Downwash vs High-Altitude Wind)
      const rushSrc = ctx.createBufferSource();
      rushSrc.buffer = buf;
      rushSrc.loop = true;

      const rushFilter = ctx.createBiquadFilter();
      rushFilter.type = 'bandpass';
      rushFilter.frequency.value = 950;
      rushFilter.Q.value = 0.85;

      const rushGain = ctx.createGain();
      rushGain.gain.value = 0.001;

      rushSrc.connect(rushFilter).connect(rushGain).connect(master);
      rushSrc.start();
      this.rushFilter = rushFilter;
      this.rushGain = rushGain;

      // 3. Afterburner / Repulsor Vertical Lift Surge
      const boostSrc = ctx.createBufferSource();
      boostSrc.buffer = buf;
      boostSrc.loop = true;

      const boostFilter = ctx.createBiquadFilter();
      boostFilter.type = 'bandpass';
      boostFilter.frequency.value = 1650;
      boostFilter.Q.value = 1.6;

      const boostGain = ctx.createGain();
      boostGain.gain.value = 0.001;

      boostSrc.connect(boostFilter).connect(boostGain).connect(master);
      boostSrc.start();
      this.boostFilter = boostFilter;
      this.boostGain = boostGain;

      this.initialized = true;
      this.ready=this.loadPropulsion().catch(e=>console.warn('Engine audio unavailable',e.message));
    } catch {
      // Ignore in restricted environments
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
  }

  toggleMute() {
    this.unlock();
    this.setMuted(!this.muted);
    return this.muted;
  }

  async loadPropulsion(){
    const ctx=this.ctx;
    const read=async name=>{
      const decode=async ext=>ctx.decodeAudioData(await bytes(new URL('../assets/'+name+ext,import.meta.url)));
      try { return await decode('.flac'); }
      catch { return retryAsset(()=>decode('.wav')); }
    };
    const voice=(buffer,offset,pan)=>{
      const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
      const panner=ctx.createStereoPanner();
      filter.type='lowpass';filter.Q.value=-3;
      filter.frequency.value=630;gain.gain.value=0;
      src.buffer=buffer;src.loop=true;panner.pan.value=pan;
      src.connect(filter).connect(gain).connect(panner).connect(this.master);
      src.start(0,offset*buffer.duration);
      return {src,filter,gain,panner,dist:0};
    };
    await Promise.all([
      read('cockpit').then(b=>{this.cabin=[voice(b,0,-.12),voice(b,.48,.18)]}),
      read('jet').then(b=>{this.jets=Array.from({length:5},(_,i)=>voice(b,.197*i,0))})
    ]);
  }

  soundField(p,camera,show,t){
    const dt=Math.max(.005,Math.min(.15,t-(this.previousTime??t)));
    this.previousTime=t;
    const onboard=p.vehicleMode==='hover'&&!show?.watching;
    const v=Math.min(p.velocity.length()/96,1);
    const throttle=p.controls.throttle||0;
    const thrust=.58*v+.21*throttle+(p.boosting?.25:0)+(p.controls.ascend?.21:0);
    if(this.cabin){
      for(let i=0;i<2;i++){
        const channel=this.cabin[i];
        channel.src.playbackRate.setTargetAtTime((i?2.34:1.08)*(.94+thrust*.43+.018*Math.sin(1.74*t+i)),t,.235);
        channel.filter.frequency.setTargetAtTime((i?315:213)+thrust*206,t,.22);
        channel.gain.gain.setTargetAtTime(onboard?(i?.098+.13*thrust:.46+.24*thrust):0,t,.095);
      }
    }
    if(!this.jets||!camera)return;
    const c=camera.position,m=camera.matrixWorld.elements;
    for(let i=0;i<5;i++){
      const pilot=show?.pilots[i],a=this.jets[i];
      if(!pilot?.flightMode){
        if(a.dist)a.gain.gain.setTargetAtTime(0,t,.28);
        a.dist=0;continue;
      }
      const h=pilot.position,x=h.x-c.x,y=h.y-c.y,z=h.z-c.z;
      const d=Math.max(1,Math.hypot(x,y,z));
      if(d>1850&&!a.dist)continue;
      const change=a.dist?(a.dist-d)/dt:0;
      const approach=Math.abs(change)>315?0:Math.max(-152,Math.min(143,change));
      const doppler=335/(335-approach*.68);
      const pow=Math.min(1,pilot.speed/211);
      const side=Math.max(-.96,Math.min(.96,(m[0]*x+m[1]*y+m[2]*z)/d));
      const plume=Math.max(0,(pilot.velocity.x*x+pilot.velocity.y*y+pilot.velocity.z*z)/Math.max(1,d*pilot.speed));
      const falloff=Math.pow(1+(d/113)**2,-.69)*Math.min(1,Math.max(0,(1750-d)/420));
      const volume=(.344+.19*pow+.12*plume)*falloff*(show.watching?1:.73);
      a.src.playbackRate.setTargetAtTime((.82+i*.023+pow*.21)*doppler,t,.066);
      a.filter.frequency.setTargetAtTime(295+(show.watching?5900:2670)/(1+d/230),t,.095);
      a.panner.pan.setTargetAtTime(side,t,.073);
      a.gain.gain.setTargetAtTime(volume,t,d>140?.21:.081);
      a.dist=d>1850?0:d;
    }
  }

  update(playerPhysics,camera,show) {
    if (!this.initialized || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const p = playerPhysics;
    this.soundField(p,camera,show,now);

    const rpmNorm = Math.max(0, Math.min(1, (p.rpm - 1200) / 6800));
    const isTruck = p.vehicleMode === 'truck';
    const load=Math.max(0,p.controls.throttle||0);
    const speedMod=Math.min(1,p.velocity.length()/100);
    const rpm=.53+.57*rpmNorm+.23*speedMod+.057*Math.sin(2.7*now)+.014*Math.sin(17.6*now);
    this.banks[0].playbackRate.setTargetAtTime(rpm,now,.085);
    this.banks[1].playbackRate.setTargetAtTime(.963*rpm+.025*Math.sin(4.1*now),now,.12);
    this.engineFilter.frequency.setTargetAtTime(285+rpmNorm*379+221*load,now,.075);
    this.engineGain.gain.setTargetAtTime(isTruck?.105+.108*load+.083*rpmNorm:0,now,.09);

    // Adaptive surface sound: shimmering high-band spray over oasis water, gritty rush on dunes, airy wind high up!
    const spdNorm = Math.min(1, p.velocity.length() / 65);
    const lowProx = Math.max(0, 1 - p.altitude / 12);
    let targetFreq = 750 + spdNorm * 700;
    let targetVol = spdNorm * 0.16 + lowProx * 0.08;

    if (p.overWater) {
      targetFreq = 1650 + spdNorm * 950;
      targetVol = (0.14 + spdNorm * 0.28) * Math.max(0.3, lowProx);
    } else if (p.flightMode) {
      targetFreq = 520 + spdNorm * 900;
      targetVol = spdNorm * 0.22;
    }

    if(!isTruck){
      const viewing=show?.watching;
      targetFreq=viewing?1280+spdNorm*1120:290+spdNorm*465;
      targetVol=viewing?.054*spdNorm:.008+targetVol*.181;
    }
    this.rushFilter.frequency.setTargetAtTime(targetFreq, now, 0.07);
    this.rushGain.gain.setTargetAtTime(Math.min(0.42, targetVol), now, 0.07);

    // Afterburner / Vertical Lift plasma surge
    const surgeActive = p.boosting || p.controls.ascend;
    this.boostGain.gain.setTargetAtTime(surgeActive&&!show?.watching ? (isTruck ? .14 : .052) : 0, now, 0.08);
    this.boostFilter.frequency.setTargetAtTime(isTruck?1450:p.boosting?535:390, now, 0.08);
  }

  playLandingThud(intensity = 0.6, isWater = false) {
    if (!this.initialized || !this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const vol = Math.min(0.55, 0.18 + intensity * 0.34);

    // Deep repulsor cushion catch resonance
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125 + intensity * 35, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.22);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.3);

    if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filt = this.ctx.createBiquadFilter();
      filt.type = isWater ? 'bandpass' : 'lowpass';
      filt.frequency.value = isWater ? 1900 : 950;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.65, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + (isWater ? 0.36 : 0.24));
      src.connect(filt).connect(ng).connect(this.master);
      src.start(now, Math.random() * 1.1, 0.38);
    }
  }

  playCollision(intensity = 0.5) {
    if (!this.initialized || !this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const vol = Math.min(0.45, 0.14 + intensity * 0.32);

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(44, now + 0.16);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(g).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playWarpBlink() {
    if (!this.initialized || !this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1. Deep cinematic sub-bass hyper-blink thump
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(190, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.32);
    sg.gain.setValueAtTime(0.36, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    sub.connect(sg).connect(this.master);
    sub.start(now);
    sub.stop(now + 0.38);

    // 2. Crisp ascending-to-descending phase shimmer sweep
    const shimmer = this.ctx.createOscillator();
    const shg = this.ctx.createGain();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(320, now);
    shimmer.frequency.exponentialRampToValueAtTime(1480, now + 0.10);
    shimmer.frequency.exponentialRampToValueAtTime(260, now + 0.34);
    shg.gain.setValueAtTime(0.048, now);
    shg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    shimmer.connect(shg).connect(this.master);
    shimmer.start(now);
    shimmer.stop(now + 0.38);

    // 3. Sonic air-displacement whoosh
    if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(2400, now);
      filt.frequency.exponentialRampToValueAtTime(480, now + 0.34);
      filt.Q.value = 1.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.36, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      src.connect(filt).connect(ng).connect(this.master);
      src.start(now, Math.random() * 1.0, 0.38);
    }
  }

  playCheckpoint(isLap = false) {
    if (!this.initialized || !this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const notes = isLap ? [523.25, 659.25, 783.99] : [622.25];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.085;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      osc.connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.19);
    });
  }
}
