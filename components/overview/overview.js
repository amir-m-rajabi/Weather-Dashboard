import { getWeatherIcon, getWeatherDescription } from "../../js/utils/weatherUtils.js";


export function renderOverview(weatherData, city) {

    const current = weatherData?.current;

    const temperature = current
        ? `${Math.round(current.temperature_2m)}°`
        : "--°";

    const feelsLike = current
        ? `Feels like ${Math.round(current.apparent_temperature)}°`
        : "Feels like --°";

    const weatherIcon = current
        ? getWeatherIcon(current.weather_code)
        : "clear-day.svg";

    const weatherCondition = current
        ? getWeatherDescription(current.weather_code)
        : "--";

    const humidity = current
        ? `${current.relative_humidity_2m}%`
        : "--%";

    const wind = current
        ? `${current.wind_speed_10m} km/h`
        : "-- km/h";

    const uvIndex = current
        ? current.uv_index
        : "--";

    const pressure = current
        ? `${Math.round(current.surface_pressure)} hPa`
        : "-- hPa";


    return `

        <div class="city_overview_box">

            <div class="overview_cityImage_box">

                <div class="overview_cityLocation">
                    <p class="overview_cityName">
                        ${city?.name || "Tehran"}
                    </p>

                    <p class="overview_cityCountry">
                        ${city?.country || "Iran"}
                    </p>
                </div>

                <div class="overview_cityTemperature_box">

                    <p class="overview_NumberTemperature">
                        ${temperature}
                    </p>

                    <img
                        class="overview_temperatureIcon"
                        src="./assets/icon/weather/${weatherIcon}"
                        alt="${weatherCondition}"
                    />

                </div>

                <p class="overview_weatherCondition">
                    ${weatherCondition}
                </p>

                <p class="overview_feelsLike">
                    ${feelsLike}
                </p>

            </div>


            <div class="overview_cityInformation_box">

                <div class="cityInfomationDataBox">
                    <div class="cityTitleInfomationBox">
                        <!-- Humidity SVG -->
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
                        </svg>

                        <p class="cityTitleInfomation">Humidity :</p>
                    </div>

                    <p class="cityDataInformation">${humidity}</p>
                </div>


                <div class="cityInfomationDataBox">
                    <div class="cityTitleInfomationBox">
                        <!-- Wind SVG -->
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M12.8 19.6A2 2 0 1 0 14 16H2"/>
                            <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/>
                            <path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>
                        </svg>

                        <p class="cityTitleInfomation">Wind :</p>
                    </div>

                    <p class="cityDataInformation">${wind}</p>
                </div>


                <div class="cityInfomationDataBox">
                    <div class="cityTitleInfomationBox">
                        <!-- UV SVG -->
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <circle cx="12" cy="12" r="4"/>
                            <path d="M12 2v2"/>
                            <path d="M12 20v2"/>
                            <path d="m4.93 4.93 1.41 1.41"/>
                            <path d="m17.66 17.66 1.41 1.41"/>
                            <path d="M2 12h2"/>
                            <path d="M20 12h2"/>
                            <path d="m6.34 17.66-1.41 1.41"/>
                            <path d="m19.07 4.93-1.41 1.41"/>
                        </svg>

                        <p class="cityTitleInfomation">UV Index :</p>
                    </div>

                    <p class="cityDataInformation">${uvIndex}</p>
                </div>


                <div class="cityInfomationDataBox">
                    <div class="cityTitleInfomationBox">
                        <!-- Pressure SVG -->
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="m12 14 4-4"/>
                            <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
                        </svg>

                        <p class="cityTitleInfomation">Pressure :</p>
                    </div>

                    <p class="cityDataInformation">${pressure}</p>
                </div>

            </div>

        </div>

    `;
}