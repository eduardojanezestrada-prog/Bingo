# 🎱 Generador de Números del Bingo

Una aplicación web sencilla e interactiva desarrollada con HTML, CSS y JavaScript puro que simula el bombo de un bingo tradicional de 90 bolas, ideal para gestionar partidas en casa o eventos[cite: 5, 6, 7].

## 📋 Características

* **Bombo virtual (1-90):** Genera números aleatorios sin repetición hasta completar los 90 números disponibles[cite: 7].
* **Tablero dinámico:** Renderiza automáticamente una cuadrícula organizada en 9 filas de 10 números cada una (del 1 al 90)[cite: 7].
* **Historial visual claro:**
  * **Última bola:** Se muestra en tamaño grande en la parte superior y se resalta en verde claro en el tablero[cite: 5, 6, 7].
  * **Bolas anteriores:** Se marcan en gris en el tablero para llevar un control rápido de los números que ya han salido[cite: 5, 7].
* **Contador de extracciones:** Informa en tiempo real de cuántos números han salido en la partida actual[cite: 6, 7].
* **Reinicio automático:** Al extraer todas las bolas, ofrece la opción de reiniciar el bombo y limpiar el tablero para comenzar una nueva partida[cite: 7].

## 🚀 Cómo usar

1. Abre el archivo `index.html` en cualquier navegador web[cite: 6].
2. Haz clic en el botón **Generar número** para extraer una bola aleatoria del bombo[cite: 6, 7].
3. Observa el número extraído en el marcador principal y su ubicación resaltada en el tablero[cite: 5, 6, 7].
4. Una vez que hayan salido los 90 números, pulsa nuevamente el botón y acepta el aviso si deseas reiniciar la partida[cite: 7].

## 📂 Estructura del proyecto

```text
├── index.html         # Estructura de la interfaz, botones y contenedor del tablero
├── estilosBingo.css   # Estilos del tablero, estados de las bolas y diseño general
└── scriptBingo.js     # Lógica del bombo, generación aleatoria y actualización del DOM
```[cite: 5, 6, 7]

## 🛠️ Tecnologías utilizadas

* **HTML5:** Estructura de la página y contenedores de estado[cite: 6].
* **CSS3:** Diseño centrado y diferenciación visual mediante clases (`.ultimo`, `.anteriores`)[cite: 5].
* **JavaScript (ES6+):** Generación dinámica del tablero, gestión de arrays sin repetición y manipulación del DOM[cite: 7].
