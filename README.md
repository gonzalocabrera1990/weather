# 🌤️ Weather App — Pronóstico del Tiempo

Aplicación web interactiva para la consulta en tiempo real del pronóstico meteorológico por país, estado/provincia y ciudad. Desarrollada con React, TypeScript y Vite, aplicando buenas prácticas de desarrollo de software, tipado estricto y consumo optimizado de APIs externas.

---

## 🚀 Demo & Capturas

![alt text](<public/img/for_img_readme.png>)
![alt text](<public/img/item_img_readme.png>)

- **Live Demo:** [Enlace a tu aplicación en producción]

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
├── types/           # Definiciones e interfaces de TypeScript
├── utils/           # Helper functions y diccionarios (ej. mapeo de iconos/códigos de clima)
├── App.tsx          # Componente principal
└── main.tsx         # Punto de entrada de React