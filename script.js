async function getWeather() {
    const location = document.getElementById("locationInput").value;
    const resultDiv = document.getElementById("weatherResult");

    if (location === "") {
        resultDiv.innerHTML = "Please enter a city name.";
        return;
    }

    const apiKey = "f4f59474b3f04a9bb1b142542261902";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = "City not found. Please try again.";
            return;
        }

        const temperature = data.current.temp_c;
        const condition = data.current.condition.text;
        const cityName = data.location.name;
        const country = data.location.country;

        resultDiv.innerHTML = `
            <h3>${cityName}, ${country}</h3>
            <p>Temperature: <strong>${temperature}°C</strong></p>
            <p>Condition: ${condition}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "Error fetching data. Please try again later.";
        console.error(error);
    }
}
