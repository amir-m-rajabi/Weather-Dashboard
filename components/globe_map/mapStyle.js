const mapThemes = {

    light: {
        background: "#EAF1F5",
        water: "#D5E8F2",
        land: "#E9EFF0",
        park: "#C9DED2",
        landuse: "#E3EAEC",
        building: "#D6E0E5",

        road: "#FFFFFF",
        roadSecondary: "#E0E8ED",
        roadMajor: "#B8D5E4",
        roadCasing: "#C5D5DF",

        waterway: "#A8CEDF",
        boundary: "#B8CBD5",

        text: "#526B7C",
        textHalo: "#EAF1F5"
    },

    dark: {
        background: "#0B1726",
        water: "#101F32",
        land: "#1C3040",
        park: "#24483F",
        landuse: "#203446",
        building: "#293C4D",

        road: "#526D80",
        roadSecondary: "#354B5D",
        roadMajor: "#66869B",
        roadCasing: "#253C4F",

        waterway: "#315F78",
        boundary: "#496477",

        text: "#B7C9D7",
        textHalo: "#1C3040"
    }

};


export function applyMapTheme(map, theme) {

    const colors = mapThemes[theme];

    if (!map || !colors) return;


    // Background

    map.setPaintProperty(
        "background",
        "background-color",
        colors.background
    );


    // Hide raster relief layer

    map.setLayoutProperty(
        "natural_earth",
        "visibility",
        "none"
    );


    // Water

    map.setPaintProperty(
        "water",
        "fill-color",
        colors.water
    );


    // Parks

    map.setPaintProperty(
        "park",
        "fill-color",
        colors.park
    );

    map.setPaintProperty(
        "park_outline",
        "line-color",
        colors.park
    );


    // Land Use

    [
        "landuse_residential",
        "landuse_pitch",
        "landuse_track",
        "landuse_cemetery",
        "landuse_hospital",
        "landuse_school"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "fill-color",
            colors.landuse
        );

    });


    // Land Cover

    [
        "landcover_wood",
        "landcover_grass",
        "landcover_ice",
        "landcover_wetland",
        "landcover_sand"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "fill-color",
            colors.land
        );

    });


    // Buildings

    map.setPaintProperty(
        "building",
        "fill-color",
        colors.building
    );

    map.setPaintProperty(
        "building-3d",
        "fill-extrusion-color",
        colors.building
    );


    // Waterways

    [
        "waterway_tunnel",
        "waterway_river",
        "waterway_other"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "line-color",
            colors.waterway
        );

    });


    // Road Casings

    const layers = map.getStyle().layers;

    layers.forEach(layer => {

        if (
            layer.type === "line" &&
            (
                layer.id.startsWith("road_") ||
                layer.id.startsWith("tunnel_") ||
                layer.id.startsWith("bridge_")
            ) &&
            layer.id.includes("casing")
        ) {

            map.setPaintProperty(
                layer.id,
                "line-color",
                colors.roadCasing
            );

        }

    });


    // Main Roads

    [
        "road_motorway",
        "road_motorway_link",
        "road_trunk_primary",
        "road_secondary_tertiary",
        "bridge_motorway",
        "bridge_motorway_link",
        "bridge_trunk_primary",
        "bridge_secondary_tertiary"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "line-color",
            colors.roadMajor
        );

    });


    // Secondary Roads

    [
        "road_link",
        "road_minor",
        "road_service_track",
        "road_path_pedestrian",
        "bridge_link",
        "bridge_street",
        "bridge_service_track",
        "bridge_path_pedestrian",
        "tunnel_link",
        "tunnel_minor",
        "tunnel_service_track",
        "tunnel_path_pedestrian"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "line-color",
            colors.roadSecondary
        );

    });


    // Railways

    [
        "road_major_rail",
        "road_transit_rail",
        "bridge_major_rail",
        "bridge_transit_rail",
        "tunnel_major_rail",
        "tunnel_transit_rail"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "line-color",
            colors.roadSecondary
        );

    });


    // Country Boundaries

    [
        "boundary_3",
        "boundary_2",
        "boundary_disputed"
    ].forEach(layer => {

        map.setPaintProperty(
            layer,
            "line-color",
            colors.boundary
        );

    });


    // Map Labels

    layers.forEach(layer => {

        if (layer.type === "symbol") {

            map.setPaintProperty(
                layer.id,
                "text-color",
                colors.text
            );

            map.setPaintProperty(
                layer.id,
                "text-halo-color",
                colors.textHalo
            );

            map.setPaintProperty(
                layer.id,
                "text-halo-width",
                1.2
            );

        }

    });

}