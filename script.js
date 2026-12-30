'use strict';

// Local cities and weather service URLs
const cities = [
    ['Ludhiana', 'Punjab', 30.912, 75.854],
    ['Amritsar', 'Punjab', 31.634, 74.872],
    ['Chandigarh', 'India', 30.734, 76.779],
    ['Patiala', 'Punjab', 30.337, 76.386],
    ['Jalandhar', 'Punjab', 31.326, 75.576],
    ['Bathinda', 'Punjab', 30.211, 74.945],
    ['Mohali', 'Punjab', 30.704, 76.718],
    ['New Delhi', 'Delhi', 28.614, 77.209],
    ['Mumbai', 'Maharashtra', 19.076, 72.878],
    ['Bengaluru', 'Karnataka', 12.972, 77.595],
    ['Jaipur', 'Rajasthan', 26.912, 75.787],
    ['Pune', 'Maharashtra', 18.52, 73.857],
    ['Kolkata', 'West Bengal', 22.573, 88.364],
    ['Chennai', 'Tamil Nadu', 13.083, 80.271],
    ['Hyderabad', 'Telangana', 17.385, 78.487],
    ['Kharar', 'Punjab', 30.747, 76.647],
    ['Rajpura', 'Punjab', 30.484, 76.594],
    ['Moga', 'Punjab', 30.817, 75.17],
    ['Firozpur', 'Punjab', 30.926, 74.613],
    ['Hoshiarpur', 'Punjab', 31.514, 75.912],
    ['London', 'United Kingdom', 51.507, -0.128],
    ['New York', 'United States', 40.713, -74.006],
    ['Tokyo', 'Japan', 35.676, 139.65],
    ['Paris', 'France', 48.857, 2.352],
    ['Dubai', 'United Arab Emirates', 25.205, 55.271],
    ['Sydney', 'Australia', -33.869, 151.209],
    ['Toronto', 'Canada', 43.653, -79.383],
    ['Singapore', 'Singapore', 1.352, 103.82],
    ['Los Angeles', 'United States', 34.052, -118.244],
    ['Delhi', 'India', 28.652, 77.231],
  ],
  api = [
    'https://api.open-meteo.com/v1/forecast?',
    'https://air-quality-api.open-meteo.com/v1/air-quality?',
  ],
  query = [
    '&timezone=auto&timeformat=unixtime&forecast_days=7&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,is_day,uv_index,dew_point_2m&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,is_day,uv_index,dew_point_2m,pressure_msl&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,daylight_duration&minutely_15=precipitation,temperature_2m,wind_speed_10m&forecast_minutely_15=12',
    '&timezone=auto&timeformat=unixtime&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,dust&hourly=us_aqi,pm2_5,pm10&forecast_days=2',
  ];
const capital = {
  afghanistan: 'Kabul',
  albania: 'Tirana',
  algeria: 'Algiers',
  'american samoa': 'Fagatogo',
  andorra: 'Andorra la Vella',
  angola: 'Luanda',
  anguilla: 'The Valley',
  'antigua and barbuda': "Saint John's",
  argentina: 'Buenos Aires',
  armenia: 'Yerevan',
  aruba: 'Oranjestad',
  australia: 'Canberra',
  austria: 'Wien',
  azerbaijan: 'Baku',
  bahamas: 'Nassau',
  bahrain: 'al-Manama',
  bangladesh: 'Dhaka',
  barbados: 'Bridgetown',
  belarus: 'Minsk',
  belgium: 'Bruxelles [Brussel]',
  belize: 'Belmopan',
  benin: 'Porto-Novo',
  bermuda: 'Hamilton',
  bhutan: 'Thimphu',
  bolivia: 'La Paz',
  'bosnia and herzegovina': 'Sarajevo',
  botswana: 'Gaborone',
  brazil: 'Bras\u00edlia',
  brunei: 'Bandar Seri Begawan',
  bulgaria: 'Sofia',
  'burkina faso': 'Ouagadougou',
  burundi: 'Bujumbura',
  cambodia: 'Phnom Penh',
  cameroon: 'Yaounde',
  canada: 'Ottawa',
  'cape verde': 'Praia',
  'cayman islands': 'George Town',
  'central african republic': 'Bangui',
  chad: "N'Djamena",
  chile: 'Santiago de Chile',
  china: 'Beijing',
  'christmas island': 'Flying Fish Cove',
  'cocos (keeling) islands': 'West Island',
  colombia: 'Bogota',
  comoros: 'Moroni',
  congo: 'Brazzaville',
  'cook islands': 'Avarua',
  'costa rica': 'San Jos\u00e9',
  croatia: 'Zagreb',
  cuba: 'La Habana',
  cyprus: 'Nicosia',
  'czech republic': 'Praha',
  denmark: 'Copenhagen',
  djibouti: 'Djibouti',
  dominica: 'Roseau',
  'dominican republic': 'Santo Domingo de Guzm',
  'east timor': 'Dili',
  ecuador: 'Quito',
  egypt: 'Cairo',
  'el salvador': 'San Salvador',
  england: 'London',
  'equatorial guinea': 'Malabo',
  eritrea: 'Asmara',
  estonia: 'Tallinn',
  eswatini: 'Mbabane',
  ethiopia: 'Addis Abeba',
  'falkland islands': 'Stanley',
  'faroe islands': 'T\u00f3rshavn',
  'fiji islands': 'Suva',
  finland: 'Helsinki [Helsingfors]',
  france: 'Paris',
  'french guiana': 'Cayenne',
  'french polynesia': 'Papeete',
  gabon: 'Libreville',
  gambia: 'Banjul',
  georgia: 'Tbilisi',
  germany: 'Berlin',
  ghana: 'Accra',
  gibraltar: 'Gibraltar',
  greece: 'Athenai',
  greenland: 'Nuuk',
  grenada: "Saint George's",
  guadeloupe: 'Basse-Terre',
  guam: 'Aga',
  guatemala: 'Ciudad de Guatemala',
  guinea: 'Conakry',
  'guinea-bissau': 'Bissau',
  guyana: 'Georgetown',
  haiti: 'Port-au-Prince',
  'holy see (vatican city state)': 'Citt',
  honduras: 'Tegucigalpa',
  'hong kong': 'Victoria',
  hungary: 'Budapest',
  iceland: 'Reykjav\u00edk',
  india: 'New Delhi',
  indonesia: 'Jakarta',
  iran: 'Tehran',
  iraq: 'Baghdad',
  ireland: 'Dublin',
  israel: 'Jerusalem',
  italy: 'Roma',
  'ivory coast': 'Yamoussoukro',
  jamaica: 'Kingston',
  japan: 'Tokyo',
  jordan: 'Amman',
  kazakhstan: 'Astana',
  kenya: 'Nairobi',
  kiribati: 'Bairiki',
  kuwait: 'Kuwait',
  kyrgyzstan: 'Bishkek',
  laos: 'Vientiane',
  latvia: 'Riga',
  lebanon: 'Beirut',
  lesotho: 'Maseru',
  liberia: 'Monrovia',
  libya: 'Tripoli',
  liechtenstein: 'Vaduz',
  lithuania: 'Vilnius',
  luxembourg: 'Luxembourg [Luxemburg/L',
  macao: 'Macao',
  'north macedonia': 'Skopje',
  madagascar: 'Antananarivo',
  malawi: 'Lilongwe',
  malaysia: 'Kuala Lumpur',
  maldives: 'Male',
  mali: 'Bamako',
  malta: 'Valletta',
  'marshall islands': 'Dalap-Uliga-Darrit',
  martinique: 'Fort-de-France',
  mauritania: 'Nouakchott',
  mauritius: 'Port-Louis',
  mayotte: 'Mamoutzou',
  mexico: 'Ciudad de M',
  'micronesia, federated states of': 'Palikir',
  moldova: 'Chisinau',
  monaco: 'Monaco-Ville',
  mongolia: 'Ulan Bator',
  montenegro: 'Podgorica',
  montserrat: 'Plymouth',
  morocco: 'Rabat',
  mozambique: 'Maputo',
  myanmar: 'Rangoon (Yangon)',
  namibia: 'Windhoek',
  nauru: 'Yaren',
  nepal: 'Kathmandu',
  netherlands: 'Amsterdam',
  'netherlands antilles': 'Willemstad',
  'new caledonia': 'Noum',
  'new zealand': 'Wellington',
  nicaragua: 'Managua',
  niger: 'Niamey',
  nigeria: 'Abuja',
  niue: 'Alofi',
  'norfolk island': 'Kingston',
  'north korea': 'Pyongyang',
  'northern ireland': 'Belfast',
  'northern mariana islands': 'Garapan',
  norway: 'Oslo',
  oman: 'Masqat',
  pakistan: 'Islamabad',
  palau: 'Koror',
  palestine: 'Gaza',
  panama: 'Ciudad de Panam\u00e1',
  'papua new guinea': 'Port Moresby',
  paraguay: 'Asunci\u00f3n',
  peru: 'Lima',
  philippines: 'Manila',
  pitcairn: 'Adamstown',
  poland: 'Warszawa',
  portugal: 'Lisboa',
  'puerto rico': 'San Juan',
  qatar: 'Doha',
  reunion: 'Saint-Denis',
  romania: 'Bucuresti',
  russia: 'Moscow',
  rwanda: 'Kigali',
  'saint helena': 'Jamestown',
  'saint kitts and nevis': 'Basseterre',
  'saint lucia': 'Castries',
  'saint pierre and miquelon': 'Saint-Pierre',
  'saint vincent and the grenadines': 'Kingstown',
  samoa: 'Apia',
  'san marino': 'San Marino',
  'sao tome and principe': 'S\u00e3o Tom\u00e9',
  'saudi arabia': 'Riyadh',
  scotland: 'Edinburgh',
  senegal: 'Dakar',
  serbia: 'Belgrade',
  seychelles: 'Victoria',
  'sierra leone': 'Freetown',
  singapore: 'Singapore',
  slovakia: 'Bratislava',
  slovenia: 'Ljubljana',
  'solomon islands': 'Honiara',
  somalia: 'Mogadishu',
  'south africa': 'Pretoria',
  'south korea': 'Seoul',
  'south sudan': 'Juba',
  spain: 'Madrid',
  'sri lanka': 'Colombo, Sri Jayawardenepura Kotte',
  sudan: 'Khartum',
  suriname: 'Paramaribo',
  'svalbard and jan mayen': 'Longyearbyen',
  sweden: 'Stockholm',
  switzerland: 'Bern',
  syria: 'Damascus',
  tajikistan: 'Dushanbe',
  tanzania: 'Dodoma',
  thailand: 'Bangkok',
  'the democratic republic of congo': 'Kinshasa',
  togo: 'Lom\u00e9',
  tokelau: 'Fakaofo',
  tonga: "Nuku'alofa",
  'trinidad and tobago': 'Port-of-Spain',
  tunisia: 'Tunis',
  turkey: 'Ankara',
  turkmenistan: 'Ashgabat',
  'turks and caicos islands': 'Cockburn Town',
  tuvalu: 'Funafuti',
  uganda: 'Kampala',
  ukraine: 'Kyiv',
  'united arab emirates': 'Abu Dhabi',
  'united kingdom': 'London',
  'united states': 'Washington',
  uruguay: 'Montevideo',
  uzbekistan: 'Toskent',
  vanuatu: 'Port-Vila',
  venezuela: 'Caracas',
  'vetican city': 'Vetican City',
  vietnam: 'Hanoi',
  'virgin islands, british': 'Road Town',
  'virgin islands, u.s.': 'Charlotte Amalie',
  wales: 'Cardiff',
  'wallis and futuna': 'Mata-Utu',
  'western sahara': 'El-Aai',
  yemen: 'Sanaa',
  zambia: 'Lusaka',
  zimbabwe: 'Harare',
  usa: 'Washington',
  us: 'Washington',
  uk: 'London',
  uae: 'Abu Dhabi',
};

// Star catalogue download for Data & credits
const catalogueURL = URL.createObjectURL(
  new Blob([JSON.stringify(embeddedStars)], { type: 'application/json' })
);

// Formatting, storage and common helpers
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const icon = (name, attrs = '') =>
  '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" ' + attrs + '>' + paths[name] + '</svg>';
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const tipAttr = (t) => ' data-tip="' + esc(t) + '"';
const save = (key, v) => {
  try {
    localStorage.setItem('solara.' + key, JSON.stringify(v));
  } catch {}
};
const read = (key, v = null) => {
  try {
    return JSON.parse(localStorage.getItem('solara.' + key)) ?? v;
  } catch {
    return v;
  }
};
const nowSec = () => Math.floor(Date.now() / 1000);
const finite = Number.isFinite;
const rnd = (v) => (finite(v) ? Math.round(v) : '—'),
  val = (v, s = '', p = 0) => (finite(v) ? (p ? +v.toFixed(p) : Math.round(v)) + s : '—');
const dirs = [
  'N',
  'NNE',
  'NE',
  'ENE',
  'E',
  'ESE',
  'SE',
  'SSE',
  'S',
  'SSW',
  'SW',
  'WSW',
  'W',
  'WNW',
  'NW',
  'NNW',
];
const longDirs = [
  'north',
  'north-northeast',
  'northeast',
  'east-northeast',
  'east',
  'east-southeast',
  'southeast',
  'south-southeast',
  'south',
  'south-southwest',
  'southwest',
  'west-southwest',
  'west',
  'west-northwest',
  'northwest',
  'north-northwest',
];
const dir = (a, long = false) =>
  finite(a) ? (long ? longDirs : dirs)[Math.round((a + 360) / 22.5) % 16] : '—';
