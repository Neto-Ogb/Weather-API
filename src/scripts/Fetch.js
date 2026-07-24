const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function fetchData(city) {
  try {
    if (!city.trim()) return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city.toLowerCase()}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("Could not fetch data");
    }

    const data = await response.json();

    if (data.length === 0) {
      throw new Error("City not found");
    }

    console.log(data)
    return data;
  }catch (error) {
    console.error(error);
  }
}
