export function formatTemperature(value, unit) {
    const rounded = Math.round(value);
    const symbol = unit === "metric" ? "°C" : "°F";
    return `${rounded}${symbol}`;
}

export function formatWindSpeed(speed, unit) {
    if (unit === "metric") {
        const kmh = (speed * 3.6).toFixed(1);
        return `${kmh} km/h`;
    }
    return `${speed.toFixed(1)} mph`;
}

export function formatSunTime(unixSeconds, timezoneOffsetSeconds) {
    const localTimestamp = (unixSeconds + timezoneOffsetSeconds) * 1000;
    const date = new Date(localTimestamp);
    return date.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

export function formatCityDateTime(unixSeconds, timezoneOffsetSeconds) {
    const localTimestamp = (unixSeconds + timezoneOffsetSeconds) * 1000;
    const date = new Date(localTimestamp);
    return date.toLocaleString("en-US", {
        timeZone: "UTC",
        weekday: "long",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

export function capitalizeText(text) {
    if (!text) {
        return "";
    }
    return text
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
