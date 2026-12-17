import {
    HumidityIcon,
    SunriseIcon,
    SunsetIcon,
    WindIcon
} from "./WeatherIcons";
import {
    capitalizeText,
    formatCityDateTime,
    formatSunTime,
    formatTemperature,
    formatWindSpeed
} from "../utils/weatherFormatters";

export function WeatherCard({ weather, unit }) {
    const condition = weather.weather && weather.weather[0];
    const iconCode = condition ? condition.icon : "01d";
    const description = condition ? capitalizeText(condition.description) : "Clear";
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return (
        <section className="weather-card" aria-label="Current weather">
            <div className="weather-top">
                <div>
                    <h2 className="location-name">
                        {weather.name}, {weather.sys.country}
                    </h2>
                    <p className="location-time">
                        {formatCityDateTime(weather.dt, weather.timezone)}
                    </p>
                </div>
                <span className="weather-condition-badge">{description}</span>
            </div>

            <div className="weather-hero">
                <div className="temp-block">
                    <div className="temp-value">
                        {formatTemperature(weather.main.temp, unit)}
                    </div>
                    <div className="temp-details">
                        <span>
                            Feels like {formatTemperature(weather.main.feels_like, unit)}
                        </span>
                        <span>
                            High {formatTemperature(weather.main.temp_max, unit)} / Low{" "}
                            {formatTemperature(weather.main.temp_min, unit)}
                        </span>
                    </div>
                </div>
                <div className="weather-icon-wrap">
                    <img
                        className="weather-icon-img"
                        src={iconUrl}
                        alt={description}
                    />
                </div>
            </div>

            <div className="metrics-grid">
                <div className="metric-item">
                    <div className="metric-icon">
                        <HumidityIcon />
                    </div>
                    <div>
                        <p className="metric-label">Humidity</p>
                        <p className="metric-value">{weather.main.humidity}%</p>
                    </div>
                </div>

                <div className="metric-item">
                    <div className="metric-icon">
                        <WindIcon />
                    </div>
                    <div>
                        <p className="metric-label">Wind Speed</p>
                        <p className="metric-value">
                            {formatWindSpeed(weather.wind.speed, unit)}
                        </p>
                    </div>
                </div>

                <div className="metric-item">
                    <div className="metric-icon">
                        <SunriseIcon />
                    </div>
                    <div>
                        <p className="metric-label">Sunrise</p>
                        <p className="metric-value">
                            {formatSunTime(weather.sys.sunrise, weather.timezone)}
                        </p>
                    </div>
                </div>

                <div className="metric-item">
                    <div className="metric-icon">
                        <SunsetIcon />
                    </div>
                    <div>
                        <p className="metric-label">Sunset</p>
                        <p className="metric-value">
                            {formatSunTime(weather.sys.sunset, weather.timezone)}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
