// const NUM_SPHERES = 12;
// const OUTER_DIAMETER_SMALL_BALL = 0.5;
// const WALL_THICKNESS = 0.01 // 10 mm to m

// let outerRadius = OUTER_DIAMETER_SMALL_BALL / 2;
// let totalInternalVolume = 0;

// for(let i = 1; i <= NUM_SPHERES; i++){
//     let innerRadius = outerRadius - WALL_THICKNESS;
//     let volume = (4/3) * Math.PI * Math.pow(innerRadius, 3);
//     totalInternalVolume += volume;
//     outerRadius += 2 * WALL_THICKNESS;
// };

const NUM_BALLS = 12;
const OUTER_DIAMETER_SMALL_BALL = 0.5;
const WALL_THICKNESS = 0.01 // 10 mm to m

let insideRadius = (OUTER_DIAMETER_SMALL_BALL - (WALL_THICKNESS * 2))/2;
let totalVolume = 0;

for(let i = 1; i <= NUM_BALLS; i++){
    let volume = (4/3) * Math.PI * Math.pow(insideRadius, 3);
    totalVolume += volume;
    insideRadius += WALL_THICKNESS;
}

console.log(`Total volume: ${totalVolume.toFixed(2)} m^3`);