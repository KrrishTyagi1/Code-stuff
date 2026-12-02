
async function findGas() {

    let efficiency = Number(document.getElementById("efficiency").value);
    let tank = Number(document.getElementById("tank").value);

    document.getElementById("loading").classList.remove("hidden");

    // Ask the browser for the user's location
    navigator.geolocation.getCurrentPosition(
        async function(position) {

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            try {

                // CheapGasToronto documents this endpoint
                let url =
                    "https://cheapgastoronto.ca/api/stations" +
                    "?lat=" + latitude +
                    "&lng=" + longitude +
                    "&radiusKm=20";

                let response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Could not load gas stations.");
                }

                let stations = await response.json();

                // Only use stations that have a price
                stations = stations.filter(station =>
                    station.price != null
                );

                // Sort by gas price
                stations.sort((a, b) =>
                    Number(a.price) - Number(b.price)
                );

                displayStations(
                    stations.slice(0, 10),
                    efficiency,
                    tank
                );

            } catch (error) {

                document.getElementById("result").innerHTML =
                    "<div class='station'>" +
                    "<h2>Could not load prices</h2>" +
                    "<p>" + error.message + "</p>" +
                    "<p class='warning'>" +
                    "The gas-price service may be unavailable or may not allow direct browser requests." +
                    "</p></div>";
            }

            document.getElementById("loading")
                .classList.add("hidden");

        },

        function() {

            document.getElementById("loading")
                .classList.add("hidden");

            document.getElementById("result").innerHTML =
                "<div class='station'>" +
                "<h2>Location permission needed</h2>" +
                "<p>Allow location access so the website can calculate distance and travel cost.</p>" +
                "</div>";
        }
    );
}


function displayStations(stations, efficiency, tank) {

    let result = document.getElementById("result");

    result.innerHTML = "<h2>Nearby Cheap Gas</h2>";

    stations.forEach(function(station) {

        let price = Number(station.price);

        // Distance must be supplied by the API
        let distance = Number(
            station.distanceKm || station.distance || 0
        );

        // Estimated fuel needed to drive there
        let fuelNeeded =
            (distance * efficiency) / 100;

        // Cost of fuel needed to reach station
        let tripCost =
            fuelNeeded * (price / 100);

        // Cost to fill entire tank
        let fullTankCost =
            tank * (price / 100);

        let stationName =
            station.name || "Gas Station";

        let address =
            station.address || "Toronto";

        result.innerHTML +=

            "<div class='station'>" +

            "<h2>" + stationName + "</h2>" +

            "<p>" + address + "</p>" +

            "<p class='price'>" +
            price.toFixed(1) +
            "¢/L</p>" +

            "<p>" +
            distance.toFixed(1) +
            " km away" +
            "</p>" +

            "<p>" +
            "Estimated driving fuel: " +
            fuelNeeded.toFixed(2) +
            " L" +
            "</p>" +

            "<p>" +
            "Estimated fuel cost to get there: $" +
            tripCost.toFixed(2) +
            "</p>" +

            "<p>" +
            "Cost to fill a " +
            tank +
            " L tank: $" +
            fullTankCost.toFixed(2) +
            "</p>" +

            "<button onclick=\"openMaps('" +
            encodeURIComponent(address) +
            "')\">" +
            "Get Directions" +
            "</button>" +

            "</div>";
    });
}


function openMaps(address) {

    window.open(
        "https://www.google.com/maps/search/?api=1&query=" +
        address,
        "_blank"
    );
}

