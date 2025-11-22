
export function WeatherToday({weather}) {
    if(!weather){ 
        return null;
    }
    const date = new Date().toISOString().split("T")[0];
    return (
        <div className="weather-today">
            <h1 className="city">{weather.name}</h1>
            <p className="date">{date}</p>
            <div className="temp-info">
                <p>Сейчас: {Math.round(weather.main.temp)} °C</p>
                <p>Ощущается как: {Math.round(weather.main.feels_like)} °C</p>
            </div>
            <p className="desc">{weather.weather[0].description}</p>
        </div>
    )
}