import { useState } from 'react';
export function SearchForm({onSearch}) {
    const [city, setCity] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(city)
        console.log("Searching weather for:", city);
    }

    return(
        <form className="search-form" onSubmit={handleSubmit}>
            <input className="search-input"
            type="text"
            placeholder="Ведите город"
            value={city}
            onChange={(e) => setCity(e.target.value)} /> 
            <button className="search-btn" type="submit">Поиск</button>
        </form>
    )
}