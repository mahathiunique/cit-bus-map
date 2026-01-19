
mapboxgl.accessToken = 'pk.eyJ1IjoibWFoYXRoaTYiLCJhIjoiY21qd2Z2dDNuMHcwNTNjczR1amk2NTM3MyJ9.vNFp1qTBQIV5aR5wXqf8yQ';


let map;
let currentMode = "driving-traffic";
let allRoutes = [];
let currentRouteIndex = 0;

// Bus-related variables
let selectedBus = null;
let busStopMarker = null;
let collegeMarker = null;
let busStopLocation = null;
let stopMarkers = [];

// Firebase-related variables
let isFirebaseReady = false;
let BUS_ROUTES_DATA = []; // Will be populated from Firebase or fallback
let liveBusMarkers = new Map(); // Store live bus markers
let busLocationsListenerId = null;

async function initApp() {
    try {
        // Show loading overlay
        showLoading('Initializing Firebase...');

        // Try to initialize Firebase
        await initializeFirebaseServices();

        // Load bus routes data
        showLoading('Loading bus routes...');
        await loadBusRoutes();

        // Initialize the map
        showLoading('Loading map...');
        initMap();

    } catch (error) {
        console.error('App initialization error:', error);
        // Fallback to local data
        console.log('⚠️ Using local fallback data');
        BUS_ROUTES_DATA = typeof BUS_ROUTES !== 'undefined' ? BUS_ROUTES : [];
        initMap();
    }
}

async function initializeFirebaseServices() {
    try {
        updateConnectionStatus('connecting');

        // Initialize Firebase
        await window.initializeFirebase();
        isFirebaseReady = true;

        // Monitor connection status
        await window.RealtimeService.monitorConnection((connected) => {
            updateConnectionStatus(connected ? 'connected' : 'disconnected');
        });

        console.log('✅ Firebase services initialized');
    } catch (error) {
        console.error('❌ Firebase initialization failed:', error);
        updateConnectionStatus('disconnected');
        throw error;
    }
}

async function loadBusRoutes() {
    try {
        if (isFirebaseReady && window.FirestoreService) {
            BUS_ROUTES_DATA = await window.FirestoreService.getAllBusRoutes();
            console.log(`✅ Firestore buses fetched: ${BUS_ROUTES_DATA.length}`);

            // Safety check: warn if count is lower than expected
            if (BUS_ROUTES_DATA.length < 85) {
                console.warn(`⚠️ Partial data: expected 85 buses, got ${BUS_ROUTES_DATA.length}`);
            }
        } else {
            throw new Error('Firebase not ready');
        }
    } catch (error) {
        console.warn('⚠️ Falling back to local bus routes data:', error.message);
        BUS_ROUTES_DATA = typeof BUS_ROUTES !== 'undefined' ? BUS_ROUTES : [];
    }
}

function updateConnectionStatus(status) {
    const statusEl = document.getElementById('connection-status');
    const textEl = statusEl.querySelector('.status-text');

    statusEl.className = 'connection-status ' + status;

    switch (status) {
        case 'connected':
            textEl.textContent = 'Live';
            break;
        case 'disconnected':
            textEl.textContent = 'Offline';
            break;
        case 'connecting':
            textEl.textContent = 'Connecting...';
            break;
    }
}

function showLoading(message) {
    const overlay = document.getElementById('loading-overlay');
    const text = overlay.querySelector('.loading-text');
    text.textContent = message || 'Loading...';
    overlay.classList.remove('hidden');
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    overlay.classList.add('hidden');
}

function initMap() {
    map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: COLLEGE_LOCATION.coords,
        zoom: 10
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", async () => {
        initModeButtons();
        initDirectionsToggle();
        initPanelToggle();
        initBusSearch();
        addRouteLayer();
        addCollegeMarker();

        // Subscribe to live bus locations
        await subscribeToBusLocations();

        // Hide loading overlay
        hideLoading();
    });
}

async function subscribeToBusLocations() {
    if (!isFirebaseReady || !window.RealtimeService) {
        console.log('⚠️ Realtime service not available');
        return;
    }

    try {
        busLocationsListenerId = await window.RealtimeService.subscribeToAllBusLocations((locations) => {
            updateLiveBusMarkers(locations);
        });
        console.log('✅ Subscribed to live bus locations');
    } catch (error) {
        console.error('❌ Error subscribing to bus locations:', error);
    }
}

