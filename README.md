# 🌤️ Weather App — Pronóstico del Tiempo

Aplicación web interactiva para la consulta en tiempo real del pronóstico meteorológico por país, estado/provincia y ciudad. Desarrollada con React, TypeScript y Vite, aplicando buenas prácticas de desarrollo de software, tipado estricto y consumo optimizado de APIs externas.

---

## 🚀 Demo & Capturas

![alt text](<public/img/cover_img_readme.png>)
![alt text](<public/img/form1_img_readme.png>)
![alt text](<public/img/form2_img_readme.png>)
![alt text](<public/img/content_img_readme.png>)

- **Live Demo:** [https://weather-two-iota-35.vercel.app/](https://weather-two-iota-35.vercel.app/)

---

## ✨ Características Principales

- **Búsqueda Jerárquica:** Formulario interactivo que permite seleccionar país, estado/provincia y ciudad.
- **Pronóstico Meteorológico:** Consulta en tiempo real de temperatura, condición del clima, humedad y estado del viento.
- **Mapeo Dinámico de Iconos:** Sistema de asignación de iconografía personalizada según los códigos meteorológicos provistos por la API.
- **Validación de Datos:** Manejo de estados de carga (*loading*), errores de red y campos no encontrados.
- **Diseño Responsive:** Interfaz adaptada a dispositivos móviles, tablets y escritorio.

---

## 🛠️ Tecnologías y Herramientas

- **Core:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilos:** CSS Modules / Bootstrap Icons
- **Consumo de API:** Fetch API
- **Fuente de Datos Meteorológicos:** [WeatherAPI](https://www.weatherapi.com/)

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura limpia y modular basada en la separación de responsabilidades:

```text
src/
├── assets/          # Recurse estáticos e iconos meteorológicos
├── components/      # Componentes reutilizables (Formulario, Tarjeta de Clima, Selector, etc.)
├── hooks/           # Custom Hooks para la lógica de negocio y llamadas a API
├── services/        # Configuración de clientes HTTP y llamadas a APIs externas
├── shared/          # Helper y diccionarios (ej. mapeo de iconos/códigos de clima)
├── App.tsx          # Componente principal
└── main.tsx         # Punto de entrada de React



---

# ⚙️ Instalación

## Requisitos

- Node.js **v18.20.8**
- npm

## Instalar dependencias

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
VITE_API_URL=https://api.weatherapi.com/v1
VITE_WEATHER_API_KEY=tu_clave_de_api_aqui
```

### Variables

| `VITE_API_URL`            | URL base de WeatherAPI.           |
| `VITE_WEATHER_API_KEY`    | API Key obtenida desde WeatherAPI.|

## Obtener la API Key de WeatherAPI

1. Ingresa a https://www.weatherapi.com/
2. Crea una cuenta gratuita e inicia sesión.
3. Accede al Dashboard.
4. Copia tu **API Key**.
5. Pégala en `.env.local` como valor de `VITE_WEATHER_API_KEY`.

## Ejecutar el proyecto

```bash
npm run dev
```

Abrir `http://localhost:5173`.
