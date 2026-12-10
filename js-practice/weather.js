const url =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";
const getWeather = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP Error! Status: ${res.status}`);
    }
    const data = await res.json();
    const { temperature_2m, relative_humidity_2m } = data.current;
    console.log("Current Manila Weather:");
    console.log(`Temperature: ${temperature_2m}°C`);
    console.log(`Humidity: ${relative_humidity_2m}%`);
  } catch (error) {
    console.log("Error in fetching weather data.");
  }
};
getWeather();