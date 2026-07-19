const apiKey = "b53b8a308010495c846190111252011";

document.getElementById("checkWeather").addEventListener("click", () => {
  const location = document.getElementById("locationInput").value.trim();
  if (!location) {
    alert("Pleasee enter the city namee:");
    return;
  }
  fetchWeather(location);
});

async function fetchWeather(location) {
  try {
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`);
    if (!response.ok) {
      throw new Error("City not found. Please try again.");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    alert(error.message);
  }
}

function displayWeather(data) {
  document.getElementById("weatherInfo").classList.remove("hidden");
  document.getElementById("cityName").innerText = `${data.location.name}, ${data.location.country}`;
  document.getElementById("temperature").innerText = `Temperature: ${data.current.temp_c}°C`;
  document.getElementById("condition").innerText = `Condition: ${data.current.condition.text}`;
  document.getElementById("humidity").innerText = `Humidity: ${data.current.humidity}%`;
  document.getElementById("windd").innerText = `Wind: ${data.current.wind_kph} kph`;
  document.getElementById("weatherIcon").src = data.current.condition.icon;
}
