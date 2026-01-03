const apiKey = "dd240bfd6d15472cbcf61323250108"; // Your WeatherAPI key

function getWeather() {
  const cityInput = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!cityInput) {
    resultDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const apiURL = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cityInput)}&aqi=yes`;

  fetch(apiURL)
    .then(response => {
      if (!response.ok) throw new Error("Invalid response");
      return response.json();
    })
    .then(data => {
      if (data.error) {
        resultDiv.innerHTML = `<p>${data.error.message}</p>`;
        return;
      }

      const weatherHTML = `
        <h3>${data.location.name}, ${data.location.country}</h3>
        <p><strong>${data.current.temp_c}°C</strong> - ${data.current.condition.text}</p>
        <img src="${data.current.condition.icon}" alt="Weather Icon">
        <p>Humidity: ${data.current.humidity}%</p>
        <p>Wind: ${data.current.wind_kph} kph</p>
      `;
      resultDiv.innerHTML = weatherHTML;
    })
    .catch(error => {
      resultDiv.innerHTML = "<p>Weather data not found. Please enter a valid place.</p>";
      console.error("Error:", error);
    });
}






