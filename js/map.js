// Places (latitude, longitude)
const places = [
  { name: 'My place: DEARBC Homes, Damilag', icon: '🏠', color: '#8A6A50', lat: 8.34883, lng: 124.81107, note: 'DEARBC Homes, Damilag, Manolo Fortich, Bukidnon' },
  { name: 'Damilag Barangay Hall', icon: '🏛️', color: '#6F8A5E', lat: 8.35347, lng: 124.81214, note: 'Barangay government office' },
  { name: 'Phillips Memorial Hospital', icon: '🏥', color: '#b5574b', lat: 8.32575, lng: 124.81723, note: 'Camp Phillips' },
  { name: 'Manolo Fortich Municipal Police Station', icon: '🚓', color: '#4f6f8f', lat: 8.36954, lng: 124.86806, note: 'Sayre Highway, Tankulan' },
  { name: '7-Eleven, Damilag Highway', icon: '🏪', color: '#d98a3d', lat: 8.3538, lng: 124.8140, note: 'Purok 13, Damilag Highway (approximate pin)' },
  { name: 'Dahilayan Forest Park', icon: '🌲', color: '#4a7c59', lat: 8.20409, lng: 124.856941, note: 'Dahilayan, Manolo Fortich' },
  { name: 'Northern Bukidnon State College', icon: '🎓', color: '#7a5c99', lat: 8.360194, lng: 124.867431, note: 'My school, Manolo Fortich' },
  { name: 'Jollibee Manolo Fortich', icon: '🍔', color: '#d6453d', lat: 8.36741, lng: 124.86548, note: 'Sayre Highway, near the Centennial Plaza' },
  { name: 'Manolo Fortich Fire Station', icon: '🚒', color: '#c0392b', lat: 8.3694, lng: 124.868, note: 'Brgy. Sosohon, Poblacion' },
  { name: 'UCCP Church', icon: '⛪', color: '#5b7fa6', lat: 8.435848552734024, lng: 124.80624039275138, note: 'United Church of Christ in the Philippines' }
];

const home = places[0];

// Straight-line distance in km
function km(a, b) {
  const R = 6371, rad = d => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const dist = p => p === home ? '' : (km(home, p) < 1 ? Math.round(km(home, p) * 1000) + ' m' : km(home, p).toFixed(1) + ' km') + ' away';
const dirUrl = p => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;

const mapEl = document.getElementById('map');
if (mapEl && window.L) {
  // Base layers: satellite (default) and street
  const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxNativeZoom: 16,
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
  });
  const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxNativeZoom: 19,
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  });

  const map = L.map('map', { layers: [satellite], scrollWheelZoom: false }).setView([home.lat, home.lng], 14);
  L.control.layers({ 'Satellite': satellite, 'Street map': street }).addTo(map);   // layers button (top right)
  map.on('click', () => map.scrollWheelZoom.enable());   // click the map to enable scroll-zoom

  const list = document.getElementById('placeList');
  const markers = [];

  places.forEach(p => {
    // Standard blue Leaflet pin
    const m = L.marker([p.lat, p.lng], { title: p.name }).addTo(map);
    m.bindTooltip(p.name);
    m.bindPopup(`<strong>${p.name}</strong><br>${p.note}${p === home ? '' : '<br>' + dist(p)}<br><a href="${dirUrl(p)}" target="_blank" rel="noopener noreferrer">Directions ↗</a>`);
       markers.push(m);

    // Zoom in when the pin is clicked
    m.on('click', () => {
      map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), 17), { duration: 1.2 });
    });

    const card = document.createElement('div');
    card.className = 'place-card';
    card.innerHTML = `<div class="place-ico" style="background:${p.color}">${p.icon}</div>
      <div class="place-info"><h3>${p.name}</h3><p>${p.note}</p>${p === home ? '' : `<small>${dist(p)}</small>`}</div>
      <div class="place-btns"><button type="button" class="btn small ghost">Show</button>
      <a class="btn small" href="${dirUrl(p)}" target="_blank" rel="noopener noreferrer">Directions ↗</a></div>`;
    card.querySelector('button').addEventListener('click', () => {
      map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), 16), { duration: 1.2 });
      m.openPopup();
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    list.appendChild(card);
  });

  // Show all 5 pins at once
  map.fitBounds(L.latLngBounds(places.map(p => [p.lat, p.lng])), { padding: [40, 40] });
}