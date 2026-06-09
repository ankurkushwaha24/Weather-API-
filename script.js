const apiKey = '76eec764d30009f9d7b64c41d31c3ce9';

document.getElementById('searchBtn').addEventListener('click', getWeather);

document.getElementById('cityInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const weatherInfo = document.getElementById('weatherInfo');

    if (!city) {
        weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        weatherInfo.innerHTML = `
            <div class="weather-card">
                <h2>${data.name}, ${data.sys.country}</h2>

                <img 
                    src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
                    alt="Weather Icon"
                >

                <h1>${Math.round(data.main.temp)}°C</h1>

                <p><strong>${data.weather[0].main}</strong></p>
                <p>${data.weather[0].description}</p>

                <hr>

                <p>🌡 Feels Like: ${Math.round(data.main.feels_like)}°C</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
                <p>📊 Pressure: ${data.main.pressure} hPa</p>
            </div>
        `;
    } catch (error) {
        weatherInfo.innerHTML = `<p>${error.message}</p>`;
    }
}