const decl = (v) => (finite(v) ? Math.round(v) + '°' : '—');
const temp = (v) => (finite(v) ? decl(unit === 'C' ? v : v * 1.8 + 32) : '—');
const fmt = (s, opt) =>
  s != null
    ? new Intl.DateTimeFormat('en-US', { timeZone: zone, ...opt })
        .format(new Date(s * 1000))
        .replaceAll('\u202f', ' ')
    : '—';
const time = (s) => fmt(s, { hour: 'numeric', minute: '2-digit' }),
  dayShort = (s) => fmt(s, { month: 'short', day: 'numeric' }),
  hour = (s) => fmt(s, { hour: 'numeric' }),
  week = (s) => fmt(s, { weekday: 'long' });
const stamp = (s) => dayShort(s) + ' · ' + time(s);
const obs = () =>
  new Astronomy.Observer(place.lat, place.lon, Math.max(0, weather?.elevation || 0));
function row(set, i) {
  return Object.fromEntries(Object.entries(set).map(([k, arr]) => [k, arr[i]]));
}

// Weather descriptions and air quality labels
const statusText = (code) =>
  ({
    0: 'Clear sky',
    1: 'Mostly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Freezing fog',
    51: 'Light drizzle',
    53: 'Drizzle',
    55: 'Heavy drizzle',
    56: 'Freezing drizzle',
    57: 'Freezing drizzle',
    61: 'Light rain',
    63: 'Rain',
    65: 'Heavy rain',
    66: 'Freezing rain',
    67: 'Freezing rain',
    71: 'Light snow',
    73: 'Snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Light showers',
    81: 'Rain showers',
    82: 'Heavy showers',
    85: 'Snow showers',
    86: 'Heavy snow',
    95: 'Thunderstorm',
    96: 'Storm with hail',
    99: 'Storm with hail',
  })[code] || 'Unavailable';
const aqiColor = (n) =>
  !finite(n)
    ? '#999'
    : n <= 50
      ? '#569969'
      : n <= 100
        ? '#dba033'
        : n <= 150
          ? '#e88135'
          : n <= 200
            ? '#c95549'
            : n <= 300
              ? '#985595'
              : '#731940';
const aqiLabel = (n) =>
  !finite(n)
    ? 'Unavailable'
    : n <= 50
      ? 'Good'
      : n <= 100
        ? 'Moderate'
        : n <= 150
          ? 'Sensitive groups at risk'
          : n <= 200
            ? 'Unhealthy'
            : n <= 300
              ? 'Very unhealthy'
              : 'Hazardous';
const uvLabel = (n) =>
  n == null
    ? 'Unavailable'
    : n < 3
      ? 'Low'
      : n < 6
        ? 'Moderate'
        : n < 8
          ? 'High'
          : n < 11
            ? 'Very high'
            : 'Extreme';
const defs = {
  temp: 'Air temperature is measured in the shade, about 2 metres above the ground. Direct sun can feel warmer.',
  feels:
    'The apparent temperature estimates how warm or cold it feels using air temperature, wind, humidity and sunlight.',
  wind: 'Wind speed is the average movement of air 10 metres above the ground. Direction tells you where the air comes from.',
  humidity:
    'Relative humidity is the amount of water vapour in the air compared with the maximum it can hold at this temperature.',
  rain: 'Precipitation is water falling as rain, sleet or snow, measured as liquid depth. One millimetre equals one litre per square metre.',
  chance:
    'The chance of precipitation is the probability of at least 0.1 mm of rain or melted snow in the hour ending at the listed time.',
  aqi: 'The US Air Quality Index converts pollutant levels to a scale from 0 to 500. Higher values mean more air pollution. The Indian AQI uses different thresholds.',
  uv: 'The UV index measures the intensity of sunburn-producing ultraviolet radiation. It can be high even when the air is cool.',
  visibility:
    'Visibility estimates how far you could recognise a dark object near the horizon. Fog, dust, haze and precipitation can reduce it.',
  pressure:
    'Pressure is the weight of the air above you, adjusted to sea level for comparison. Falling pressure can accompany unsettled weather.',
  cloud:
    'Cloud cover is the estimated fraction of sky hidden by clouds. It describes coverage, not the chance of rain.',
  dew: 'Dew point is the temperature at which water vapour starts to condense. Higher values usually feel more humid.',
  gust: 'A gust is a brief surge of faster wind. Gusts can be much stronger than the average breeze.',
  pm: 'Fine particles up to 2.5 micrometres across. Their concentration is measured in micrograms per cubic metre of air.',
};

// Weather icons
let symbolId = 0;
function symbol(code, day = true) {
  if (code == null) return icon('cloud-off');
  const id = 'wx' + ++symbolId,
    ref = (k) => 'url(#' + id + k + ')',
    snow = [71, 73, 75, 77, 85, 86].includes(code),
    rain = code >= 51 && !snow,
    fog = code === 45 || code === 48;
  let parts =
    '<defs><radialGradient id="' +
    id +
    's" cx=".35" cy=".28" r=".75"><stop stop-color="#ffdf76"/><stop offset=".63" stop-color="#ffbb3c"/><stop offset="1" stop-color="#ed822b"/></radialGradient><linearGradient id="' +
    id +
    'c" x2=".2" y2="1"><stop stop-color="#fffefa"/><stop offset=".44" stop-color="#f6f5f3"/><stop offset="1" stop-color="' +
    (rain ? '#8293a8' : '#b0bccc') +
    '"/></linearGradient><linearGradient id="' +
    id +
    'm" x2=".7" y2="1"><stop stop-color="#fff3bc"/><stop offset=".6" stop-color="#e7b369"/><stop offset="1" stop-color="#c4844c"/></linearGradient></defs>';
  if (code < 3) {
    parts += '<g transform="' + (code ? 'translate(21 -2) scale(.65)' : 'translate(0 0)') + '">';
    parts += day
      ? '<g stroke="#ef922c" stroke-linecap="round" stroke-width="3.7">' +
        Array.from(
          { length: 12 },
          (_, i) => '<path transform="rotate(' + i * 30 + ' 32 32)" d="M32 4v5"/>'
        ).join('') +
        '</g><circle fill="' +
        ref('s') +
        '" cx="32" cy="32" r="18.5"/>'
      : '<path fill="' +
        ref('m') +
        '" d="M32 7a25 25 0 1 0 25 34A25 25 0 0 1 32 7Z"/><g fill="#bf834b"><path d="M44 7l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM52 25l1.3 4 4 1.3-4 1.2-1.3 4-1.3-4-4-1.2 4-1.3z"/></g>';
    parts += '</g>';
  }
  if (code > 0) {
    const g =
      code === 1
        ? 'translate(0 16) scale(.76)'
        : code === 2
          ? 'translate(-1 8) scale(.95)'
          : rain || snow || fog
            ? 'translate(0 -6)'
            : 'translate(0 1)';
    parts +=
      '<g transform="' +
      g +
      '"><path d="M17 49a13 13 0 1 1 0-26 18 18 0 0 1 34 5 11 11 0 0 1-1 21Z" fill="' +
      ref('c') +
      '" stroke="#859099" stroke-opacity=".22"/><path d="M5 33Q9 22 23 27Q12 23 5 33M18 23Q34 2 49 25Q34 6 18 23" fill="white"/></g>';
    if (code >= 95) parts += '<path d="M32 35 20 51h10l-3 11 18-21H34l5-6" fill="#e99c32"/>';
    else if (rain)
      parts +=
        '<path d="M19 48l-4 8m17-8-5 12m18-12-4 8" stroke="#6796b7" stroke-width="4.5" stroke-linecap="round"/>';
    else if (snow)
      parts +=
        '<g fill="#83a1b7"><circle cx="17" cy="52" r="4"/><circle cx="32" cy="57" r="4"/><circle cx="47" cy="52" r="4"/></g>';
    if (fog)
      parts +=
        '<path d="M11 48h44M18 56h30" stroke="#899398" stroke-width="4" stroke-linecap="round"/>';
  }
  return '<svg aria-hidden="true" class="symbol" viewBox="0 0 64 64">' + parts + '</svg>';
}
function windText(w) {
  if (!finite(w.wind_speed_10m)) return 'Wind data unavailable.';
  const sp = w.wind_speed_10m,
    deg = w.wind_direction_10m;
  return sp < 1
    ? 'The air is nearly still.'
    : (sp < 6
        ? 'Light air'
        : sp < 12
          ? 'A light breeze'
          : sp < 20
            ? 'A gentle breeze'
            : sp < 29
              ? 'A moderate breeze'
              : sp < 39
                ? 'A fresh breeze'
                : 'Strong wind') +
        ' from the ' +
        dir(deg, true) +
        ' (' +
        decl(deg) +
        ') toward the ' +
        dir(deg + 180, true) +
        ' at ' +
        val(sp, ' km/h', 1) +
        '. Gusts reach ' +
        val(w.wind_gusts_10m, ' km/h', 1) +
        '.';
}

// Current conditions and hourly data
function dayAt(t) {
  const d = weather?.daily;
  if (!d) return null;
  const day = d.time.findIndex((start) => start <= t && t < start + 86400);
  if (day < 0 || !d.sunrise[day] || !d.sunset[day] || !(d.sunset[day] > d.sunrise[day]))
    return null;
  return t >= d.sunrise[day] && t < d.sunset[day];
}
const cur = () =>
  weather?.current ? { ...weather.current, is_day: dayAt(nowSec()) ?? weather.current.is_day } : {};
const air = () =>
  airData?.current && nowSec() - airData.current.time < 10800 ? airData.current : {};
const stale = () => weather && nowSec() - cur().time > 1800;
function hoursAhead() {
  if (!weather) return [];
  const h = weather.hourly,
    begin = Math.max(cur().time, nowSec());
  let idx = h.time.findIndex((t) => t > begin);
  if (idx < 0) return [];
  return [
    { ...cur(), precipitation_probability: h.precipitation_probability[idx], current: true },
    ...h.time.slice(idx, idx + 48).map((t, i) => row(h, idx + i)),
  ];
}
function metrics() {
  let c = cur(),
    a = air(),
    d = weather?.daily || {},
    p = hoursAhead()[0]?.precipitation_probability;
  const data = {
    wind: [
      'wind',
      'Wind',
      val(c.wind_speed_10m, ' km/h', 1),
      'From ' + dir(c.wind_direction_10m),
      windText(c),
    ],
    humidity: [
      'droplet',
      'Humidity',
      val(c.relative_humidity_2m, '%'),
      'Dew point ' + temp(c.dew_point_2m),
      'The dew point is ' + temp(c.dew_point_2m) + '.',
    ],
    chance: ['cloud-rain', 'Precipitation', val(p, '%'), 'Next hour', defs.chance],
    aqi: [
      'leaf',
      'Air quality',
      val(a.us_aqi),
      aqiLabel(a.us_aqi),
      'US AQI · ' +
        aqiLabel(a.us_aqi) +
        '. ' +
        (a.time ? 'Model time ' + stamp(a.time) + '.' : 'Awaiting air data.'),
    ],
    uv: [
      'sun',
      'UV index',
      val(c.uv_index, '', 1),
      uvLabel(c.uv_index),
      'Peak today ' + val(d.uv_index_max?.[0], '', 1) + '.',
    ],
    visibility: [
      'eye',
      'Visibility',
      val(c.visibility != null ? c.visibility / 1000 : null, ' km', 1),
      c.visibility == null
        ? 'Unavailable'
        : c.visibility < 1000
          ? 'Very poor'
          : c.visibility < 4000
            ? 'Reduced'
            : c.visibility < 10000
              ? 'Moderate'
              : 'Good',
      'Horizontal range near ground level.',
    ],
    rain: [
      'cloud-rain',
      'Precipitation',
      val(c.precipitation, ' mm', 2),
      'Past 15 minutes',
      'Today’s predicted total is ' + val(d.precipitation_sum?.[0], ' mm', 1) + '.',
    ],
    pressure: [
      'gauge',
      'Pressure',
      val(c.pressure_msl, ' hPa'),
      'Sea level',
      'At your elevation the pressure is ' + val(c.surface_pressure, ' hPa') + '.',
    ],
    cloud: [
      'cloud',
      'Cloud cover',
      val(c.cloud_cover, '%'),
      statusText(c.weather_code),
      'About ' +
        val(c.cloud_cover != null ? 100 - c.cloud_cover : null, '%') +
        ' of the sky is open.',
    ],
    dew: [
      'droplets',
      'Dew point',
      temp(c.dew_point_2m),
      'Moisture in air',
      'The air temperature is ' + temp(c.temperature_2m) + '.',
    ],
    gust: [
      'wind',
      'Wind gusts',
      val(c.wind_gusts_10m, ' km/h', 1),
      dir(c.wind_direction_10m) + ' wind',
      windText(c),
    ],
    temp: [
      'thermometer',
      'Temperature',
      temp(c.temperature_2m),
      statusText(c.weather_code),
      defs.feels,
    ],
    feels: [
      'thermometer-sun',
      'Feels like',
      temp(c.apparent_temperature),
      'Apparent temperature',
      defs.feels,
    ],
  };
  return data;
}
function metricHTML(k, m, short = false) {
  const [ic, title, v, label, detail] = m[k],
    dot = '<i class="dot" style="--dot:' + aqiColor(air().us_aqi) + '"></i>';
  const help = defs[k] + (detail === defs[k] ? '' : ' ' + detail);
  return (
    '<button data-metric="' +
    k +
    '" ' +
    tipAttr(help) +
    (short ? '' : ' class="metric"') +
    '>' +
    (short ? icon(ic) : '') +
    '<span>' +
    (short ? '' : icon(ic)) +
    (short && k === 'aqi' ? 'US AQI' : title) +
    '</span><strong>' +
    v +
    (k === 'aqi' ? ' ' + dot : '') +
    '</strong>' +
    (short ? '' : '<small>' + label + '</small>') +
    '</button>'
  );
}

