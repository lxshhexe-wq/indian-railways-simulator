// Track graph and block logic for IRX. Route geometry is in metres in the game world.
export class TrackNetwork {
  constructor(THREE, routeDefinition) {
    this.THREE=THREE;
    this.tracks=new Map();
    this.activeTrackId="main";
    this.blocks=[];
    this.stations=routeDefinition.stations||[];
    this.speedLimitKmh=routeDefinition.speedLimitKmh||80;
    this.addTrack("main",routeDefinition.points);
    if(routeDefinition.sidingPoints)this.addTrack("siding",routeDefinition.sidingPoints);
    this.buildBlocks();
  }
  addTrack(id,points) {
    const curve=new this.THREE.CatmullRomCurve3(points.map(p=>new this.THREE.Vector3(...p)),false,"centripetal");
    this.tracks.set(id,{id,curve,length:curve.getLength(),points});
  }
  setActiveTrack(id){if(this.tracks.has(id)){this.activeTrackId=id;return true;}return false;}
  get activeTrack(){return this.tracks.get(this.activeTrackId);}
  getCurve(){return this.activeTrack.curve;}
  getLength(){return this.activeTrack.length;}
  sample(distance){const t=Math.max(0,Math.min(.9999,distance/this.getLength()));const curve=this.getCurve();return {position:curve.getPointAt(t),tangent:curve.getTangentAt(t),t};}
  buildBlocks(blockLength=160){
    const length=this.tracks.get("main").length;this.blocks=[];
    for(let start=0,index=0;start<length;start+=blockLength,index++)this.blocks.push({id:index+1,start,end:Math.min(length,start+blockLength),occupied:false});
  }
  updateOccupancy(trainDistance,trainLength=150){
    for(const block of this.blocks)block.occupied=block.end>=trainDistance-trainLength&&block.start<=trainDistance;
  }
  getSignalAspect(distance){
    const next=this.blocks.find(b=>b.start>distance+1);
    if(!next)return "GREEN";
    if(next.occupied)return "RED";
    const after=this.blocks.find(b=>b.start>next.end+1);
    return after?.occupied?"YELLOW":"GREEN";
  }
  getSpeedLimit(distance){return this.speedLimitKmh;}
  getNextStation(distance){return this.stations.find(s=>s.distanceM>=distance)||null;}
}
