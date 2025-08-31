const apiKey = "3c86595486788f080c7605b440af2037";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const SearchBox = document.querySelector(".Seach-f");
const Searchbtn = document.querySelector(".Search");
const weather_icon = document.querySelector(".Search-img");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    
    if (response.status == 404) {
        // 👇 Show error
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather01").style.display = "none"; 
    } else {
        // 👇 Hide error when city is valid
        document.querySelector(".error").style.display = "none"; 
        
        var data = await response.json();
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humi-js").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind-info").innerHTML = data.wind.speed + "Km/h";

        if (data.weather[0].main == "Clouds") {
            weather_icon.src = "Weather_img/clouds.png";
        }
        else if (data.weather[0].main == "Clear") {
            weather_icon.src = "Weather_img/clear.png";
        }
        else if (data.weather[0].main == "Rain") {
            weather_icon.src = "Weather_img/rain.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            weather_icon.src = "Weather_img/drizzle.png";
        }
        else if (data.weather[0].main == "Mist") {
            weather_icon.src = "Weather_img/mist.png";
        }

        document.querySelector(".weather01").style.display = "block"; 
    }
}

// ✅ Event listener only once
Searchbtn.addEventListener("click", () => {
    checkWeather(SearchBox.value);
});

// const apiKey = "3c86595486788f080c7605b440af2037";
// const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// const SearchBox = document.querySelector(".Seach-f");
// const Searchbtn = document.querySelector(".Search");
// const weather_icon = document.querySelector(".Search-img");

// async function checkWeather(city) {
//     const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
//     if (response.status == 404) {
//         document.querySelector(".error").style.display = "block";
//     } else {
//         var data = await response.json();
//         document.querySelector(".city").innerHTML = data.name;
//         document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
//         document.querySelector(".humi-js").innerHTML = data.main.humidity + "%";
//         document.querySelector(".wind-info").innerHTML = data.wind.speed + "Km/h";

//         if (data.weather[0].main == "Clouds") {
//             weather_icon.src = "Weather_img/clouds.png";
//         }
//         else if (data.weather[0].main == "Clear") {
//             weather_icon.src = "Weather_img/clear.png";
//         }
//         else if (data.weather[0].main == "Rain") {
//             weather_icon.src = "Weather_img/rain.png";
//         }
//         else if (data.weather[0].main == "Drizzle") {
//             weather_icon.src = "Weather_img/drizzle.png";
//         }
//         else if (data.weather[0].main == "Mist") {
//             weather_icon.src = "Weather_img/mist.png";
//         }
//     }
//     Searchbtn.addEventListener("click", () => {
//         checkWeather(SearchBox.value);
//     })
// }
