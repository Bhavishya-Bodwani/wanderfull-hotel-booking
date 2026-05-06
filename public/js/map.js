mapboxgl.accessToken = window.mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    style: "mapbox://styles/mapbox/streets-v12",
    center: listing.geometry.coordinates,
    zoom: 8
});


const marker1 = new mapboxgl.Marker({color:"Red"})
.setLngLat(listing.geometry.coordinates)
.setPopup(new mapboxgl.Popup({offset:25}).setHTML(
    `<h4><b>${listing.title}</b></h4><p>Exact Location will be provided after booking</p>`
))
.addTo(map);