// Weather dashboard
function renderWeather() {
  const c = cur(),
    d = weather?.daily,
    m = metrics();
  document.body.classList.toggle('afterDark', weather != null && !c.is_day);
  document.body.classList.toggle('wet', c.weather_code >= 51);
  document.body.classList.toggle('mist', [3, 45, 48].includes(c.weather_code));
  weatherAnimation(c.weather_code);
  if (!weather) {
    $$('[data-move]').forEach((b) => (b.disabled = true));
    $('#now').innerHTML =
      '<div class="empty">' +
      (pending
        ? 'Getting local conditions…'
        : 'Weather is unavailable here. <button class="textlink" data-action="refresh">Try again</button>') +
      '</div>';
    $('#hours').innerHTML =
      '<div class="empty">' +
      (pending ? 'Loading the forecast…' : 'No forecast received for this location.') +
      '</div>';
    $('#days').innerHTML = $('#metrics').innerHTML = $('#plan').innerHTML = '';
    $$('.below section:not(#sunmoon)').forEach((e) => (e.hidden = true));
    return;
  }
  $$('.below section').forEach((e) => (e.hidden = false));
  $('#now').innerHTML =
    '<div class="tempRow"><button data-metric="temp" class="bigtemp" aria-label="Temperature ' +
    temp(c.temperature_2m) +
    unit +
    '" ' +
    tipAttr(defs.temp) +
    '>' +
    temp(c.temperature_2m).replace('°', '') +
    '<sup>°</sup></button><div class="description"><button class="condition" data-metric="cloud" ' +
    tipAttr(defs.cloud + ' ' + m.cloud[4]) +
    '>' +
    symbol(c.weather_code, c.is_day) +
    '<span>' +
    statusText(c.weather_code) +
    '</span></button><div class="feels"><button data-metric="feels" ' +
    tipAttr(defs.feels) +
    '>Feels like <b>' +
    temp(c.apparent_temperature) +
    '</b></button><span><button data-day="0" ' +
    tipAttr('Today’s high and low temperatures. Open today’s forecast.') +
    '>' +
    icon('arrow-up') +
    ' ' +
    temp(d.temperature_2m_max[0]) +
    '&nbsp; ' +
    icon('arrow-down') +
    ' ' +
    temp(d.temperature_2m_min[0]) +
    '</button></span></div></div></div><div class="summary">' +
    ['wind', 'humidity', 'chance', 'aqi'].map((k) => metricHTML(k, m, true)).join('') +
    '</div>';
  $('#metrics').innerHTML = [
    'aqi',
    'uv',
    'visibility',
    'rain',
    'pressure',
    'cloud',
    'dew',
    'humidity',
    'gust',
  ]
    .map((k) => metricHTML(k, m))
    .join('');
  let low = Math.min(...d.temperature_2m_min),
    high = Math.max(...d.temperature_2m_max);
  $('#days').innerHTML = d.time
    .map((t, i) => {
      const a = d.temperature_2m_min[i],
        b = d.temperature_2m_max[i],
        code = d.weather_code[i],
        pr = val(d.precipitation_probability_max[i], '%');
      return (
        '<button class="day" data-day="' +
        i +
        '" ' +
        tipAttr(
          dayShort(t) +
            '. ' +
            statusText(code) +
            ' · ' +
            pr +
            ' peak chance of precipitation. Tap for temperatures and wind.'
        ) +
        '><span>' +
        (i === 0 && !stale() ? 'Today' : week(t).slice(0, 3) + ' ' + fmt(t, { day: 'numeric' })) +
        '</span>' +
        symbol(code) +
        '<span class="prec">' +
        icon('droplet') +
        pr +
        '</span><span class="low">' +
        temp(a) +
        '</span><span class="range" style="--a:' +
        ((a - low) / (high - low || 1)) * 100 +
        '%;--b:' +
        ((high - b) / (high - low || 1)) * 100 +
        '%"></span><span>' +
        temp(b) +
        '</span>' +
        icon('chevron-right') +
        '</button>'
      );
    })
    .join('');
  renderHours();
  renderPlan();
}

// Hourly forecast chart
function pathFor(values, min, max, width, height, pad) {
  const pts = values.map((v, i) => [
    ((i + 0.5) * width) / values.length,
    pad + ((max - v) / Math.max(max - min, 0.01)) * (height - pad * 2),
  ]);
  let path = 'M' + pts[0].join(' ');
  for (let i = 1; i < pts.length; i++) {
    let [x, y] = pts[i],
      [a, b] = pts[i - 1],
      delta = (x - a) / 3;
    const slope = (j) =>
      j === 0
        ? pts[1][1] - pts[0][1]
        : j === pts.length - 1
          ? pts[j][1] - pts[j - 1][1]
          : (pts[j + 1][1] - pts[j][1]) * (pts[j][1] - pts[j - 1][1]) <= 0
            ? 0
            : (pts[j + 1][1] - pts[j - 1][1]) / 2;
    path +=
      ' C' +
      (a + delta) +
      ' ' +
      (b + slope(i - 1) / 3) +
      ' ' +
      (x - delta) +
      ' ' +
      (y - slope(i) / 3) +
      ' ' +
      x +
      ' ' +
      y;
  }
  return { pts, path };
}
function renderHours() {
  const list = hoursAhead();
  if (!weather) return;
  const count = columnCount();
  offset = Math.min(Math.max(0, list.length - count), Math.max(offset, 0));
  $$('[data-series]').forEach((b) => toggle(b, b.dataset.series === series));
  $$('[data-move]').forEach(
    (b) => (b.disabled = b.dataset.move === '1' ? offset + count >= list.length : offset === 0)
  );
  if (!list.length) {
    $('#hours').innerHTML = '<div class="empty">No more hours in this forecast.</div>';
    return;
  }
  let subset = list.slice(offset, offset + count),
    isT = series === 'temp',
    isW = series === 'wind',
    color = isT ? '#d67739' : isW ? '#679284' : '#6686a4';
  const arr = subset.map((w) =>
    isT ? w.temperature_2m : isW ? w.wind_speed_10m : w.precipitation_probability
  );
  let html = '<div class="hourgrid" style="--cols:' + subset.length + '">';
  subset.forEach((w, i) => {
    const label = i + offset === 0 && !stale() ? 'Now' : time(w.time).replace(':00', '');
    const help =
      stamp(w.time) +
      ' · ' +
      statusText(w.weather_code) +
      '. Feels like ' +
      temp(w.apparent_temperature) +
      '. ' +
      (isW
        ? windText(w)
        : isT
          ? 'Wind ' +
            val(w.wind_speed_10m, ' km/h', 1) +
            ' · Humidity ' +
            val(w.relative_humidity_2m, '%')
          : defs.chance);
    html +=
      '<button class="hour ' +
      (i + offset === 0 ? 'now' : '') +
      '" data-hour="' +
      (i + offset) +
      '" ' +
      tipAttr(help) +
      '><span>' +
      label +
      '</span>' +
      (isW
        ? icon('navigation', 'style="transform:rotate(' + (w.wind_direction_10m + 135) + 'deg)"')
        : symbol(w.weather_code, dayAt(w.time) ?? w.is_day)) +
      '<strong>' +
      (isT ? temp(arr[i]) : val(arr[i], isW ? ' km/h' : '%')) +
      '</strong></button>';
  });
  html += '</div>';
  if (arr.every(finite)) {
    let min = Math.min(...arr),
      max = Math.max(...arr);
    if (!isT && !isW) {
      min = 0;
      max = 100;
    } else if (max - min < 2) {
      min -= 1;
      max += 1;
    }
    const { pts, path } = pathFor(arr, min, max, 1000, 58, 8);
    html +=
      '<svg class="linegraph" aria-hidden="true" viewBox="0 0 1000 58" preserveAspectRatio="none"><defs><linearGradient id="fade" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="' +
      color +
      '" stop-opacity=".20"/><stop offset="1" stop-color="' +
      color +
      '" stop-opacity="0"/></linearGradient></defs><path d="' +
      path +
      ' L' +
      pts.at(-1)[0] +
      ' 62 L' +
      pts[0][0] +
      ' 62Z" fill="url(#fade)"/><path d="' +
      path +
      '" fill="none" stroke="' +
      color +
      '" stroke-width="2.2"/></svg>' +
      pts
        .map(
          ([x, y], i) =>
            '<i class="node ' +
            (!i && !offset ? 'first' : '') +
            '" style="--color:' +
            color +
            ';left:' +
            x / 10 +
            '%;bottom:' +
            (58 - y) +
            'px"></i>'
        )
        .join('');
  }
  $('#hours').innerHTML = html;
}
function columnCount() {
  return Math.max(
    4,
    Math.min(12, Math.floor($('#hours').clientWidth / (innerWidth < 640 ? 65 : 86)))
  );
}

