import { useState } from "react";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false)
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "7252f0ec35cb758930720a38287c4ed7";

  let getWeatherInfo = async () => {
    try{
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();
    console.log(jsonResponse); 
	  let result = {
		city: jsonResponse.name,
		feelsLike: jsonResponse.main.feels_like,
		temp: jsonResponse.main.temp,
		tempMin: jsonResponse.main.temp_min,
		tempMax: jsonResponse.main.temp_max,
		humidity: jsonResponse.main.humidity,
		weather: jsonResponse.weather[0].description,

	}
	console.log(result);
	return result;

  }catch(err){
    throw err;
  }
    }
    

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try{
        evt.preventDefault();
          console.log("City:", city);
        setCity("");
          let newInfo = await getWeatherInfo();
          updateInfo(newInfo);
    }catch(err){
        setError(true);
    }
  
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="standard"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{color: "red"}}>no such place exist</p>}
      </form>
    </div>
  );
}
