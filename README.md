# 🛒 Tienda Online

App web para ver productos, agregarlos al carrito y hacer compras de forma sencilla.

![Estado](https://img.shields.io/badge/estado-en%20desarrollo-orange)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Licencia](https://img.shields.io/badge/licencia-MIT-green)

---

## 🚀 Tecnologías

- **Frontend:** React
- **Backend:** Node.js + Express
- **Base de datos:** MySQL
- **Autenticación:** JWT

---

## ⚙️ Requisitos previos

Antes de instalar asegúrate de tener:

| Herramienta | Versión mínima |
|-------------|----------------|
| Node.js     | v18.0          |
| npm         | v9.0           |
| MySQL       | v8.0           |
| Git         | cualquiera     |

---

## 📦 Instalación

1. Clona el repo:
```bash
git clone https://github.com/usuario/tienda-online.git
cd tienda-online
```

2. Instala dependencias:
```bash
npm install
```

3. Configura el `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=tienda_db
JWT_SECRET=clave_secreta
PORT=3000
```

4. Arráncalo:
```bash
npm start
```

5. Abre `http://localhost:3000` en tu navegador 🎉

---

## 🌿 Ramas del proyecto

| Rama | Descripción | Estado |
|------|-------------|--------|
| `main` | Versión estable y funcional | ✅ Protegida |
| `develop` | Rama principal de trabajo | 🔄 Activa |
| `feature/carrito` | Lógica del carrito de compras | 🚧 En progreso |
| `fix/login` | Arreglo de bug en autenticación | 👀 En revisión |

---

## 🗂️ Estructura de carpetas

```
tienda-online/
├── src/
│   ├── components/    # Componentes reutilizables
│   ├── pages/         # Páginas principales
│   ├── routes/        # Rutas de la API
│   └── index.js
├── public/
├── .env.example
├── package.json
└── README.md
```

---

## ✨ Funcionalidades

- 🗂️ Catálogo de productos
- 🛒 Carrito de compras
- 👤 Registro e inicio de sesión
- 📋 Historial de pedidos

---

## 📅 Estado del proyecto

🚧 **En desarrollo** — avance aproximado del 65%

- [x] Diseño de la base de datos
- [x] Autenticación con JWT
- [x] Catálogo de productos
- [x] Registro e inicio de sesión
- [ ] Carrito de compras
- [ ] Pasarela de pagos
- [ ] Pruebas unitarias

---

## 👤 Autor

Hecho por **KevinGRST** — [@kevingrst](https://github.com/kevingrst)