// Daily guidance and detail dialogs
function guidance(w, p, total) {
  const t = w.apparent_temperature;
  let clothing =
    t == null
      ? ['Check the temperature', 'No feels-like estimate is available.']
      : t < 0
        ? ['3–4 warm layers', 'Thermal base, fleece, insulated coat and a windproof shell.']
        : t < 10
          ? ['3 warm layers', 'A base layer, a warm jumper and an insulated jacket.']
          : t < 18
            ? ['2 layers', 'A long-sleeve shirt and a light jacket or sweater.']
            : t < 23
              ? ['1–2 light layers', 'A shirt and a light overshirt you can take off.']
              : ['1 light layer', 'A breathable cotton or linen shirt with lightweight trousers.'];
  const wet = (w.precipitation || 0) > 0 || total > 0.2 || p >= 40;
  let rain = wet
    ? [
        w.wind_gusts_10m > 40 ? 'Choose a rain jacket' : 'Carry an umbrella',
        w.wind_gusts_10m > 40
          ? 'Gusts could make an umbrella difficult to hold.'
          : 'Rain or snow is possible. Keep a waterproof layer handy.',
      ]
    : p == null
      ? ['Check for rain', 'Precipitation probability is unavailable.']
      : p >= 20
        ? ['Pack a small umbrella', 'There’s a chance of a shower.']
        : ['No umbrella needed', 'The forecast looks mostly dry.'];
  return [clothing, rain];
}
function renderPlan() {
  const c = cur(),
    next = hoursAhead().slice(1, 7),
    probs = next.map((w) => w.precipitation_probability).filter(finite),
    p = probs.length ? Math.max(...probs) : null,
    mm = next.reduce((s, w) => s + (w.precipitation || 0), 0),
    [layers, umbrella] = guidance(c, p, mm);
  const items = [
    ['shirt', 'Wear ' + layers[0].replace(/^Check/, 'according to'), layers[1], 'feels'],
    [
      p >= 20 || mm > 0.2 ? 'umbrella' : 'umbrella-off',
      umbrella[0],
      umbrella[1] + ' ' + val(p, '%') + ' peak chance over the next 6 hours.',
      'rain',
    ],
    [
      'wind',
      val(c.wind_speed_10m, ' km/h', 1) + ' from ' + dir(c.wind_direction_10m),
      windText(c),
      'wind',
    ],
  ];
  $('#plan').innerHTML =
    '<h2>' +
    icon('shirt') +
    'Heading outside</h2>' +
    (stale()
      ? '<p class="subtle">Based on the saved forecast from ' + stamp(c.time) + '.</p>'
      : '') +
    items
      .map(
        ([ic, h, b, k]) =>
          '<button class="guide" data-metric="' +
          k +
          '" ' +
          tipAttr(defs[k]) +
          '>' +
          icon(ic) +
          '<span>' +
          h +
          '<small>' +
          b +
          '</small></span>' +
          icon('chevron-right') +
          '</button>'
      )
      .join('');
}
function facts(rows) {
  return (
    '<div class="facts">' +
    rows
      .map(
        ([label, v, def]) =>
          '<div ' +
          (def ? 'tabindex="0" ' + tipAttr(def) : '') +
          '><small>' +
          label +
          '</small><b>' +
          v +
          '</b></div>'
      )
      .join('') +
    '</div>'
  );
}
function showHour(i) {
  const w = hoursAhead()[i];
  if (!w) return;
  const [cloth, rain] = guidance(w, w.precipitation_probability, w.precipitation);
  modal(
    stamp(w.time),
    '<div class="featured">' +
      symbol(w.weather_code, dayAt(w.time) ?? w.is_day) +
      temp(w.temperature_2m) +
      ' ' +
      statusText(w.weather_code) +
      '</div>' +
      facts([
        ['Feels like', temp(w.apparent_temperature), defs.feels],
        ['Wind', val(w.wind_speed_10m, ' km/h', 1) + ' ' + dir(w.wind_direction_10m), windText(w)],
        ['Precipitation chance', val(w.precipitation_probability, '%'), defs.chance],
        ['Precipitation', val(w.precipitation, ' mm', 2), defs.rain],
        ['Humidity', val(w.relative_humidity_2m, '%'), defs.humidity],
        [
          'Visibility',
          val(w.visibility == null ? null : w.visibility / 1000, ' km', 1),
          defs.visibility,
        ],
        ['UV index', val(w.uv_index, '', 1), defs.uv],
        ['Cloud cover', val(w.cloud_cover, '%'), defs.cloud],
      ]) +
      '<p>' +
      cloth.join(' · ') +
      ' ' +
      rain[0] +
      '.</p>'
  );
}
function showDay(i) {
  const w = row(weather.daily, i),
    h = weather.hourly;
  const list = h.time
    .map((t, j) => row(h, j))
    .filter(
      (r) =>
        dayShort(r.time) === dayShort(w.time) &&
        Number(fmt(r.time, { hourCycle: 'h23', hour: 'numeric' })) % 3 === 0
    );
  modal(
    week(w.time) + ', ' + dayShort(w.time),
    '<div class="featured">' +
      symbol(w.weather_code) +
      statusText(w.weather_code) +
      '</div>' +
      facts([
        ['High / low', temp(w.temperature_2m_max) + ' / ' + temp(w.temperature_2m_min), defs.temp],
        [
          'Feels like',
          temp(w.apparent_temperature_max) + ' / ' + temp(w.apparent_temperature_min),
          defs.feels,
        ],
        ['Precipitation', val(w.precipitation_sum, ' mm', 1), defs.rain],
        ['Peak chance', val(w.precipitation_probability_max, '%'), defs.chance],
        ['Sunrise', time(w.sunrise)],
        ['Sunset', time(w.sunset)],
        ['Peak UV index', val(w.uv_index_max, '', 1), defs.uv],
        ['Max wind', val(w.wind_speed_10m_max, ' km/h', 1), defs.wind],
      ]) +
      '<h3>Through the day</h3>' +
      list
        .map(
          (r) =>
            '<div class="datarow">' +
            hour(r.time) +
            symbol(r.weather_code) +
            '<span>' +
            statusText(r.weather_code) +
            '</span><b>' +
            temp(r.temperature_2m) +
            '</b></div>'
        )
        .join('')
  );
}
function showMetric(k) {
  const m = metrics()[k],
    c = cur(),
    a = air();
  let extra = '';
  if (k === 'aqi') {
    extra =
      '<div class="aqibar"><i style="left:' +
      Math.min((a.us_aqi || 0) / 3, 100) +
      '%"></i></div><p>' +
      defs.pm +
      '</p>' +
      facts([
        ['PM2.5', val(a.pm2_5, ' µg/m³', 1), defs.pm],
        [
          'PM10',
          val(a.pm10, ' µg/m³', 1),
          'Particles up to 10 micrometres across, including coarse dust.',
        ],
        [
          'Ozone',
          val(a.ozone, ' µg/m³', 1),
          'Ground-level ozone can form when sunlight acts on other pollutants.',
        ],
        [
          'Nitrogen dioxide',
          val(a.nitrogen_dioxide, ' µg/m³', 1),
          'A gas produced when fuels burn.',
        ],
        [
          'Sulphur dioxide',
          val(a.sulphur_dioxide, ' µg/m³', 1),
          'A gas released by burning fuels containing sulphur.',
        ],
        [
          'Carbon monoxide',
          val(a.carbon_monoxide, ' µg/m³', 1),
          'An invisible gas produced by incomplete combustion.',
        ],
      ]) +
      '<p class="subtle">Regional CAMS model estimate. Air near a road or monitoring station may differ. Values refresh on an hourly time grid.</p>';
  } else if (k === 'rain' || k === 'chance') {
    const q = weather.minutely_15;
    extra =
      '<h3>15-minute outlook</h3><p class="subtle">Amounts for each interval ending at the time shown. In India these are interpolated from hourly forecasts.</p>' +
      (q.time.at(-1) < nowSec()
        ? '<p class="subtle">No 15-minute predictions remain in this saved report.</p>'
        : '') +
      q.time
        .map((t, i) =>
          t > nowSec()
            ? '<div class="datarow"><span>' +
              time(t) +
              '</span><span>' +
              temp(q.temperature_2m[i]) +
              '</span><span>' +
              val(q.wind_speed_10m[i], ' km/h', 1) +
              '</span><b>' +
              val(q.precipitation[i], ' mm', 2) +
              '</b></div>'
            : ''
        )
        .join('');
  } else if (k === 'wind' || k === 'gust') {
    extra =
      '<div class="compass"><b>N</b><b>E</b><b>S</b><b>W</b>' +
      icon('navigation', 'style="transform:rotate(' + (c.wind_direction_10m + 135) + 'deg)"') +
      '</div><p class="subtle">The pointer shows where the air is moving.</p>' +
      facts([
        ['From', dir(c.wind_direction_10m) + ' · ' + decl(c.wind_direction_10m)],
        ['Gusts', val(c.wind_gusts_10m, ' km/h', 1), defs.gust],
      ]);
  }
  if (!extra || k === 'wind' || k === 'gust') {
    let prop = {
      wind: 'wind_speed_10m',
      gust: 'wind_gusts_10m',
      temp: 'temperature_2m',
      humidity: 'relative_humidity_2m',
      dew: 'dew_point_2m',
      feels: 'apparent_temperature',
      uv: 'uv_index',
      pressure: 'pressure_msl',
      cloud: 'cloud_cover',
      visibility: 'visibility',
    }[k];
    let values = hoursAhead().slice(1, 9);
    extra +=
      '<h3>Next 8 hours</h3>' +
      values
        .map((w) => {
          const n = w[prop],
            v = ['temp', 'feels', 'dew'].includes(k)
              ? temp(n)
              : k === 'visibility'
                ? val(n == null ? null : n / 1000, ' km', 1)
                : val(
                    n,
                    ['wind', 'gust'].includes(k)
                      ? ' km/h'
                      : ['cloud', 'humidity'].includes(k)
                        ? '%'
                        : k === 'pressure'
                          ? ' hPa'
                          : '',
                    1
                  );
          return '<div class="datarow"><span>' + time(w.time) + '</span><b>' + v + '</b></div>';
        })
        .join('');
  }
  modal(
    m[1],
    '<div class="featured">' +
      icon(m[0]) +
      m[2] +
      ' <small>' +
      m[3] +
      '</small></div><p>' +
      defs[k] +
      '</p>' +
      (m[4] !== defs[k] ? '<p>' + m[4] + '</p>' : '') +
      extra
  );
}

// Sun and Moon calculations
const A = Astronomy,
  rad = Math.PI / 180,
  seconds = (t) => (t ? t.date.getTime() / 1000 : null),
  asDate = (t) => new Date(t * 1000);
const rise = (body, direction, start, days = 1.1) =>
  seconds(A.SearchRiseSet(body, obs(), direction, asDate(start), days));
const moonPhases = [
  'New moon',
  'Waxing crescent',
  'First quarter',
  'Waxing gibbous',
  'Full moon',
  'Waning gibbous',
  'Last quarter',
  'Waning crescent',
];
function phaseName(t) {
  return moonPhases[Math.round(A.MoonPhase(asDate(t)) / 45) % 8];
}
const lit = (t) => val(A.Illumination('Moon', asDate(t)).phase_fraction * 100, '%');
function daylight() {
  const n = nowSec();
  const today =
    weather?.daily.time.find((s) => dayShort(s) === dayShort(n)) ||
    n -
      Number(fmt(n, { hour: 'numeric', hourCycle: 'h23' })) * 3600 -
      Number(fmt(n, { minute: 'numeric' })) * 60 -
      (n % 60);
  const ev = (b, d) => {
    let t = rise(b, d, today);
    return t && dayShort(t) === dayShort(n) ? t : null;
  };
  return { rise: ev('Sun', 1), set: ev('Sun', -1), up: ev('Moon', 1), down: ev('Moon', -1), today };
}
function moonSVG(t) {
  const a = A.MoonPhase(asDate(t)) * rad,
    litSide = a < Math.PI ? 1 : 0;
  return (
    '<svg class="symbol" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#444256"/><path d="M30 2A28 28 0 0 ' +
    litSide +
    ' 30 58A' +
    Math.max(0.001, Math.abs(28 * Math.cos(a))) +
    ' 28 0 0 ' +
    (Math.cos(a) > 0 ? 1 - litSide : litSide) +
    ' 30 2" fill="#f5d4a0"/><g fill="#796c5d" opacity=".16"><circle cx="43" cy="24" r="9"/><circle cx="30" cy="39" r="6"/><circle cx="22" cy="19" r="5"/><circle cx="43" cy="42" r="3"/></g></svg>'
  );
}
function renderSunMoon() {
  const n = nowSec(),
    D = daylight(),
    el = $('#sunbadge');
  const event =
    D.rise && D.rise > n
      ? ['Sunrise', D.rise]
      : D.set && D.set > n
        ? ['Sunset', D.set]
        : ['Sunrise', rise('Sun', 1, n, 2)];
  el.innerHTML =
    icon(event[0].toLowerCase()) +
    (event[1] ? event[0] + ' <b>' + time(event[1]) + '</b>' : 'Sun & Moon');
  el.dataset.tip = event[1]
    ? event[0] + ' on ' + stamp(event[1]) + '. Open the Sun and Moon calendar.'
    : 'Daylight and moon phases at this location.';
  const rows = [
    ['Sunrise', D.rise, 'sunrise'],
    ['Sunset', D.set, 'sunset'],
    ['Moonrise', D.up, 'moon'],
    ['Moonset', D.down, 'moon-star'],
  ];
  $('#sunmoon').innerHTML =
    '<h2>' +
    icon('sun-moon') +
    'Sun & Moon</h2><div class="astroGrid">' +
    rows
      .map(
        ([name, t, ic], i) =>
          '<button class="astroItem" data-action="daylight" ' +
          tipAttr(
            name +
              ' is when the ' +
              (i < 2 ? 'Sun' : 'Moon') +
              ' crosses the local horizon ' +
              (i % 2 ? 'downward.' : 'upward.') +
              ' Times assume an unobstructed view.'
          ) +
          '>' +
          icon(ic) +
          '<small>' +
          name +
          '</small><strong>' +
          (t ? time(t) : 'No event') +
          '</strong></button>'
      )
      .join('') +
    '</div><button class="phase" data-action="daylight" ' +
    tipAttr('The fraction of the Moon’s visible face that is lit by the Sun.') +
    '>' +
    moonSVG(n) +
    '<span>' +
    phaseName(n) +
    '<small>' +
    lit(n) +
    ' illuminated</small></span>' +
    icon('chevron-right') +
    '</button>';
  $('#sky-preview').textContent = phaseName(n) + ' over ' + place.name;
  $('#astro-preview').textContent = 'Explore the stars, planets and satellites above you.';
}
function daylightInfo() {
  const d = daylight(),
    n = nowSec(),
    dark = seconds(A.SearchAltitude('Sun', obs(), -1, asDate(d.today), 1, -18)),
    dawn = seconds(A.SearchAltitude('Sun', obs(), 1, asDate(d.today), 1, -18));
  let quarter = A.SearchMoonQuarter(new Date()),
    events = '';
  for (let i = 0; i < 4; i++) {
    events +=
      '<div class="datarow">' +
      moonPhases[quarter.quarter * 2] +
      '<b>' +
      stamp(seconds(quarter.time)) +
      '</b></div>';
    quarter = A.NextMoonQuarter(quarter);
  }
  modal(
    'Sun & Moon',
    '<div class="featured">' +
      moonSVG(n) +
      phaseName(n) +
      '<small>' +
      lit(n) +
      ' lit</small></div>' +
      facts([
        ['Sunrise', time(d.rise)],
        ['Sunset', time(d.set)],
        ['Moonrise', time(d.up)],
        ['Moonset', time(d.down)],
        ['Astronomical dawn', time(dawn), 'The Sun reaches 18° below the horizon before sunrise.'],
        ['Astronomical dusk', time(dark), 'The Sun drops 18° below the horizon after sunset.'],
      ]) +
      '<p class="subtle">Local times for ' +
      dayShort(n) +
      '. A dash means there is no crossing today. Nearby hills and buildings may change your view.</p><h3>Upcoming Moon phases</h3>' +
      events +
      '<button data-action="sky" class="primary">' +
      icon('orbit') +
      'Night Sky</button>'
  );
}

// Interactive star map
let catalogue = null,
  skyPoints = [],
  skyLabels = [],
  showLines = true,
  skyTime = 0,
  skyGroup = 'planets',
  celestials = [],
  listed = [],
  satRecords = [],
  satAbove = [],
  passes = [],
  meteorList = [],
  satUpdated = 0,
  satRequested = false,
  skyInitialized = false,
  chartReady = false,
  activeObject = null;
