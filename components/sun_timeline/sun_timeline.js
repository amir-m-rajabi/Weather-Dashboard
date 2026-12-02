import { appState } from "../../js/state/appState.js";


/* ========================================
   RENDER SUN TIMELINE
======================================== */

export function renderSunTimeline() {

    return `
        <div class="sun-timeline_box">

            <div class="sun-timeline_content">

                <!-- Sun Chart -->

                <div class="sun-chart">

                    <svg class="sun-chart-svg" viewBox="0 0 450 220">

                        <defs>
                            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stop-color="#FACC15" />
                                <stop offset="100%" stop-color="#F97316" />
                            </linearGradient>
                        </defs>

                        <!-- Filled Daylight Area -->

                        <path class="sun-progress-area" d="" />

                        <!-- Background Sun Arc -->

                        <path
                            class="sun-track"
                            d="M 360 190 A 160 160 0 0 0 40 190"
                        />

                        <!-- Progress Sun Arc -->

                        <path
                            class="sun-progress"
                            d="M 360 190 A 160 160 0 0 0 40 190"
                        />

                        <!-- Horizon Line -->

                        <line
                            class="sun-horizon"
                            x1="20"
                            y1="190"
                            x2="380"
                            y2="190"
                        />

                        <!-- Sun Indicator -->

                        <circle
                            class="sun-indicator"
                            cx="360"
                            cy="190"
                            r="9"
                        />

                        <!-- Current Time -->

                        <text
                            class="sun-clock"
                            x="200"
                            y="10"
                            text-anchor="middle"
                        >
                            08:35 PM
                        </text>

                    </svg>

                </div>


                <!-- Sunrise & Sunset Information -->

                <div class="sun-times">

                    <!-- Sunset -->

                    <div class="sun-time sunset">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M12 10V2" />
                            <path d="m4.93 10.93 1.41 1.41" />
                            <path d="M2 18h2" />
                            <path d="M20 18h2" />
                            <path d="m19.07 10.93-1.41 1.41" />
                            <path d="M22 22H2" />
                            <path d="m16 6-4 4-4-4" />
                            <path d="M16 18a4 4 0 0 0-8 0" />
                        </svg>

                        <p class="sun-time-label">Sunset</p>

                        <p class="sun-time-value">06:55 PM</p>

                    </div>


                    <!-- Sunrise -->

                    <div class="sun-time sunrise">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M12 2v8" />
                            <path d="m4.93 10.93 1.41 1.41" />
                            <path d="M2 18h2" />
                            <path d="M20 18h2" />
                            <path d="m19.07 10.93-1.41 1.41" />
                            <path d="M22 22H2" />
                            <path d="m8 6 4-4 4 4" />
                            <path d="M16 18a4 4 0 0 0-8 0" />
                        </svg>

                        <p class="sun-time-label">Sunrise</p>

                        <p class="sun-time-value">05:30 AM</p>

                    </div>

                </div>

            </div>

        </div>
    `;
}


/* ========================================
   TIME UTILITIES
======================================== */

function formatTime(totalMinutes) {

    const hours = Math.floor(totalMinutes / 60);

    const minutes = totalMinutes % 60;

    const period = hours >= 12 ? "PM" : "AM";

    const displayHours = hours % 12 || 12;

    return `${String(displayHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
}


function timeToMinutes(time) {

    const timePart = time.split("T")[1];

    const [hours, minutes] = timePart.split(":").map(Number);

    return hours * 60 + minutes;
}


function getCurrentCityTime(timeZone) {

    const timeParts = new Intl.DateTimeFormat("en-GB", {

        timeZone,

        hour: "2-digit",

        minute: "2-digit",

        hourCycle: "h23"

    }).formatToParts(new Date());


    const hours = Number(
        timeParts.find(part => part.type === "hour").value
    );

    const minutes = Number(
        timeParts.find(part => part.type === "minute").value
    );


    return hours * 60 + minutes;
}


/* ========================================
   UPDATE SUN TIMELINE
======================================== */

function updateSunTimeline() {

    const { selectedCity, weatherData } = appState;

    if (!weatherData) return;

    const timeZone = selectedCity.timezone;

    const today = weatherData.current.time.slice(0, 10);

    const todayIndex = weatherData.daily.time.indexOf(today);

    if (todayIndex === -1) return;


    const sunriseTime = timeToMinutes(
        weatherData.daily.sunrise[todayIndex]
    );

    const sunsetTime = timeToMinutes(
        weatherData.daily.sunset[todayIndex]
    );


    /* Select SVG Elements */

    const sunTrack = document.querySelector(".sun-track");
    const sunProgress = document.querySelector(".sun-progress");
    const sunProgressArea = document.querySelector(".sun-progress-area");
    const sunIndicator = document.querySelector(".sun-indicator");
    const sunClock = document.querySelector(".sun-clock");

    const sunriseElement = document.querySelector(".sunrise .sun-time-value");
    const sunsetElement = document.querySelector(".sunset .sun-time-value");


    if (
        !sunTrack ||
        !sunProgress ||
        !sunProgressArea ||
        !sunIndicator ||
        !sunClock ||
        !sunriseElement ||
        !sunsetElement
    ) return;


    /* Current City Time */

    const currentTime = getCurrentCityTime(timeZone);


    /* Display Times */

    sunriseElement.textContent = formatTime(sunriseTime);

    sunsetElement.textContent = formatTime(sunsetTime);

    sunClock.textContent = formatTime(currentTime);


    /* Calculate Sun Progress */

    const totalLength = sunTrack.getTotalLength();

    const progress =
        (currentTime - sunriseTime) /
        (sunsetTime - sunriseTime);

    const safeProgress = Math.min(1, Math.max(0, progress));

    const currentDistance = totalLength * safeProgress;

    const sunPosition = sunTrack.getPointAtLength(currentDistance);


    /* Move Clock */

    sunClock.setAttribute("x", sunPosition.x);

    sunClock.setAttribute("y", sunPosition.y - 20);


    /* Move Sun Indicator */

    sunIndicator.setAttribute("cx", sunPosition.x);

    sunIndicator.setAttribute("cy", sunPosition.y);


    /* Draw Progress Arc */

    sunProgress.style.strokeDasharray =
        `${currentDistance} ${totalLength}`;


    /* Draw Daylight Area */

    if (safeProgress === 0) {

        sunProgressArea.setAttribute("d", "");

    } else {

        if (safeProgress <= 0.5) {

            sunProgressArea.style.fill = "#bac432ce";

        } else {

            sunProgressArea.style.fill = "#c47b32ce";

        }


        const steps = Math.max(
            1,
            Math.ceil(currentDistance / 4)
        );

        let areaPath = "M 360 190";


        for (let i = 1; i <= steps; i++) {

            const distance = currentDistance * (i / steps);

            const point = sunTrack.getPointAtLength(distance);

            areaPath += ` L ${point.x} ${point.y}`;

        }


        areaPath += ` L ${sunPosition.x} 190 L 360 190 Z`;

        sunProgressArea.setAttribute("d", areaPath);

    }

}


/* ========================================
   INITIALIZE SUN TIMELINE
======================================== */

export function initSunTimeline() {

    updateSunTimeline();

    setInterval(updateSunTimeline, 1000);

}