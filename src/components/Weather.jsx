import {useSelector} from "react-redux";

const Weather = () => {
    const weather = useSelector(state => state.weather);
    const message = useSelector(state => state.message);

    if (message) {
        return (
            <div className={'error'}>{message}</div>
        )
    }
    return (
        <div className={'infoWeather'}>
            <p>Location: {weather.country}, {weather.city}</p>
            <p>Temp: {weather.temp}</p>
            <p>Pressure: {weather.pressure}</p>
            <p>Sunset: {weather.sunset?.toLocaleTimeString()}</p>
        </div>
    )
}

export default Weather;