const skyNow = () => skyTime || nowSec();
function resetSky() {
  skyTime = 0;
  activeObject = null;
  meteorList = [];
  passes = [];
  satUpdated = 0;
  satAbove = [];
  skyInitialized = false;
}
const bodyInfo = {
  Mercury: ['#c6afa1', 'Closest planet to the Sun. It usually appears low in twilight.'],
  Venus: ['#ffe1a0', 'Bright, cloud-covered Venus appears as a morning or evening star.'],
  Mars: ['#fa926b', 'Iron oxides on its surface give Mars a rusty hue.'],
  Jupiter: ['#ffce93', 'The largest planet. A small telescope can reveal its four Galilean moons.'],
  Saturn: [
    '#f2da9a',
    'A gas giant with rings made largely of ice particles. A telescope can resolve the rings.',
  ],
  Uranus: [
    '#9edadd',
    'A pale ice giant rotating almost on its side. Binoculars are usually needed.',
  ],
  Neptune: ['#789bfa', 'The most distant planet in the Solar System. A telescope is needed.'],
  Moon: ['#fff6df', 'Earth’s natural satellite. Its phase changes as it travels around us.'],
  Sun: ['#ffc55c', 'Our nearest star. Never look directly at the Sun.'],
};
function planet(name, t) {
  const when = asDate(t),
    o = obs(),
    eq = A.Equator(name, when, o, true, true),
    j = A.Equator(name, when, o, false, true);
  const pos = A.Horizon(when, o, eq.ra, eq.dec, 'normal'),
    con = A.Constellation(j.ra, j.dec).name;
  return {
    name,
    con,
    body: true,
    alt: pos.altitude,
    az: pos.azimuth,
    color: bodyInfo[name][0],
    dist: eq.dist,
    mag: A.Illumination(name, when).mag,
  };
}
function hor(ra, dec, t) {
  const d = asDate(t),
    rotation = A.Rotation_EQJ_HOR(d, obs());
  const project = A.HorizonFromVector(
    A.RotateVector(rotation, A.VectorFromSphere(new A.Spherical(dec, ra, 1), d)),
    ''
  );
  return { alt: project.lat, az: project.lon };
}
function showSkyDetail(p) {
  if (!p) return;
  const t = skyNow(),
    c = p.con;
  const fields = [
    [
      'Altitude',
      decl(p.alt),
      'Angle above the horizon. 90° means straight overhead, while a negative value means below the horizon.',
    ],
    [
      'Direction',
      dir(p.az) + ' · ' + decl(p.az),
      'Azimuth is the compass bearing clockwise from true north.',
    ],
    ['Magnitude', val(p.mag, '', 2), 'Smaller and more negative numbers mean brighter objects.'],
    ['Constellation', esc(c)],
  ];
  let copy = '';
  if (p.body) {
    const near = p.name === 'Moon',
      dist = near
        ? Math.round(p.dist * 149597870.7).toLocaleString() + ' km'
        : val(p.dist, ' AU', 3);
    copy =
      bodyInfo[p.name][1] + ' ' + (near ? phaseName(t) + ' · ' + lit(t) + ' illuminated.' : '');
    fields.push(
      ['Distance', dist, 'One astronomical unit is roughly the average Earth–Sun distance.'],
      ['Next rise', stamp(rise(p.name, 1, t, 2))],
      ['Next set', stamp(rise(p.name, -1, t, 2))]
    );
  } else {
    const s = p.star,
      group = catalogue.stars.filter((r) => r[4] === s[4] && r !== s && r[7]).slice(0, 4);
    fields.push(
      [
        'Distance',
        s[5] ? s[5].toLocaleString() + ' ly' : 'Unknown',
        'A light-year is how far light travels in one year.',
      ],
      [
        'Spectral class',
        esc(s[6]) || 'Unclassified',
        'O, B, A, F, G, K and M are stellar classes from hotter to cooler.',
      ],
      [
        'Right ascension',
        val(s[1] / 15, ' h', 3),
        'Eastward sky coordinate measured in hours, at epoch J2000.',
      ],
      [
        'Declination',
        val(s[2], '°', 2),
        'Angle north or south of the celestial equator, at epoch J2000.',
      ]
    );
    copy =
      'A ' +
      stellarColor(s) +
      ' star in ' +
      esc(c) +
      '. ' +
      (s[5] ? 'Its light takes about ' + s[5].toLocaleString() + ' years to reach Earth. ' : '') +
      (group.length
        ? 'Other named stars in this constellation include ' +
          group.map((r) => esc(r[0])).join(', ') +
          '.'
        : '');
  }
  modal(
    p.name,
    '<p>' +
      copy +
      '</p>' +
      facts(fields) +
      '<p class="subtle">' +
      stamp(t) +
      ' · ' +
      esc(place.name) +
      '. ' +
      (p.alt < 0
        ? 'Below the horizon.'
        : 'Above the horizon. Daylight, cloud and light pollution affect visibility.') +
      '</p>'
  );
}
function stellarColor(s) {
  return s[8] < 0
    ? 'blue-white'
    : s[8] < 0.4
      ? 'white'
      : s[8] < 0.75
        ? 'yellow-white'
        : s[8] < 1.2
          ? 'golden'
          : 'orange-red';
}
function blurb(p) {
  return (
    p.name +
    ' · ' +
    p.con +
    '\n' +
    decl(p.alt) +
    ' ' +
    dir(p.az) +
    ' · magnitude ' +
    val(p.mag, '', 2) +
    '\n' +
    (p.body
      ? bodyInfo[p.name][1]
      : (p.star[6] || stellarColor(p.star)) +
        ' star' +
        (p.star[5] ? ' · ' + p.star[5].toLocaleString() + ' light-years away' : '') +
        '. Tap for details.')
  );
}
function drawSky() {
  const canvas = $('#skymap');
  if (!canvas || !skyPage() || !catalogue) return;
  const t = skyNow(),
    date = asDate(t),
    dim = canvas.clientWidth;
  if (!dim) return;
  const scale = Math.min(devicePixelRatio || 1, 2),
    mid = dim / 2,
    R = mid - 23;
  canvas.width = dim * scale;
  canvas.height = dim * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const circle = (x, y, r, fill, stroke) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };
  const xy = (alt, az) => {
    let r = ((90 - alt) / 90) * R;
    return { x: mid - r * Math.sin(az * rad), y: mid - r * Math.cos(az * rad) };
  };
  const gradient = ctx.createRadialGradient(mid, mid, 0, mid, mid, R);
  gradient.addColorStop(0, '#101426');
  gradient.addColorStop(0.58, '#20203e');
  gradient.addColorStop(1, '#534358');
  circle(mid, mid, R, gradient, '#d5c4d36e');
  ctx.setLineDash([2, 7]);
  ctx.lineWidth = 1;
  [1 / 3, 2 / 3].forEach((f) => circle(mid, mid, R * f, null, '#e6e1ff40'));
  ctx.beginPath();
  ctx.moveTo(mid - R, mid);
  ctx.lineTo(mid + R, mid);
  ctx.moveTo(mid, mid - R);
  ctx.lineTo(mid, mid + R);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#eee1d3';
  ctx.font = '600 14px DM';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ['N', 'W', 'S', 'E'].forEach((label, i) =>
    ctx.fillText(
      label,
      mid + Math.sin((i * Math.PI) / 2) * (R + 14),
      mid - Math.cos((i * Math.PI) / 2) * (R + 14)
    )
  );
  const rot = A.Rotation_EQJ_HOR(date, obs());
  const project = (ra, dec) => {
    const v = A.HorizonFromVector(
      A.RotateVector(rot, A.VectorFromSphere(new A.Spherical(dec, ra, 1), date)),
      ''
    );
    return { alt: v.lat, az: v.lon, ...xy(v.lat, v.lon) };
  };
  ctx.save();
  ctx.beginPath();
  ctx.arc(mid, mid, R, 0, Math.PI * 2);
  ctx.clip();
  const names = [];
  if (showLines) {
    ctx.strokeStyle = '#d3c7eb61';
    ctx.lineWidth = 0.85;
    for (const [code, lines] of Object.entries(catalogue.lines)) {
      let points = [];
      for (const line of lines) {
        let last;
        for (const [ra, dec] of line) {
          let p = project(ra, dec);
          if (p.alt > 3) points.push(p);
          if (last && (p.alt >= 0 || last.alt >= 0)) {
            ctx.beginPath();
            ctx.moveTo(last.x, last.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
          last = p;
        }
      }
      if (points.length > 4)
        names.push({
          name: catalogue.names[code],
          x: points.reduce((n, p) => n + p.x, 0) / points.length,
          y: points.reduce((n, p) => n + p.y, 0) / points.length,
          weight: points.length,
        });
    }
  }
  skyPoints = [];
  for (const star of catalogue.stars) {
    const [name, ra, dec, mag, abbr, dist, spec, named, ci] = star,
      p = project(ra, dec);
    if (p.alt < 0) continue;
    let size = Math.max(0.52, 2.2 - mag * 0.34) * (dim < 380 ? 0.79 : 1);
    const color = ci < 0 ? '#bad8ff' : ci > 0.98 ? '#ffd8ae' : '#fff9ed';
    if (mag < 2) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 7;
    }
    ctx.globalAlpha = Math.max(0.42, 1 - (mag - 2.3) * 0.15);
    circle(p.x, p.y, size, color);
    ctx.shadowBlur = 0;
    skyPoints.push({ ...p, name, con: catalogue.names[abbr] || abbr, star, mag, size });
  }
  ctx.globalAlpha = 1;
  celestials = Object.keys(bodyInfo).map((n) => planet(n, t));
  let up = celestials.filter((p) => p.alt >= 0);
  for (const p of up) {
    Object.assign(p, xy(p.alt, p.az));
    p.size = p.name === 'Sun' || p.name === 'Moon' ? 6 : 4;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 12;
    circle(p.x, p.y, p.size, p.color);
    ctx.shadowBlur = 0;
    circle(p.x, p.y, p.size + 3, null, p.color + '90');
  }
  ctx.restore();
  const labels = [];
  skyLabels = [];
  function label(p, str, color, font, Y) {
    ctx.font = font;
    ctx.textAlign = 'center';
    let w = ctx.measureText(str).width + 10,
      xx = Math.max(w / 2, Math.min(dim - w / 2, p.x)),
      yy = p.y + Y;
    if (
      yy < 9 ||
      yy > dim - 8 ||
      labels.some((q) => Math.abs(q.x - xx) < (q.w + w) / 2 && Math.abs(q.y - yy) < 16)
    )
      return;
    labels.push({ w, x: xx, y: yy });
    if (p.star || p.body) skyLabels.push({ w, x: xx, y: yy, p });
    ctx.strokeStyle = '#161328bb';
    ctx.lineWidth = 3;
    ctx.strokeText(str, xx, yy);
    ctx.fillStyle = color;
    ctx.fillText(str, xx, yy);
  }
  up.forEach((p) => label(p, p.name, '#ffe3b7', '600 13px DM', -16));
  skyPoints
    .filter((p) => p.mag < (dim > 450 ? 1.5 : 0.8) && p.star[7])
    .forEach((p) => label(p, p.name, '#fff5ed', '500 12px DM', -11));
  if (showLines)
    names
      .sort((a, b) => b.weight - a.weight)
      .slice(0, dim > 450 ? 12 : 5)
      .forEach((p) => label(p, p.name.toUpperCase(), '#e6d6e5cc', '500 12px DM', 12));
  skyPoints.push(...up);
  if (activeObject) {
    const o = skyPoints.find((p) => p.name === activeObject);
    if (o) {
      ctx.lineWidth = 1.6;
      circle(o.x, o.y, 12, null, '#ffe5b3');
    }
  }
  const sun = celestials.at(-1),
    cloud = weather?.hourly.cloud_cover[weather.hourly.time.findIndex((x) => x >= t)];
  $('#skyLight').textContent =
    (sun.alt > 0
      ? 'Daylight hides most stars.'
      : sun.alt > -12
        ? 'Twilight may hide faint stars.'
        : 'Dark sky above the horizon.') + (cloud != null ? ' Cloud cover ' + cloud + '%.' : '');
  $('#skyStamp').textContent = stamp(t);
  drawIndex();
}
function drawIndex() {
  if (!catalogue || !$('#objects')) return;
  const stars = skyPoints.filter((p) => p.star && p.star[7]);
  const group =
    skyGroup === 'planets'
      ? celestials.filter((p) => !['Sun', 'Moon'].includes(p.name)).sort((a, b) => b.alt - a.alt)
      : stars;
  const keys = new Set();
  listed =
    skyGroup === 'groups'
      ? skyPoints.filter((p) => p.star && !keys.has(p.con) && keys.add(p.con))
      : group;
  $('#objects').innerHTML = listed
    .map((p, i) => {
      const title = skyGroup === 'groups' ? p.con : p.name;
      const info = skyGroup === 'groups' ? p.name : p.con;
      return (
        '<button data-object="' +
        i +
        '" ' +
        tipAttr(skyGroup === 'groups' ? p.con + ' · Select to explore its stars.' : blurb(p)) +
        '><i style="--star:' +
        (p.color || '#ffe0ab') +
        '"></i><span>' +
        esc(title) +
        '<small>' +
        esc(info) +
        '</small></span><b>' +
        (p.alt < 0 ? 'Below horizon' : decl(p.alt) + ' ' + dir(p.az)) +
        '</b>' +
        icon('chevron-right') +
        '</button>'
      );
    })
    .join('');
  $$('[data-group]').forEach((b) => toggle(b, b.dataset.group === skyGroup));
}
function mapEvents() {
  const canvas = $('#skymap');
  function nearest(e) {
    const r = canvas.getBoundingClientRect(),
      x = e.clientX - r.x,
      y = e.clientY - r.y;
    const label = skyLabels.find((q) => Math.abs(q.x - x) < q.w / 2 && Math.abs(q.y - y) < 7);
    if (label) return label.p;
    let match,
      dist = Infinity;
    for (const p of skyPoints) {
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < Math.max(6, p.size + 5) && d - p.size < dist) {
        match = p;
        dist = d - p.size;
      }
    }
    return match;
  }
  canvas.onpointermove = (e) => {
    if (e.pointerType === 'touch') return;
    const p = nearest(e);
    canvas.style.cursor = p ? 'pointer' : 'crosshair';
    if (p) showTip(blurb(p), e.clientX, e.clientY);
    else hideTip();
  };
  canvas.onpointerleave = hideTip;
  canvas.onclick = (e) => {
    const p = nearest(e);
    if (p) {
      activeObject = p.name;
      drawSky();
      showSkyDetail(p);
    }
  };
  $('#skyRange').oninput = (e) => {
    skyTime = +e.target.value ? nowSec() + Number(e.target.value) * 60 : 0;
    activeObject = null;
    drawSky();
  };
}
function groupInfo(p) {
  const stars = skyPoints.filter((q) => q.star && q.con === p.con);
  modal(
    p.con,
    '<p>' +
      stars.length +
      ' catalogued stars in this constellation are above the horizon at ' +
      time(skyNow()) +
      '. Select a star to see its distance and brightness.</p>' +
      stars
        .map(
          (q) =>
            '<button class="datarow" data-star="' +
            skyPoints.indexOf(q) +
            '"><b>' +
            esc(q.name) +
            '</b><span>' +
            decl(q.alt) +
            ' ' +
            dir(q.az) +
            '</span>' +
            icon('chevron-right') +
            '</button>'
        )
        .join('')
  );
}
const showers = [
  ['Quadrantids', 1, 4, 283.15, 230, 49, 'Boötes'],
  ['Lyrids', 4, 22, 32.32, 271, 34, 'Lyra'],
  ['Eta Aquariids', 5, 6, 45.5, 338, -1, 'Aquarius'],
  ['Southern Delta Aquariids', 7, 31, 128, 340, -16, 'Aquarius'],
  ['Perseids', 8, 13, 140, 48, 58, 'Perseus'],
  ['Draconids', 10, 9, 195.4, 263, 56, 'Draco'],
  ['Orionids', 10, 22, 208, 95, 16, 'Orion'],
  ['Southern Taurids', 11, 6, 223, 52, 15, 'Taurus'],
  ['Northern Taurids', 11, 13, 230, 58, 22, 'Taurus'],
  ['Leonids', 11, 18, 235.27, 152, 22, 'Leo'],
  ['Geminids', 12, 14, 262.2, 112, 33, 'Gemini'],
  ['Ursids', 12, 22, 270.7, 217, 76, 'Ursa Minor'],
];

