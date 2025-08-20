let apiKey = "28933cea050d87745f7a78373b5af88a";
let apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let searchInput = document.getElementById("search_input");
let searchButton = document.getElementById("search_btn");

searchButton.addEventListener("click", async (e) => {
  e.preventDefault();
  let city = searchInput.value.trim();
  if (city) {
    try {
      await getCurrentWeather(city);
    } catch {
      alert("Please enter a valid city.");
    }
  }
});

async function getCurrentWeather(city) {
  let response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  let data = await response.json();

  document.getElementById("city_name").innerText = data.name;
  let temperature = Math.round(data.main.temp);
  document.getElementById("temp").innerText = `${temperature}°C`;
  document.getElementById("description").innerText = data.weather[0].description;

  // ✅ Set OpenWeather icon for current weather
  let iconCode = data.weather[0].icon;
  let iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  document.getElementById("weatherImg").src = iconUrl;

  let { lat, lon } = data.coord;
  await getForecast(lat, lon);
}

async function getForecast(lat, lon) {
  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  let response = await fetch(forecastUrl);
  let data = await response.json();

  let forecastContainer = document.getElementById("Future_data");
  forecastContainer.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    let dayData = data.list[i * 8];
    let day = new Date(dayData.dt * 1000).toLocaleDateString("en-US", { weekday: "short" });
    let temp = Math.round(dayData.main.temp);
    let icon = dayData.weather[0].icon;
    let desc = dayData.weather[0].description;

    forecastContainer.innerHTML += `
      <div class="forecast-day">
        <h4>${day}</h4>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Icon">
        <p>${temp}°C</p>
        <p>${desc}</p>
      </div>
    `;
  }
}


async function getForecast(lat, lon) {
  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  let response = await fetch(forecastUrl);
  let data = await response.json();

  let forecastContainer = document.getElementById("Future_data");
  let forecastHeading = document.getElementById("forecast_heading");

  forecastContainer.style.display = "flex";     // 👈 show forecast container
  forecastHeading.style.display = "block";      // 👈 show heading
  forecastContainer.innerHTML = "";             // clear previous results

  for (let i = 0; i < 5; i++) {
    let dayData = data.list[i * 8];
    let day = new Date(dayData.dt * 1000).toLocaleDateString("en-US", { weekday: "short" });
    let temp = Math.round(dayData.main.temp);
    let icon = dayData.weather[0].icon;
    let desc = dayData.weather[0].description;

    forecastContainer.innerHTML += `
      <div class="forecast-day">
        <h4>${day}</h4>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Icon">
        <p>${temp}°C</p>
        <p>${desc}</p>
      </div>
    `;
  }
}
