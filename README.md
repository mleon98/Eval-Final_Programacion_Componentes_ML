# Proyecto Final React + Firebase

## Descripción
Esta aplicación cumple con los requerimientos del examen final de Programación:
- **Estructura Componentes**: `ProductParent` (estado, carrito) y `ProductChild` (display, callback).
- **Formulario**: `ContactForm` con `react-simple-validator` y envío a Firebase Firestore/Storage.
- **Autenticación**: Login/Registro con Firebase Auth.
- **Diseño**: Bootstrap y componentes responsivos.

## Instalación

1. Cluar el repositorio o descargar el código.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:
   ```bash
   npm install
   ```

## Configuración de Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Habilita **Authentication** (Email/Password).
3. Habilita **Firestore Database** (Modo prueba o producción).
4. Habilita **Storage** (Modo prueba o producción, asegúrate de configurar las reglas de seguridad).
5. Copia la configuración de tu proyecto y pégala en el archivo `src/firebaseConfig.js`:

   ```javascript
   const firebaseConfig = {
     apiKey: "TU_API_KEY",
     authDomain: "TU_PROYECTO.firebaseapp.com",
     projectId: "TU_PROYECTO",
     storageBucket: "TU_PROYECTO.appspot.com",
     messagingSenderId: "TU_MESSAGING_ID",
     appId: "TU_APP_ID"
   };
   ```

## Ejecución

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.
