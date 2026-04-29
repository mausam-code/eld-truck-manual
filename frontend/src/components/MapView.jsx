import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_KEY;

export default function MapView({ route }) {
  const mapContainer = useRef();
  const mapRef = useRef();

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/streets-v11",
        center: [85.3240, 27.7172],
        zoom: 10
      });
    }
  }, []);

//   useEffect(() => {
//     if (!route || !mapRef.current) return;

//     const map = mapRef.current;

//     if (map.getSource("route")) {
//       map.getSource("route").setData({
//         type: "Feature",
//         geometry: route.geometry
//       });
//     } else {
//       map.addSource("route", {
//         type: "geojson",
//         data: {
//           type: "Feature",
//           geometry: route.geometry
//         }
//       });

//       map.addLayer({
//         id: "route",
//         type: "line",
//         source: "route",
//         paint: {
//           "line-width": 4
//         }
//       });
//     }

//     // Fit map to route
//     const coords = route.geometry.coordinates;
//     const bounds = coords.reduce((b, coord) => b.extend(coord), new mapboxgl.LngLatBounds(coords[0], coords[0]));
//     map.fitBounds(bounds, { padding: 40 });

//   }, [route]);

useEffect(() => {
  if (!route || !mapRef.current) return;

  const map = mapRef.current;

  const addRoute = () => {
    if (map.getSource("route")) {
      map.getSource("route").setData({
        type: "Feature",
        geometry: route.geometry
      });
    } else {
      map.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: route.geometry
        }
      });

      map.addLayer({
        id: "route",
        type: "line",
        source: "route",
        paint: {
          "line-width": 4
        }
      });
    }

    // Fit bounds safely
    const coords = route.geometry.coordinates;

    const bounds = coords.reduce(
      (b, coord) => b.extend(coord),
      new mapboxgl.LngLatBounds(coords[0], coords[0])
    );

    map.fitBounds(bounds, { padding: 40 });
  };

  // IMPORTANT: wait for style to load
  if (map.isStyleLoaded()) {
    addRoute();
  } else {
    map.once("load", addRoute);
  }

}, [route]);

  return <div ref={mapContainer} style={{ height: "400px" }} />;
}