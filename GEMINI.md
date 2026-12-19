# Reglas de Desarrollo: UI y SEO

## 1. Estructura HTML y Semántica (SEO)
- **Evitar el uso excesivo de `<div>` y `<span>`**: Es una mala práctica construir layouts enteros usando únicamente estas etiquetas. 
- **Priorizar etiquetas semánticas**: Utiliza siempre que sea posible etiquetas HTML5 que describan el contenido (`<main>`, `<header>`, `<footer>`, `<section>`, `<article>`, `<nav>`, `<aside>`, `<p>`, `<h1>` al `<h6>`, etc.). Esto garantiza un código mucho más limpio, accesible y con un excelente rendimiento en SEO.

## 2. Tipografía y Emojis
- **No utilizar emojis en la interfaz gráfica**: Mantén un estilo profesional y limpio. Si requieres iconografía, utiliza librerías de íconos establecidas (como FontAwesome, Heroicons, etc.) o SVG nativos, pero bajo ninguna circunstancia uses emojis de texto en los componentes de la aplicación.

## 3. Listas y Viñetas
- **Usar etiquetas de listas nativas**: Cuando necesites enumerar elementos o crear viñetas, **nunca** utilices símbolos de texto como `•` o `-` incrustados directamente en divs o spans.
- **Estructura correcta**: Utiliza siempre las etiquetas `<ul>` (listas desordenadas) u `<ol>` (listas ordenadas), con sus respectivos hijos `<li>`. Si requieres un estilo visual distinto, aplica CSS sobre estas etiquetas semánticas en lugar de recrearlas con divs.

## 4. Control de Versiones (Git)
- **No manipular el repositorio**: NO ejecutar comandos como `git commit`, `git add`, `git merge`, `git push`, o cualquier comando que altere el estado local o remoto del repositorio.
- **Solo lectura**: Únicamente tienes permitido ejecutar comandos de lectura (como `git status`, `git log`, `git diff`) o comandos para cambiar de rama (`git checkout`, `git switch`) con el único fin de lectura o exploración.

## 5. Gestión y Mantenimiento de Tareas (TO-DO)
- **Actualización Automática del TO-DO**: Siempre que completes de manera satisfactoria una tarea, o detectes proactivamente una nueva actividad importante para el futuro del proyecto (ej. refactorización necesaria, bugs por resolver, o nuevas características), **debes actualizar automáticamente el archivo `TO-DO.md`** reflejando el progreso. Marca las tareas terminadas y añade cualquier nuevo paso detectado sin necesidad de que el usuario lo solicite explícitamente.