// Meteor showers
function meteorWindows() {
  const t = nowSec(),
    yr = new Date().getUTCFullYear();
  const peaks = [];
  for (const year of [yr, yr + 1])
    for (const [name, mo, day, L, ra, dec, con] of showers) {
      const near = Date.UTC(year, mo - 1, day) / 1000;
      if (near < t - 4 * 86400) continue;
      // IMO longitudes refer to J2000. Precess to the ecliptic of date for the longitude search.
      const longitude = L + 0.01397 * ((near - 946728000) / 31557600);
      const peak = seconds(A.SearchSunLongitude(longitude, asDate(near - 4 * 86400), 8));
      if (peak && peak > t - 16 * 3600) peaks.push({ name, peak, ra, dec, con });
    }
  meteorList = peaks.sort((a, b) => a.peak - b.peak).slice(0, 4);
  for (const m of meteorList) {
    let best = -1;
    for (
      let tm = Math.ceil(Math.max(t, m.peak - 18 * 3600) / 1800) * 1800;
      tm <= m.peak + 18 * 3600;
      tm += 1800
    ) {
      const radiant = hor(m.ra, m.dec, tm);
      if (radiant.alt < 8) continue;
      if (planet('Sun', tm).alt > -12) continue;
      const moon = planet('Moon', tm),
        glare = moon.alt > 0 ? A.Illumination('Moon', asDate(tm)).phase_fraction : 0;
      let score =
        Math.sin(radiant.alt * rad) * Math.exp(-Math.abs(tm - m.peak) / 64000) * (1 - 0.55 * glare);
      if (score > best) {
        best = score;
        m.when = tm;
        m.pos = radiant;
        m.glare = glare;
      }
    }
  }
}
function renderMeteors() {
  if (!meteorList.length) meteorWindows();
  $('#meteors').innerHTML = meteorList
    .map(
      (m, i) =>
        '<button data-meteor="' +
        i +
        '" class="astroRow" ' +
        tipAttr(
          'Local viewing suggestion based on darkness, Moon glare and the height of the radiant. Individual meteors cannot be timed.'
        ) +
        '><span>' +
        m.name +
        '<small>Radiant in ' +
        m.con +
        '</small></span><b>' +
        (m.when ? stamp(m.when) : 'Poor local view') +
        '</b>' +
        icon('chevron-right') +
        '</button>'
    )
    .join('');
}
function meteorInfo(i) {
  const m = meteorList[i];
  modal(
    m.name,
    '<p>A meteor shower happens when Earth crosses a stream of debris. The streaks appear to come from a point called the radiant, in ' +
      m.con +
      '.</p>' +
      facts([
        ['Estimated peak', stamp(m.peak)],
        ['Try looking around', m.when ? stamp(m.when) : 'No dark window'],
        ['Radiant', m.pos ? decl(m.pos.alt) + ' ' + dir(m.pos.az) : 'Too low or too bright'],
        ['Moon', m.when ? (m.glare === 0 ? 'Below horizon' : lit(m.when) + ' lit') : '—'],
      ]) +
      '<p>Use a wide, dark part of the sky away from direct lights. You can see meteors far from the radiant. Cloud and haze can spoil the view.</p><p class="subtle">The local suggestion uses a dark half-hour sample near the expected annual maximum. The peak and viewing time are estimates. Individual meteors cannot be predicted.</p>'
  );
}
const aliases = { 'ISS (ZARYA)': 'ISS', 'CSS (TIANHE)': 'Tiangong', HST: 'Hubble' };

// Satellite positions and pass predictions
function tleRecords(txt) {
  const a = txt.trim().split(/\r?\n/),
    out = [];
  for (let j = 0; j + 2 < a.length; j += 3) {
    let [name, l1, l2] = a.slice(j, j + 3).map((s) => s.trim());
    if (
      !l1.startsWith('1 ') ||
      !l2.startsWith('2 ') ||
      /R\/B|DEB|CENTAUR|SL-|AGEN|FALCON|TITAN|ATLAS|ARIANE|COSMOS|DELTA|CZ-|BREEZE|MODULE/.test(
        name
      )
    )
      continue;
    try {
      const rec = satellite.twoline2satrec(l1, l2),
        epoch = (rec.jdsatepoch - 2440587.5) * 86400;
      if (!finite(epoch) || Math.abs(nowSec() - epoch) > 7 * 86400) continue;
      out.push({ name: aliases[name] || name, rec, epoch });
    } catch {}
  }
  return out;
}
function satPosition(p, t) {
  const date = asDate(t),
    position = satellite.propagate(p.rec, date)?.position;
  if (!position) return null;
  const gmst = satellite.gstime(date),
    ecf = satellite.eciToEcf(position, gmst);
  const look = satellite.ecfToLookAngles(
    {
      latitude: place.lat * rad,
      longitude: place.lon * rad,
      height: Math.max(0, weather?.elevation || 0) / 1000,
    },
    ecf
  );
  return {
    ...p,
    alt: look.elevation / rad,
    az: look.azimuth / rad,
    distance: look.rangeSat,
    height: satellite.eciToGeodetic(position, gmst).height,
  };
}
function satPredictions() {
  const t = nowSec();
  passes = [];
  for (const rec of satRecords.filter((p) =>
    ['ISS', 'Tiangong', 'Hubble', 'TERRA', 'AQUA', 'NOAA 20 (JPSS-1)', 'SUOMI NPP'].includes(p.name)
  )) {
    let start = null,
      best = null;
    for (let time = t; time < t + 86400; time += 30) {
      let p = satPosition(rec, time);
      if (p && p.alt >= 10) {
        if (!start) start = time;
        if (!best || p.alt > best.alt) best = { ...p, at: time };
      } else if (start) {
        if (start !== t) passes.push({ ...best, start, end: time });
        start = null;
        best = null;
      }
    }
  }
  passes.sort((a, b) => a.start - b.start);
  satUpdated = t;
}
function renderSat() {
  if (!$('#above')) return;
  const t = nowSec();
  satRecords = satRecords.filter((p) => Math.abs(t - p.epoch) <= 7 * 86400);
  if (!satRecords.length) {
    $('#satCount').textContent = 'Orbital updates are unavailable';
    $('#above').innerHTML = '<p class="subtle">No recent orbital data available.</p>';
    $('#passes').innerHTML = '';
    return;
  }
  if (!$('#above').matches(':focus-within'))
    satAbove = satRecords
      .map((p) => satPosition(p, t))
      .filter((p) => p && p.alt >= 0)
      .sort((a, b) => b.alt - a.alt);
  function satRow(p, i, pass = false) {
    return (
      '<button class="astroRow" data-' +
      (pass ? 'pass' : 'sat') +
      '="' +
      i +
      '" ' +
      tipAttr(
        (pass ? 'Pass above 10° · ' : 'Above the horizon now · ') +
          decl(p.alt) +
          ' toward ' +
          dir(p.az, true) +
          '. Orbital elements from ' +
          stamp(p.epoch) +
          '.'
      ) +
      '><span>' +
      esc(p.name) +
      '<small>' +
      (pass ? stamp(p.start) : Math.round(p.distance).toLocaleString() + ' km away') +
      '</small></span><b>' +
      decl(p.alt) +
      ' ' +
      dir(p.az) +
      '</b>' +
      icon('chevron-right') +
      '</button>'
    );
  }
  $('#satCount').textContent =
    satAbove.length + ' of ' + satRecords.length + ' tracked objects above the horizon';
  if (!$('#above').matches(':focus-within'))
    $('#above').innerHTML = satAbove.length
      ? satAbove.map((p, i) => satRow(p, i)).join('')
      : '<p class="subtle">No tracked satellites above the horizon right now.</p>';
  if (!$('#passes').matches(':focus-within') && (!satUpdated || t - satUpdated > 300)) {
    satPredictions();
  }
  if (!$('#passes').matches(':focus-within')) {
    const html =
      passes
        .filter((p) => p.start > t)
        .map((p) => satRow(p, passes.indexOf(p), true))
        .join('') || '<p class="subtle">No selected passes above 10° in the next day.</p>';
    if ($('#passes').innerHTML !== html) $('#passes').innerHTML = html;
  }
}
async function startSatellites() {
  if (satRequested && Date.now() - satRequested < 7200000) return;
  satRequested = Date.now();
  const cache = read('orbits');
  let raw = cache?.text || bundledOrbits;
  satRecords = tleRecords(raw);
  renderSat();
  if (cache && Date.now() - cache.saved < 7200000 && satRecords.length) return;
  const parts = await Promise.all(
    ['visual', 'weather'].map((g) =>
      fetch('https://celestrak.org/NORAD/elements/gp.php?GROUP=' + g + '&FORMAT=tle', {
        signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(13500) : undefined,
      })
        .then((r) => (r.ok ? r.text() : ''))
        .catch(() => '')
    )
  );
  let txt = parts
    .filter((p) => tleRecords(p).length)
    .join('\n')
    .replace(/\n\s*\n/g, '\n');
  if (tleRecords(txt).length) {
    if (!parts.every((p) => tleRecords(p).length)) txt += '\n' + raw.trim();
    const unique = new Map();
    for (const p of tleRecords(txt)) {
      if (!unique.has(p.rec.satnum)) unique.set(p.rec.satnum, p);
    }
    satRecords = [...unique.values()];
    if (parts.every((p) => tleRecords(p).length)) save('orbits', { text: txt, saved: Date.now() });
    satUpdated = 0;
    renderSat();
  }
}
function satInfo(p, pass) {
  if (!p) return;
  const title = pass ? 'Predicted pass' : 'Above the horizon';
  modal(
    p.name,
    '<p>' +
      title +
      ' · ' +
      esc(place.name) +
      '</p>' +
      facts([
        ...(pass
          ? [
              ['Above 10° from', stamp(p.start)],
              ['Until', time(p.end)],
              ['Highest point', time(p.at)],
            ]
          : []),
        ['Elevation', decl(p.alt)],
        ['Direction', dir(p.az) + ' · ' + decl(p.az)],
        ['Range', val(p.distance, ' km')],
        ['Orbital height', val(p.height, ' km')],
        ['NORAD ID', esc(p.rec.satnum)],
      ]) +
      '<p>These are geometric positions. Seeing the satellite also depends on sunlight, sky brightness and clouds.</p><p class="subtle">SGP4 estimate using CelesTrak elements dated ' +
      stamp(p.epoch) +
      '. Pass times are sampled every 30 seconds.</p>'
  );
}
function tickSky() {
  if (!skyInitialized) return;
  if (satRecords.length && !dialog.open) renderSat();
  if (!skyTime && !dialog.open && nowSec() % 15 === 0 && !$('#objects').matches(':focus-within'))
    drawSky();
  if (Date.now() - satRequested > 7200000) startSatellites();
}

