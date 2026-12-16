import assert from "node:assert/strict";
import {getFloor,tileAt} from "../src/floor.js";
const floor=getFloor("basement");
assert.equal(floor.grid.length,floor.height,"floor height must match its grid");
assert.ok(floor.grid.every(row=>row.length===floor.width),"all floor rows must have consistent width");
for(const p of [floor.spawn,floor.entitySpawn,floor.generator,floor.elevator,...floor.fuseSpawns,...floor.hiding]){
  assert.notEqual(tileAt(floor,p.x,p.y),"#","important spawn/interactable must not be inside a wall");
}
assert.equal(floor.fuseSpawns.length,4,"the basement requires four fuses");
console.log("Flask Arcade floor smoke checks passed.");
