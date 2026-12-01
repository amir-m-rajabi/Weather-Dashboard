import { reverseGeocode } from "../../js/services/geocodingService.js";
import { getTimezone } from "../../js/services/weatherService.js";
import { applyMapTheme } from "./mapStyle.js";

import * as maplibregl from "https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs";

let globeMap = null;
let selectedMarker = null;


// Render Globe Container

export function renderGlobe() {
    return `
        <div id="globe-map"></div>
    `;
}


// Initialize Globe Map

export function initGlobe(onCitySelect) {

    const map = new maplibregl.Map({

        container: "globe-map",

        style: "https://tiles.openfreemap.org/styles/liberty",

        center: [35, 40],

        zoom: 2.5,

        attributionControl: false

    });

    globeMap = map;


    // Map Navigation Controls

    map.addControl(
        new maplibregl.NavigationControl({
            showZoom: true,
            showCompass: false
        }),
        "top-right"
    );


    // Inspect Map Layers

    map.on("load", () => {

    // Get current dashboard theme
        const currentTheme =
            document.documentElement.getAttribute("data-theme") || "light";
        
        // Apply custom map theme
        applyMapTheme(map, currentTheme);
        
        // Reveal map after applying custom styles
        document.querySelector("#globe-map").classList.add("is-ready");
        
        
        // Listen for theme changes
        window.addEventListener("themechange", event => {
        
            const newTheme = event.detail.theme;
        
            applyMapTheme(map, newTheme);
        
        });
    
    });


    // Handle Map Click

    map.on("click", async event => {

        const longitude = event.lngLat.lng;
        const latitude = event.lngLat.lat;

        try {

            const city = await reverseGeocode(latitude, longitude);

            if (!city) {
                console.log("No city found at this location.");
                return;
            }

            city.timezone = await getTimezone(latitude, longitude);

            onCitySelect(city);


            // Update Selected Marker

            if (selectedMarker) {
                selectedMarker.remove();
            }

            selectedMarker = new maplibregl.Marker({
                color: "#216e89"
            })
                .setLngLat([longitude, latitude])
                .addTo(map);


        } catch (error) {

            console.error("Map selection error:", error);

        }

    });

    return map;
}


// Update Globe Location

export function updateGlobeLocation(latitude, longitude) {

    if (!globeMap) return;

    if (!selectedMarker) {

        selectedMarker = new maplibregl.Marker({
            color: "#216e89"
        });

    }

    selectedMarker
        .setLngLat([longitude, latitude])
        .addTo(globeMap);

    globeMap.flyTo({
        center: [longitude, latitude],
        duration: 1200
    });

}