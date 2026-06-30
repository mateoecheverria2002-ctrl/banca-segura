# Hallazgos de seguridad del proyecto

Registro de las debilidades encontradas durante el desarrollo y del cambio con
el que se corrigieron.

| # | Hallazgo | Riesgo | Correccion | Commit / rama |
|---|---|---|---|---|
| 1 | La consulta del login armaba el SQL concatenando lo que escribia el usuario. Con `' OR '1'='1` se entraba sin contrasena. | Alto | Consultas parametrizadas con marcadores `?`. | `fix/seguridad-inyeccion-sql` |
