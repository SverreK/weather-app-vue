import { ref } from 'vue';

interface WeatherData {
  values: WeatherDataValues;
  units: WeatherDataUnits;
}

interface WeatherDataValues {
  time: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

interface WeatherDataUnits {
  temperature: string;
  windspeed: string;
  winddirection: string;
}

type Status = 'loading' | 'success' | 'error';

export function useWeather(city: string) {
  const status = ref<Status>('loading');
  const data = ref<WeatherData | null>(null);
  const error = ref<string | null>(null);

  async function fetchWeather() {
    status.value = 'loading';
    error.value = null;

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
      );

      if (!geoResponse.ok) {
        throw new Error('Could not find location');
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      const { latitude, longitude } = geoData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
      );

      if (!weatherResponse.ok) {
        throw new Error('Could not fetch weather data');
      }

      const weatherData = await weatherResponse.json();

      data.value = {
        values: weatherData.current_weather,
        units: weatherData.current_weather_units,
      };

      status.value = 'success';
    } catch (e) {
      error.value = (e as Error).message;
      status.value = 'error';
      console.error(e);
    }
  }

  fetchWeather();

  return { status, data, error };
}
