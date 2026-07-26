const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

export async function getWeatherAPI(lat: string, long: string) {
    const response = await fetch(`${API_URL}/forecast.json?key=${API_KEY}&q=${lat},${long}&days=5&aqi=no&alerts=no`);
    const data = await response.json();

    if(!response.ok) {
        // Manejo específico según el código de WeatherAPI
        if (data?.error && data?.error?.code === 1006) {
            throw new Error(
                "No encontramos datos meteorológicos para esta ubicación. Por favor, intenta seleccionar otra ciudad o provincia."
            );
        }
        
        // Error genérico para otros códigos (ej. API Key inválida, servidor caído)
        throw new Error("No se pudo obtener la información. Inténtalo de nuevo.");
    }
    
    return data;
}