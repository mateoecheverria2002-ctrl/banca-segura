# Plantilla de control de versiones y retorno a versión anterior

Proyecto **Banca Segura** — formato propio.

La plantilla mantiene las cinco secciones del formato de control de versiones
que se trabajo en clase: datos del proyecto, historial de versiones, registro de
cambios, registro de conflictos y recuperacion de versiones.

El aporte propio esta en la ultima. En el formato original la recuperacion de
versiones se registra con tres datos (version recuperada, fecha y motivo). Eso
alcanza para saber que hubo un retorno, pero no para revisarlo despues. Se
conservan esas tres columnas como resumen y debajo se agregan los bloques que
faltaban: que fallo, que commit lo provoco, con que comando se volvio atras,
quien lo autorizo y como se comprobo que el sistema quedo bien.

Código del formato: `RRV-AAAA-###`

---

## 1. Datos del proyecto

| Campo | Contenido |
|---|---|
| Proyecto | |
| Documento / archivo | |
| Responsable del proyecto | |
| Fecha de creación | |
| Versión actual | |

## 2. Historial de versiones

| Versión | Fecha | Autor | Descripción del cambio | Tipo de cambio | Aprobó |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

Tipos de cambio: Creación · Mejora · Corrección · Nueva funcionalidad ·
Optimización · **Retorno de versión**

## 3. Registro de cambios (detalle)

| Versión | Fecha | Autor | Archivo | Cambio realizado | Motivo |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |

## 4. Registro de conflictos

| Fecha | Archivo | Descripción del conflicto | Solución aplicada | Responsable |
|---|---|---|---|---|
| | | | | |

## 5. Recuperación de versiones

Se llena un bloque por incidente.

### 5.1 Resumen de la recuperación

| Versión recuperada | Fecha | Motivo |
|---|---|---|
| | | |

### 5.2 Identificación del incidente

| Campo | Contenido |
|---|---|
| N.º de registro | RRV-____-___ |
| Fecha y hora de detección | |
| Registrado por | |
| Ambiente afectado | Desarrollo / Certificación / Producción |
| Módulo o archivo afectado | |
| Severidad | Alta / Media / Baja |

### 5.3 Descripción del error

| Campo | Contenido |
|---|---|
| ¿Qué se esperaba que pasara? | |
| ¿Qué pasó realmente? | |
| ¿Cómo se detectó? | |
| Usuarios o procesos afectados | |
| Mensaje de error o evidencia | |

### 5.4 Versión que falló y versión a la que se retorna

| Campo | Contenido |
|---|---|
| Versión que falló | |
| Commit de la versión que falló | |
| Mensaje del commit | |
| Versión a la que se retorna | |
| Motivo por el que se eligió esa versión | |
| ¿Se pierde alguna funcionalidad al volver? | |

### 5.5 Acción ejecutada

| Campo | Contenido |
|---|---|
| Estrategia | `git revert` / `git reset` / regreso al tag anterior |
| Comando ejecutado | |
| Commit generado por el retorno | |
| Ejecutado por | |
| Fecha y hora del retorno | |
| Autorizado por | |

> Criterio del equipo: en ramas que ya se subieron al repositorio remoto se usa
> `git revert` y no `git reset`. `revert` deja el retorno registrado en el
> historial; `reset` reescribe commits que los demás ya descargaron.

### 5.6 Verificación posterior al retorno

| Campo | Contenido |
|---|---|
| ¿El sistema volvió a funcionar? | Sí / No |
| Pruebas realizadas | |
| Verificado por | |
| Fecha y hora de cierre | |

### 5.7 Corrección definitiva

| Campo | Contenido |
|---|---|
| ¿Se corrigió la causa del error? | Sí / No / Pendiente |
| Commit de la corrección | |
| Versión (tag) publicada | |

### 5.8 Causa raíz y acción preventiva

| Campo | Contenido |
|---|---|
| Causa raíz | |
| ¿Qué se hará para que no se repita? | |

---

**Firmas**

| | Nombre | Firma |
|---|---|---|
| Responsable del retorno | | |
| Revisado por | | |
