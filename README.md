# Banca Segura - Módulo de Acceso

Aplicación web de ejemplo desarrollada para la asignatura **Control de Versiones de
Software y Seguridad Web** (Universidad Católica de Cuenca, paralelo 1A).

El módulo simula la **entrada a un sistema transaccional**: el usuario ingresa su
usuario y contraseña y, si las credenciales son correctas, el sistema le pide un
código de 6 dígitos que se envía a su teléfono móvil.

## Tecnologías

- Node.js + Express
- MySQL (mysql2)
- bcrypt para el hash de contraseñas
- express-session para el manejo de sesiones

## Estructura

```
src/
  servidor.js              punto de entrada
  config/basedatos.js      conexión a MySQL
  rutas/auth.rutas.js      rutas de autenticación
  controladores/           lógica de login y verificación
  servicios/               generación de OTP y envío de SMS
  utilidades/              política de contraseñas
  middlewares/             límite de intentos
publico/                   pantallas de login y verificación
db/esquema.sql             creación de tablas
docs/                      plantilla de registro de retorno de versión
```

## Instalación

```bash
npm install
cp .env.example .env        # completar credenciales de MySQL
mysql -u root -p < db/esquema.sql
npm start
```

La aplicación queda disponible en `http://localhost:3000`.

## Ramas

| Rama | Propósito |
|------|-----------|
| `main` | versión estable |
| `fix/seguridad-inyeccion-sql` | corrección de la consulta vulnerable del login |
| `feature/hash-contrasenas` | hash bcrypt y política de contraseñas |
| `feature/doble-factor-otp` | segundo factor por código al móvil |

## Versiones

| Tag | Descripción |
|-----|-------------|
| `v1.0.0` | login con contraseña protegida y límite de intentos |
| `v1.1.0` | se agrega el segundo factor (OTP por SMS) |
| `v1.1.1` | corrección del cálculo de expiración del OTP |
