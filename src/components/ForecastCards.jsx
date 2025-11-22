function ForecastCards({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  return (
    <div className="forecast-wrapper">
      {forecast.map((day, index) => (
        <div key={index} className="forecast-card">
          <p className="forecast-date">{day.dt_txt.split(" ")[0]}</p>            
          <p className="forecast-temp">{Math.round(day.main.temp)} °C</p>         
        </div>
      ))}
    </div>
  );
}

export default ForecastCards;
