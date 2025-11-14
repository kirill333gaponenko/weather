import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {useState} from "react";
import {base_url,api_key} from "../utils/constants.js";


const Data = () => {

    const [weatherInfo, setWeatherInfo] = useState({})
    const [message, setMessage] = useState("Enter city name")

    const getWeather = city  => {
        fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
            .then(res => res.json())
            .then(data => {
                setWeatherInfo({
                    country: data.sys.country,
                    city: data.main.name,
                    temp: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: new Date(data.sys.sunset * 1000)
                });
                setMessage('')
            })
            .catch(err =>{
                console.log(err)
                setMessage("Enter correct city name")
                setWeatherInfo("")
            })
    }
    return (
        <div>
            <Form getWeather={getWeather} />
            <Weather message={message} weather={weatherInfo}/>
        </div>
    )
}

export default Data;