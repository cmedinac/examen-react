# Examen Programación de Componentes - examen-react

Aplicación web y móvil desarrollada con React, Bootstrap, Firebase y Apache Cordova para el examen de la asignatura Programación de Componentes (IPLACEX).

## Ejercicios implementados

### Ejercicio 1: Lista de productos y carrito de compras
- **Componente Padre (`src/components/ProductList.js`):** Componente de clase que gestiona el estado de los productos y del carrito utilizando `this.state` y `this.setState({})`, renderizando la lista con `map()` y `key` únicas.
- **Componente Hijo (`src/components/ProductItem.js`):** Componente funcional que recibe datos y funciones mediante `props` (comunicación padre-hijo) y notifica al padre al agregar productos al carrito mediante callbacks (comunicación hijo-padre).

### Ejercicio 2: Formulario con validaciones y Firestore
- **Configuración (`src/firebaseConfig.js`):** Conexión al proyecto `examen-react` en Firebase.
- **Formulario (`src/components/ContactForm.js`):** Formulario controlado con validaciones en tiempo real usando `simple-react-validator` (campos obligatorios, formato de correo y mínimo de caracteres) que guarda los registros en la colección `contactos` de **Firestore Database**.

### Ejercicio 3: Bootstrap, Firebase Auth/Storage y APK Android
- **Estilos:** Interfaz responsiva estilizada con **Bootstrap** (`container`, `row`, `col`, `card`, `btn`, `form-control`).
- **Autenticación y Storage (`src/components/AuthAndStorage.js`):** Registro, inicio y cierre de sesión con **Firebase Authentication** (correo y contraseña). Se incluye la lógica de subida de archivos con **Firebase Storage** (`storage.ref().put()`, progreso con `state_changed` y descarga con `getDownloadURL`), dejando constancia en la documentación que el bucket no se habilitó en consola por requerir actualización al Plan Blaze.
- **Despliegue Android:** Compilación con `npm run build`, empaquetado con **Apache Cordova**, **Android Studio** y **Gradle**, generación de llave con `keytool`, firmado digital con `jarsigner` y `apksigner`, optimización con `zipalign` e instalación mediante `adb` en dispositivo físico.

## Cómo ejecutar el proyecto localmente

1. Instalar dependencias:
   ```bash
   npm install