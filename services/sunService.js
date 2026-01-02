const axios = require('axios')

exports.fetchSunData = async (lat, lng) => {
  const url = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0`
  const response = await axios.get(url)
  return response.data.results
}