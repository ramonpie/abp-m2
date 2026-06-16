# Alky-Wallet — Wallet Digital (Proyecto M2)

## Descripción

Pequeña aplicación web estática que simula una billetera digital (Wallet) con funcionalidades básicas: login local, depósito, envío de dinero y visualización de transacciones.

## Características

- **Login:** formulario en [index.html](index.html) con credenciales ficticias.
- **Menú principal:** muestra balance y accesos a las secciones principales ([menu.html](menu.html)).
- **Depositar:** formulario y modal de confirmación ([deposit.html](deposit.html)).
- **Enviar dinero:** agenda de contactos, búsqueda y agregado de nuevos contactos ([sendmoney.html](sendmoney.html)).
- **Transacciones:** lista de movimientos simulados ([transactions.html](transactions.html)).

## Credenciales de prueba

- **Email:** usuario1@gmail.com
- **Password:** 123456

## Requisitos

- Navegador moderno (Chrome, Edge, Firefox).
- No requiere servidor backend; es una app estática. Para usarla localmente basta con abrir los archivos HTML en el navegador o servir el directorio con un servidor estático.

## Cómo ejecutar (opciones)

Abrir directamente en el navegador:

1. Abrir [index.html](index.html) en el navegador.

Servir con Python (puerto 8000):

```bash
python -m http.server 8000
# luego abrir http://localhost:8000/index.html
```

Servir con http-server (Node.js):

```bash
npx http-server . -p 8000
# luego abrir http://localhost:8000/index.html
```

## Estructura del proyecto

- **index.html** — pantalla de login.
- **menu.html** — menú principal con balance.
- **deposit.html** — formulario de depósito.
- **sendmoney.html** — envío de dinero y gestión de contactos.
- **transactions.html** — listado de movimientos.
- **assets/css/style.css** — estilos (vacío actualmente).
- **assets/js/** — lógica de la app:
	- `login.js`, `menu.js`, `deposit.js`, `sendmoney.js`, `transactions.js`
- **comandos.txt** — recordatorio de comandos git usados.

## Notas de desarrollo

- Los datos (balance, contactos, transacciones) están simulados en los archivos JS; no hay persistencia.
- Validaciones y límites:
	- Depósito mínimo: $500 (ver `deposit.html` y `deposit.js`).
- Para pruebas rápidas, los imports de Bootstrap usan CDN.

## Siguientes pasos sugeridos

- Añadir persistencia (localStorage o backend simple).
- Mejorar estilos en `assets/css/style.css`.
- Internacionalización / manejo de moneda local.

## Contacto

Si quieres que mejore o complete el README con instrucciones adicionales (deploy, pruebas, captura de pantalla), dímelo y lo agrego.

