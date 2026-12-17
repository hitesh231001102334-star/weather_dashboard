import { useEffect, useState } from "react";
import "./App.css";
import { ErrorBanner } from "./components/ErrorBanner";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { WeatherCard } from "./components/WeatherCard";
import { SearchIcon } from "./components/WeatherIcons";

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const PRESET_CITIES = ["London", "Mumbai", "Tokyo", "New York", "Kolkata"];

function getHttpErrorMessage(status, apiMessage) {
    if (status === 401) {
        return "Invalid OpenWeatherMap API key. Please check VITE_OPENWEATHER_API_KEY in your .env file.";
    }
    if (status === 404) {
        return "City not found. Please check the spelling and try again.";
    }
    if (status === 429) {
        return "Too many requests. Please wait a moment and try again.";
    }
    if (apiMessage) {
        return `Request failed: ${apiMessage}`;
    }
    return `Unable to fetch weather data (HTTP ${status}).`;
}

export default function App() {
    const [searchInput, setSearchInput] = useState("London");
    const [cityQuery, setCityQuery] = useState("London");
    const [unit, setUnit] = useState("metric");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [retryable, setRetryable] = useState(false);
    const [refreshCount, setRefreshCount] = useState(0);

    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    const hasApiKey = Boolean(apiKey && apiKey !== "your_openweathermap_api_key_here");

    useEffect(() => {
        if (!cityQuery || !hasApiKey) {
            return;
        }

        const controller = new AbortController();

        async function fetchWeather() {
            setLoading(true);
            setError("");
            setRetryable(false);

            try {
                const url = `${API_BASE_URL}?q=${encodeURIComponent(cityQuery)}&units=${unit}&appid=${encodeURIComponent(apiKey)}`;
                const response = await fetch(url, { signal: controller.signal });

                let data = null;
                try {
                    data = await response.json();
                } catch {
                    data = null;
                }

                if (!response.ok) {
                    const message = getHttpErrorMessage(
                        response.status,
                        data && data.message ? data.message : ""
                    );
                    throw new Error(message);
                }

                if (!data || !data.main || !data.sys || !data.wind || !Array.isArray(data.weather)) {
                    throw new Error("Received incomplete weather data from the server.");
                }

                setWeather(data);
            } catch (err) {
                if (err.name === "AbortError") {
                    return;
                }

                setWeather(null);

                if (err instanceof TypeError) {
                    setRetryable(true);
                    setError("Network error. Please check your internet connection and try again.");
                } else {
                    setRetryable(true);
                    setError(err.message || "Something went wrong while fetching weather data.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchWeather();

        return () => {
            controller.abort();
        };
    }, [cityQuery, unit, apiKey, hasApiKey, refreshCount]);

    const activeError = !hasApiKey
        ? "OpenWeatherMap API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file."
        : error;

    function handleSearchSubmit(event) {
        event.preventDefault();
        const trimmed = searchInput.trim();

        if (!trimmed) {
            setRetryable(false);
            setError("Please enter a city name to search.");
            return;
        }

        setError("");
        setCityQuery(trimmed);
        setRefreshCount((count) => count + 1);
    }

    function handlePresetClick(cityName) {
        setSearchInput(cityName);
        setError("");
        setCityQuery(cityName);
        setRefreshCount((count) => count + 1);
    }

    function handleRetry() {
        setRefreshCount((count) => count + 1);
    }

    return (
        <main className="dashboard-page">
            <div className="dashboard-container">
                <header className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Weather Dashboard</h1>
                        <p className="dashboard-subtitle">
                            Current conditions powered by OpenWeatherMap
                        </p>
                    </div>

                    <div className="unit-switch" role="group" aria-label="Temperature unit">
                        <button
                            type="button"
                            className={`unit-button ${unit === "metric" ? "active" : ""}`}
                            onClick={() => setUnit("metric")}
                        >
                            °C
                        </button>
                        <button
                            type="button"
                            className={`unit-button ${unit === "imperial" ? "active" : ""}`}
                            onClick={() => setUnit("imperial")}
                        >
                            °F
                        </button>
                    </div>
                </header>

                <section className="search-panel" aria-label="Search city weather">
                    <form className="search-form" onSubmit={handleSearchSubmit}>
                        <div className="search-input-wrap">
                            <span className="search-input-icon">
                                <SearchIcon />
                            </span>
                            <input
                                type="text"
                                className="search-input"
                                value={searchInput}
                                onChange={(event) => setSearchInput(event.target.value)}
                                placeholder="Search by city (e.g. London, Mumbai, Tokyo)"
                                aria-label="City name"
                            />
                        </div>
                        <button
                            type="submit"
                            className="search-button"
                            disabled={loading}
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </form>

                    <div className="quick-cities">
                        <span className="quick-cities-label">Quick select:</span>
                        {PRESET_CITIES.map((city) => (
                            <button
                                key={city}
                                type="button"
                                className={`city-chip ${cityQuery.toLowerCase() === city.toLowerCase() ? "active" : ""}`}
                                onClick={() => handlePresetClick(city)}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </section>

                {activeError && (
                    <ErrorBanner
                        message={activeError}
                        onRetry={hasApiKey && retryable ? handleRetry : null}
                    />
                )}

                {loading && <LoadingSpinner city={cityQuery} />}

                {!loading && hasApiKey && weather && (
                    <WeatherCard weather={weather} unit={unit} />
                )}

                {!loading && !weather && !activeError && (
                    <div className="empty-card">
                        Enter a city name above to view current weather details.
                    </div>
                )}
            </div>
        </main>
    );
}
