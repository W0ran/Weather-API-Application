
# Weather API Application

## Overview

This project is a **Weather API application** built with **Node.js** and **Express**. It provides real-time weather data using **OpenWeather API** and integrates **two additional APIs** to enhance functionality:

* **Country information API** — provides details about a country using its country code.
* **Sunrise and Sunset API** — provides sunrise and sunset times based on geographic coordinates.

All external API calls are handled on the server side. The frontend communicates only with your own REST endpoints.

----------------------------------------------------------------------------------------------

## Features

* Get real-time weather data for any city:

  * City name
  * Temperature
  * Weather description
  * Weather icon
  * Coordinates (latitude and longitude)
  * Feels-like temperature
  * Humidity, pressure, wind speed
  * Country code
  * Rain volume for the last 3 hours (if available)

* Get information about a country by its ISO 3166-1 alpha-2 code:

  * Official and common names
  * Capital
  * Region and subregion
  * Languages
  * Currency
  * Flag and coat of arms
  * Map links

* Get sunrise and sunset times for any coordinates:

  * Sunrise and sunset in UTC (convertible to local time)
  * Day length and solar noon
  * Civil, nautical, and astronomical twilight times

* Middleware for request logging and error handling.

* Clean project structure: **routes**, **controllers**, **services**, **middlewares**.

* Frontend displays weather, country, and sun data with a clean and user-friendly interface.

----------------------------------------------------------------------------------------------

## Project Structure

```
weather-api/
├── app.js                 # Main server file
├── package.json           # Project dependencies and scripts
├── routes/
│   ├── weather.js
│   ├── country.js
│   └── sun.js
├── controllers/
│   ├── weatherController.js
│   ├── countryController.js
│   └── sunController.js
├── services/
│   ├── weatherService.js
│   ├── countryService.js
│   └── sunService.js
├── middlewares/
│   ├── logger.js
│   └── errorHandler.js
├── public/
│   └── index.html         # Frontend HTML/JS
└── .env                   # Environment variables (API keys)
```

----------------------------------------------------------------------------------------------

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd weather-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory and add your **OpenWeather API key**:

```
OPENWEATHER_API_KEY=your_api_key_here
PORT=3000
```

4. Start the server:

```bash
npm run dev
```

Server will run at: `http://localhost:3000`

----------------------------------------------------------------------------------------------

## API Endpoints

### 1. Weather API

```
GET /api/weather?city=<city_name>
```

**Example:**

```
GET http://localhost:3000/api/weather?city=Astana
```

**Response:**

```json
{
  "city": "Astana",
  "temperature": 5,
  "feels_like": 2,
  "description": "clear sky",
  "icon": "01d",
  "humidity": 70,
  "pressure": 1015,
  "wind_speed": 3.5,
  "country": "KZ",
  "coordinates": { "lat": 51.1694, "lon": 71.4491 },
  "rain_3h": 0
}
```

----------------------------------------------------------------------------------------------

### 2. Country API

```
GET /api/extra/country?code=<country_code>
```

**Example:**

```
GET http://localhost:3000/api/extra/country?code=KZ
```

**Response:**

Returns detailed JSON about the country (name, capital, languages, currency, flag, maps, etc.)

----------------------------------------------------------------------------------------------

### 3. Sunrise/Sunset API

```
GET /api/extra/sun?lat=<latitude>&lng=<longitude>
```

**Example:**

```
GET http://localhost:3000/api/extra/sun?lat=51.1694&lng=71.4491
```

**Response:**

```json
{
  "sunrise": "2026-01-02T00:35:00+00:00",
  "sunset": "2026-01-02T12:45:00+00:00",
  "solar_noon": "2026-01-02T06:40:00+00:00",
  "day_length": 44000,
  "civil_twilight_begin": "...",
  "civil_twilight_end": "...",
  ...
}
```

----------------------------------------------------------------------------------------------

## Error Handling

* Invalid city name:

```json
{ "status": 404, "message": "City not found" }
```

* Missing query parameter:

```json
{ "status": 400, "message": "City parameter is required" }
```

* External API failure:

```json
{ "status": 500, "message": "Failed to fetch data from external API" }
```

----------------------------------------------------------------------------------------------

## Frontend

* HTML/JS in `public/index.html`
* Sends requests to server endpoints and displays data visually:

  * Weather info card
  * Country info card (flag, capital, languages, currency)
  * Sunrise/Sunset info
* Optional: interactive input to change city or country dynamically

----------------------------------------------------------------------------------------------

## Notes

* All external API calls are **server-side only**
* Use proper API key for OpenWeather (from `.env`)
* Server listens on port 3000 by default
* Project structure separates **routes → controllers → services → middlewares**
* Designed for easy extension with new features

----------------------------------------------------------------------------------------------

## Author

* Rakhymbay Yerkebulan
* SE- 2417 — Assignment 2