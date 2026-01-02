const { fetchWeather } = require('../services/weatherService')

exports.getWeather = async (req, res, next) => {
  try {
    const city = req.query.city
    if (!city) throw { status: 400, message: 'City is required' }

    const data = await fetchWeather(city)
    res.json(data)
  } catch (e) {
    next(e.response ? { status: e.response.status, message: e.response.data.message } : e)
  }
}