// Night Sky view and controls
function renderSky() {
  if (!skyInitialized) {
    $('#sky').innerHTML =
      '<div class="skyPanel"><div class="mapCol"><div class="mapTop"><h2>' +
      icon('orbit') +
      'Sky map</h2><button class="lineToggle" data-map="lines">Constellations</button></div><canvas id="skymap" aria-label="Star map above the selected location. Explore objects using the lists beside the map."></canvas><p class="mapHelp" id="mapHelp">Hover or tap any star. The centre is overhead, and the edge is the horizon.</p><div class="mapControls"><button data-map="now">Now</button><input type="range" min="0" max="1440" step="15" value="0" id="skyRange" aria-label="Preview sky up to 24 hours ahead"><span id="skyStamp"></span></div></div><div class="objectsCol"><h2>Above ' +
      esc(place.name) +
      '</h2><p id="skyLight"></p><div class="switch skyTabs"><button data-group="planets">Planets</button><button data-group="stars">Stars</button><button data-group="groups">Constellations</button></div><div id="objects"></div></div></div><div class="nightBottom"><section class="panel"><h2>' +
      icon('satellite') +
      'Satellites now</h2><p id="satCount" class="subtle">Tracking selected weather satellites and bright objects</p><div id="above" class="shortList"></div></section><section class="panel"><h2>' +
      icon('radio') +
      'Upcoming passes</h2><p class="subtle">Selected satellites above 10° in the next 24 hours</p><div id="passes" class="shortList"></div></section><section class="panel"><h2>' +
      icon('sparkles') +
      'Meteor showers</h2><p class="subtle">Suggested local viewing times near each expected peak</p><div id="meteors"></div></section><section class="panel"><h2>' +
      icon('moon-star') +
      'Moon & darkness</h2><div id="darkness"></div></section></div>';
    skyInitialized = true;
    mapEvents();
    toggle($('.lineToggle'), showLines);
    renderMeteors();
  }
  const D = daylight(),
    n = nowSec(),
    nextDark = seconds(A.SearchAltitude('Sun', obs(), -1, asDate(n), 2, -18));
  $('#darkness').innerHTML =
    '<div class="featured">' +
    moonSVG(n) +
    phaseName(n) +
    '</div>' +
    facts([
      ['Moonrise', time(D.up)],
      ['Moonset', time(D.down)],
      ['Illumination', lit(n)],
      [
        'Next dark sky',
        stamp(nextDark),
        'Astronomical dusk begins when the Sun is 18 degrees below the horizon.',
      ],
    ]) +
    '<button class="textlink" data-action="daylight">View Sun and Moon calendar</button>';
  if (catalogue) drawSky();
  else if (!chartReady) {
    chartReady = true;
    Promise.resolve(embeddedStars)
      .then((c) => {
        catalogue = c;
        catalogue.names.Ser = 'Serpens';
        drawSky();
      })
      .catch(() => {
        chartReady = false;
        $('#mapHelp').textContent = 'The star catalogue could not load. Refresh to try again.';
      });
  }
  if (satRecords.length) renderSat();
  startSatellites();
}
document.addEventListener('click', (e) => {
  const d = e.target.closest('button')?.dataset;
  if (!d) return;
  if (d.map === 'lines') {
    showLines = !showLines;
    toggle($('.lineToggle'), showLines);
    drawSky();
  }
  if (d.map === 'now') {
    skyTime = 0;
    $('#skyRange').value = 0;
    activeObject = null;
    drawSky();
  }
  if (d.group) {
    skyGroup = d.group;
    drawIndex();
    $('#objects').scrollTop = 0;
  }
  if (d.object != null) {
    const p = listed[+d.object];
    if (!p) return;
    activeObject = p.name;
    drawSky();
    if (skyGroup === 'groups') groupInfo(p);
    else showSkyDetail(p);
  }
  if (d.star != null) showSkyDetail(skyPoints[+d.star]);
  if (d.meteor != null) meteorInfo(+d.meteor);
  if (d.sat != null) satInfo(satAbove[+d.sat], false);
  if (d.pass != null) satInfo(passes[+d.pass], true);
});

// Location and app state
const local = cities.map(([name, region, lat, lon], i) => ({
  name,
  region,
  lat,
  lon,
  idx: i,
  country: i < 20 || i === 29 ? 'India' : region,
  zone:
    i < 20 || i === 29
      ? 'Asia/Kolkata'
      : [
          'Europe/London',
          'America/New_York',
          'Asia/Tokyo',
          'Europe/Paris',
          'Asia/Dubai',
          'Australia/Sydney',
          'America/Toronto',
          'Asia/Singapore',
          'America/Los_Angeles',
        ][i - 20],
}));
let place = read('lastCity', local[0]),
  zone = place.zone || 'UTC',
  unit = read('units', 'C'),
  series = 'temp',
  offset = 0,
  weather = null,
  airData = null,
  generation = 0,
  pending = false,
  live = false,
  liveAir = false,
  watch = null,
  lastTry = 0,
  selected = [],
  timer,
  globalTimer,
  typing,
  searching = 0;
const starred = read('bookmarks', []),
  input = $('#query'),
  res = $('#results'),
  dialog = $('#modal');
const same = (l, r) => l.lat === r.lat && l.lon === r.lon,
  placeName = (p) => [p.name, p.region].filter((s, i, a) => s && a.indexOf(s) === i).join(', ');
const toggle = (b, on) => {
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', String(on));
};
const skyPage = () => location.hash === '#sky';
const noMotion = matchMedia('(prefers-reduced-motion:reduce)');

// Notifications, dialogs and tooltips
function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (el.hidden = true), 4400);
}
function modal(title, body) {
  hideTip();
  closeSearch();
  $('#dialogTitle').textContent = title;
  $('#dialogBody').innerHTML = body;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('locking');
}
dialog.addEventListener('close', () => {
  document.body.classList.remove('locking');
  hideTip();
});
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  }
});
const tip = $('#tip');
function hideTip() {
  tip.hidden = true;
  clearTimeout(globalTimer);
}
function showTip(str, x, y) {
  if (!str) return hideTip();
  const parent = dialog.open ? dialog : document.body;
  if (tip.parentNode !== parent) parent.append(tip);
  tip.textContent = str;
  tip.hidden = false;
  const w = tip.offsetWidth,
    h = tip.offsetHeight;
  const left = Math.max(10, Math.min(innerWidth - w - 12, x - w / 2)),
    top = y - h - 22 < 6 ? Math.min(innerHeight - h - 8, y + 23) : y - h - 22;
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}
document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return;
  const b = e.target.closest('[data-tip]');
  if (!b || b.contains(e.relatedTarget)) return;
  hideTip();
  globalTimer = setTimeout(() => {
    if (b.isConnected) showTip(b.dataset.tip, e.clientX, e.clientY);
  }, 260);
});
document.addEventListener('pointerout', (e) => {
  const b = e.target.closest('[data-tip]');
  if (b && !b.contains(e.relatedTarget)) hideTip();
});
document.addEventListener('focusin', (e) => {
  let b = e.target.closest('[data-tip]');
  if (b && b.matches(':focus-visible')) {
    let r = b.getBoundingClientRect();
    showTip(b.dataset.tip, r.x + r.width / 2, r.y);
  }
});
document.addEventListener('focusout', hideTip);
document.addEventListener('pointerdown', (e) => {
  hideTip();
  if (!e.target.closest('.searchbox')) closeSearch();
});
document.addEventListener('scroll', hideTip, true);
window.addEventListener(
  'scroll',
  () => {
    if (!noMotion.matches && scrollY < 1000)
      document.body.style.setProperty('--drift', Math.min(90, scrollY * 0.14) + 'px');
  },
  { passive: true }
);

// Saved locations and city search
function saveView() {
  const exists = starred.some((p) => same(p, place)),
    b = $('#save');
  const label = exists ? 'Remove this location from Saved' : 'Save this location on this device';
  b.innerHTML = icon(exists ? 'bookmark-check' : 'bookmark');
  toggle(b, exists);
  b.dataset.tip = label;
  b.setAttribute('aria-label', label);
  const gps = $('#gps');
  gps.classList.toggle('active', watch != null);
  gps.dataset.tip =
    watch == null
      ? 'Use my live location. Approximate coordinates go to Open-Meteo for the local forecast.'
      : 'Following your device. Click to stop sharing your location.';
  gps.setAttribute('aria-label', watch == null ? 'Use my location' : 'Stop following location');
}
function savedList() {
  modal(
    'Saved locations',
    starred.length
      ? starred
          .map(
            (p, i) =>
              '<div class="savedRow"><button class="result" data-saved="' +
              i +
              '">' +
              icon('map-pin') +
              '<span>' +
              esc(placeName(p)) +
              '<small>' +
              esc(p.country) +
              ' · ' +
              coords(p) +
              '</small></span>' +
              (same(p, place) ? icon('check') : '') +
              '</button><button class="miniBtn" data-remove="' +
              i +
              '" aria-label="Remove ' +
              esc(p.name) +
              '">' +
              icon('x') +
              '</button></div>'
          )
          .join('')
      : '<p>Save a city using the bookmark next to its name. You can return to it here on this device.</p><button class="primary" data-action="save">' +
          icon('bookmark') +
          'Save ' +
          esc(place.name) +
          '</button>'
  );
}
function coords(p) {
  return (
    Math.abs(p.lat).toFixed(3) +
    '°' +
    (p.lat < 0 ? ' S' : ' N') +
    ', ' +
    Math.abs(p.lon).toFixed(3) +
    '°' +
    (p.lon < 0 ? ' W' : ' E')
  );
}
function closeSearch() {
  res.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  clearTimeout(typing);
  searching++;
}
function results(list, heading, more = '') {
  selected = list.slice(0, 12);
  res.innerHTML =
    '<button class="result" data-action="gps">' +
    icon('locate-fixed') +
    '<span>' +
    (watch != null ? 'Stop following my location' : 'Use my live location') +
    '<small>' +
    (watch != null ? coords(place) : 'Share approximate coordinates with Open-Meteo') +
    '</small></span></button><div class="hint">' +
    heading +
    '</div>' +
    selected
      .map(
        (p, i) =>
          '<button class="result" data-pick="' +
          i +
          '">' +
          icon('map-pin') +
          '<span>' +
          esc(p.name) +
          '<small>' +
          esc([...new Set([p.region, p.country])].filter(Boolean).join(', ')) +
          '</small></span></button>'
      )
      .join('') +
    (more ? '<div class="hint">' + more + '</div>' : '');
  res.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
function search() {
  const id = ++searching;
  clearTimeout(typing);
  let q = input.value.trim().toLowerCase();
  if (!q) {
    results(local.slice(0, 7), 'In and around Punjab');
    return;
  }
  let cap = Object.hasOwn(capital, q) ? capital[q] : null;
  const list = local.filter(
    (p) =>
      [p.name, p.region, placeName(p), p.country].some((t) => t.toLowerCase().startsWith(q)) ||
      p.name === cap
  );
  if (cap) list.sort((p, r) => (r.name === cap) - (p.name === cap));
  if (q.length < 2) {
    results(list, 'Type at least two letters');
    return;
  }
  results(list, 'Searching worldwide…');
  typing = setTimeout(async () => {
    try {
      const data = await json(
        'https://geocoding-api.open-meteo.com/v1/search?name=' +
          encodeURIComponent(cap || q) +
          '&count=12&language=en&format=json'
      );
      if (id !== searching) return;
      let found = (data.results || []).map((p) => ({
        name: p.name,
        region: p.admin1?.toLowerCase().includes(p.name.toLowerCase())
          ? p.country
          : p.admin1 || p.country,
        country: p.country,
        lat: +p.latitude.toFixed(4),
        lon: +p.longitude.toFixed(4),
        zone: p.timezone || 'UTC',
      }));
      found = found.filter(
        (p) => !list.some((r) => Math.abs(r.lat - p.lat) < 0.08 && Math.abs(r.lon - p.lon) < 0.08)
      );
      let all = cap
        ? [
            ...found.filter((p) => p.country?.toLowerCase() === q),
            ...list,
            ...found.filter((p) => p.country?.toLowerCase() !== q),
          ]
        : [...list, ...found];
      results(
        all,
        all.length
          ? cap
            ? 'Capital and matching places'
            : 'Matching places'
          : 'No places found. Try a nearby town or postal code.'
      );
    } catch {
      if (id === searching)
        results(
          list,
          list.length ? 'Available locations' : 'Search is unavailable. Try again later.',
          list.length ? 'Worldwide search could not connect.' : ''
        );
    }
  }, 280);
}
input.addEventListener('input', search);
input.addEventListener('focus', search);
input.addEventListener('click', () => {
  if (res.hidden) search();
});
$('.searchbox').addEventListener('focusout', (e) => {
  if (!e.currentTarget.contains(e.relatedTarget))
    setTimeout(() => {
      if (!$('.searchbox').contains(document.activeElement)) closeSearch();
    }, 10);
});
document.addEventListener('keydown', (e) => {
  if (dialog.open) return;
  if (e.key === '/' && !e.target.matches('input')) {
    e.preventDefault();
    input.focus();
    input.select();
  }
  if (e.key === 'Escape') {
    closeSearch();
    input.blur();
    hideTip();
  }
  if (!res.hidden) {
    const btns = $$('#results button');
    const idx = btns.indexOf(e.target);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const to = idx + (e.key === 'ArrowDown' ? 1 : -1);
      (btns[to] || input).focus();
    }
    if (e.target === input && e.key === 'Enter' && selected.length) {
      choose(selected[0]);
    }
  }
});

