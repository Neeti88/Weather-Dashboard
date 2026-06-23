const apiKey = "39b0fc0305f386dd2e6c19340dce38af";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const themeBtn = document.getElementById("themeBtn");

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                getWeatherByCoords(
                    position.coords.latitude,
                    position.coords.longitude
                );
            },
            () => {
                showError("Location access denied");
            }
        );
    }
});

async function getWeather(city) {

    const loading = document.getElementById("loading");
    const error = document.getElementById("error");

    error.textContent = "";
    loading.textContent = "Loading weather...";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        displayWeather(data);

    } catch (err) {

        showError(err.message);

    } finally {

        loading.textContent = "";

    }
}

async function getWeatherByCoords(lat, lon) {

    const loading = document.getElementById("loading");

    loading.textContent = "Fetching location weather...";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        displayWeather(data);

    } catch (err) {

        showError("Unable to fetch location weather");

    } finally {

        loading.textContent = "";

    }
}

function displayWeather(data) {

    document.getElementById("city").textContent =
        data.name;

    document.getElementById("country").textContent =
        data.sys.country;

    document.getElementById("temp").textContent =
        Math.round(data.main.temp) + "°C";

    document.getElementById("humidity").textContent =
        data.main.humidity + "%";

    document.getElementById("wind").textContent =
        data.wind.speed + " m/s";

    document.getElementById("condition").textContent =
        data.weather[0].description;

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("date").textContent =
        new Date().toLocaleString();

    changeBackground(
        data.weather[0].main.toLowerCase()
    );
}

function showError(message) {

    document.getElementById("error").textContent =
        message;
}

function changeBackground(weather) {

    if (weather.includes("clear")) {

        document.body.style.background =
            "linear-gradient(135deg,#f6d365,#fda085)";

    }

    else if (weather.includes("cloud")) {

        document.body.style.background =
            "linear-gradient(135deg,#bdc3c7,#2c3e50)";

    }

    else if (weather.includes("rain")) {

        document.body.style.background =
            "linear-gradient(135deg,#4b79a1,#283e51)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";
    }
}