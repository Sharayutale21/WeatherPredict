import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({ info }) {
  const init_url =
    "https://images.unsplash.com/photo-1673191898695-8252d409d82c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0";

  // destructuring with fallback values
  const {
    city = "N/A",
    feelsLike = "N/A",
    humidity = "N/A",
    temp = "N/A",
    tempMin = "N/A",
    tempMax = "N/A",
    weather = "N/A"
  } = info || {};

  return (
    <div className="info-box">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia sx={{ height: 140 }} image={init_url} title="Weather" />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component="span"
            >
              <div>Temperature: {temp}&deg;C</div>
              <div>Humidity: {humidity}%</div>
              <p>Min Temp: {tempMin}&deg;C</p>
              <p>Max Temp: {tempMax}&deg;C</p>
              <p>
                Weather: {weather}, feels like {feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
