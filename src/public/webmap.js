import { LeafletMap, TileLayer } from 'leaflet';

const map = new LeafletMap('map', {crs: SimpleCRS}).setView([0, 0], 0);
const bounds = [[0, 0], [1000, 1000]];
const image = new ImageOverlay('/mapome.svg', bounds).addTo(map);

map.fitBounds(bounds);

const marker = new LatLng([0, 0], {
	draggable: true,
}).addTo(map);

marker.bindPopup('LatLng Marker').openPopup();
marker.on('dragend', function(e) {
	marker.getPopup().setContent(marker.getLatLng().toString()).openOn(map);
});
