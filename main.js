async function getWeather(location = "london"){
    try{
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=72RAKCFV7V979CJR5W9CMSFF3&contentType=json`);
    let data = await response.json();

    let temp = data.days[0].temp;
    let feelsLike = data.days[0].feelslike;
    let currentConditions = data.currentConditions.conditions;
    let address = data.address;

    result = [currentConditions, address, temp, feelsLike];
    return result;
    } catch (error) {
        console.log("Error fetching data");
    }
}

async function displayWeather(location){
    try{
    const data = await getWeather(location);

    const currentConditions = document.querySelector("#conditions");
    currentConditions.textContent = `${data[0]}`
    const region = document.querySelector("#region");
    region.textContent = `${data[1].charAt(0).toUpperCase() + data[1].slice(1)},`;
    const temp = document.querySelector("#temp");
    temp.textContent = `${data[2]} °C`
    const feelsLike = document.querySelector("#feelsLike");
    feelsLike.textContent = `Feels Like: ${data[3]} °C`;
    } catch (error) {
        console.log("Error fetching data");
    }
}

const searchBtn = document.querySelector("#searchBtn");
searchBtn.addEventListener("click", () => {
    const searchQuery = document.querySelector("#search").value;
    displayWeather(searchQuery);
});



displayWeather();
