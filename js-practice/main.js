import { daysLeft } from "./careUtils.js";

const myPlants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Peace Lily", daysSinceWater: 4, every: 4 }
];

myPlants.forEach((plant) => {
  console.log(`${plant.name}: ${daysLeft(plant)}`);
});