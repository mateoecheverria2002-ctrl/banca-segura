# Hallazgos de seguridad del proyecto

Registro de las debilidades encontradas durante el desarrollo y del cambio con
el que se corrigieron.

| # | Hallazgo | Riesgo | Correccion | Commit / rama |
|---|---|---|---|---|
| 1 | La consulta del login armaba el SQL concatenando lo que escribia el usuario. Con `' OR '1'='1` se entraba sin contrasena. | Alto | Consultas parametrizadas con marcadores `?`. | `fix/seguridad-inyeccion-sql` |
| 2 | Las contrasenas se guardaban en texto plano en la columna `clave`. | Alto | Columna `clave_hash` y comparacion con bcrypt. | `feature/hash-contrasenas` |
| 3 | No existian reglas para la contrasena: se aceptaba `1234`. | Medio | Politica de contrasenas centralizada en `politicaContrasenas.js`. | `feature/hash-contrasenas` |
| 4 | El mensaje de error distinguia entre "usuario no existe" y "contrasena incorrecta". | Bajo | Un solo mensaje generico para los dos casos. | `feature/hash-contrasenas` |
| 5 | No habia limite de intentos: se podian probar contrasenas de forma indefinida. | Medio | Bloqueo de 15 minutos tras 5 intentos fallidos. | `main` |
| 6 | Con usuario y contrasena correctos se entraba directo al sistema. | Medio | Segundo factor: codigo de 6 digitos enviado al movil. | `feature/doble-factor-otp` |
| 7 | El identificador de sesion no cambiaba despues de autenticarse. | Medio | `req.session.regenerate()` al validar el segundo factor. | `feature/doble-factor-otp` |
