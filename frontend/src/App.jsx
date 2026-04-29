import { useState } from "react";
import TripForm from "./components/TripForm";
import MapView from "./components/MapView";
import EldLogs from "./components/EldLogs";


function App() {
  const [data, setData] = useState(null);

   return (
    <>
      <TripForm setData={setData} />

      {data && (
        <>
          <div style={{ padding: 20 }}>
            <h3>Route Info</h3>
            <p>Distance: {data.route.distance_km.toFixed(2)} km</p>
            <p>Duration: {data.route.duration_hr.toFixed(2)} hrs</p>
          </div>

          <MapView route={data.route} />    
          <EldLogs logs={data.logs} />
        </>
      )}
    </>
  );
}

export default App;