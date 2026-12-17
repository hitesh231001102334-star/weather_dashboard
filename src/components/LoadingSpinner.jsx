export function LoadingSpinner({ city }) {
    return (
        <div className="spinner-card" role="status" aria-live="polite">
            <div className="spinner-ring" />
            <p className="spinner-text">
                {city ? `Loading weather for ${city}...` : "Loading weather data..."}
            </p>
        </div>
    );
}
