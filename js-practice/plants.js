const plants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Peace Lily", daysSinceWater: 4, every: 4 }
];
const [firstPlant] = plants;
const { name, daysSinceWater } = firstPlant;
console.log(`First plant: ${name} (last watered ${daysSinceWater} days ago)`);
const updatedPlants = [
  ...plants,
  { name: "Fiddle Leaf Fig", daysSinceWater: 5, every: 6 }
];
const names = updatedPlants.map((p) => p.name);
const thirsty = updatedPlants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = updatedPlants.reduce((sum, p) => sum + p.daysSinceWater, 0);
console.log("All plant names:", names);
console.log("Thirsty plants:", thirsty);
console.log("Total days since watered:", total);