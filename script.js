/**
 * Skyline Weather Engine
 * High-Speed, Keyless Weather Dashboard with Dynamic Mesh Transitions & Atmospheric Particles
 * Powered by Open-Meteo and OpenStreetMap Nominatim API (100% Free & Resilient)
 */

// Weather Code mapping to icons and dynamic background styles
const weatherMapping = {
    0: { text: "Clear Sky", icon: "ri-sun-fill", class: "clear-sky", colorBlob1: "#f59e0b", colorBlob2: "#ea580c", colorBlob3: "#0284c7" },
    1: { text: "Mainly Clear", icon: "ri-sun-cloudy-fill", class: "mainly-clear", colorBlob1: "#38bdf8", colorBlob2: "#f59e0b", colorBlob3: "#1e3a8a" },
    2: { text: "Partly Cloudy", icon: "ri-cloudy-fill", class: "partly-cloudy", colorBlob1: "#60a5fa", colorBlob2: "#312e81", colorBlob3: "#1e1b4b" },
    3: { text: "Overcast", icon: "ri-cloudy-2-fill", class: "overcast", colorBlob1: "#94a3b8", colorBlob2: "#475569", colorBlob3: "#1e293b" },
    45: { text: "Foggy", icon: "ri-mist-fill", class: "foggy", colorBlob1: "#64748b", colorBlob2: "#334155", colorBlob3: "#0f172a" },
    48: { text: "Depositing Rime Fog", icon: "ri-mist-fill", class: "foggy", colorBlob1: "#64748b", colorBlob2: "#334155", colorBlob3: "#0f172a" },
    51: { text: "Light Drizzle", icon: "ri-drizzle-fill", class: "drizzle", colorBlob1: "#0ea5e9", colorBlob2: "#0f766e", colorBlob3: "#0f172a" },
    53: { text: "Moderate Drizzle", icon: "ri-drizzle-fill", class: "drizzle", colorBlob1: "#0ea5e9", colorBlob2: "#0f766e", colorBlob3: "#0f172a" },
    55: { text: "Dense Drizzle", icon: "ri-drizzle-fill", class: "drizzle", colorBlob1: "#0f766e", colorBlob2: "#115e59", colorBlob3: "#022c22" },
    56: { text: "Light Freezing Drizzle", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#cbd5e1", colorBlob2: "#0f172a", colorBlob3: "#334155" },
    57: { text: "Dense Freezing Drizzle", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#cbd5e1", colorBlob2: "#0f172a", colorBlob3: "#334155" },
    61: { text: "Light Rain", icon: "ri-showers-fill", class: "rain", colorBlob1: "#2563eb", colorBlob2: "#1d426d", colorBlob3: "#0f172a" },
    63: { text: "Moderate Rain", icon: "ri-showers-fill", class: "rain", colorBlob1: "#1d426d", colorBlob2: "#3a7bd5", colorBlob3: "#0f172a" },
    65: { text: "Heavy Rain", icon: "ri-rainy-fill", class: "heavy-rain", colorBlob1: "#1e3a8a", colorBlob2: "#0f172a", colorBlob3: "#090d16" },
    66: { text: "Light Freezing Rain", icon: "ri-rainy-fill", class: "heavy-rain", colorBlob1: "#1e3a8a", colorBlob2: "#0f172a", colorBlob3: "#090d16" },
    67: { text: "Heavy Freezing Rain", icon: "ri-rainy-fill", class: "heavy-rain", colorBlob1: "#1e3a8a", colorBlob2: "#0f172a", colorBlob3: "#090d16" },
    71: { text: "Light Snow", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#e2e8f0", colorBlob2: "#475569", colorBlob3: "#0f172a" },
    73: { text: "Moderate Snow", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#e2e8f0", colorBlob2: "#475569", colorBlob3: "#0f172a" },
    75: { text: "Heavy Snow", icon: "ri-snowy-fill", class: "heavy-snow", colorBlob1: "#ffffff", colorBlob2: "#64748b", colorBlob3: "#1e293b" },
    77: { text: "Snow Grains", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#e2e8f0", colorBlob2: "#475569", colorBlob3: "#0f172a" },
    80: { text: "Light Rain Showers", icon: "ri-showers-fill", class: "rain", colorBlob1: "#2563eb", colorBlob2: "#1d426d", colorBlob3: "#0f172a" },
    81: { text: "Moderate Rain Showers", icon: "ri-showers-fill", class: "rain", colorBlob1: "#1d426d", colorBlob2: "#3a7bd5", colorBlob3: "#0f172a" },
    82: { text: "Violent Rain Showers", icon: "ri-rainy-fill", class: "heavy-rain", colorBlob1: "#1e3a8a", colorBlob2: "#0f172a", colorBlob3: "#090d16" },
    85: { text: "Light Snow Showers", icon: "ri-snowy-fill", class: "snow", colorBlob1: "#e2e8f0", colorBlob2: "#475569", colorBlob3: "#0f172a" },
    86: { text: "Heavy Snow Showers", icon: "ri-snowy-fill", class: "heavy-snow", colorBlob1: "#ffffff", colorBlob2: "#64748b", colorBlob3: "#1e293b" },
    95: { text: "Thunderstorm", icon: "ri-thunderstorm-fill", class: "thunderstorm", colorBlob1: "#3b0764", colorBlob2: "#090514", colorBlob3: "#5b21b6" },
    96: { text: "Thunderstorm & Hail", icon: "ri-thunderstorm-fill", class: "thunderstorm", colorBlob1: "#3b0764", colorBlob2: "#090514", colorBlob3: "#5b21b6" },
    99: { text: "Severe Thunderstorm", icon: "ri-thunderstorm-fill", class: "thunderstorm", colorBlob1: "#4c0519", colorBlob2: "#090514", colorBlob3: "#1e1b4b" }
};

// Global App States
let isCelsius = true;
let activeWeatherData = null;
let activeLocationName = "Khanna, Punjab, India";
let pinnedCities = [];

// DOM Elements
const cityNameEl = document.getElementById('cityName');
const localTimeEl = document.getElementById('localTime');
const mainTempEl = document.getElementById('mainTemp');
const tempMaxEl = document.getElementById('tempMax');
const tempMinEl = document.getElementById('tempMin');
const weatherBigIconEl = document.getElementById('weatherBigIcon');
const conditionDescEl = document.getElementById('conditionDesc');
const weatherAlertEl = document.getElementById('weatherAlert');
const alertMessageEl = document.getElementById('alertMessage');

const hourlyScrollEl = document.getElementById('hourlyScroll');

const feelsLikeValEl = document.getElementById('feelsLikeVal');
const feelsLikeDescEl = document.getElementById('feelsLikeDesc');
const humidityValEl = document.getElementById('humidityVal');
const humidityProgressEl = document.getElementById('humidityProgress');
const humidityDescEl = document.getElementById('humidityDesc');
const windValEl = document.getElementById('windVal');
const windDirEl = document.getElementById('windDir');
const windGustValEl = document.getElementById('windGustVal');
const uvValEl = document.getElementById('uvVal');
const uvDotEl = document.getElementById('uvDot');
const uvDescEl = document.getElementById('uvDesc');
const sunriseValEl = document.getElementById('sunriseVal');
const sunsetValEl = document.getElementById('sunsetVal');
const aqiValEl = document.getElementById('aqiVal');
const aqiDotEl = document.getElementById('aqiDot');
const aqiDescEl = document.getElementById('aqiDesc');

const weeklyForecastListEl = document.getElementById('weeklyForecastList');

const citySearchInput = document.getElementById('citySearchInput');
const suggestionsBox = document.getElementById('suggestionsBox');
const searchLoader = document.getElementById('searchLoader');
const pinLocationBtn = document.getElementById('pinLocation');
const unitToggleBtn = document.getElementById('unitToggle');
const locateMeBtn = document.getElementById('locateMeBtn');

/**
 * Weather Icon Translation Helper
 * Replaces Day icons with elegant crescent Moon icons when isDay is false
 */
function getWeatherIcon(code, isDay) {
    const mapping = weatherMapping[code] || { icon: "ri-question-line" };
    let icon = mapping.icon;
    if (!isDay) {
        if (icon === "ri-sun-fill") icon = "ri-moon-clear-fill";
        else if (icon === "ri-sun-cloudy-fill") icon = "ri-moon-cloudy-fill";
    }
    return icon;
}

/**
 * Temperature conversion and formatting
 */
function formatTemp(celsius) {
    if (isCelsius) {
        return `${Math.round(celsius)}°`;
    } else {
        const fahrenheit = (celsius * 9 / 5) + 32;
        return `${Math.round(fahrenheit)}°`;
    }
}

/**
 * Atmospheric Weather Effects Engine (Rain, Snow, Lightning)
 */
function updateAtmosphericEffects(conditionClass, isDay) {
    const overlay = document.getElementById('particleOverlay');
    overlay.innerHTML = ''; // clear previous elements
    document.body.className = ''; // remove lightning flash classes
    
    // 1. Particle creation for precipitation
    if (conditionClass === 'rain' || conditionClass === 'heavy-rain' || conditionClass === 'drizzle') {
        const count = conditionClass === 'heavy-rain' ? 80 : 35;
        for (let i = 0; i < count; i++) {
            const drop = document.createElement('div');
            drop.className = 'rain-drop';
            drop.style.left = `${Math.random() * 100}%`;
            drop.style.animationDelay = `${Math.random() * 2}s`;
            drop.style.animationDuration = `${0.5 + Math.random() * 0.4}s`;
            overlay.appendChild(drop);
        }
    } else if (conditionClass === 'snow' || conditionClass === 'heavy-snow') {
        const count = conditionClass === 'heavy-snow' ? 50 : 25;
        for (let i = 0; i < count; i++) {
            const flake = document.createElement('div');
            flake.className = 'snow-flake';
            flake.style.left = `${Math.random() * 100}%`;
            flake.style.width = `${3 + Math.random() * 4}px`;
            flake.style.height = flake.style.width;
            flake.style.animationDelay = `${Math.random() * 4}s`;
            flake.style.animationDuration = `${3 + Math.random() * 3}s`;
            overlay.appendChild(flake);
        }
    } else if (conditionClass === 'thunderstorm') {
        // Apply body flashing animations for storm experience
        document.body.classList.add('lightning-flash');
    }
    
    // 2. Mesh color shifting blobs updates
    const mapping = Object.values(weatherMapping).find(m => m.class === conditionClass) || weatherMapping[0];
    
    // Get colors or apply dark modifications if night
    let c1 = mapping.colorBlob1;
    let c2 = mapping.colorBlob2;
    let c3 = mapping.colorBlob3;
    
    if (!isDay) {
        c1 = '#1e1b4b'; // Deep violet
        c2 = '#090514'; // Dark night abyss
        c3 = '#311042'; // Dark plum
    }
    
    document.querySelector('.blob-1').style.background = `radial-gradient(circle, ${c1} 0%, transparent 70%)`;
    document.querySelector('.blob-2').style.background = `radial-gradient(circle, ${c2} 0%, transparent 75%)`;
    document.querySelector('.blob-3').style.background = `radial-gradient(circle, ${c3} 0%, transparent 70%)`;
}

/**
 * Parallel Promises Engine: Fetch weather forecast + AQI values
 */
async function fetchWeatherData(lat, lon, formattedName) {
    try {
        console.log(`Loading weather coordinates: Lat ${lat}, Lon ${lon} (${formattedName})`);
        activeLocationName = formattedName;
        
        // Trigger both endpoints parallelly
        const [weatherRes, aqiRes] = await Promise.all([
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,wind_gusts_10m_max&timezone=auto`),
            fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10&timezone=auto`)
        ]);
        
        if (!weatherRes.ok || !aqiRes.ok) throw new Error("Weather request failed.");
        
        const weatherData = await weatherRes.json();
        const aqiData = await aqiRes.json();
        
        // Cache data globally
        activeWeatherData = {
            ...weatherData,
            aqi: aqiData.current
        };
        
        renderWeatherUI();
        updatePinnedList(); // Update highlights on pinned cards
        
    } catch (error) {
        console.error("Fetch weather error", error);
        cityNameEl.textContent = "Error Loading Weather";
        conditionDescEl.textContent = "Please check your network and try again.";
    }
}

/**
 * Main UI Renders (Triggered on fetch and unit conversions)
 */
function renderWeatherUI() {
    if (!activeWeatherData) return;
    
    const { current, daily, hourly, timezone, aqi } = activeWeatherData;
    const isDay = current.is_day;
    const code = current.weather_code;
    const mapping = weatherMapping[code] || { text: "Unknown", class: "clear-sky" };
    
    // 1. Text metadata
    cityNameEl.textContent = activeLocationName;
    
    // Get formatted local time based on location timezone
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        weekday: 'long',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    localTimeEl.textContent = formatter.format(now);
    
    // 2. Temperature Display
    mainTempEl.textContent = formatTemp(current.temperature_2m);
    tempMaxEl.innerHTML = `<i class="ri-arrow-up-line"></i> ${formatTemp(daily.temperature_2m_max[0])}`;
    tempMinEl.innerHTML = `<i class="ri-arrow-down-line"></i> ${formatTemp(daily.temperature_2m_min[0])}`;
    
    // 3. Condition Icon + description
    weatherBigIconEl.className = `${getWeatherIcon(code, isDay)} condition-huge-icon`;
    conditionDescEl.textContent = mapping.text;
    
    // 4. Background and particle setups
    updateAtmosphericEffects(mapping.class, isDay);
    
    // 5. Intelligent Advisory Alert Banner
    renderIntelligentAlerts(current, daily, aqi);
    
    // 6. Hourly Horizontal Scroll (Next 24 Hours)
    renderHourlyScroll(hourly, timezone);
    
    // 7. Advanced Widgets calculations
    feelsLikeValEl.textContent = formatTemp(current.apparent_temperature);
    feelsLikeDescEl.textContent = current.apparent_temperature > current.temperature_2m ? "Humid, feels warmer" : "Feels close to actual temp";
    
    humidityValEl.textContent = `${current.relative_humidity_2m}%`;
    humidityProgressEl.style.width = `${current.relative_humidity_2m}%`;
    if (current.relative_humidity_2m < 40) humidityDescEl.textContent = "Dry air levels";
    else if (current.relative_humidity_2m <= 65) humidityDescEl.textContent = "Comfortable humidity";
    else humidityDescEl.textContent = "High humidity - damp air";
    
    windValEl.innerHTML = `${Math.round(current.wind_speed_10m)} <span class="unit">km/h</span>`;
    windGustValEl.textContent = `Gusts: ${Math.round(daily.wind_gusts_10m_max[0])} km/h`;
    
    // Wind direction card mapping
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const dirIndex = Math.round(current.wind_direction_10m / 45) % 8;
    windDirEl.innerHTML = `<i class="ri-compass-line"></i> ${directions[dirIndex]} (${current.wind_direction_10m}°)`;
    
    // UV index card mapping
    const uvMax = daily.uv_index_max[0];
    uvValEl.textContent = uvMax.toFixed(1);
    const uvPercent = Math.min((uvMax / 11) * 100, 100);
    uvDotEl.style.left = `${uvPercent}%`;
    if (uvMax <= 2) uvDescEl.textContent = "Low risk. Safe.";
    else if (uvMax <= 5) uvDescEl.textContent = "Moderate risk. Sun protection advised.";
    else if (uvMax <= 7) uvDescEl.textContent = "High risk. Wear sunglasses & hats.";
    else uvDescEl.textContent = "Extreme risk. Avoid direct exposure.";
    
    // Sunrise / sunset widget mapping
    const formatTimeStr = (isoStr) => {
        const timeObj = new Date(isoStr);
        return timeObj.toLocaleTimeString('en-US', { timeZone: timezone, hour: 'numeric', minute: '2-digit', hour12: true });
    };
    sunriseValEl.textContent = formatTimeStr(daily.sunrise[0]);
    sunsetValEl.textContent = formatTimeStr(daily.sunset[0]);
    
    // US Air Quality index widget mapping
    const aqiVal = aqi.us_aqi;
    aqiValEl.textContent = Math.round(aqiVal);
    const aqiPercent = Math.min((aqiVal / 300) * 100, 100);
    aqiDotEl.style.left = `${aqiPercent}%`;
    
    if (aqiVal <= 50) {
        aqiDescEl.textContent = "AQI: Good. Air is fresh.";
        document.getElementById('aqiVal').style.color = '#34c759';
    } else if (aqiVal <= 100) {
        aqiDescEl.textContent = "AQI: Moderate quality.";
        document.getElementById('aqiVal').style.color = '#ffcc00';
    } else if (aqiVal <= 150) {
        aqiDescEl.textContent = "AQI: Sensitive groups risk.";
        document.getElementById('aqiVal').style.color = '#ff9500';
    } else {
        aqiDescEl.textContent = "AQI: Unhealthy alert!";
        document.getElementById('aqiVal').style.color = '#ff3b30';
    }
    
    // 8. Weekly Forecast Rows (Apple Style temp range tracks)
    renderWeeklyForecast(daily);
}

/**
 * Advisory Weather Alert Engine
 */
function renderIntelligentAlerts(current, daily, aqi) {
    let alertMsg = "";
    
    if (current.temperature_2m >= 40) {
        alertMsg = "Extreme Heat Warning - Hydrate regularly.";
    } else if (current.temperature_2m <= 2) {
        alertMsg = "Freeze Watch - Slippery paths potential.";
    } else if (daily.wind_gusts_10m_max[0] >= 50) {
        alertMsg = "Gale Warning - High wind gusts detected.";
    } else if (daily.uv_index_max[0] >= 8.5) {
        alertMsg = "UV Alert - High radiation risk. Wear SPF.";
    } else if (aqi.us_aqi >= 150) {
        alertMsg = "AQI Alert - Heavy air contamination.";
    }
    
    if (alertMsg) {
        weatherAlertEl.style.display = 'flex';
        alertMessageEl.textContent = alertMsg;
    } else {
        weatherAlertEl.style.display = 'none';
    }
}

/**
 * Render 24-hour horizontal forecast cards
 */
function renderHourlyScroll(hourly, timezone) {
    hourlyScrollEl.innerHTML = '';
    
    // Find closest index matching the current hour string
    const nowHourISO = new Date().toISOString().substring(0, 13) + ":00";
    let startIndex = hourly.time.findIndex(t => t.startsWith(nowHourISO));
    if (startIndex === -1) startIndex = 0;
    
    // Render 24 items
    for (let i = startIndex; i < startIndex + 24; i++) {
        if (i >= hourly.time.length) break;
        
        const timeObj = new Date(hourly.time[i]);
        
        // Format time string
        let timeLabel = timeObj.toLocaleTimeString('en-US', { timeZone: timezone, hour: 'numeric', hour12: true });
        if (i === startIndex) timeLabel = "Now";
        
        const isDay = hourly.is_day[i];
        const code = hourly.weather_code[i];
        const temp = hourly.temperature_2m[i];
        
        const item = document.createElement('div');
        item.className = 'hourly-item';
        item.innerHTML = `
            <span class="hourly-time">${timeLabel}</span>
            <i class="${getWeatherIcon(code, isDay)} hourly-icon"></i>
            <span class="hourly-temp">${formatTemp(temp)}</span>
        `;
        hourlyScrollEl.appendChild(item);
    }
}

/**
 * Render Apple Style weekly forecast range bars
 */
function renderWeeklyForecast(daily) {
    weeklyForecastListEl.innerHTML = '';
    
    // Gather lowest and highest weekly values for scale references
    const allMin = daily.temperature_2m_min;
    const allMax = daily.temperature_2m_max;
    const absoluteMin = Math.min(...allMin);
    const absoluteMax = Math.max(...allMax);
    const totalRange = absoluteMax - absoluteMin;
    
    // Loop 7 days
    for (let i = 0; i < 7; i++) {
        const dateObj = new Date(daily.time[i]);
        
        // Day name label
        let dayLabel = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
        if (i === 0) dayLabel = "Today";
        
        const code = daily.weather_code[i];
        const minTemp = allMin[i];
        const maxTemp = allMax[i];
        
        // Calculate offsets percentages for visual bar span
        const leftPercent = totalRange === 0 ? 0 : ((minTemp - absoluteMin) / totalRange) * 100;
        const widthPercent = totalRange === 0 ? 100 : ((maxTemp - minTemp) / totalRange) * 100;
        
        const row = document.createElement('div');
        row.className = 'weekly-item';
        row.innerHTML = `
            <span class="weekly-day">${dayLabel}</span>
            <i class="${getWeatherIcon(code, 1)} weekly-w-icon"></i>
            <span class="weekly-low">${formatTemp(minTemp)}</span>
            <div class="weekly-range-bar-container">
                <div class="weekly-range-bar-fill" style="left: ${leftPercent}%; width: ${widthPercent}%;"></div>
            </div>
            <span class="weekly-high">${formatTemp(maxTemp)}</span>
        `;
        weeklyForecastListEl.appendChild(row);
    }
}

/**
 * Pin current city bookmark storage
 */
function pinCurrentCity() {
    if (!activeWeatherData) return;
    
    const parts = activeLocationName.split(', ');
    const name = parts[0];
    const country = parts[parts.length - 1] || "";
    const region = parts.length > 2 ? parts[1] : "";
    
    const lat = activeWeatherData.latitude;
    const lon = activeWeatherData.longitude;
    
    // Check duplication
    const isAlreadyPinned = pinnedCities.some(c => Math.abs(c.lat - lat) < 0.01 && Math.abs(c.lon - lon) < 0.01);
    
    if (!isAlreadyPinned) {
        pinnedCities.push({ name, lat, lon, region, country });
        localStorage.setItem('pinnedCities', JSON.stringify(pinnedCities));
        updatePinnedList();
        
        // Toggle active visual states on button bookmark icon
        pinLocationBtn.innerHTML = '<i class="ri-bookmark-3-fill"></i>';
    } else {
        // Toggle unpinned
        const removeIndex = pinnedCities.findIndex(c => Math.abs(c.lat - lat) < 0.01 && Math.abs(c.lon - lon) < 0.01);
        if (removeIndex > -1) removePinnedCity(removeIndex);
    }
}

/**
 * Remove pinned card
 */
function removePinnedCity(index) {
    pinnedCities.splice(index, 1);
    localStorage.setItem('pinnedCities', JSON.stringify(pinnedCities));
    updatePinnedList();
    
    // Reset Bookmark button if current city was unpinned
    if (activeWeatherData) {
        const lat = activeWeatherData.latitude;
        const lon = activeWeatherData.longitude;
        const isStillPinned = pinnedCities.some(c => Math.abs(c.lat - lat) < 0.01 && Math.abs(c.lon - lon) < 0.01);
        if (!isStillPinned) pinLocationBtn.innerHTML = '<i class="ri-bookmark-3-line"></i>';
    }
}

/**
 * Parallel updates on pinned locations with actual temps
 */
async function updatePinnedList() {
    const list = document.getElementById('pinnedList');
    
    if (pinnedCities.length === 0) {
        list.innerHTML = `
            <div class="pinned-empty">
                <i class="ri-map-pin-user-line empty-icon"></i>
                <p>No pinned locations yet.</p>
                <span>Search and click pin to add your hometown.</span>
            </div>
        `;
        return;
    }
    
    list.innerHTML = '';
    
    // Fetch live temps parallelly
    const populated = await Promise.all(
        pinnedCities.map(async (city) => {
            try {
                const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code,is_day&timezone=auto`);
                const data = await res.json();
                return {
                    ...city,
                    temp: data.current.temperature_2m,
                    code: data.current.weather_code,
                    isDay: data.current.is_day
                };
            } catch (e) {
                console.error("Pinned card load failure", city.name, e);
                return { ...city, temp: "--", code: 0, isDay: 1 };
            }
        })
    );
    
    populated.forEach((city, index) => {
        const card = document.createElement('div');
        
        // Identify active status mapping
        const isActive = activeWeatherData && 
            Math.abs(activeWeatherData.latitude - city.lat) < 0.01 && 
            Math.abs(activeWeatherData.longitude - city.lon) < 0.01;
            
        card.className = `pinned-card ${isActive ? 'active-pinned' : ''}`;
        
        const iconClass = getWeatherIcon(city.code, city.isDay);
        
        card.innerHTML = `
            <div class="pinned-card-left">
                <span class="pinned-name">${city.name}</span>
                <span class="pinned-region">${city.region ? city.region + ', ' : ''}${city.country}</span>
            </div>
            <div class="pinned-card-right">
                <span class="pinned-temp">${city.temp !== "--" ? formatTemp(city.temp) : "--"}</span>
                <div class="pinned-icon-container">
                    <i class="${iconClass} pinned-w-icon"></i>
                </div>
                <button class="unpin-card-btn" data-index="${index}" title="Unpin city">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `;
        
        // Open card details on click
        card.addEventListener('click', (e) => {
            if (e.target.closest('.unpin-card-btn')) return;
            fetchWeatherData(city.lat, city.lon, `${city.name}, ${city.region ? city.region + ', ' : ''}${city.country}`);
        });
        
        // Remove button handler
        card.querySelector('.unpin-card-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            removePinnedCity(index);
        });
        
        list.appendChild(card);
    });
    
    // Update Bookmark icon on current screen matching
    if (activeWeatherData) {
        const lat = activeWeatherData.latitude;
        const lon = activeWeatherData.longitude;
        const isPinned = pinnedCities.some(c => Math.abs(c.lat - lat) < 0.01 && Math.abs(c.lon - lon) < 0.01);
        pinLocationBtn.innerHTML = isPinned ? '<i class="ri-bookmark-3-fill"></i>' : '<i class="ri-bookmark-3-line"></i>';
    }
}

/**
 * Direct Keyless Geocoding autocomplete suggestions
 */
async function fetchSuggestions(query) {
    searchLoader.style.display = 'block';
    
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`);
        const data = await res.json();
        
        suggestionsBox.innerHTML = '';
        
        if (!data.results || data.results.length === 0) {
            suggestionsBox.innerHTML = '<div class="suggestion-item"><span class="suggestion-city">No matches found</span></div>';
            suggestionsBox.classList.add('active');
            searchLoader.style.display = 'none';
            return;
        }
        
        data.results.forEach(loc => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            
            const state = loc.admin1 || "";
            const country = loc.country || "";
            
            item.innerHTML = `
                <i class="ri-map-pin-2-line"></i>
                <div class="suggestion-text">
                    <span class="suggestion-city">${loc.name}</span>
                    <span class="suggestion-region">${state ? state + ', ' : ''}${country}</span>
                </div>
            `;
            
            item.addEventListener('click', () => {
                citySearchInput.value = '';
                suggestionsBox.classList.remove('active');
                
                const locLabel = `${loc.name}, ${state ? state + ', ' : ''}${country}`;
                fetchWeatherData(loc.latitude, loc.longitude, locLabel);
            });
            
            suggestionsBox.appendChild(item);
        });
        
        suggestionsBox.classList.add('active');
        
    } catch (e) {
        console.error("Geocoding fetch error", e);
    } finally {
        searchLoader.style.display = 'none';
    }
}

/**
 * Geolocation locator
 */
function useCurrentLocation() {
    cityNameEl.textContent = "Locating...";
    localTimeEl.textContent = "Requesting GPS permissions...";
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                // Get beautiful city label from OpenStreetMap Nominatim reverse mapping
                try {
                    cityNameEl.textContent = "Geocoding coordinates...";
                    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
                    const data = await res.json();
                    
                    const city = data.address.city || data.address.town || data.address.village || "My Location";
                    const state = data.address.state || "";
                    const country = data.address.country || "";
                    
                    const label = `${city}, ${state ? state + ', ' : ''}${country}`;
                    fetchWeatherData(lat, lon, label);
                    
                } catch (e) {
                    console.error("Reverse geocoding error", e);
                    fetchWeatherData(lat, lon, "Current Location");
                }
            },
            (error) => {
                console.warn("Geolocation blocked, falling back to default.", error);
                // Fallback to default Khanna Punjab India
                fetchWeatherData(30.7028, 76.2231, "Khanna, Punjab, India");
            }
        );
    } else {
        // Fallback to default
        fetchWeatherData(30.7028, 76.2231, "Khanna, Punjab, India");
    }
}

// Event Listeners
let debounceTimeout;
citySearchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimeout);
    const query = e.target.value.trim();
    
    if (query.length < 2) {
        suggestionsBox.innerHTML = '';
        suggestionsBox.classList.remove('active');
        return;
    }
    
    debounceTimeout = setTimeout(() => {
        fetchSuggestions(query);
    }, 450);
});

