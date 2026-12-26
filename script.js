
const btn = document.getElementById("searchBtn");
const city = document.getElementById("inputCity");
const output = document.getElementById("output");

function renderData(data){
  output.classList.remove("hidden");
  document.getElementById("name").textContent=data.name;
  document.getElementById("country").textContent=data.sys.country;
  document.getElementById("description").textContent=data.weather[0].description;
  document.getElementById("temp").textContent=data.main.temp;
  document.getElementById("humidity").textContent=data.main.humidity;
  document.getElementById("speed").textContent=data.wind.speed;
}

btn.addEventListener("click", async (event) => {
  const cityname = city.value;
  output.classList.add("hidden");
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=02cbad5c9ccd1ea420aaa56a050563ac`)
    if (!response.ok) {
      throw new Error("Http Network Error......");
    }
    const weatherData = await response.json();
    renderData(weatherData);
  }
  catch(err){
    console.log(err)
  }
})