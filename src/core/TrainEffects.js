// Procedural train effects. Diesel exhaust is intentionally disabled for electric WAP-7 stock.
export class TrainEffects {
  constructor(THREE,scene){
    this.THREE=THREE;this.scene=scene;this.time=0;this.engineType="electric";this.audio=null;this.master=null;this.engineOsc=null;this.engineGain=null;this.noiseGain=null;this.noiseSource=null;this.hornNodes=[];
    const count=240;this.positions=new Float32Array(count*3);this.velocities=[];this.life=new Float32Array(count);this.pointsGeometry=new THREE.BufferGeometry();this.pointsGeometry.setAttribute("position",new THREE.BufferAttribute(this.positions,3));
    this.points=new THREE.Points(this.pointsGeometry,new THREE.PointsMaterial({color:0x777b7d,size:1.5,transparent:true,opacity:.22,depthWrite:false}));this.points.visible=false;scene.add(this.points);
    this.count=count;this.vibration=0;
  }
  setEngineType(type){this.engineType=type;this.points.visible=type==="diesel";}
  emitSmoke(origin,dt){
    if(this.engineType!=="diesel")return;
    this.time+=dt;
    for(let i=0;i<this.count;i++){
      if(this.life[i]<=0&&Math.random()<dt*5){this.positions[i*3]=origin.x+(Math.random()-.5)*.35;this.positions[i*3+1]=origin.y+4.8;this.positions[i*3+2]=origin.z-3.8;this.life[i]=2.2+Math.random()*2;this.velocities[i]=[(Math.random()-.5)*.7,1.1+Math.random()*1.4,-1.2-Math.random()*.7];}
      if(this.life[i]>0){const v=this.velocities[i];this.positions[i*3]+=v[0]*dt;this.positions[i*3+1]+=v[1]*dt;this.positions[i*3+2]+=v[2]*dt;this.life[i]-=dt;}
    }
    this.pointsGeometry.attributes.position.needsUpdate=true;
    this.points.material.opacity=.24;
  }
  update(dt,origin,speedKmh,throttle){
    this.emitSmoke(origin,dt);
    const speedFactor=Math.min(1,speedKmh/90);
    this.vibration=(speedKmh>2?.018+speedFactor*.035:0)+(throttle>.05?.006:0);
    return {cameraShake:this.vibration,bodyVibration:this.vibration*.35};
  }
  async startAudio(){
    if(this.audio)return;
    const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
    this.audio=new Ctx();await this.audio.resume();
    this.master=this.audio.createGain();this.master.gain.value=.12;this.master.connect(this.audio.destination);
    this.engineOsc=this.audio.createOscillator();this.engineOsc.type="sawtooth";this.engineGain=this.audio.createGain();this.engineGain.gain.value=.0001;this.engineOsc.connect(this.engineGain).connect(this.master);this.engineOsc.start();
    const buffer=this.audio.createBuffer(1,this.audio.sampleRate*2,this.audio.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.25;
    this.noiseSource=this.audio.createBufferSource();this.noiseSource.buffer=buffer;this.noiseSource.loop=true;this.noiseGain=this.audio.createGain();this.noiseGain.gain.value=.0001;this.noiseSource.connect(this.noiseGain).connect(this.master);this.noiseSource.start();
  }
  updateAudio(speedKmh,throttle,brake){
    if(!this.audio)return;
    const now=this.audio.currentTime;this.engineOsc.frequency.setTargetAtTime(42+speedKmh*1.45+throttle*38,now,.15);
    this.engineGain.gain.setTargetAtTime(.018+throttle*.055,now,.2);
    this.noiseGain.gain.setTargetAtTime(.004+Math.min(1,speedKmh/100)*.035+brake*.025,now,.2);
  }
  async horn(){
    await this.startAudio();if(!this.audio)return;
    const now=this.audio.currentTime;
    for(const [i,f] of [370,440].entries()){const o=this.audio.createOscillator(),g=this.audio.createGain();o.type="sawtooth";o.frequency.value=f;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.18,now+.08);g.gain.setValueAtTime(.18,now+1.1);g.gain.exponentialRampToValueAtTime(.0001,now+1.45);o.connect(g).connect(this.master);o.start(now);o.stop(now+1.5);}
  }
}
