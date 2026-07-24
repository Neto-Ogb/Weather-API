function Country({ city, handleSearch }) {
  return (
    <div
      onClick={() => handleSearch(city)}
      className="group relative w-full overflow-hidden cursor-pointer border-b border-black/20 py-4"
    >
      <div className="absolute inset-0 origin-bottom scale-y-0 bg-black/10 transition-transform duration-300 group-hover:scale-y-100"></div>

      <p className="relative z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white">
        {city}
      </p>
    </div>
  );
}

export default Country;