function updateLiveBusMarkers(locations) {
    // Update or create markers for each bus
    for (const [routeNo, locationData] of Object.entries(locations)) {
        const busRoute = BUS_ROUTES_DATA.find(b => b.routeNo === parseInt(routeNo));
        if (!busRoute) continue;

        if (liveBusMarkers.has(routeNo)) {
            // Update existing marker position
            const marker = liveBusMarkers.get(routeNo);
            marker.setLngLat([locationData.lng, locationData.lat]);
        } else {
            // Create new live bus marker
            const marker = createLiveBusMarker(locationData, busRoute);
            liveBusMarkers.set(routeNo, marker);
        }
    }

    // Remove markers for buses no longer in locations
    for (const [routeNo, marker] of liveBusMarkers) {
        if (!locations[routeNo]) {
            marker.remove();
            liveBusMarkers.delete(routeNo);
        }
    }
}

function createLiveBusMarker(locationData, busRoute) {
    const el = document.createElement("div");
    el.className = "live-bus-marker";
    el.innerHTML = "🚌";
    el.title = `${busRoute.routeName} - Route ${busRoute.routeNo}`;

    // Add status badge
    const badge = document.createElement("div");
    badge.className = `bus-status-badge ${locationData.status || 'running'}`;
    el.appendChild(badge);

    const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div class="marker-popup">
            <strong style="color: #ff5722;">🚌 ${busRoute.routeName}</strong><br>
            <small>Route ${busRoute.routeNo} • ${busRoute.vehicleNo}</small><br>
            <small>Driver: ${busRoute.driver}</small><br>
            <small style="color: #666;">
                Speed: ${locationData.speed || 0} km/h • 
                Status: <span style="color: ${locationData.status === 'running' ? '#4caf50' : '#f44336'}">${locationData.status || 'unknown'}</span>
            </small>
        </div>
    `);

    const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([locationData.lng, locationData.lat])
        .setPopup(popup)
        .addTo(map);

    // Click handler to select bus
    el.addEventListener('click', () => {
        selectBus(busRoute);
    });

    return marker;
}

// =====================================================
// ADD COLLEGE MARKER
// =====================================================
function addCollegeMarker() {
    const el = document.createElement("div");
    el.className = "college-marker";
    el.innerHTML = "🎓";
    el.title = COLLEGE_LOCATION.name;

    collegeMarker = new mapboxgl.Marker({ element: el })
        .setLngLat(COLLEGE_LOCATION.coords)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <strong style="color: #2e7d32;">${COLLEGE_LOCATION.name}</strong><br>
            <small>Kundrathur, Chennai - 600069</small>
        `))
        .addTo(map);
}

function initPanelToggle() {
    const panel = document.getElementById("panel");
    const showBtn = document.getElementById("panel-show-btn");
    const hideBtn = document.getElementById("panel-hide-btn");

    hideBtn.addEventListener("click", () => {
        panel.classList.add("hidden");
        showBtn.classList.remove("hidden");
    });

    showBtn.addEventListener("click", () => {
        panel.classList.remove("hidden");
        showBtn.classList.add("hidden");
    });
}

function initBusSearch() {
    const searchInput = document.getElementById("bus-search");
    const resultsContainer = document.getElementById("bus-results");

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();

        if (query.length < 1) {
            resultsContainer.innerHTML = "";
            return;
        }

        // Check if query is a number (for route number search)
        const isNumericQuery = /^\d+$/.test(query);

        let filteredBuses = BUS_ROUTES_DATA.filter(bus =>
            bus.routeName.toLowerCase().includes(query) ||
            bus.vehicleNo.toLowerCase().includes(query) ||
            bus.routeNo.toString().includes(query) ||
            bus.parkingArea.toLowerCase().includes(query)
        );

        // Sort results to prioritize exact route number matches
        if (isNumericQuery) {
            filteredBuses.sort((a, b) => {
                const aExactMatch = a.routeNo.toString() === query;
                const bExactMatch = b.routeNo.toString() === query;
                const aStartsWith = a.routeNo.toString().startsWith(query);
                const bStartsWith = b.routeNo.toString().startsWith(query);

                // Exact route number match first
                if (aExactMatch && !bExactMatch) return -1;
                if (!aExactMatch && bExactMatch) return 1;

                // Route number starts with query second
                if (aStartsWith && !bStartsWith) return -1;
                if (!aStartsWith && bStartsWith) return 1;

                // Sort by route number for remaining
                return a.routeNo - b.routeNo;
            });
        }

        displayBusResults(filteredBuses);
    });

    // Show all buses on focus if empty
    searchInput.addEventListener("focus", (e) => {
        if (e.target.value.trim() === "") {
            displayBusResults(BUS_ROUTES_DATA.slice(0, 10));
        }
    });
}

