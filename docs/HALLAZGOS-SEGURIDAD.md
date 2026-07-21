# Hallazgos de seguridad del proyecto

Registro de las debilidades encontradas durante el desarrollo y del cambio con
el que se corrigieron.

| # | Hallazgo | Riesgo | Corrección | Commit / rama |
|---|---|---|---|---|
| 1 | La consulta del login armaba el SQL concatenando lo que escribía el usuario. Con `' OR '1'='1` se entraba sin contraseña. | Alto | Consultas parametrizadas con marcadores `?`. | `fix/seguridad-inyeccion-sql` |
| 2 | Las contraseñas se guardaban en texto plano en la columna `clave`. | Alto | Columna `clave_hash` y comparación con bcrypt. | `feature/hash-contrasenas` |
| 3 | No existían reglas para la contraseña: se aceptaba `1234`. | Medio | Política de contraseñas centralizada en `politicaContrasenas.js`. | `feature/hash-contrasenas` |
| 4 | El mensaje de error distinguía entre "usuario no existe" y "contraseña incorrecta". | Bajo | Un solo mensaje genérico para los dos casos. | `feature/hash-contrasenas` |
| 5 | No había límite de intentos: se podían probar contraseñas de forma indefinida. | Medio | Bloqueo de 15 minutos tras 5 intentos fallidos. | `main` |
| 6 | Con usuario y contraseña correctos se entraba directo al sistema. | Medio | Segundo factor: código de 6 dígitos enviado al móvil. | `feature/doble-factor-otp` |
| 7 | El identificador de sesión no cambiaba después de autenticarse. | Medio | `req.session.regenerate()` al validar el segundo factor. | `feature/doble-factor-otp` |
