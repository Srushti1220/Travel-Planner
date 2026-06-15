// Leaflet Map Logic

// Create map centered on Maharashtra
var map = L.map('map').setView([18.95, 73.80], 8);

// Load OpenStreetMap Tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

// Add Markers dynamically from DESTINATIONS
DESTINATIONS.forEach(place => {
    // Determine color/icon type or use default marker with customized popups
    const popupContent = `
        <div style="font-family: 'Poppins', sans-serif; min-width: 200px;">
            <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 2px; color: var(--text-primary);">${place.name}</h4>
            <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 8px;">
                <i class="fa-solid fa-location-dot"></i> ${place.location}
            </div>
            <img src="${place.images[0]}" alt="${place.name}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;">
            <div style="font-size: 12px; font-weight: 600; margin-bottom: 8px; color: var(--accent);">
                Avg Cost: ₹${place.avgCost}
            </div>
            <button onclick="openDetailsModal('${place.id}')" class="btn" style="width: 100%; padding: 6px; font-size: 11px; border-radius: 6px; height: auto;">
                View Details
            </button>
        </div>
    `;

    L.marker(place.coordinates)
        .addTo(map)
        .bindPopup(popupContent);
});