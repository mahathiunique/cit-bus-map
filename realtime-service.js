// =====================================================
// REALTIME DATABASE SERVICE - Live Bus Locations
// =====================================================
// Handles real-time bus location tracking for ~100 buses

let realtimeModules = null;
let activeListeners = new Map();
let connectionRef = null;
let isConnected = false;

// Initialize Realtime Database modules
async function initRealtimeModules() {
    if (!realtimeModules) {
        const {
            ref,
            onValue,
            off,
            set,
            update,
            serverTimestamp,
            onDisconnect,
            child
        } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js');

        realtimeModules = { ref, onValue, off, set, update, serverTimestamp, onDisconnect, child };
    }
    return realtimeModules;
}

// =====================================================
// CONNECTION STATUS MONITORING
// =====================================================
async function monitorConnection(onConnectionChange) {
    const rtdb = window.getRealtimeDb();
    const { ref, onValue } = await initRealtimeModules();

    connectionRef = ref(rtdb, '.info/connected');
    onValue(connectionRef, (snapshot) => {
        isConnected = snapshot.val() === true;
        console.log(isConnected ? '🟢 Connected to Firebase' : '🔴 Disconnected from Firebase');
        if (onConnectionChange) {
            onConnectionChange(isConnected);
        }
    });
}

// =====================================================
// SUBSCRIBE TO ALL BUS LOCATIONS
// =====================================================
async function subscribeToAllBusLocations(callback) {
    try {
        const rtdb = window.getRealtimeDb();
        const { ref, onValue } = await initRealtimeModules();

        const busLocationsRef = ref(rtdb, 'busLocations');

        const unsubscribe = onValue(busLocationsRef, (snapshot) => {
            const locations = {};
            if (snapshot.exists()) {
                snapshot.forEach((childSnapshot) => {
                    const routeNo = childSnapshot.key;
                    locations[routeNo] = childSnapshot.val();
                });
            }
            callback(locations);
        }, (error) => {
            console.error('❌ Error subscribing to bus locations:', error);
        });

        // Store listener for cleanup
        const listenerId = 'all_buses';
        activeListeners.set(listenerId, { ref: busLocationsRef, unsubscribe });

        console.log('✅ Subscribed to all bus locations');
        return listenerId;
    } catch (error) {
        console.error('❌ Error setting up bus locations subscription:', error);
        throw error;
    }
}

// =====================================================
// SUBSCRIBE TO SINGLE BUS LOCATION
// =====================================================
async function subscribeToBusLocation(routeNo, callback) {
    try {
        const rtdb = window.getRealtimeDb();
        const { ref, onValue } = await initRealtimeModules();

        const busLocationRef = ref(rtdb, `busLocations/${routeNo}`);

        const unsubscribe = onValue(busLocationRef, (snapshot) => {
            if (snapshot.exists()) {
                callback(snapshot.val());
            } else {
                callback(null);
            }
        }, (error) => {
            console.error(`❌ Error subscribing to bus ${routeNo}:`, error);
        });

        const listenerId = `bus_${routeNo}`;
        activeListeners.set(listenerId, { ref: busLocationRef, unsubscribe });

        console.log(`✅ Subscribed to bus ${routeNo} location`);
        return listenerId;
    } catch (error) {
        console.error('❌ Error setting up bus location subscription:', error);
        throw error;
    }
}

// =====================================================
// UNSUBSCRIBE FROM LISTENER
// =====================================================
async function unsubscribe(listenerId) {
    if (activeListeners.has(listenerId)) {
        const { ref: listenerRef } = activeListeners.get(listenerId);
        const { off } = await initRealtimeModules();
        off(listenerRef);
        activeListeners.delete(listenerId);
        console.log(`🔕 Unsubscribed from ${listenerId}`);
    }
}

// =====================================================
// UNSUBSCRIBE FROM ALL LISTENERS
// =====================================================
async function unsubscribeAll() {
    const { off } = await initRealtimeModules();
    for (const [listenerId, { ref: listenerRef }] of activeListeners) {
        off(listenerRef);
    }
    activeListeners.clear();
    console.log('🔕 Unsubscribed from all listeners');
}

// =====================================================
// UPDATE BUS LOCATION (For driver app / GPS devices)
// =====================================================
async function updateBusLocation(routeNo, locationData) {
    try {
        const rtdb = window.getRealtimeDb();
        const { ref, update } = await initRealtimeModules();

        const busLocationRef = ref(rtdb, `busLocations/${routeNo}`);

        await update(busLocationRef, {
            lat: locationData.lat,
            lng: locationData.lng,
            heading: locationData.heading || 0,
            speed: locationData.speed || 0,
            lastUpdated: Date.now(),
            status: locationData.status || 'running'
        });

        console.log(`📍 Updated bus ${routeNo} location`);
    } catch (error) {
        console.error('❌ Error updating bus location:', error);
        throw error;
    }
}

// =====================================================
// SIMULATE BUS LOCATIONS (For testing)
// =====================================================
async function simulateBusLocation(routeNo, startLat, startLng) {
    let lat = startLat;
    let lng = startLng;

    const interval = setInterval(async () => {
        // Random movement simulation
        lat += (Math.random() - 0.5) * 0.001;
        lng += (Math.random() - 0.5) * 0.001;

        await updateBusLocation(routeNo, {
            lat,
            lng,
            heading: Math.floor(Math.random() * 360),
            speed: Math.floor(Math.random() * 50) + 10,
            status: 'running'
        });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
}

// =====================================================
// GET CONNECTION STATUS
// =====================================================
function getConnectionStatus() {
    return isConnected;
}

// Export functions globally
window.RealtimeService = {
    monitorConnection,
    subscribeToAllBusLocations,
    subscribeToBusLocation,
    unsubscribe,
    unsubscribeAll,
    updateBusLocation,
    simulateBusLocation,
    getConnectionStatus
};
