const axios = require('axios')

exports.fetchCountry = async (code) => {
  const url = `https://restcountries.com/v3.1/alpha/${code}`
  const response = await axios.get(url)
  return response.data[0]
}