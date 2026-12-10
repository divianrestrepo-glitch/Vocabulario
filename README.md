# Discamus Academy · Práctica de japonés

Herramienta de estudio de vocabulario japonés con las 25 lecciones de Minna no Nihongo I (segunda edición) y seis grupos complementarios de JLPT N5. El ejercicio corrige la lectura, muestra el significado en español y retira las pistas visuales a medida que avanzas.

## Abrir en local

Abre `index.html` desde la carpeta del proyecto. El avance se guarda en ese navegador.

## Archivos

- `index.html` contiene la página de inicio.
- `minna.html` contiene el cuaderno y la lógica de estudio.
- `estilos.css` define la apariencia de las dos páginas.
- `version.js` define el número de versión mostrado en todo el sitio.
- `mazos.js` contiene las tarjetas organizadas por lección.

Consulta «Fuentes del vocabulario» dentro del cuaderno. El [logotipo de Discamus Academy](https://discamusacademy.com/assets/isolated-v1/logo-dark-ink-384.webp) proviene del sitio de la academia. Las tarjetas de Minna son un material de apoyo para usar junto con el libro.

## Activar inicio de sesión por correo

1. Crea un proyecto en [Supabase](https://supabase.com/dashboard). Ejecuta [supabase/progreso.sql](supabase/progreso.sql) en **SQL Editor**. Cada cuenta solo puede acceder a su propio avance.
2. En **Authentication → Email Templates**, configura **Magic Link** y **Confirm signup** para que el cuerpo incluya el código `{{ .Token }}`. Configura el proveedor de correo para enviar códigos de seis dígitos. El servicio de correo predeterminado de Supabase solo entrega a direcciones autorizadas del equipo. Para estudiantes externos, configura SMTP personalizado.
3. Añade la URL pública del proyecto y la clave **Publishable** en [cuenta-config.js](cuenta-config.js). Publica los cambios y prueba **Mi progreso** con el mismo correo en dos dispositivos.
4. Tras iniciar sesión por primera vez, puedes usar **Importar el avance de este navegador** en el dispositivo que tenga tu progreso anterior. Espera el mensaje **Progreso sincronizado** antes de cambiar de dispositivo.

Con la configuración vacía, el sitio funciona como invitado y admite respaldos por archivo. Si dos dispositivos guardan la misma lección en curso, se conserva el último avance sincronizado de esa ronda. El dominio nuevo puede usar el mismo proyecto y las mismas cuentas.
