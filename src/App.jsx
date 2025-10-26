import {
  useJsApiLoader,
  GoogleMap,
  Marker,
  Autocomplete,
  DirectionsRenderer,
} from "@react-google-maps/api";
import { useRef, useState } from "react";
function App() {
  const [directrionResponse, setDirectionResponse] = useState(null);
  const [duration, setduration] = useState("");
  const [distance, setdistance] = useState("");

  const fromref = useRef();
  const toref = useRef();

  //map start
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APIKEY,
    libraries: ["places"],
  });

  if (!isLoaded) {
    return (
      <p className=" h-screen flex justify-center items-center font-bold text-4xl text-green-600 ">
        loading........
      </p>
    );
  }

  const calculateRoute = async () => {
    if (fromref.current.value === "" || toref.current.value === "") {
      return;
    }

    const directionService = new google.maps.DirectionsService();
    const results = await directionService.route({
      origin: fromref.current.value,
      destination: toref.current.value,
      travelMode: google.maps.TravelMode.DRIVING, ///driing moodla varanum direction duration and distance
    });
    setDirectionResponse(results);
    setdistance(results.routes[0].legs[0].distance.text);
    setduration(results.routes[0].legs[0].duration.text);
  };

  const Clear = () => {
    setDirectionResponse(null);
    setdistance("");
    setduration("");
    toref.current.value = "";
    fromref.current.value = "";
  };
  return (
    <div>
      <div className="w-screen h-screen  relative  flex justify-center">
        <GoogleMap
          center={{ lat: 9.667, lng: 80.15 }}
          zoom={14}
          mapContainerStyle={{ width: "100%", height: "100%" }}
         
        >
          <Marker position={{ lat: 9.667, lng: 80.15 }} />
          {/* a lot of marker we can write */}
          {directrionResponse && (
            <DirectionsRenderer directions={directrionResponse} />
          )}
          {/* if the direction resposne get response,the componment render and show in map the direction path */}
        </GoogleMap>
        <div className="w-fit h-fit shadow shadow-black absolute top-5 py-5 bg-white rounded-lg">
          <div className="flex items-center space-x-2 p-4">
            <Autocomplete>
              <input
                ref={fromref}
                type="text"
                className="border rounded ps-2 font-bold outline-0 "
                placeholder="From"
              />
            </Autocomplete>
            <Autocomplete>
              <input
                ref={toref}
                type="text"
                className="border rounded ps-2 font-medium outline-0"
                placeholder="To"
              />
            </Autocomplete>
            <button
              onClick={calculateRoute}
              className="border px-2 py-1 rounded-full bg-blue-700 hover:bg-blue-950 transition-all text-white font-bold cursor-pointer"
            >
              Calculate
            </button>
          </div>
          <div className="flex py-3 justify-between ps-5 pe-15 ">
            <div className="flex space-x-1 items-center">
              <p className="font-bold text-green-800">Total Distance :-</p>
              <div>
                <input
                  type="text"
                  className=" ps-1  w-25 rounded outline-0 font-semibold"
                  onChange={(e) => {
                    setdistance(e.target.value);
                  }}
                  value={distance}
                  disabled={true}
                />
              </div>
            </div>

            <div className="flex space-x-1 items-center">
              <p className="font-bold text-green-900">Total Duration :-</p>
              <div>
                <input
                  type="text"
                  className=" ps-1  w-35 rounded outline-0 font-semibold"
                  onChange={(e) => {
                    setduration(e.target.value);
                  }}
                  value={duration}
                  disabled={true}
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end pe-5 pt-2">
            <button
              onClick={Clear}
              className="border bg-red-500 cursor-pointer hover:bg-red-700 text-white px-2 py-1 rounded-md"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
