# Tareas Pendientes y Recomendaciones (TODO)

Este documento centraliza las tareas pendientes y mejoras recomendadas para el proyecto TecnoPuentes, sirviendo de referencia accionable para retomar el trabajo en futuras sesiones o desde otros dispositivos.

## 🚀 Próximos Pasos (Funcionalidades Prioritarias)

1. **Subida de Archivos (Fase 2 de Personalización):**
   - [ ] Conectar el bucket de `personalizacion` en Supabase Storage.
   - [ ] Permitir a los anfitriones subir imágenes/fotos y validarlas (ej. compresión, tamaño máximo 2MB).
   - [ ] Permitir a los anfitriones usar un "Canvas" para dibujar y subir el resultado.
   - [ ] Aplicar esta misma lógica para que el Residente pueda cambiar su avatar (bucket `avatares`).

2. **Mi Actividad (Panel del Residente):**
   - [ ] Leer el historial de puntuaciones guardadas en la base de datos (sesiones de juego) y mostrarlas en la interfaz para que el residente vea su progreso.

3. **El Chat Grupal:**
   - [ ] Conectar la UI del chat a la tabla `mensajes_chat`.
   - [ ] Activar la suscripción a Supabase Realtime (WebSockets) para los mensajes entrantes de todo el asilo y mostrarlos en pantalla.

4. **Gestión de Miembros y Permisos (Panel del Anfitrión):**
   - [x] Implementar la funcionalidad destructiva en el panel del anfitrión: "Expulsar usuario" o "Eliminar miembro" (completado en `Miembros.tsx`).
   - [ ] Desarrollar y probar los 5 toggles de permisos granulares para el rol de Monitor (asegurar que la interfaz y las RLS los respeten).

5. **Ajedrez Multijugador (Estabilidad Realtime & RLS):**
   - [x] Corregir condición de carrera al enviar broadcast de invitación aceptada antes del desmontaje del canal (`Ajedrez.tsx`).
   - [x] Resolver error PGRST200 en PostgREST desacoplando la consulta de miembros y perfiles (`Ajedrez.tsx` y `AjedrezJuego.tsx`) y agregando FK de `asilo_miembros.usuario_id` a `perfiles.id`.
   - [x] Aplicar en Supabase `REPLICA IDENTITY FULL` y las políticas RLS de INSERT y UPDATE para que ambos jugadores puedan crear y sincronizar partidas en `partidas_ajedrez`.
   - [x] Resolver pantalla blanca (crash en render) causada por incompatibilidad de `React.use` (React 19) en `react-chessboard` sobre React 18, implementando plugin de transformación en Vite, polyfill y `ErrorBoundary` en `AjedrezJuego.tsx`.

---

## 🛠 Mejoras Arquitectónicas y de Código Recomendadas

1. **Custom Hooks para Lógica Repetida:**
   - [ ] Abstraer la lógica de suscripción a `presence` y obtención de datos del asilo en hooks reutilizables (ej. `useAsiloPresence`, `useAuthUser`) para reducir `useEffect` repetitivos y evitar *memory leaks* (como el que ocurría en el Ajedrez).

2. **Políticas de Seguridad Estrictas (Supabase RLS):**
   - [ ] Revisar y auditar de forma rigurosa las políticas RLS en las tablas `perfiles` y `asilo_miembros`. Asegurar que los residentes solo puedan leer los perfiles que pertenecen a *su mismo asilo* para prevenir fugas de datos entre asilos distintos.

3. **Mejoras UI/UX y Notificaciones Globales:**
   - [ ] Implementar un sistema global de notificaciones tipo "Toast" (ej. usando `sonner` o `react-hot-toast`) para brindar retroalimentación visual al usuario en casos de error o éxito silencioso (ej. desconexión de una sala, error al subir imagen, código copiado).
   - [ ] Mantener estrictamente el uso de variables CSS para el diseño (`var(--color-primary)`) en todos los nuevos componentes, evitando colores *"hardcodeados"*.

4. **Optimización de Renderizado (React):**
   - [ ] Aplicar `React.memo` a los tableros de juego (especialmente en `react-chessboard` y en la UI del Solitario) para evitar renders innecesarios que causen parpadeos o ralentización en la página durante los turnos interactivos.

5. **Rutas Protegidas (Route Guards) más Estrictos:**
   - [ ] Envolver las rutas de forma modular con componentes del tipo `<ProtectedRoute allowedRoles={['residente', 'monitor']}>` para que, si un usuario inyecta una URL no permitida (como `/anfitrion` siendo residente), sea redirigido de forma robusta sin causar cuelgues.