function displayBusResults(buses) {
    const resultsContainer = document.getElementById("bus-results");

    if (buses.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results">No buses found</div>';
        return;
    }

    // Check if any bus has live location
    resultsContainer.innerHTML = buses.slice(0, 10).map(bus => {
        const hasLiveLocation = liveBusMarkers.has(bus.routeNo.toString());
        return `
        <div class="bus-result-item ${selectedBus && selectedBus.routeNo === bus.routeNo ? 'selected' : ''}" data-route-no="${bus.routeNo}">
            <div class="bus-result-icon">${hasLiveLocation ? '📍' : '🚌'}</div>
            <div class="bus-result-info">
                <div class="bus-result-name">${bus.routeName} ${hasLiveLocation ? '<span style="color: #4caf50; font-size: 10px;">● LIVE</span>' : ''}</div>
                <div class="bus-result-vehicle">${bus.vehicleNo} • Route ${bus.routeNo}</div>
            </div>
        </div>
    `}).join("");

    // Add click handlers
    resultsContainer.querySelectorAll(".bus-result-item").forEach(item => {
        item.addEventListener("click", () => {
            const routeNo = parseInt(item.dataset.routeNo);
            const bus = BUS_ROUTES_DATA.find(b => b.routeNo === routeNo);
            if (bus) {
                selectBus(bus);
            }
        });
    });
}

async function selectBus(bus) {
    selectedBus = bus;

    // Update bus info UI
    document.getElementById("bus-route-name").textContent = bus.routeName;
    document.getElementById("bus-route-no").textContent = `Route ${bus.routeNo}`;
    document.getElementById("bus-vehicle-no").textContent = bus.vehicleNo;
    document.getElementById("bus-driver").textContent = bus.driver;

    const phoneEl = document.getElementById("bus-phone");
    phoneEl.textContent = bus.driverPhone;
    phoneEl.href = `tel:${bus.driverPhone}`;

    document.getElementById("bus-type").textContent = bus.type;
    document.getElementById("bus-seats").textContent = bus.seats;

    document.getElementById("bus-info").classList.remove("hidden");

    // Update route point A text
    document.getElementById("point-a-text").textContent = bus.routeName;
    document.getElementById("point-a-text").classList.remove("placeholder");

    // Highlight selected result
    document.querySelectorAll(".bus-result-item").forEach(item => {
        item.classList.remove("selected");
        if (parseInt(item.dataset.routeNo) === bus.routeNo) {
            item.classList.add("selected");
        }
    });

    // Geocode and show route
    await geocodeAndShowRoute(bus);
}

async function geocodeAndShowRoute(bus) {
    // Clear existing stop markers
    clearStopMarkers();

    // Check if bus has live location
    const liveLocation = liveBusMarkers.has(bus.routeNo.toString());
    let startCoords;

    if (liveLocation) {
        // Use live location as starting point
        const marker = liveBusMarkers.get(bus.routeNo.toString());
        startCoords = marker.getLngLat().toArray();
        busStopLocation = startCoords;
        console.log('📍 Using live bus location');
    } else {
        // Geocode the bus route starting point (first stop)
        const firstStop = bus.stops && bus.stops.length > 0 ? bus.stops[0] : bus.routeName;
        const searchQuery = `${firstStop}, Chennai, Tamil Nadu, India`;
        const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery)}.json?access_token=${mapboxgl.accessToken}&limit=1&proximity=${COLLEGE_LOCATION.coords[0]},${COLLEGE_LOCATION.coords[1]}`;

        try {
            const response = await fetch(geocodeUrl);
            const data = await response.json();

            if (data.features && data.features.length > 0) {
                startCoords = data.features[0].center;
                busStopLocation = startCoords;

                // Add start pin marker (first stop)
                addStartPinMarker(startCoords, firstStop, bus);
            } else {
                console.error("Could not geocode location:", searchQuery);
                return;
            }
        } catch (error) {
            console.error("Error geocoding bus route:", error);
            return;
        }
    }

    // Geocode and add markers for all other stops
    if (bus.stops && bus.stops.length > 1 && !liveLocation) {
        await addStopMarkers(bus);
    }

    // Get route to college
    await getRouteToCollege();

    // Fit bounds to show both markers
    fitBoundsToRoute();
}

// Clear all stop markers
function clearStopMarkers() {
    stopMarkers.forEach(marker => marker.remove());
    stopMarkers = [];
    if (busStopMarker) {
        busStopMarker.remove();
        busStopMarker = null;
    }
}

// Add start pin marker for the first stop
function addStartPinMarker(coords, stopName, bus) {
    const el = document.createElement("div");
    el.className = "start-pin-marker";
    el.innerHTML = "📍";
    el.title = `Start: ${stopName}`;

    busStopMarker = new mapboxgl.Marker({ element: el })
        .setLngLat(coords)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <div class="marker-popup start-popup">
                <strong>🚩 Start Point</strong><br>
                <span style="color: #1e88e5; font-weight: 600;">${stopName}</span><br>
                <small style="color: #666;">Route ${bus.routeNo} - ${bus.routeName}</small>
            </div>
        `))
        .addTo(map);
}

