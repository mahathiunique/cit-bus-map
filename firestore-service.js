// =====================================================
// FIRESTORE SERVICE - Bus Routes Data
// =====================================================
// Handles all Firestore operations for static bus route data

let firestoreModules = null;
let busRoutesCache = null;
let lastCacheTime = 0;
const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes cache (shorter for fresher data)

// Initialize Firestore modules
async function initFirestoreModules() {
    if (!firestoreModules) {
        const {
            collection,
            getDocs,
            getDoc,
            doc,
            query,
            where,
            orderBy,
            addDoc,
            setDoc,
            writeBatch
        } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');

        firestoreModules = { collection, getDocs, getDoc, doc, query, where, orderBy, addDoc, setDoc, writeBatch };
    }
    return firestoreModules;
}

// =====================================================
// GET ALL BUS ROUTES
// =====================================================
// forceRefresh: bypass cache and fetch from server
async function getAllBusRoutes(forceRefresh = false) {
    // Check cache first (unless force refresh requested)
    if (!forceRefresh && busRoutesCache && (Date.now() - lastCacheTime < CACHE_DURATION)) {
        console.log('📦 Returning cached bus routes:', busRoutesCache.length);
        return busRoutesCache;
    }

    try {
        const db = window.getFirebaseDb();
        const { collection, getDocs } = await initFirestoreModules();

        // Fetch ALL documents without orderBy constraint
        // Note: orderBy requires Firestore index and may cause incomplete results
        const busRoutesRef = collection(db, 'busRoutes');
        const snapshot = await getDocs(busRoutesRef);

        const routes = [];
        snapshot.forEach((doc) => {
            routes.push({ id: doc.id, ...doc.data() });
        });

        // Sort locally by routeNo (safer than Firestore orderBy)
        routes.sort((a, b) => a.routeNo - b.routeNo);

        // Update cache
        busRoutesCache = routes;
        lastCacheTime = Date.now();

        // Debug: Log fetch count for verification
        console.log(`🔍 Firestore buses fetched: ${routes.length}`);
        if (routes.length < 85) {
            console.warn(`⚠️ Expected 85 buses, got ${routes.length}. Check Firestore collection.`);
        }

        return routes;
    } catch (error) {
        console.error('❌ Error fetching bus routes:', error);
        // Fallback to local data if available
        if (typeof BUS_ROUTES !== 'undefined') {
            console.log('⚠️ Using local BUS_ROUTES as fallback');
            return BUS_ROUTES;
        }
        throw error;
    }
}

// =====================================================
// GET SINGLE BUS ROUTE
// =====================================================
async function getBusRouteByNo(routeNo) {
    try {
        // Check cache first
        if (busRoutesCache) {
            const cachedRoute = busRoutesCache.find(r => r.routeNo === routeNo);
            if (cachedRoute) return cachedRoute;
        }

        const db = window.getFirebaseDb();
        const { collection, getDocs, query, where } = await initFirestoreModules();

        const busRoutesRef = collection(db, 'busRoutes');
        const q = query(busRoutesRef, where('routeNo', '==', routeNo));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            return { id: doc.id, ...doc.data() };
        }
        return null;
    } catch (error) {
        console.error('❌ Error fetching bus route:', error);
        throw error;
    }
}

// =====================================================
// SEARCH BUS ROUTES
// =====================================================
async function searchBusRoutes(searchQuery) {
    const query = searchQuery.toLowerCase().trim();

    if (query.length < 1) return [];

    // Get all routes and filter locally (Firestore doesn't support full-text search)
    const allRoutes = await getAllBusRoutes();

    return allRoutes.filter(bus =>
        bus.routeName.toLowerCase().includes(query) ||
        bus.vehicleNo.toLowerCase().includes(query) ||
        bus.routeNo.toString().includes(query) ||
        bus.parkingArea.toLowerCase().includes(query)
    );
}

// =====================================================
// MIGRATE DATA TO FIRESTORE
// =====================================================
async function migrateDataToFirestore(busRoutes) {
    try {
        const db = window.getFirebaseDb();
        const { collection, writeBatch, doc } = await initFirestoreModules();

        const busRoutesRef = collection(db, 'busRoutes');
        const batch = writeBatch(db);

        let count = 0;
        for (const route of busRoutes) {
            const docRef = doc(busRoutesRef, `route_${route.routeNo}`);
            batch.set(docRef, route);
            count++;
        }

        await batch.commit();
        console.log(`✅ Migrated ${count} bus routes to Firestore`);

        // Clear cache to force refresh
        busRoutesCache = null;

        return count;
    } catch (error) {
        console.error('❌ Error migrating data:', error);
        throw error;
    }
}

// =====================================================
// CLEAR CACHE
// =====================================================
function clearBusRoutesCache() {
    busRoutesCache = null;
    lastCacheTime = 0;
    console.log('🗑️ Bus routes cache cleared');
}

// Export functions globally
window.FirestoreService = {
    getAllBusRoutes,
    getBusRouteByNo,
    searchBusRoutes,
    migrateDataToFirestore,
    clearBusRoutesCache
};
