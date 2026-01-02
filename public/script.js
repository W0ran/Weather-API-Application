async function getWeather() {
  const city = document.getElementById('cityInput').value
  const weather = document.getElementById('weatherCard')
  const error = document.getElementById('error')

  weather.classList.add('hidden')
  error.classList.add('hidden')

  if (!city) {
    error.textContent = 'Please enter a city name'
    error.classList.remove('hidden')
    return
  }

  try {
    const res = await fetch(`/api/weather?city=${city}`)
    const data = await res.json()

    if (!res.ok) throw new Error(data.message)

    document.getElementById('city').textContent = data.name
    document.getElementById('country').textContent = data.sys.country
    document.getElementById('temp').textContent = Math.round(data.main.temp)
    document.getElementById('feels').textContent = Math.round(data.main.feels_like)
    document.getElementById('humidity').textContent = data.main.humidity
    document.getElementById('pressure').textContent = data.main.pressure
    document.getElementById('wind').textContent = data.wind.speed
    document.getElementById('desc').textContent = data.weather[0].description
    document.getElementById('icon').src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`

    weather.classList.remove('hidden')
  } catch (e) {
    error.textContent = e.message
    error.classList.remove('hidden')
  }
}
