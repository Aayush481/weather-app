const search = document.querySelector(".iconCon");
const searchIcon = document.querySelector(".icon");
const input = document.querySelector(".inpTag");
const iconElement = document.querySelector(".wheatherIcon");
const apiKey = "your api key here"; // Replace with your OpenWeatherMap API key



input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Prevent the default action of the Enter key
        search.click(); // Trigger the search button click event
    }
});








search.addEventListener("click", async function () {
    try {
        // Fetch geolocation data
        iconElement.src = "./images/loading.gif"; // Show loading icon
        
      

        let geoResponse = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${input.value}&limit=5&appid=${apiKey}`);
        if (!geoResponse.ok) {
            throw new Error(`HTTP error! Status: ${geoResponse.status}`);
        }

        let geoData = await geoResponse.json();
        if (geoData.length === 0) {
            console.log("No data found for the given query.");
            alert("No data found for the given location. Please try again.");
            search.classList.toggle('clicked');
            return;
        }

        const lat = geoData[0].lat;
        const lon = geoData[0].lon;

        // Fetch weather data based on latitude and longitude
        if(!navigator.onLine){
            alert("You are offline. Please check your internet connection.");
            search.classList.toggle('clicked');
            search.src = "./images/search.png"; // Revert to search icon
            return;
        }
        let weatherResponse =  await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
        if (!weatherResponse.ok) {
              alert("Error fetching weather data. Please try again.");
               search.classList.toggle('clicked'); 
                throw new Error(`HTTP error! Status: ${weatherResponse.status}`);
          

        }

        let weatherData = await weatherResponse.json();
        console.log(weatherData); // Log the weather data
        // Update the UI with weather data
        
        let speed = document.querySelector(".speed");
        let temp = document.querySelector(".temp");
        let humidity = document.querySelector(".humH");
        let city = document.querySelector(".city");
        let iconCode = weatherData.weather[0].icon;
        // let pressure = document.querySelector(".pressure");
         speed.textContent = weatherData.wind.speed+" km/h";
        temp.textContent = Math.round(weatherData.main.temp)+"°C";
        humidity.textContent = weatherData.main.humidity+"%";
        
       
        const sunrise = weatherData.sys.sunrise; 
        const sunset = weatherData.sys.sunset;
        const currentTime = Math.floor(Date.now() / 1000); 

        // Compare current time to sunrise and sunset





        if (currentTime >= sunset || currentTime <= sunrise) { // Nighttime
            if (weatherData.weather[0].main == "Clouds") {
                iconElement.src = "./images/night.png";
                city.textContent = input.value;
            } else if (weatherData.weather[0].main == "Clear") {
                iconElement.src = "./images/moon.png";
                city.textContent = input.value;
            }
            else if(weatherData.weather[0].main=="Thunderstorm"){
                iconElement.src = "images/thunderstrom-night.webp";
                city.textContent = input.value;
                console.log(weatherData); // Log the weather details
               }
               else if(weatherData.weather[0].main=="Snow"){
                iconElement.src = "./images/snow.png";
                city.textContent = input.value;
                console.log(weatherData); // Log the weather details
               }
        } else { // Daytime
            if (weatherData.weather[0].main == "Clear") {
                iconElement.src = "./images/sun.png";
                city.textContent = input.value;
            } else if (weatherData.weather[0].main == "Clouds") {
                iconElement.src = "./images/cloud.png";
                city.textContent = input.value;
            } else if (weatherData.weather[0].id >= 500 && weatherData.weather[0].id < 600) {
                // Rain
                if (weatherData.weather[0].description.includes("Heavy")) {
                   iconElement.src = "./images/rainWithThus.png.png";
                   city.textContent = input.value;
                }else if (weatherData.weather[0].description.includes("Light")) {
                    iconElement.src = "./images/partly_cloudy_light_rain-512.webp.png";
                    city.textContent = input.value;
                } else {
                    iconElement.src = "./images/rain.webp";
                    city.textContent = input.value;
                }
            }
            
            else if(weatherData.weather[0].main=="Thunderstorm"){
                iconElement.src = "images/thunderstrom.webp";
                city.textContent = input.value;
                console.log(weatherData); // Log the weather details
               }
               else if(weatherData.weather[0].main=="Snow"){
                iconElement.src = "./images/snow.png";
                city.textContent = input.value;
                console.log(weatherData); // Log the weather details
               }
        }





    } catch (error) {
        console.error("Error fetching data:", error);
    }


});