// Device location and city selection
function stopGPS() {
  if (watch != null) navigator.geolocation.clearWatch(watch);
  watch = null;
  saveView();
}
function gps() {
  closeSearch();
  if (watch != null) {
    stopGPS();
    toast('Location tracking stopped.');
    return;
  }
  if (!window.isSecureContext || !navigator.geolocation) {
    toast('Location is unavailable here. Use Live Server or search for your city.');
    return;
  }
  toast('Waiting for your device location…');
  watch = navigator.geolocation.watchPosition(
    ({ coords: c }) => {
      const lat = +c.latitude.toFixed(3),
        lon = +c.longitude.toFixed(3);
      if (place.gps && Math.abs(place.lat - lat) + Math.abs(place.lon - lon) < 0.004) return;
      choose(
        {
          name: 'My location',
          region: '',
          lat,
          lon,
          zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          gps: true,
        },
        true
      );
      toast('Following your location · ' + coords(place));
    },
    (err) => {
      stopGPS();
      toast(
        err.code === 1
          ? 'Location access was blocked. Allow location or use a city search. You can also try VS Code Live Server.'
          : 'Could not find your location. Try again outdoors or search for a city.'
      );
    },
    { enableHighAccuracy: true, maximumAge: 30000, timeout: 18000 }
  );
  saveView();
}
function choose(p, following = false) {
  if (!p) return;
  if (!following) stopGPS();
  if (dialog.open) dialog.close();
  input.value = '';
  input.blur();
  closeSearch();
  place = p;
  zone = p.zone || 'UTC';
  if (!p.gps) save('lastCity', p);
  weather = airData = null;
  offset = 0;
  live = liveAir = false;
  resetSky();
  window.scrollTo({ top: 0, behavior: 'instant' });
  refresh(true);
}

// Weather requests, cache and refresh status
async function json(url) {
  const r = await fetch(url, {
    signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(12000) : undefined,
  });
  if (!r.ok) throw Error('Data service unavailable');
  return r.json();
}
function updateStatus() {
  const b = $('#status'),
    c = cur();
  const label = weather
    ? stale()
      ? 'Saved · ' + (dayShort(c.time) === dayShort(nowSec()) ? time(c.time) : dayShort(c.time))
      : live
        ? 'Live'
        : 'Cached'
    : pending
      ? 'Updating'
      : 'Offline';
  b.style.setProperty('--dot', !weather || stale() || !live ? '#ae7135' : '#398465');
  b.innerHTML =
    esc(label) +
    ' ' +
    icon('refresh-cw', pending ? 'style="animation:spin 2s linear infinite"' : '');
  b.dataset.tip =
    (weather ? 'Weather model · ' + stamp(c.time) + '. ' : '') +
    (air().time ? (liveAir ? '' : 'Cached ') + 'US AQI · ' + stamp(air().time) + '. ' : '') +
    'Checks every minute while open. Click to refresh.';
}
function updateClock() {
  const t = nowSec();
  $('#date').textContent =
    week(t) + ', ' + fmt(t, { day: 'numeric' }) + ' ' + fmt(t, { month: 'long' });
  $('#clock').textContent = fmt(t, { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  $('#clock').dataset.tip = zone.replaceAll('_', ' ') + ' · ' + coords(place);
}
function render() {
  $('#city').textContent = placeName(place);
  document.title = place.name + ' • Solara ' + (skyPage() ? 'Night Sky' : 'Weather');
  $$('[data-unit]').forEach((b) => toggle(b, b.dataset.unit === unit));
  updateClock();
  updateStatus();
  saveView();
  renderWeather();
  renderSunMoon();
  if (skyPage()) renderSky();
}
async function refresh(first = false, manual = false) {
  if (!first && pending) return;
  const g = ++generation;
  pending = true;
  lastTry = Date.now();
  let snapshot = read('lastReport');
  if (first && snapshot && same(snapshot.place, place)) {
    [weather, airData] = snapshot.values;
    if (weather && nowSec() - cur().time > 24 * 3600) weather = airData = null;
    zone = weather?.timezone || zone;
  }
  if (first) render();
  else updateStatus();
  const coord = 'latitude=' + place.lat + '&longitude=' + place.lon;
  const fresh = [false, false];
  let initialized = false;
  async function load(i) {
    if (!manual && !first && i === 1 && liveAir && air().time && nowSec() - air().time < 3600) {
      fresh[i] = true;
      return;
    }
    const request = json(api[i] + coord + query[i]).catch(() => null);
    const data = await request;
    if (g !== generation || !data?.current || !finite(data.current.time)) return;
    if (i === 0 && data.daily && data.hourly) {
      weather = data;
      zone = data.timezone || zone;
      live = true;
    } else if (i === 1) {
      airData = data;
      liveAir = true;
    } else return;
    fresh[i] = true;
    if (weather && first && !initialized) {
      render();
      initialized = true;
    }
  }
  try {
    await Promise.all([load(0), load(1)]);
  } finally {
    if (g === generation) {
      pending = false;
      [live, liveAir] = fresh;
      if (weather && !place.gps) save('lastReport', { place, values: [weather, airData] });
      if (weather && !place.gps && place.zone !== zone) save('lastCity', { ...place, zone });
      render();
      if (manual)
        toast(
          live
            ? 'Checked just now · Weather model time ' +
                time(cur().time) +
                (liveAir ? '' : ' · Air data unavailable')
            : weather
              ? 'Couldn’t refresh. Showing the saved model time.'
              : 'Couldn’t reach the weather service.'
        );
    }
  }
}

// Page navigation and data credits
function page() {
  const sky = skyPage();
  document.body.classList.toggle('night', sky);
  $('#weather').hidden = sky;
  $('#sky').hidden = !sky;
  $$('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.page === (sky ? 'sky' : 'weather'));
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (dialog.open) dialog.close();
  closeSearch();
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}
function sources() {
  modal(
    'Data & credits',
    '<div class="copy"><p><b>' +
      esc(placeName(place)) +
      '</b><br>' +
      coords(place) +
      ' · ' +
      esc(zone) +
      '</p><p><b>Weather</b> · ' +
      (weather ? stamp(cur().time) : 'Unavailable') +
      '<br><b>Air quality</b> · ' +
      (air().time ? stamp(air().time) : 'Unavailable') +
      '</p><p>Solara checks for weather updates every minute while visible. <a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener">Open-Meteo</a> combines models with different update cycles. Current values use 15-minute steps. In India these can be interpolated from hourly data. The clock ticks every second. Saved readings retain their original model times.</p><p>Hourly US AQI and pollutants come from <a href="https://open-meteo.com/en/docs/air-quality-api" target="_blank" rel="noopener">CAMS via Open-Meteo</a>. Weather and air data are formatted and converted locally under CC BY 4.0. Places from GeoNames via Open-Meteo and country-json. Approximate device coordinates go to Open-Meteo when location is enabled. Bookmarks are stored on this device.</p><p>Sky calculations use Astronomy Engine by Don Cross. Orbital elements from <a href="https://celestrak.org/" target="_blank" rel="noopener">CelesTrak</a> with satellite.js. Meteor timing based on the <a href="https://www.imo.net/calendar/" target="_blank" rel="noopener">International Meteor Organization</a>.</p><p>Stars adapted from the <a href="https://github.com/astronexus/HYG-Database" target="_blank" rel="noopener">HYG database v4.1</a> by David Nash, filtered and converted under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Constellation lines by Olaf Frohn, D3-Celestial. <a href="' +
      catalogueURL +
      '" download="catalog.json">Star catalogue</a>.</p><p>Landscape artwork is illustrative. Icons by Lucide and type by DM Sans. Licences for <a href="assets/licenses/icons-license.txt" download="LICENSE.txt">icons</a>, <a href="assets/licenses/font-license.txt" download="font-license.txt">fonts</a>, <a href="assets/licenses/celestial-license.txt" download="celestial-license.txt">sky lines</a>, <a href="assets/licenses/sat-license.txt" download="sat-license.txt">satellite.js</a> and <a href="assets/licenses/countries-license.txt" download="countries-license.txt">countries</a>.</p></div>'
  );
}

// Dashboard controls and touch gestures
function changeOffset(d) {
  offset += d * Math.max(2, columnCount() - 1);
  renderHours();
}
document.addEventListener('click', (e) => {
  let b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  hideTip();
  if (d.action)
    switch (d.action) {
      case 'save': {
        let i = starred.findIndex((p) => same(p, place));
        if (i >= 0) starred.splice(i, 1);
        else starred.push(place.gps ? { ...place, name: coords(place), gps: false, zone } : place);
        save('bookmarks', starred);
        saveView();
        if (dialog.open) savedList();
        else toast(i >= 0 ? 'Removed from saved locations' : place.name + ' saved');
        break;
      }
      case 'saved':
        savedList();
        break;
      case 'gps':
        gps();
        break;
      case 'search':
        input.focus();
        input.select();
        search();
        break;
      case 'refresh':
        if (!pending) refresh(false, true);
        else toast('Checking for updates…');
        break;
      case 'daylight':
        daylightInfo();
        break;
      case 'close':
        dialog.close();
        break;
      case 'sources':
        sources();
        break;
      case 'sky':
        if (dialog.open) dialog.close();
        if (skyPage()) window.scrollTo({ top: 0 });
        else location.hash = 'sky';
        break;
    }
  if (d.pick != null) choose(selected[+d.pick]);
  if (d.saved != null) choose(starred[+d.saved]);
  if (d.remove != null) {
    $('#toast').hidden = true;
    starred.splice(+d.remove, 1);
    save('bookmarks', starred);
    savedList();
    saveView();
  }
  if (d.unit) {
    unit = d.unit;
    save('units', unit);
    render();
  }
  if (d.series) {
    series = d.series;
    renderHours();
  }
  if (d.move) changeOffset(+d.move);
  if (d.hour != null) showHour(+d.hour);
  if (d.day != null) showDay(+d.day);
  if (d.metric) showMetric(d.metric);
});
let startX, startY;
$('#hours').addEventListener(
  'touchstart',
  (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  },
  { passive: true }
);
$('#hours').addEventListener(
  'touchend',
  (e) => {
    let dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - startY))
      changeOffset(dx < 0 ? 1 : -1);
  },
  { passive: true }
);

// Rain and snow effects
let fx, fxKey;
function weatherAnimation(code) {
  const el = $('#weatherFX'),
    ctx = el.getContext('2d');
  let key = [innerWidth, code, skyPage()].join();
  if (fxKey === key) return;
  fxKey = key;
  cancelAnimationFrame(fx);
  el.width = el.clientWidth;
  el.height = el.clientHeight;
  if (noMotion.matches || skyPage() || !(code >= 51)) return;
  const snow = [71, 73, 75, 77, 85, 86].includes(code),
    particles = Array.from({ length: Math.round(el.width / 8) }, () => ({
      x: Math.random() * el.width,
      y: Math.random() * el.height,
      v: 0.4 + Math.random(),
    }));
  function frame() {
    if (scrollY < el.height) {
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.fillStyle = ctx.strokeStyle = '#fffafa99';
      for (const p of particles) {
        p.y += p.v * (snow ? 0.85 : 6);
        p.x += snow ? Math.sin(p.y / 45) * 0.3 : -1;
        if (p.x < 0) p.x = el.width;
        if (p.y > el.height) {
          p.y = -10;
          p.x = Math.random() * el.width;
        }
        ctx.beginPath();
        if (snow) {
          ctx.arc(p.x, p.y, p.v * 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 2, p.y - 13 * p.v);
          ctx.stroke();
        }
      }
    }
    fx = requestAnimationFrame(frame);
  }
  frame();
}

// Start the app and keep the weather and clock up to date
$$('[data-icon]').forEach((i) => (i.innerHTML = icon(i.dataset.icon)));
window.addEventListener('hashchange', page);
let resizeTask;
window.addEventListener('resize', () => {
  clearTimeout(resizeTask);
  resizeTask = setTimeout(() => {
    if (skyPage()) drawSky();
    else renderHours();
    weatherAnimation(cur().weather_code);
  }, 100);
});
function tick() {
  if (document.hidden) return;
  updateClock();
  if (skyPage()) tickSky();
  if (!pending && Date.now() - lastTry >= 60000) refresh();
}
setInterval(tick, 1000);
document.addEventListener('visibilitychange', tick);
window.addEventListener('online', () => refresh());
page();
refresh(true);
