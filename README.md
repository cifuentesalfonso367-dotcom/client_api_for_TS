# Buscador Semántico con IA — Next.js + Google Gemini
Implementación de consumo de api gemini para sacar los vectores sea de una palabra u una frase


# Implementación de Vector Embeddings con Gemini e IA

Este proyecto demuestra cómo implementar un sistema de búsqueda semántica utilizando **Vector Embeddings**. Se enfoca en la arquitectura de software, la separación de responsabilidades y el cálculo matemático de similitud.

## 1. Arquitectura del Proyecto

Para este taller, hemos aplicado una arquitectura minimalista en **Next.js** y **TypeScript** para separar las capas de la aplicación:

* **src/services/aiService.ts**: Capa de infraestructura. Contiene la comunicación directa con el SDK de Google Generative AI (Gemini) para transformar texto en vectores.
* **src/lib/utils.ts**: Capa de utilidades. Contiene la lógica matemática pura (Similitud de Coseno).
* **src/data/mockDatabase.ts**: Capa de datos. Simula una base de datos vectorial con registros "quemados" (textos + vectores) para demostraciones deterministas.
* **src/app/api/embed/route.ts**: Controlador (API Route). Orquesta el flujo: recibe la petición, llama al servicio de IA, ejecuta la comparación y retorna los resultados ordenados.

---

## 2. Conceptos Clave

### ¿Qué es un Embedding?
Es una representación numérica (vector) de un concepto. A diferencia de una búsqueda por palabras clave, los embeddings capturan el **contexto semántico**.

### Similitud de Coseno
Es la métrica utilizada para medir qué tan parecidos son dos vectores en un espacio multidimensional. El resultado varía entre **-1** y **1** (donde 1 es identidad total).

**Fórmula Matemática:**

$$\text{similarity} = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\| \|\mathbf{B}\|}$$

Donde:
* $\mathbf{A} \cdot \mathbf{B}$ es el producto punto de los vectores.
* $\|\mathbf{A}\|$ es la magnitud (norma) del vector A.

---

## 3. Guía de Ejercicio en Vivo (Similitud Manual)

Para demostrar la matemática a los estudiantes, se puede realizar este ejemplo simplificado con vectores de 2 dimensiones ($X, Y$).

### Paso a paso del cálculo:

**Vectores:**
* **A (Vaca):** `[1, 2]`
* **B (Queso):** `[1.5, 2.5]`

**1. Producto Punto ($A \cdot B$):**
$(1 \times 1.5) + (2 \times 2.5) = 1.5 + 5 = \mathbf{6.5}$

**2. Magnitud de A ($\|A\|$):**
$\sqrt{1^2 + 2^2} = \sqrt{1 + 4} = \mathbf{2.23}$

**3. Magnitud de B ($\|B\|$):**
$\sqrt{1.5^2 + 2.5^2} = \sqrt{2.25 + 6.25} = \sqrt{8.5} = \mathbf{2.91}$

**4. Resultado Final:**
$6.5 / (2.23 \times 2.91) = 6.5 / 6.48 = \mathbf{1.00}$ (Similitud muy alta)

---

## 4. Flujo de Ejecución del Taller

1.  **Configuración de Entorno**: Crear archivo `.env` con la `GEMINI_API_KEY`.
2.  **Generación de Vectores**: Explicar cómo el SDK de Google transforma un string en un array de 768 números flotantes.
3.  **Búsqueda Semántica**:
    * Enviar una consulta (Query) desde el cliente.
    * Vectorizar la consulta en tiempo real.
    * Comparar contra la `mockDatabase`.
4.  **Visualización**: Exportar los datos generados a archivos `.tsv` para explorarlos visualmente en el **TensorFlow Embedding Projector**.

---

## 5. Requisitos Técnicos

* Node.js 18+
* Next.js 14/15 (App Router)
* Google Generative AI SDK (`@google/generative-ai`)
* TypeScript

---

## 6. Interfaz de Usuario (Frontend)

Se agregó una pantalla visual sencilla en `src/app/page.tsx` para que el usuario pueda hacer búsquedas sin necesidad de usar herramientas como Postman o curl.

### ¿Qué se hizo y por qué?

#### `"use client"` — Componente del lado del cliente

```tsx
"use client";
```

Next.js por defecto ejecuta los componentes en el **servidor**. Como necesitamos interactividad (escribir en un input, hacer clic en un botón, mostrar resultados dinámicos), le indicamos con `"use client"` que este componente se ejecute en el **navegador**.

---

#### Estados con `useState`

```tsx
const [query, setQuery] = useState("");         // Lo que escribe el usuario
const [results, setResults] = useState([]);     // Los resultados de la IA
const [loading, setLoading] = useState(false);  // Si estamos esperando respuesta
const [error, setError] = useState("");         // Si algo salió mal
```

`useState` es un "gancho" (hook) de React que guarda valores que **pueden cambiar**. Cada vez que cambia, la pantalla se actualiza automáticamente.

---

#### Llamada al backend con `fetch`

```tsx
const response = await fetch("/api/embed", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
```

Esto llama a la **API Route** que ya existe en `src/app/api/embed/route.ts`. No hay que escribir la URL completa (`http://localhost:3000/...`) porque al usar `/api/embed` Next.js lo resuelve automáticamente.

> La API key **nunca llega al navegador**. El frontend llama a `/api/embed` → el servidor de Next.js llama a Gemini con la key que está en `.env.local`. El usuario nunca ve la clave.

---

#### Flujo completo de una búsqueda

```
Usuario escribe → hace clic en "Buscar"
       ↓
  handleSearch() se ejecuta en el browser
       ↓
  fetch POST /api/embed   ←→   src/app/api/embed/route.ts  (servidor)
                                        ↓
                               iaService.ts llama a Gemini
                               (usando GEMINI_API_KEY del .env.local)
                                        ↓
                               Calcula similitud con mockDatabase
                                        ↓
  Recibe { query, results }   ←←←←←←←←←
       ↓
  setResults(data.results) → pantalla se actualiza
```

---

### Cómo replicarlo paso a paso

1. **Crear el archivo `.env.local`** en la raíz del proyecto:
   ```
   GEMINI_API_KEY=tu_clave_aqui
   ```

2. **Instalar dependencias** (si no lo hiciste):
   ```bash
   npm install
   ```

3. **Levantar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir el navegador** en `http://localhost:3000`

5. **Escribe algo** en el buscador y presiona "Buscar" o Enter. Verás los documentos de `mockDatabase.ts` ordenados por similitud.

---

### Estructura de archivos relevante

```
src/
├── app/
│   ├── page.tsx              ← Interfaz visual (lo nuevo)
│   ├── layout.tsx            ← Estructura HTML base
│   └── api/
│       └── embed/
│           └── route.ts      ← Backend: recibe query, llama a Gemini
├── servicio/
│   └── iaService.ts          ← Conecta con la API de Google Gemini
├── data/
│   └── mockDatabase.ts       ← "Base de datos" de ejemplo con vectores
└── lib/
    └── utils.ts              ← Cálculo de similitud de coseno
.env.local                    ← API key (NUNCA subir a Git)
```

