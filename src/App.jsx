import { useState } from "react";
import { fetchData } from "./scripts/Fetch";
import Country from "./components/Country";
import BGimage from "./assets/BG.png";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  async function handleSearch(searchCity = city) {
    if (!searchCity.trim()) return;

    const weather = await fetchData(searchCity);

    if (weather) {
      setData(weather);
      setCity(searchCity);
    }
  }

  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${BGimage})` }}
    >
      <div className="absolute inset-0 bg-black/35"></div>
      <div className="relative z-10 flex min-h-screen">
        <div className="flex-1 flex items-end px-6 pb-8 sm:px-8 sm:pb-10 md:px-12 md:pb-14 lg:px-20 lg:pb-12">
          {data && (
            <div className="flex flex-col gap-6 text-white sm:flex-col md:flex-row md:items-end">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-none">
                {Math.round(data.list[0].main.temp)}°
              </h1>
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium">
                  {data.city.name}
                  <span className="ml-2 text-lg sm:text-xl md:text-2xl font-normal">
                    {data.city.country}
                  </span>
                </h2>
                <p className="mt-2 text-sm sm:text-base md:text-xl text-gray-200">
                  {data.list[0].dt_txt}
                </p>
              </div>

              <div className="flex flex-col items-center md:ml-6">
                <img
                  src={`https://openweathermap.org/img/wn/${data.list[0].weather[0].icon}@2x.png`}
                  alt={data.list[0].weather[0].description}
                  className="w-14 sm:w-16 md:w-20"
                />
                <p className="capitalize text-sm md:text-base">
                  {data.list[0].weather[0].description}
                </p>
                <p className="text-sm md:text-base">
                  Humidity {data.list[0].main.humidity}%
                </p>
              </div>
            </div>
          )}

        </div>


        <aside className="w-full sm:w-[350px] md:w-[420px] lg:w-[470px] bg-black/35 backdrop-blur-xl border-l border-white/10 p-5 sm:p-6">

          <div className="flex gap-3">

            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city"
              className="flex-1 bg-transparent border-b border-white/50 text-white placeholder:text-gray-300 outline-none py-2"
            />

            <button
              onClick={() => handleSearch()}
              className="bg-white text-black px-4 py-2 rounded hover:bg-transparent hover:text-white border border-white transition duration-300"
            >
              Search
            </button>

          </div>

          <div className="mt-10 flex flex-col">

            <Country city="London" handleSearch={handleSearch} />
            <Country city="Hong Kong" handleSearch={handleSearch} />
            <Country city="New York" handleSearch={handleSearch} />
            <Country city="Berlin" handleSearch={handleSearch} />
            <Country city="Rome" handleSearch={handleSearch} />
            <Country city="Paris" handleSearch={handleSearch} />
            <Country city="Lagos" handleSearch={handleSearch} />

          </div>

        </aside>

      </div>
    </div>
  );
}

export default App;