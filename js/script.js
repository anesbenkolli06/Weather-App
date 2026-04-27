const input = document.querySelector('.search-section input');
const button = document.querySelector('.search-section button');
const apiKey = '202e6a42e347894dae4b1dc44b11ef5c';
const icon = document.getElementById("weather-img");
button.addEventListener("click" , ()=> {
    getWeather(input.value);
});
async function getWeather(city) {
    if(city === "") return;
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    const data = await response.json();
    if(data.cod === '404'){alert("Enter Valid city/country name")
        return
    }
    updateUI(data);
}
function updateUI(data){
    document.querySelector(".container h1").textContent = `${Math.round(data.main.temp)}°C` ;
    document.querySelector(".container h2").textContent = data.name;
    document.querySelector(".windSpeed").textContent = `${data.wind.speed}km/h`;
    document.querySelector(".humidityPercentage").textContent = `${data.main.humidity}%`;
    updateWeatherIcon(data.main.temp);
}
function updateWeatherIcon(temp){
    if(temp <= 0){icon.src = "assets/snowflake.png"}
    if(temp > 0 && temp <= 15){icon.src = "assets/cloudy.png"}
    if(temp > 15 && temp <= 30){icon.src = "assets/sun.png"}
    if(temp > 30){icon.src = "assets/hot.png"}
}