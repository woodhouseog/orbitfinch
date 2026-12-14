// Orbit Finch. Only the game observation and level geometry are used.
const Q = 65536;
let width, size, grids, order;
function routes(p, speed, terrain) {
  const cost = new Int32Array(size).fill(-1);
  const queue = new Int32Array(size);
  const root = Math.floor(p.y/Q)*width + Math.floor(p.x/Q);
  let read = 0, write = 1;
  cost[root] = 0;
  queue[0] = root;
  while (read < write) {
    const i = queue[read++];
    for (const j of [i-width, i+width, i-1, i+1]) {
      if (cost[j] !== -1 || !(speed[terrain[j]] > 0)) continue;
      if (Math.abs(i%width-j%width)>1) continue;
      cost[j] = cost[i]+1;
      queue[write++] = j;
    }
  }
  return cost;
}
function waypoint(u, grid, p) {
  const i = Math.floor(u.y/Q)*width + Math.floor(u.x/Q);
  let j = i;
  for (const n of [i-width,i+width,i-1,i+1]) {
    if (Math.abs(i%width-n%width)>1 || !(grid[n]>=0)) continue;
    if (grid[j]<0 || grid[n]<grid[j]) j=n;
  }
  return j===i ? p : {x:(j%width+.5)*Q, y:(Math.floor(j/width)+.5)*Q};
}
globalThis.controller = {
  draft() {return ['drone','apc','drone','apc','drone']},
  hello(h) {
    width=h.map.width;
    size=h.map.height*width;
    grids=h.objectives.map(p=>routes(p,h.rules.terrainSpeed,h.map.terrain));
    order=h.objectives.map((_,i)=>i).sort((a,b)=>h.objectives[b].weight-h.objectives[a].weight);
  },
  tick(o) {
    let air=0, ground=0;
    const units=[];
    for(const u of o.units) {
      if(!u.alive) continue;
      const fly=u.kind==='drone';
      const slot=fly?air++:ground++;
      const idx=order[slot%order.length];
      const p=o.objectives[idx];
      const inside=Math.hypot(u.x-p.x,u.y-p.y)<p.radius*.82;
      const t=fly?p:waypoint(u,grids[idx],p);
      const delta=Math.atan2(t.y-u.y,t.x-u.x)-u.heading*Math.PI/2048;
      const error=Math.atan2(Math.sin(delta),Math.cos(delta));
      const turn=Math.max(-1,Math.min(1,error*3));
      const cmd={id:u.id,steer:Math.round(turn*Q),throttle:0};
      if(o.canMove && !inside) {
        cmd.throttle=u.blocked && o.tick%34<9 ? -Q/2 : Math.round(Q*Math.max(0,Math.cos(error)));
      }
      units.push(cmd);
    }
    return {units};
  }
};
