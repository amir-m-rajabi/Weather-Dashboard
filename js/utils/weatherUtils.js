export function getWeatherIcon(weatherCode) {

    const weatherIcons = {
        0: "clear-day.svg",

        1: "clear-day.svg",
        2: "partly-cloudy-day.svg",
        3: "overcast.svg",

        45: "fog.svg",
        48: "fog.svg",

        51: "drizzle.svg",
        53: "drizzle.svg",
        55: "drizzle.svg",

        56: "sleet.svg",
        57: "sleet.svg",

        61: "rain.svg",
        63: "rain.svg",
        65: "rain.svg",

        66: "sleet.svg",
        67: "sleet.svg",

        71: "snow.svg",
        73: "snow.svg",
        75: "snow.svg",
        77: "snow.svg",

        80: "rain.svg",
        81: "rain.svg",
        82: "rain.svg",

        85: "snow.svg",
        86: "snow.svg",

        95: "thunderstorms.svg",
        96: "thunderstorms-day-rain.svg",
        99: "thunderstorms-day-rain.svg"
    };

    return weatherIcons[weatherCode] || "clear-day.svg";
}

export function getWeatherDescription(code) {

    const weatherDescriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",

        45: "Fog",
        48: "Depositing rime fog",

        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",

        56: "Freezing drizzle",
        57: "Dense freezing drizzle",

        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",

        66: "Freezing rain",
        67: "Heavy freezing rain",

        71: "Slight snow",
        73: "Moderate snow",
        75: "Heavy snow",
        77: "Snow grains",

        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",

        85: "Slight snow showers",
        86: "Heavy snow showers",

        95: "Thunderstorm",
        96: "Thunderstorm with slight hail",
        99: "Thunderstorm with heavy hail"
    };

    return weatherDescriptions[code] || "Unknown weather";
}