// IRX train dynamics core. Units: m, s, km/h; simplified arcade-simulation model.
export class TrainPhysics {
  constructor({massTonnes=1300,maxSpeedKmh=130,maxTractionKN=220,maxBrakeKN=180}={}) {
    this.massKg=massTonnes*1000; this.maxSpeedKmh=maxSpeedKmh;
    this.maxTractionN=maxTractionKN*1000; this.maxBrakeN=maxBrakeKN*1000;
    this.speed=0; this.distance=0; this.throttle=0; this.brake=0;
    this.gradePermille=0; this.dragCoefficient=0.00042;
  }
  setThrottle(value){this.throttle=Math.max(0,Math.min(1,value));if(this.throttle>0)this.brake=0;}
  setBrake(value){this.brake=Math.max(0,Math.min(1,value));if(this.brake>0)this.throttle=0;}
  update(dt){
    const step=Math.min(Math.max(dt,0),0.05),v=this.speed/3.6;
    const traction=this.throttle*this.maxTractionN;
    const braking=this.brake*this.maxBrakeN;
    const rolling=18000, aero=this.dragCoefficient*this.massKg*v*v;
    const grade=this.massKg*9.81*(this.gradePermille/1000);
    const acceleration=(traction-braking-rolling-aero-grade)/this.massKg;
    const next=Math.max(0,Math.min(this.maxSpeedKmh/3.6,v+acceleration*step));
    this.distance+=(v+next)*0.5*step;
    this.speed=next*3.6;
    return {speedKmh:this.speed,distanceM:this.distance,accelerationMps2:acceleration};
  }
  reset(){this.speed=0;this.distance=0;this.throttle=0;this.brake=0;}
}
