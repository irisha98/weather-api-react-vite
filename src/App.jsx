import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'
import { SearchForm } from './components/SearchForm'
import { WeatherToday } from './components/WeatherToday';
import ForecastCards from './components/ForecastCards';

const API_KEY = "6e83b44ac9f0f89dbdc7e9cb04baf72b"; 

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleSearch = async (city) => {
    setLoading(true);
    try {
      const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&lang=ru`);
      setWeather(res.data);
      setError(null);

      const forecastRes = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}&lang=ru`);
      const daily = [];
      for (let i = 8; i < forecastRes.data.list.length; i += 8) {
        daily.push(forecastRes.data.list[i]);
      }
      setForecast(daily.slice(0, 4));
    } catch (err) {
      setError("ошибка запроса");
    } finally {
      setLoading(false);
    }
  };
   
  useEffect(() => {
    handleSearch('Москва');
  }, []);

  return (
    <div className='container'>
      <SearchForm onSearch={handleSearch} />
      {loading && <p>Загружаем погоду...</p>}
      {error && <p>{error}</p>}
      {weather && <WeatherToday weather={weather}/>}
      {forecast.length > 0 && <ForecastCards forecast={forecast}/>}
   </div> 
  )
}
export default App
