// Debug script for AstrasAI app
console.log('=== astrasAI Debug Information ===');

// Check if all required objects are loaded
function debugApp() {
    console.log('1. Checking window objects...');
    console.log('   - window.threats:', typeof window.threats);
    console.log('   - window.auth:', typeof window.auth);
    console.log('   - window.map:', typeof window.map);
    
    console.log('2. Checking DOM elements...');
    const elements = [
        'map', 'threatList', 'alertCount', 'searchInput', 'searchBtn',
        'threatFilter', 'typeFilter', 'threatModal'
    ];
    
    elements.forEach(id => {
        const element = document.getElementById(id);
        console.log(`   - #${id}:`, element ? 'Found' : 'Not found');
    });
    
    console.log('3. Checking functions...');
    const functions = [
        'initializeMap', 'addThreatMarkers', 'performSearch', 'showMessage',
        'isAuthenticated', 'getCurrentUser', 'getAllThreats'
    ];
    
    functions.forEach(funcName => {
        const func = window[funcName];
        console.log(`   - ${funcName}:`, typeof func);
    });
    
    console.log('4. Checking threat data...');
    if (window.threats) {
        try {
            const allThreats = window.threats.getAllThreats();
            console.log(`   - Total threats: ${allThreats.length}`);
            console.log(`   - Active threats: ${window.threats.getActiveThreats().length}`);
        } catch (error) {
            console.log('   - Error getting threat data:', error);
        }
    }
    
    console.log('=== Debug Complete ===');
}

// Run debug on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(debugApp, 1000); // Wait 1 second for all scripts to load
});

// Export debug function
window.debugApp = debugApp;
