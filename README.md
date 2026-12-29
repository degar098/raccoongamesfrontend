# RaccoonGames · Frontend

Interfaz web del e-commerce **RaccoonGames**, una tienda en línea de videojuegos: físicos (nuevos y seminuevos) y digitales para PlayStation, Xbox y Nintendo, y códigos digitales para Steam.

**Demo:** [raccoongamesfrontend.onrender.com](https://raccoongamesfrontend.onrender.com) · **API:** [degar098/raccoongamesbackend](https://github.com/degar098/raccoongamesbackend)

> El proyecto está alojado en el plan gratuito de Render: si el servicio estaba inactivo, la primera carga del catálogo puede tardar alrededor de un minuto.

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=black)

![La tienda pasa de día a noche con el modo oscuro](docs/dia-noche.gif)

| Catálogo | Compra por pasos | Pedidos |
| --- | --- | --- |
| ![Catálogo de juegos](docs/catalogo.png) | ![Pasos de la compra](docs/compra.png) | ![Seguimiento de pedidos](docs/pedidos.png) |

Los juegos de las capturas son inventados.

## Diseño

- **Pixel art dibujado con código:** el mapache, la tienda y los iconos son matrices de colores que se convierten en SVG, sin archivos de imagen.
- **Modo claro y oscuro:** en la tienda se hace de noche, se prende el letrero y sale la luna.
- **Animaciones por cuadros:** la máquina de arcade juega sola, al agregar un juego vuela una moneda al carrito y el mapache camina entre los pasos de la compra. Se detienen si el sistema pide reducir el movimiento.
- **7 idiomas:** español, inglés, alemán, francés, italiano, chino simplificado y japonés. También cambian fechas, precios y mensajes de error. Los títulos y descripciones de los juegos se muestran como los escribe el administrador.

## Funcionalidades

### Para clientes
- **Catálogo público** con búsqueda por título y filtros por plataforma y género; los filtros se guardan en la URL, así que una búsqueda se puede compartir.
- **Registro, inicio de sesión y perfil**, con cambio de contraseña.
- **Carrito de compras** con juegos físicos y digitales.
- **Proceso de compra por pasos:** confirmación del pedido, método de pago (tarjeta simulada o pago en tienda), dirección de envío solo cuando hay juegos físicos y resumen final.
- **Historial de pedidos** con su estatus y, una vez pagados, los códigos digitales comprados.

### Para el administrador
- **Inventario:** alta, edición y eliminación de productos con imagen de portada.
- **Códigos digitales:** carga y administración de los códigos de cada juego.
- **Gestión de pedidos:** confirmación de pagos y avance del estatus (procesando, enviado, entregado).

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | React 19, React Router, React Compiler |
| Estilos | Tailwind CSS 4, Headless UI, letra Jersey 15 |
| Formularios y validación | React Hook Form, Zod |
| Estado global | React Context (sesión, productos/carrito, pedidos, tema e idioma) |
| Peticiones HTTP | Axios con cookies (`withCredentials`) |
| Notificaciones | React Toastify |
| Herramientas | Vite, Oxlint |
| Despliegue | Render |

## Estructura

```
src/
├── api/          # Llamadas a la API (auth, productos, códigos, pedidos)
├── components/   # Navbar por rol, carrito, pasos de compra, tarjetas
│   └── ui/       # Campos, avisos, iconos y el mapache
├── context/      # Contextos de sesión, productos/carrito, pedidos y tema
├── i18n/         # Textos de cada idioma
├── pages/        # Catálogo, login, registro, perfil, inventario, pedidos…
├── pixel/        # Dibujos: mapache, tienda e iconos
├── schemas/      # Esquemas Zod de los formularios
├── utils/        # Filtros del catálogo y opciones de productos/pedidos
├── App.jsx       # Rutas públicas y protegidas
└── ProtectedRoute.jsx
```

## Seguridad

- La sesión vive en una **cookie `httpOnly`** emitida por la API; el frontend nunca guarda el token.
- **Rutas protegidas** que redirigen al login si no hay sesión, y vistas distintas para cliente y administrador.
- **Validación de formularios con Zod** antes de enviar datos a la API.
- Del número de tarjeta solo se envían los **últimos 4 dígitos**; el pago es simulado y no se procesan datos bancarios reales.

## Ejecutar en local

Requisitos: Node.js 22.22 o superior y la [API de RaccoonGames](https://github.com/degar098/raccoongamesbackend) en ejecución.

```bash
git clone https://github.com/degar098/raccoongamesfrontend.git
cd raccoongamesfrontend
npm install
```

Copia `.env.example` como `.env`:

```env
VITE_BASE_URL=http://localhost:4000
```

```bash
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # compilación para producción
npm run preview   # vista previa de la compilación
npm run lint      # revisión de código con Oxlint
npm run idiomas   # revisa que ningún idioma tenga textos de más o de menos
```

## Autor

**Edgar De León Ortega** · Ingeniería en Sistemas Computacionales, Instituto Tecnológico de Zacatecas
[GitHub](https://github.com/degar098)
