const { fetchSunData } = require('../services/sunService')

exports.getSun = async (req, res, next) => {
  try {
    const { lat, lng } = req.query

    if (!lat || !lng) {
      throw { status: 400, message: 'Latitude and longitude are required' }
    }

    const data = await fetchSunData(lat, lng)
    res.json(data)
  } catch (e) {
    next(e)
  }
}