// Close suggestions dropdown clicking outside search box
document.addEventListener('click', (e) => {
    if (!citySearchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.classList.remove('active');
    }
});

// Bookmark trigger
pinLocationBtn.addEventListener('click', pinCurrentCity);

// Fahrenheit & Celsius Toggle trigger
unitToggleBtn.addEventListener('click', () => {
    isCelsius = !isCelsius;
    
    // Toggle active classes on text elements
    if (isCelsius) {
        unitToggleBtn.innerHTML = '<span class="active-unit">°C</span><span class="inactive-unit">°F</span>';
    } else {
        unitToggleBtn.innerHTML = '<span class="inactive-unit">°C</span><span class="active-unit">°F</span>';
    }
    
    // Instant UI Redraw cached
    renderWeatherUI();
    updatePinnedList();
});

// Geolocation manual button trigger
locateMeBtn.addEventListener('click', useCurrentLocation);

/**
 * Startup Initializer
 */
function init() {
    // 1. Initialise local pinned storage with beautiful default capital targets
    const defaultPinned = [
        { name: "Khanna", lat: 30.7028, lon: 76.2231, region: "Punjab", country: "India" },
        { name: "London", lat: 51.5074, lon: -0.1278, region: "England", country: "United Kingdom" },
        { name: "New York", lat: 40.7128, lon: -74.0060, region: "New York", country: "United States" }
    ];
    
    const stored = localStorage.getItem('pinnedCities');
    if (stored) {
        pinnedCities = JSON.parse(stored);
    } else {
        pinnedCities = defaultPinned;
        localStorage.setItem('pinnedCities', JSON.stringify(pinnedCities));
    }
    
    // 2. Trigger locate or load default Khanna Punjab
    useCurrentLocation();
}

// Kickstart
init();
