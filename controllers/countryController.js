const { fetchCountry } = require('../services/countryService')

exports.getCountry = async (req, res, next) => {
  try {
    const code = req.query.code
    if (!code) {
      throw { status: 400, message: 'Country code is required' }
    }

    const data = await fetchCountry(code)
    res.json(data)
  } catch (e) {
    next(
      e.response
        ? { status: e.response.status, message: e.response.data.message }
        : e
    )
  }
}
