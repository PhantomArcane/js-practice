export const daysLeft = (plant) => {
  const remaining = plant.every - plant.daysSinceWater;
  return remaining <= 0 ? "Needs water today!" : `${remaining} day(s) left`;
};