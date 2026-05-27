async function getWeather(){

  let city =
  document.getElementById("cityInput").value.trim();

  let result =
  document.getElementById("weatherResult");

  if(city === ""){

    alert("Please enter city name");

    return;
  }

  result.innerHTML = `
  <p>Loading...</p>
  `;

  let apiKey =
  "29a1edcaa6f83f7b26323f9be1ae5f42";

  let url =
 ` https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    let response = await fetch(url);

    if(!response.ok){

      throw new Error("City not found");

    }

    let data = await response.json();

    let icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    result.innerHTML = `

    <div class="weather-card">

      <h2>${data.name}</h2>

      <img src="${icon}">

      <p>
      🌡️ Temperature:
      ${data.main.temp} °C
      </p>

      <p>
      💧 Humidity:
      ${data.main.humidity}%
      </p>

      <p>
      🌬️ Wind Speed:
      ${data.wind.speed} km/h
      </p>

      <p>
      ☁️ Weather:
      ${data.weather[0].main}
      </p>

    </div>
    `;
  }

  catch(error){

    result.innerHTML = `
    <p style="color:red;">
    ${error.message}
    </p>
    `;
  }
}

let darkBtn =
document.getElementById("darkBtn");

darkBtn.addEventListener("click", ()=>{

  document.body.classList.toggle("dark");

});

document
.getElementById("cityInput")
.addEventListener("keypress",

function(event){

  if(event.key === "Enter"){

    getWeather();

  }

});