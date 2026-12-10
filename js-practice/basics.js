const appName = "PlantCare Tracker";
let counter = 0;

const logAction = (action) => {
  counter++;
  console.log(`[${appName}] Action #${counter}: ${action}`);
};

logAction("Initialized application");
logAction("Loaded plant database");