// Add markers for all stops along the route
async function addStopMarkers(bus) {
    const stops = bus.stops;

    // Process stops in batches to avoid rate limiting
    for (let i = 1; i < stops.length; i++) {
        const stopName = stops[i];
        const isLastStop = i === stops.length - 1;

        try {
            const searchQuery = `${stopName}, Chennai, Tamil Nadu, India`;
            const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery)}.json?access_token=${mapboxgl.accessToken}&limit=1&proximity=${COLLEGE_LOCATION.coords[0]},${COLLEGE_LOCATION.coords[1]}`;

            const response = await fetch(geocodeUrl);
            const data = await response.json();

            if (data.features && data.features.length > 0) {
                const coords = data.features[0].center;

                // Create marker element
                const el = document.createElement("div");
                el.className = isLastStop ? "last-stop-marker" : "stop-marker";
                el.innerHTML = isLastStop ? "🔵" : `<span class="stop-number">${i + 1}</span>`;
                el.title = stopName;

                const marker = new mapboxgl.Marker({ element: el })
                    .setLngLat(coords)
                    .setPopup(new mapboxgl.Popup({ offset: 15 }).setHTML(`
                        <div class="marker-popup">
                            <strong>Stop ${i + 1}</strong><br>
                            <span style="color: #333;">${stopName}</span>
                        </div>
                    `))
                    .addTo(map);

                stopMarkers.push(marker);
            }

            // Small delay to avoid hitting rate limits
            await new Promise(resolve => setTimeout(resolve, 50));
        } catch (error) {
            console.error(`Error geocoding stop ${stopName}:`, error);
        }
    }
}

function updateBusStopMarker(coords, bus) {
    if (busStopMarker) {
        busStopMarker.remove();
    }

    const el = document.createElement("div");
    el.className = "bus-marker";
    el.innerHTML = "🚌";

    busStopMarker = new mapboxgl.Marker({ element: el })
        .setLngLat(coords)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <strong style="color: #f57c00;">${bus.routeName}</strong><br>
            <small>Route ${bus.routeNo} • ${bus.vehicleNo}</small><br>
            <small>Driver: ${bus.driver} (${bus.driverPhone})</small>
        `))
        .addTo(map);
}

