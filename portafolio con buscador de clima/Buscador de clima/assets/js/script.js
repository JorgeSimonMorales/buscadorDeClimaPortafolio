// URLs base de las APIs (No requieren Key)
const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

// Elementos del DOM
const inputCiudad = document.getElementById('cityInput');
const card = document.getElementById('resultCard');
const errorMsg = document.getElementById('errorMessage');

// Función principal llamada por el botón
async function buscarClima() {
    const ciudad = inputCiudad.value.trim();
    
    // Limpiar estados previos
    errorMsg.textContent = "";
    if (!ciudad) return;

    try {
        // PASO 1: Obtener Coordenadas (Geocodificación)
        const geoUrl = `${GEO_API}?name=${ciudad}&count=1&language=es&format=json`;
        const geoResp = await fetch(geoUrl);
        const geoData = await geoResp.json();

        if (!geoData.results) {
            throw new Error("Ciudad no encontrada en la base de datos.");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // PASO 2: Obtener Clima usando las coordenadas
        const weatherUrl = `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResp = await fetch(weatherUrl);
        const weatherData = await weatherResp.json();

        // PASO 3: Mostrar datos en pantalla
        mostrarDatos(name, country, weatherData.current_weather, latitude, longitude);

    } catch (error) {
        console.error(error);
        card.classList.add('hidden');
        errorMsg.textContent = "Error: " + error.message;
    }
}

function mostrarDatos(ciudad, pais, clima, lat, lon) {
    // 1. Textos
    document.getElementById('cityName').textContent = `${ciudad}, ${pais}`;
    document.getElementById('temperature').textContent = clima.temperature;
    document.getElementById('windSpeed').textContent = clima.windspeed;
    document.getElementById('coords').textContent = `${lat.toFixed(2)} / ${lon.toFixed(2)}`;
    
    // 2. Interpretar código WMO
    const infoClima = interpretarCodigo(clima.weathercode);
    document.getElementById('description').textContent = infoClima.texto;

    // 3. Cambiar Imagen
    const visualDiv = document.getElementById('weatherImage');
    visualDiv.style.backgroundImage = `url('${infoClima.imagen}')`;

    // 4. Hacer visible la tarjeta
    card.classList.remove('hidden');
}

// Lógica de imágenes y descripciones
function interpretarCodigo(codigo) {
    // Usamos imágenes de Unsplash con keywords específicos
    // Nota: Si quieres imágenes propias, cambia las URLs por rutas locales (ej: 'img/sol.jpg')
    
    let resultado = {
        texto: "Desconocido",
        imagen: "https://images.unsplash.com/photo-1534274988754-ca28bf228f28?auto=format&fit=crop&w=600&q=80" // Default oscuro
    };

    // Códigos WMO (Weather Meteorological Organization)
    if (codigo === 0) {
        resultado.texto = "Cielo Despejado";
        resultado.imagen = "https://images.unsplash.com/photo-1601297183305-6df142704ea2?auto=format&fit=crop&w=600&q=80"; // Sol
    } else if (codigo >= 1 && codigo <= 3) {
        resultado.texto = "Nublado / Parcial";
        resultado.imagen = "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=600&q=80"; // Nubes
    } else if (codigo >= 45 && codigo <= 48) {
        resultado.texto = "Niebla";
        resultado.imagen = "https://images.unsplash.com/photo-1487621167305-5d248087c724?auto=format&fit=crop&w=600&q=80"; // Niebla
    } else if (codigo >= 51 && codigo <= 67) {
        resultado.texto = "Lluvia";
        resultado.imagen = "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=600&q=80"; // Lluvia
    } else if (codigo >= 71 && codigo <= 77) {
        resultado.texto = "Nieve";
        resultado.imagen = "https://images.unsplash.com/photo-1491002052546-bf38f186af56?auto=format&fit=crop&w=600&q=80"; // Nieve
    } else if (codigo >= 95) {
        resultado.texto = "Tormenta";
        resultado.imagen = "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=600&q=80"; // Rayos
    }

    return resultado;
}

// Permitir buscar con la tecla Enter
inputCiudad.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        buscarClima();
    }
});