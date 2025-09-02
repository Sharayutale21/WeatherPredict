import {useState} from 'react'

import SearchBox from './SearchBox.jsx';
import InfoBox from './InfoBox.jsx';

export default function WeatherApp(){
	const [weatherInfo, setWeatherInfo] = useState({
  city: "Delhi",
  feelsLike: 30.26,
  humidity: 80,
  temp: 27.23,
  tempMin: 25.0,
  tempMax: 32.0,
  weather: "Moderate rain",
});
	let updateInfo = (newInfo) =>{
		setWeatherInfo(newInfo);
	}

	return(
		<div style={{textAlign: "center"}}>
			<h1>Weather App</h1>
			<SearchBox updateInfo={updateInfo}/>
			<InfoBox info={weatherInfo}/>
		</div>
	)
}