export const WeatherCard = (data) =>{
    return '
    <div id="weather-card"
        class="w-70 h-70 bg-white font-sans m-10 p-5 text-blue-800
        text-lg border-1 outine-solid rounded-xl border-cyan-100 
        shadow-2xl">
        <h3 id="day" class="underline decoration-cyan-500 decoration-wavy m-4">${data.day}</h3>
        <p id="temp" class="m-4">${data.temp}</p>
        <p id="condition" class="m-4">${data.condition}</p>
    </div>
    ';
}