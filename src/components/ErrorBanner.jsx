import { AlertIcon } from "./WeatherIcons";

export function ErrorBanner({ message, onRetry }) {
    return (
        <div className="error-banner" role="alert">
            <div className="error-content">
                <span className="error-icon">
                    <AlertIcon />
                </span>
                <p className="error-message">{message}</p>
            </div>
            {onRetry && (
                <button type="button" className="retry-button" onClick={onRetry}>
                    Retry
                </button>
            )}
        </div>
    );
}
