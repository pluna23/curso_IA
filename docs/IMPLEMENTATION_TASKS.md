# Tareas de implementación para el Gestor ICE

Basadas en la arquitectura y los diagramas de la carpeta `design/` (flujos y pantallas), se desglosan ocho tareas principales que servirán luego para automatizar generación de issues o milestones.

1. **Inicializar proyecto y estructura de carpetas**
   - Crear la app con Vite + React + TypeScript.
   - Añadir TailwindCSS y configuración básica.
   - Configurar herramientas de calidad: Prettier, ESLint (linting) y asegurar integraciones con el editor.
   - Instalar Material UI (MUI) y su tema base para componentes futuros.
   - Reproducir la estructura de directorios propuesta en `ARQUITECTURA_REACT_GESTOR_ICE.md` (src/components, features/tasks, hooks, services, utils, types, constants, pages, etc.).
   - Añadir archivos vacíos `App.tsx`, `main.tsx`, y configuración de rutas si se usará `react-router`.

2. **Definir tipos y utilidades**
   - Crear `src/types/index.ts` con las interfaces `Task`, `GeminiAnalysis`, y tipos auxiliares (`TaskStatus`).
   - Implementar `src/utils/ice.ts` con funciones puras `calcularScore()` y `validarTarea()`.
   - Añadir constantes en `src/constants/index.ts` (p.ej. límites 1-10, key de localStorage).

3. **Servicio IA (Gemini)**
   - Implementar el módulo `src/services/gemini.ts` con la función `analyzeTask(description)` que envía el prompt y devuelve valores ICE y explicación.
   - Manejar errores y normalizar la respuesta.
   - Escribir pruebas unitarias simulando fetch.

4. **Hooks de estado**
   - Desarrollar `useLocalStorage<T>` en `src/hooks/useLocalStorage.ts`.
   - Crear `useTareas` en `src/hooks/useTareas.ts` que utiliza el hook anterior para persistir.
   - Implementar `useModal` en `src/hooks/useModal.ts` para controlar apertura del `PriorityModal` y tarea seleccionada.

5. **Componentes de UI básicos**
   - Construir componentes reutilizables: `Button`, `Input`, `Spinner`, `Badge` dentro de `src/components/`.
   - Implementar `Navbar` y `Footer` con estilo Tailwind.

6. **Componentes de dominio**
   - Desarrollar `TaskCard`, `TaskList`, `TaskDetail`, `TaskForm` y `PriorityModal` según el árbol de componentes.
   - Asegurar que cada componente reciba props bien tipadas y emita callbacks para acciones (editar, eliminar, ver explicación).
   - Usar estados locales donde corresponda (form, modal) y llamar a los hooks para mutaciones.

7. **Integración de lógica y flujo**
   - En `App.tsx` componer el layout con el hook `useTareas` y `useModal`.
   - Conectar `FormCrearTarea` con el servicio IA y con `addTask()`.
   - Hacer que `TaskList` ordene por score ICE y renderice `TaskCard`.
   - Implementar la apertura del `PriorityModal` desde un card y la actualización de tareas.
   - Garantizar persistencia en recargas y manejo de estados vacíos/error.

8. **Testing y refinamiento UX**
   - Escribir tests para los hooks (estado, persistencia, reducer) y utilidades.
   - Probar componentes con React Testing Library (formulario, modal, acciones en cards).
   - Ajustar estilos responsivos y feedback de carga/errores.
   - Validar el proceso completo contra el flujo en `design/` y documentar cualquier desviación.

Cada una de estas tareas representa un bloque lógico dentro del desarrollo y podrá traducirse en issue automáticamente cuando se desee automatizar la creación de backlog.