async function getRouteToCollege() {
    if (!busStopLocation) return;

    const url = `https://api.mapbox.com/directions/v5/mapbox/${currentMode}/${busStopLocation[0]},${busStopLocation[1]};${COLLEGE_LOCATION.coords[0]},${COLLEGE_LOCATION.coords[1]}?geometries=geojson&steps=true&access_token=${mapboxgl.accessToken}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.routes && data.routes.length > 0) {
            allRoutes = data.routes;
            displayRoute(data.routes[0]);
        }
    } catch (error) {
        console.error("Error getting route:", error);
    }
}

function displayRoute(route) {
    // Draw route on map
    map.getSource("route").setData({
        type: "Feature",
        geometry: route.geometry
    });

    // Update route summary
    const km = (route.distance / 1000).toFixed(1);
    const hours = Math.floor(route.duration / 3600);
    const mins = Math.round((route.duration % 3600) / 60);

    let durationText = "";
    if (hours > 0) {
        durationText = `${hours}h ${mins}min`;
    } else {
        durationText = `${mins} min`;
    }

    document.getElementById("route-distance").textContent = `${km} km`;
    document.getElementById("route-duration").textContent = durationText;
    document.getElementById("route-summary").classList.remove("hidden");

    // Display directions
    displayDirections(route);
}

function displayDirections(route) {
    const directionsList = document.getElementById("directions-list");

    directionsList.innerHTML = "";

    const legs = route.legs || [];

    legs.forEach((leg, legIndex) => {
        const steps = leg.steps || [];

        steps.forEach((step, stepIndex) => {
            const stepEl = document.createElement("div");
            stepEl.className = "direction-step";

            const icon = getManeuverIcon(step.maneuver);
            const distanceText = formatStepDistance(step.distance);

            let markerHtml = "";
            if (legIndex === 0 && stepIndex === 0) {
                markerHtml = `<div class="step-marker start">A</div>`;
            } else if (legIndex === legs.length - 1 && stepIndex === steps.length - 1) {
                markerHtml = `<div class="step-marker end">B</div>`;
            } else {
                markerHtml = `<span class="step-icon">${icon}</span>`;
            }

            stepEl.innerHTML = `
                ${markerHtml}
                <div class="step-content">
                    <div class="step-instruction">${step.maneuver.instruction || step.name}</div>
                    <div class="step-distance">${distanceText}</div>
                </div>
            `;

            directionsList.appendChild(stepEl);
        });
    });

    document.getElementById("directions-toggle").classList.remove("hidden");
}

function getManeuverIcon(maneuver) {
    const type = maneuver.type || "";
    const modifier = maneuver.modifier || "";

    if (type === "turn") {
        if (modifier.includes("left")) return "↰";
        if (modifier.includes("right")) return "↱";
    }
    if (type === "merge") return "⤴";
    if (type === "fork") return "⑂";
    if (type === "roundabout") return "↻";
    if (modifier.includes("straight")) return "↑";
    if (modifier.includes("left")) return "←";
    if (modifier.includes("right")) return "→";

    return "•";
}

function formatStepDistance(meters) {
    if (meters >= 1000) {
        return `${(meters / 1000).toFixed(1)} km`;
    } else {
        return `${Math.round(meters)} m`;
    }
}

function addRouteLayer() {
    map.addSource("route", {
        type: "geojson",
        data: {
            type: "Feature",
            geometry: { type: "LineString", coordinates: [] }
        }
    });

    map.addLayer({
        id: "routeLayer",
        type: "line",
        source: "route",
        layout: {
            "line-join": "round",
            "line-cap": "round"
        },
        paint: {
            "line-color": "#1e88e5",
            "line-width": 5,
            "line-opacity": 0.85
        }
    });
}

function initModeButtons() {
    const buttons = document.querySelectorAll(".mode-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            currentMode = btn.dataset.mode;

            // Recalculate route if bus is selected
            if (busStopLocation) {
                getRouteToCollege();
            }
        });
    });
}

function initDirectionsToggle() {
    const toggleBtn = document.getElementById("toggle-btn");
    const toggleHeader = document.getElementById("directions-toggle");
    const directionsPanel = document.getElementById("directions-panel");

    const toggleDirections = () => {
        const isExpanded = directionsPanel.classList.contains("expanded");

        if (isExpanded) {
            directionsPanel.classList.remove("expanded");
            directionsPanel.classList.add("collapsed");
            toggleBtn.classList.remove("expanded");
        } else {
            directionsPanel.classList.remove("collapsed");
            directionsPanel.classList.add("expanded");
            toggleBtn.classList.add("expanded");
        }
    };

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDirections();
    });
    toggleHeader.addEventListener("click", toggleDirections);
}

function fitBoundsToRoute() {
    if (!busStopLocation) return;

    const bounds = new mapboxgl.LngLatBounds();
    bounds.extend(busStopLocation);
    bounds.extend(COLLEGE_LOCATION.coords);

    map.fitBounds(bounds, {
        padding: { top: 60, bottom: 60, left: 360, right: 60 }
    });
}

function clearRoute() {
    map.getSource("route").setData({
        type: "Feature",
        geometry: { type: "LineString", coordinates: [] }
    });

    document.getElementById("route-summary").classList.add("hidden");
    document.getElementById("directions-toggle").classList.add("hidden");
    document.getElementById("directions-panel").classList.remove("expanded");
    document.getElementById("directions-panel").classList.add("collapsed");
    document.getElementById("toggle-btn").classList.remove("expanded");
    allRoutes = [];
}

document.addEventListener("DOMContentLoaded", initApp);
