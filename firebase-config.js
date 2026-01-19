// =====================================================
// FIREBASE CONFIGURATION
// =====================================================
// CIT Transport Management - Firebase Config (bus-map project)

const firebaseConfig = {
    apiKey: "AIzaSyBUTONZggeuiabovFpX3EhxGf5NiLPf2oM",
    authDomain: "bus-map-81461.firebaseapp.com",
    databaseURL: "https://bus-map-81461-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "bus-map-81461",
    storageBucket: "bus-map-81461.firebasestorage.app",
    messagingSenderId: "166133191838",
    appId: "1:166133191838:web:552ac03ecaf97ceefc578f"
};

// Initialize Firebase
let app, db, rtdb;

async function initializeFirebase() {
    try {
        // Import Firebase modules
        const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js');
        // Use initializeFirestore with memory cache to disable offline persistence
        const { initializeFirestore, memoryLocalCache } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');
        const { getDatabase } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js');

        // Initialize Firebase App
        app = initializeApp(firebaseConfig);

        // Initialize Firestore with memory-only cache (no IndexedDB persistence)
        // This ensures fresh network fetches and prevents stale cached data
        db = initializeFirestore(app, {
            localCache: memoryLocalCache()
        });

        // Initialize Realtime Database (for live bus locations)
        rtdb = getDatabase(app);

        console.log('✅ Firebase initialized successfully (cache: memory-only)');
        return { app, db, rtdb };
    } catch (error) {
        console.error('❌ Firebase initialization error:', error);
        throw error;
    }
}

// Export for use in other modules
window.firebaseConfig = firebaseConfig;
window.initializeFirebase = initializeFirebase;
window.getFirebaseDb = () => db;
window.getRealtimeDb = () => rtdb;
