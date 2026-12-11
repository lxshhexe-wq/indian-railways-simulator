// Mangaluru-inspired starter route definition. Fictionalised geometry; not survey-accurate.
export const MANGALURU_ROUTE = {
  id:"mangaluru-ghats-demo", name:"Mangaluru • Western Ghats",
  start:"Mangaluru Central (inspired)", end:"Subrahmanya Road (inspired)",
  speedLimitKmh:80,
  points:[
    [0,0,360],[0,0,290],[0,0,220],[0,0,170],[0,0,100],
    [0,0,35],[12,0,-35],[38,0,-105],[80,0,-175],[135,0,-245],[200,0,-300]
  ],
  sidingPoints:[[-3,0,55],[-9,0,15],[-18,0,-30],[-28,0,-80],[-38,0,-120]],
  stations:[
    {name:"Mangaluru Central",distanceM:0,platforms:4},
    {name:"Subrahmanya Road",distanceM:8500,platforms:2}
  ]
};
