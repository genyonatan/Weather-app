const searchBtn = document.querySelector('#searchButton');
const searchInput = document.querySelector('#locationSearch');


async function getCoords (city) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    try {
        const response = await fetch(geoUrl);
        const data = await response.json();
        
        if(!data.results) {
            alert('Location not found!');
            return;
        }

        const {latitude, longitude, name, country} = data.results[0];
        console.log(`found: ${name}, ${country} at ${latitude}, ${longitude}`);
        getWeatherData(latitude, longitude, name, country);

    } catch (error) {
        console.error(`Geocoding failed:`, error);
    }
}


async function getWeatherData(lat, lon, cityName, countryName) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`;
    try {
       const response = await fetch(url);
       const data = await response.json();
       console.log("Full Weather data:",data); 

    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

searchBtn.addEventListener('click', () => {
    const city = searchInput.value;
    if(city){
        getCoords(city);
    }
})

