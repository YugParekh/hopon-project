import { GoogleMap, Marker, useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useState, useRef } from "react";

const libraries: ("places")[] = ["places"];

export default function MapPicker({ onSelect }: { onSelect: (data: any) => void }) {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_KEY as string,
    libraries,
  });

  const [marker, setMarker] = useState<any>(null);
  const autocompleteRef = useRef<any>(null);

  if (!isLoaded) return <div className="text-white">Loading map...</div>;

  const center = { lat: 19.0760, lng: 72.8777 }; // Mumbai default

  const handleMapClick = async (e: any) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results: any, status: any) => {
      if (status === "OK" && results[0]) {
        const address = results[0].formatted_address;

        const data = { lat, lng, address };
        setMarker(data);
        onSelect(data);
      }
    });
  };

  const handlePlaceChanged = () => {
    const place = autocompleteRef.current.getPlace();
    if (!place.geometry) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    const address = place.formatted_address;

    const data = { lat, lng, address };
    setMarker(data);
    onSelect(data);
  };

  return (
    <div className="space-y-4">
      {/* 🔍 Search Box */}
      <Autocomplete onLoad={(ref) => (autocompleteRef.current = ref)} onPlaceChanged={handlePlaceChanged}>
        <input
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white"
          placeholder="Search location..."
        />
      </Autocomplete>

      {/* 🗺️ Map */}
      <div className="w-full h-[350px] rounded-xl overflow-hidden border border-white/20">
        <GoogleMap
          zoom={12}
          center={marker || center}
          mapContainerStyle={{ width: "100%", height: "100%" }}
          onClick={handleMapClick}
        >
          {marker && <Marker position={{ lat: marker.lat, lng: marker.lng }} />}
        </GoogleMap>
      </div>
    </div>
  );
}
