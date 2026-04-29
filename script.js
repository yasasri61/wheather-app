// API keys for current weather condition
const weatherApiKey = "b54ee2b7e42d0ecdcfebca93ebb3bd2b"; 

async function getWeather() {
  let city = document.getElementById("cityInput").value.trim();
  if (!city) {
    document.getElementById(
      "weatherResult"
    ).innerHTML = `<p style="color:red;">Please enter a city name</p>`;
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
    await setCityBackground(city);
    showWeatherTip(data.weather[0].main);
  } catch (error) {
    document.getElementById(
      "weatherResult"
    ).innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
function setWeatherBackground(weatherMain) {
  let imgUrl = "";

  switch (weatherMain.toLowerCase()) {
    case "clear":
      imgUrl = "url('images/sunny.jpg')";
      break;
    case "clouds":
      imgUrl = "url('images/cloudy.jpg')";
      break;
    case "rain":
    case "drizzle":
      imgUrl = "url('images/rainy.jpg')";
      break;
    case "snow":
      imgUrl = "url('images/snowy.jpg')";
      break;
    case "thunderstorm":
      imgUrl = "url('images/storm.jpg')";
      break;
    case "mist":
    case "fog":
      imgUrl = "url('images/fog.jpg')";
      break;
    default:
      imgUrl = "url('images/default.jpg')";
  }

  document.body.style.backgroundImage = imgUrl;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.transition = "background-image 1s ease-in-out";
}


async function setCityBackground(city) {
  const url = `https://api.pexels.com/v1/search?query=${city} city&per_page=1`;

  try {
    const response = await fetch(url, {
      headers: { Authorization: pexelsApiKey },
    });
    if (!response.ok) throw new Error("Image not found");

    const data = await response.json();
    if (data.photos.length > 0) {
      const imgUrl = data.photos[0].src.landscape;
      document.body.style.backgroundImage = `url('${imgUrl}')`;
    }
  } catch (error) {
    console.log("Could not load image:", error.message);
  }
}

  function displayWeather(data) {
    const weatherMain = data.weather[0].main;
    setWeatherBackground(weatherMain); // Set background based on weather

    const resultDiv = document.getElementById("weatherResult");
    resultDiv.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;
  }

function showWeatherTip(weather) {
  const tip = document.getElementById("weatherTip");
  let message = "";

  if (weather.toLowerCase().includes("rain")) {
    message = "☔ Don’t forget your umbrella!";
  } else if (weather.toLowerCase().includes("clear")) {
    message = "😎 Perfect day for a walk!";
  } else if (weather.toLowerCase().includes("cloud")) {
    message = "☁ A cozy cloudy day!";
  } else if (weather.toLowerCase().includes("snow")) {
    message = "❄ Time for hot chocolate!";
  } else {
    message = "🌈 Have a wonderful day!";
  }

  tip.textContent = message;
}