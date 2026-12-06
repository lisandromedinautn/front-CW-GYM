# ATLAS — front-CW-GYM

Mapa del repo para navegar sin recorrer carpetas. **Se actualiza en el mismo commit que crea, mueve o borra una pantalla, un hook o un test.** Estado: 📄 planificado · ✅ existe.

## Raíz

| Ruta | Qué es |
| :-- | :-- |
| `CLAUDE.md` | Reglas globales (arquitectura, paquetes, testing, git, IA) |
| `ATLAS.md` | Este mapa |
| `DECISIONES-IA.md` | Auditoría de sesiones con IA |
| `docs/PLANIFICACION.md` | Copia de la planificación (idéntica a la del back) |
| `docs/TESTING.md` | Protocolo de testing del front |
| `docs/TRAZABILIDAD.md` | Matriz US → RN → caso de uso → test (idéntica a la del back) |
| `docs/METRICAS-SPRINT-2.md` | Corte del 14/11: métricas del sprint 2, residual V2, fuentes y pronósticos condicionales |
| `docs/MODELOS-IA.md` | Modelos, delegación y plantillas (idéntica a la del back) |
| `.claude/settings.json` | Permisos: confirmación al editar tests e instalar paquetes |
| `.claude/skills/tdd`, `.claude/skills/coverage`, `.claude/skills/impeccable` | Skills de TDD, cobertura y diseño (Impeccable, épica US24) |
| `PRODUCT.md` | Verdad del producto para el diseño: usuarios, contexto de uso, restricciones y accesibilidad (WCAG 2.2 AA). T17 |
| `DESIGN.md` | Sistema de diseño «Tanteador de club»: tokens, tipografía, componentes y reglas (T17) |
| `.impeccable/surfaces/` | Brief de superficie con el contrato de la dirección visual elegida (T17). El resto de `.impeccable/` es estado local que no se commitea |
| `e2e/<modulo>/` | Tests e2e de Playwright. ✅ `e2e/planificacion/crear-rutina.e2e.ts` (US06), `crear-rutina-circuitos.e2e.ts` (US09), `crear-rutina-mixta.e2e.ts` (US10), `importar-rutina.e2e.ts` (US20) y `crear-plan.e2e.ts` (T15); `e2e/identidad/ingreso-y-vinculo.e2e.ts`, `e2e/entrenamiento/entrenar.e2e.ts` y `seguimiento.e2e.ts` (T15); soporte en `e2e/soporte/` (`api.ts` prepara datos por la API, `sesion.ts` ingresa y navega el menú) |

## Configuración y arranque

| Ruta | Qué es |
| :-- | :-- |
| `package.json`, `yarn.lock` | Dependencias exactas, scripts y `resolutions` (regla de las 24 h) ✅ |
| `vite.config.ts` | Vite, Vitest y umbrales de cobertura ✅ |
| `playwright.config.ts`, `e2e/` | e2e de navegador ✅ |
| `src/pruebas/` | Preparación de Vitest y red falsa (MSW) ✅ |
| `eslint.config.js`, `.prettierrc.json` | Lint con las reglas de capas del `CLAUDE.md` y formato ✅ |
| `eslint/reglas-de-hooks.js` | Regla local de lint: reglas de los hooks también para `usar<Accion>` ✅ |
| `.husky/`, `scripts/` | Hooks, validador de mensajes y verificación de antigüedad de paquetes ✅ |
| `index.html`, `src/main.tsx`, `src/Aplicacion.tsx` | Arranque y raíz de composición (rutas por rol, US00) ✅ |
| `src/estilos.css` | Hoja de estilos de la app: importa las fuentes (`@fontsource`), los tokens, la base y los componentes, y conserva solo lo propio de cada pantalla, con variables del sistema de diseño (T17, T18). Desde T21 incluye las pantallas del Profesor: `.tarjeta-acciones`, fechas de tanteador, `.con-rutina`, `.bloque-editor`, `.tarjeta-registro` y `.volver`. Desde T22, las del Alumno: `.tanteador`, `.paso-*`, `.barra-del-dia`, `.lista-ejercicios`, `.dias-alumno` y `.marcador-final`. Desde T20, el ingreso y el Administrador: `.ingreso-cancha`, `.formulario-ingreso`, `.accesos` y `.grupo-alta`. Desde T25, el calendario de Mi plan (`.dias-calendario`, `.dia-calendario`, `.detalle-dia`) y la sección "Hoy" del inicio del Alumno (`.estado-del-dia`) ✅ |
| `src/vite-env.d.ts` | Tipos de Vite para `import.meta.env` ✅ |
| `.env.example` | `VITE_URL_API` ✅ |
| `CHANGELOG.md` | Cambios por versión (decisión 38) ✅ |
| `src/modulos/planificacion/presentacion/detalle-rutina/DetalleRutina.tsx` | Detalle visual de ejercicios, objetivos y pausas; extraído de US08 para compartir con la vista de US11 |
| `src/modulos/planificacion/dominio/plan/miPlan.ts` | Contrato del plan vigente completo del alumno; reutiliza el detalle de rutina de US08 (US11) |

## Módulos

| Módulo | Reglas de UI | Fichas | Reglas completas (back) |
| :-- | :-- | :-- | :-- |
| Identidad y Vínculos | `src/modulos/identidad/CLAUDE.md` | `src/modulos/identidad/FICHAS-TEST.md` | `../back-CW-GYM/src/modulos/identidad/CLAUDE.md` |
| Catálogo | `src/modulos/catalogo/CLAUDE.md` | `src/modulos/catalogo/FICHAS-TEST.md` | `../back-CW-GYM/src/modulos/catalogo/CLAUDE.md` |
| Planificación | `src/modulos/planificacion/CLAUDE.md` | `src/modulos/planificacion/FICHAS-TEST.md` | `../back-CW-GYM/src/modulos/planificacion/CLAUDE.md` |
| Entrenamiento | `src/modulos/entrenamiento/CLAUDE.md` | `src/modulos/entrenamiento/FICHAS-TEST.md` | `../back-CW-GYM/src/modulos/entrenamiento/CLAUDE.md` |
| Notificaciones (US21) | `src/modulos/notificaciones/CLAUDE.md` | `src/modulos/notificaciones/FICHAS-TEST.md` | `../back-CW-GYM/src/modulos/notificaciones/CLAUDE.md` |
| Compartido | `src/compartido/CLAUDE.md` | — | — |

## Pantallas → hook → endpoint del back

| Módulo | Pantalla | Hook | Endpoint | US | Estado |
| :-- | :-- | :-- | :-- | :-- | :-- |
| identidad | `PaginaIngreso.tsx` | `usarIngresarAlSistema.ts` | `POST /identidad/ingreso` | US00 | ✅ |
| identidad | `PaginaAltaProfesor.tsx` | `usarDarAltaProfesor.ts` | `POST /identidad/profesores` | US02 | ✅ |
| identidad | `PaginaCodigoProfesor.tsx` | `usarCodigoProfesor.ts` | `GET` y `POST /identidad/profesores/codigo` | US04 | ✅ |
| identidad | `PaginaVincularProfesor.tsx` | `usarVincularAlumno.ts` | `POST /identidad/alumnos/vinculo` | US05 | ✅ |
| catalogo | ~~`PaginaRegistrarEjercicio.tsx`~~ solo botón deshabilitado en ListaEjercicios (DT-06) | ~~`usarRegistrarEjercicio.ts`~~ | ~~`POST /catalogo/ejercicios`~~ | US01 (DT-06) | — |
| catalogo | `ListaEjercicios.tsx` | `usarConsultarEjercicios.ts` | `GET /catalogo/ejercicios/consulta` | T01, T06, T07 | ✅ |
| planificacion | `PaginaRutinas.tsx` (ruta `/profesor/rutinas`) | `usarConsultarRutinas.ts` | `GET /planificacion/rutinas` | T06, T08, T09 | ✅ (el botón "Editar" del pie de la tarjeta abre el editor de la rutina) |
| planificacion | `EditorRutina.tsx` (ruta `/profesor/rutinas`, menú "Rutinas") | `usarCrearRutina.ts`, `usarEjerciciosParaRutina.ts` | `GET /catalogo/ejercicios`, `POST /planificacion/rutinas` | US06, US09, US10 | ✅ crear con bloques (US06), con circuitos (US09) y mixta (US10) |
| planificacion | `editar-rutina/PaginaEditarRutina.tsx` (ruta `/profesor/rutinas/:id`, desde el lápiz "Editar rutina" de la tarjeta; muestra `EditorRutina` precargado) | `editar-rutina/usarEditarRutina.ts` | `GET /planificacion/rutinas/:id`, `PUT /planificacion/rutinas/:id` | US06 | ✅ |
| planificacion | `PaginaRutinas.tsx` (acción "Importar como copia") | `usarImportarRutina.ts` | `POST /planificacion/rutinas/:id/importacion` | US20 | ✅ |
| planificacion | `PaginaCrearPlan.tsx` (ruta `/profesor/planes`) | `usarCrearPlan.ts`, `usarDatosParaPlan.ts` | `GET /identidad/alumnos`, `GET /planificacion/rutinas`, `POST /planificacion/planes` | US07 | ✅ |
| planificacion | `PaginaPlanes.tsx` (`consultar-planes/`, ruta `/profesor/planes`, menú "Planes"; "Nuevo plan" navega a `/profesor/planes/nuevo`, `crear-plan/PaginaNuevoPlan.tsx`, que muestra `PaginaCrearPlan`) | `usarConsultarPlanes.ts` (`consultar-planes/`) | `GET /planificacion/planes`, `GET /identidad/alumnos` | T13 | ✅ |
| planificacion | `PaginaAlumnosDelPlan.tsx` | `usarAlumnosDelPlan.ts` | `GET/POST/DELETE /planificacion/planes/:id/alumnos` | US12 | ✅ |
| planificacion | `PaginaEditarDiasPlan.tsx` (`editar-dias-plan/`, ruta `/profesor/planes/:id/dias`, enlace "Editar días" en `PaginaPlanes`) | `usarEditarDiasPlan.ts` (`aplicacion/editar-dias-plan/`) | `GET /planificacion/planes/:id`, `PUT /planificacion/planes/:id/dias/:numero`, `GET /planificacion/rutinas` | US22 | ✅ `PaginaEditarDiasPlan.int.test.tsx` (3 casos) y 2 casos en `PaginaPlanes.int.test.tsx` |
| planificacion | `PaginaRutinaDelDia.tsx` (`presentacion/rutina-del-dia/`, ruta `/alumno/rutina-del-dia`) | `usarRutinaDelDia.ts` (`aplicacion/consultar-rutina-del-dia/`) | `GET /planificacion/mi-rutina-del-dia` | US08 | ✅ |
| planificacion | `mi-plan/PaginaMiPlan.tsx` (calendario de lunes a domingo con un punto por rutina, leyenda y el detalle del día elegido debajo, T25) | `consultar-plan-del-alumno/usarMiPlan.ts` | `GET /planificacion/mi-plan` | US11, T25 | ✅ `PaginaMiPlan.int.test.tsx` (11 casos) |
| planificacion · entrenamiento | `estado-del-dia/EstadoDelDia.tsx` (planificación: rutina, descanso o sin plan) y `estado-del-dia/EntrenamientoDelDia.tsx` (entrenamiento: pendiente, en curso o ya hecho), compuestas en `Aplicacion.tsx` debajo de los accesos del inicio del Alumno (`/alumno`) | `usarRutinaDelDia.ts`, `usarEntrenamientoEnCurso.ts` | `GET /planificacion/mi-rutina-del-dia`, `GET /entrenamiento/mi-entrenamiento-en-curso` | T25 | ✅ `EstadoDelDia.int.test.tsx` (8 casos) |
| entrenamiento | `AccionesEntrenamiento.tsx`, `PaginaEntrenamientoEnCurso.tsx` (`/alumno/entrenamiento`) | `usarIniciarEntrenamiento.ts`, `usarEntrenamientoEnCurso.ts` | `POST /entrenamiento/entrenamientos`, `GET /entrenamiento/mi-entrenamiento-en-curso` | US13 | ✅ `entrenamiento.int.test.tsx` |
| entrenamiento | `PaginaEntrenamientoEnCurso.tsx`, `PasoActual.tsx` (paso a paso), `FormularioSerie.tsx` y `ListaSeries.tsx` (solo lectura si está abandonado), en `/alumno/entrenamiento` | `usarRegistrarSerie.ts` (`aplicacion/registrar-serie/`) | `POST /entrenamiento/entrenamientos/:id/series` | US14 | ✅ `RegistrarSerie.int.test.tsx`; dominio `serie/serie.ts` (validación, `serie.test.ts`) y `serie/filasSeries.ts` (pasos por bloque y vuelta, con el GIF de cada ejercicio, T14) |
| entrenamiento | `ResumenEntrenamiento.tsx`, `PaginaEntrenamientoEnCurso.tsx` | `usarFinalizarEntrenamiento.ts` | `POST .../:id/finalizacion` | US15 | ✅ 4 pruebas de integración |
| entrenamiento | `ResumenEntrenamiento.tsx`, `PaginaEntrenamientoEnCurso.tsx` | `usarFinalizarEntrenamiento.ts` | `POST /entrenamiento/entrenamientos/:id/finalizacion` | US16 | ✅ Récords recibidos en `recordsBatidos` y mostrados en el resumen; reutiliza `aplanarRecords` |
| entrenamiento | `ResumenEntrenamiento.tsx` (formulario de percepción en el resumen del entrenamiento finalizado; percepción también desde el entrenamiento en curso) | `usarRegistrarPercepcion.ts` (`aplicacion/registrar-percepcion/`) | `POST /entrenamiento/entrenamientos/:id/percepcion` | US17 | ✅ `PercepcionDelResumen.tsx`, `PercepcionEnResumen.int.test.tsx` (4 casos), percepción en US18 (`PaginaEntrenamientosDeAlumnos.int.test.tsx`) y `e2e/entrenamiento/percepcion.e2e.ts` |
| entrenamiento | `PaginaEntrenamientosDeAlumnos.tsx` (`presentacion/entrenamientos-de-alumnos/`, ruta `/profesor/entrenamientos`, menú "Entrenamientos") | `usarEntrenamientosDeAlumnos.ts` (`aplicacion/consultar-entrenamientos-de-alumnos/`) | `GET /identidad/alumnos`, `GET /entrenamiento/alumnos/:alumnoId/entrenamientos` | US18 | ✅ `PaginaEntrenamientosDeAlumnos.int.test.tsx` (8 casos); dominio `entrenamientos-de-alumnos/entrenamientosDeAlumnos.ts` (fecha en hora de Argentina, estado, orden y total de series; `entrenamientosDeAlumnos.test.ts`) |
| notificaciones | `PaginaNotificaciones.tsx`, `TarjetaNotificacion.tsx` (`presentacion/bandeja/`, ruta `/profesor/notificaciones`, menú "Notificaciones") | `usarNotificaciones.ts`, `usarMarcarLeida.ts` | `GET /notificaciones/mis-notificaciones`, `PUT /notificaciones/mis-notificaciones/:id/lectura` | US21 | ✅ `PaginaNotificaciones.int.test.tsx` (6 casos, incluido el enlace de RN-UI-NOT-02); dominio `notificacion/notificacion.ts` (`notificacion.test.ts`, 3 casos); e2e `e2e/notificaciones/notificacion.e2e.ts` |
| notificaciones | `ContadorNoLeidas.tsx` (`presentacion/contador/`, en el menú del Profesor, compuesto desde `Aplicacion.tsx`) | `usarContadorNoLeidas.ts` (cada 60 s) | `GET /notificaciones/mis-notificaciones/no-leidas` | US21 | ✅ `ContadorNoLeidas.int.test.tsx` (2 casos); se actualiza al marcar por `aplicacion/cambios-no-leidas.ts` |

## Clientes de API del módulo

| Ruta | Qué es | Estado |
| :-- | :-- | :-- |
| `src/modulos/identidad/infraestructura/api/apiIdentidad.ts` | Ingreso, alta de profesor, código de profesor y vínculo del alumno | ✅ |
| `src/modulos/catalogo/infraestructura/api/apiCatalogo.ts` | Consulta paginada de ejercicios con filtros | ✅ |
| `src/modulos/planificacion/infraestructura/api/apiPlanificacion.ts` | Catálogo para el editor, listado, alta, detalle, edición y renombrado de rutinas; alumnos del profesor, rutinas y alta de plan (US07); rutina del día del alumno (US08) | ✅ |
| `src/modulos/entrenamiento/infraestructura/api/apiEntrenamiento.ts` | Inicio y consulta del entrenamiento (US13); registro de una serie realizada (US14); finalización y obtención del resumen con récords batidos (US15, US16); alumnos vinculados y entrenamientos de un alumno, paginados (US18) | ✅ |

## Compartido (`src/compartido/`)

| Ruta | Qué es | Estado |
| :-- | :-- | :-- |
| `dominio/sesion/sesion.ts` | Tipo `Rol`, interfaz `Sesion` y `RUTA_INICIO` por rol | ✅ |
| `dominio/paginacion/paginacion.ts` | `TAMANIOS_PAGINA`, `Pagina<T>` y `totalPaginas` (T06) | ✅ |
| `aplicacion/paginacion/usarTamanioPagina.ts` | Tamaño de página recordado por listado en `localStorage` | ✅ |
| `presentacion/paginador/Paginador.tsx` | Anterior, Siguiente, "Página X de Y" y "Por página" (T06) | ✅ |
| `dominio/error-api/errorApi.ts` | Contrato de error del back (`{ codigo, mensaje }`) y `esErrorApi` | ✅ |
| `dominio/menu/opcionesMenu.ts` | Opciones del menú por rol (RN-UI-IDE-01), con su color de sección y `opcionActual` (T19) | ✅ |
| `infraestructura/sesion/almacenSesion.ts` | Sesión en `localStorage` (`cwgym.sesion`) con suscripción | ✅ |
| `infraestructura/cliente-http/clienteHttp.ts` | `pedir()`: URL base, JWT, traducción a `ErrorApi` y cierre de sesión ante 401 (RN-UI-IDE-02) | ✅ |
| `aplicacion/sesion/usarSesion.ts` | Hook de sesión sobre `useSyncExternalStore` | ✅ |
| `presentacion/ruta-protegida/RutaProtegida.tsx` | Guard por rol: sin sesión lleva al ingreso, con otro rol muestra "sin acceso" (RN-IDE-03) | ✅ |
| `presentacion/menu/MenuPrincipal.tsx` | Marco de cancha (T19): marca, menú por rol con `NavLink` y color de sección (RN-UI-IDE-01), "Salir" y la franja de la sección actual. Recibe contenido extra por ruta (`extras`), que compone `Aplicacion.tsx` (contador de notificaciones, US21) | ✅ |
| `presentacion/menu/DisenioConMenu.tsx` | Layout con el menú para las rutas por rol | ✅ |
| `public/cwgym.webp` (en la raíz del repo) | Logo usado en ingreso, menú de todos los roles y favicon (T28) | ✅ |
| `presentacion/acceso-del-dia/AccesoDelDia.tsx` | Columna derecha de la tarjeta "Hoy" del Alumno: en la cancha, el título y una flecha ámbar; el nombre accesible es la acción con el título (T25) | ✅ |
| `presentacion/inicio/PaginaInicio.tsx` | Inicio de cada rol: "Panel del {rol}" con una tarjeta de acceso por opción del menú (T20) y, debajo, lo que la raíz de composición sume para el rol (la sección "Hoy" del Alumno, T25) | ✅ |
| `presentacion/proximamente/Proximamente.tsx` | Texto para las rutas que todavía no tienen página | ✅ |
| `presentacion/estilos/tokens.css` | Tokens del sistema de diseño (colores, tipografía, rampa de cifras, espaciado, radios, sombras, foco, toque y movimiento), con los contrastes anotados (T17) | ✅ |
| `presentacion/estilos/base.css` | Estilos globales: reset, fondo, tinta, títulos, enlaces, cifras tabulares, foco, selección y movimiento reducido (T17) | ✅ |
| `presentacion/estilos/componentes.css` | Componentes base: botones (base, `.accion-principal` en ámbar, `.secundario`, `.peligro`, `.enlace`, `.boton-icono`), campos con sus estados, tarjetas, tablas, insignias (`.insignia-*`, `.etiqueta`, `.estado-plan-*`) y diálogos (T18) | ✅ |
| `presentacion/estilos/estructura.css` | Estructura general (T19): marco de cancha, pestañas del menú con color de sección, tira deslizable por debajo de 64rem y distribución de las páginas (`.contenido`, `.pagina`, `.pagina-ancha`) | ✅ |

## Tests de integración (front)

Los tests viven junto a la pantalla o componente que prueban. Las fichas de cada uno están en `FICHAS-TEST.md` del módulo.

| Ruta | Reglas | Estado |
| :-- | :-- | :-- |
| `src/modulos/identidad/presentacion/ingreso/PaginaIngreso.int.test.tsx` | RN-IDE-01 | ✅ |
| `src/compartido/presentacion/ruta-protegida/RutaProtegida.int.test.tsx` | RN-IDE-03 | ✅ |
| `src/compartido/presentacion/menu/MenuPrincipal.int.test.tsx` | RN-UI-IDE-01 | ✅ |
| `src/compartido/infraestructura/cliente-http/clienteHttp.int.test.tsx` | RN-UI-IDE-02 | ✅ |
| `src/modulos/identidad/presentacion/alta-profesor/PaginaAltaProfesor.int.test.tsx` | RN-IDE-04, 06, 13 | ✅ |
| `src/modulos/identidad/presentacion/codigo-profesor/PaginaCodigoProfesor.int.test.tsx` | RN-IDE-08 | ✅ |
| `src/modulos/identidad/presentacion/vinculo/PaginaVincularProfesor.int.test.tsx` | RN-IDE-09, 10, 11 | ✅ |
| `src/modulos/catalogo/presentacion/lista-ejercicios/ListaEjercicios.int.test.tsx` | RN-CAT-01, 09 | ✅ |
| `src/modulos/catalogo/presentacion/lista-ejercicios/ListaEjerciciosPaginada.int.test.tsx` | RN-CAT-09, T06, RN-UI-LIS-01, 02, 03 | ✅ |
| `src/compartido/presentacion/paginador/Paginador.test.tsx` | T06 | ✅ |
| `src/modulos/planificacion/dominio/rutina/nombreRutina.test.ts` | RN-PLAN-21 | ✅ |
| `src/modulos/planificacion/presentacion/consultar-rutinas/PaginaRutinas.int.test.tsx` | RN-PLAN-08, T06 | ✅ |
| `src/modulos/planificacion/presentacion/editar-rutina/PaginaEditarRutina.int.test.tsx` | RN-PLAN-07, 08, 21 (US06) | ✅ |
| `src/modulos/planificacion/presentacion/crear-plan/PaginaCrearPlan.int.test.tsx` | RN-PLAN-09, 11, 12, 13, 14, US07 | ✅ |
| `src/modulos/planificacion/presentacion/consultar-planes/PaginaPlanes.int.test.tsx` | RN-PLAN-22, RN-UI-LIS-01, 02, 03 | ✅ |
| `src/modulos/planificacion/dominio/plan/rutinaDelDia.test.ts` | Objetivos y etiqueta del día (US08) | ✅ |
| `src/modulos/planificacion/presentacion/rutina-del-dia/PaginaRutinaDelDia.int.test.tsx` | RN-PLAN-11, 18; rutina, descanso, sin plan y error HTTP | ✅ |
| `src/modulos/planificacion/presentacion/rutina-del-dia/PaginaRutinaDelDiaDetalles.int.test.tsx` | RN-PLAN-11, 18, 02, 03; fecha, pausas y acceso por rol (RN-IDE-03) | ✅ |
| `src/modulos/entrenamiento/presentacion/finalizar-entrenamiento/PaginaResumenEntrenamiento.int.test.tsx` | RN-ENT-13, RN-ENT-17; visualización de récords batidos en el resumen (US16) | ✅ |
| `src/modulos/notificaciones/presentacion/bandeja/PaginaNotificaciones.int.test.tsx` | RN-NOT-01, 02, 03, 04, RN-UI-NOT-02 (US21); RN-NOT-05, 06 (US17) | ✅ |
| `src/modulos/notificaciones/presentacion/contador/ContadorNoLeidas.int.test.tsx` | RN-UI-NOT-01 (US21) | ✅ |
| `src/modulos/notificaciones/dominio/notificacion/notificacion.test.ts` | RN-NOT-01: textos de series por tiempo, de circuito y con decimales (US21) | ✅ |

## Carpetas por concepto

Decidido por Lisandro el 08/11/2026 (igual que en el back): en todas las capas de cada módulo y en `src/compartido/`, cada concepto o pantalla tiene su carpeta, con el código y su test juntos.

| Módulo | Capa | Carpetas |
| :-- | :-- | :-- |
| notificaciones | todas | dominio `notificacion`; aplicacion `consultar-notificaciones`, `marcar-leida`, `contar-no-leidas` y `cambios-no-leidas.ts`; infraestructura `apiNotificaciones.ts`; presentacion `bandeja` y `contador` (US21) |
| identidad | aplicacion · presentacion | ingreso, alta-profesor, codigo-profesor, vinculo (hook y página de cada pantalla, con el mismo nombre de carpeta en las dos capas) |
| identidad | infraestructura | api (`apiIdentidad.ts`) |
| catalogo | dominio | ejercicio (`ejercicio.ts`, `clasificacion.ts`) |
| catalogo | aplicacion · presentacion | consultar-ejercicios · lista-ejercicios |
| catalogo | infraestructura | api (`apiCatalogo.ts`) |
| planificacion | dominio | bloque (`reglasBloque.ts` y su test), circuito (`reglasCircuito.ts` y su test), rutina (tipos del contrato y `nombreRutina.ts` con su test), plan (fechas del plan y tipos del contrato, con su test) |
| planificacion | aplicacion · presentacion | editor-rutina · editor-rutina; consultar-rutinas · consultar-rutinas; editar-rutina · editar-rutina; crear-plan · crear-plan; consultar-planes · consultar-planes; consultar-rutina-del-dia · rutina-del-dia; consultar-plan-del-alumno · mi-plan; consultar-rutina-del-dia · estado-del-dia (T25); detalle-rutina (componente compartido del módulo) |
| planificacion | infraestructura | api (`apiPlanificacion.ts`) |
| compartido | dominio | error-api, menu, paginacion, sesion |
| compartido | aplicacion · infraestructura | paginacion, sesion · sesion, cliente-http |
| compartido | presentacion | menu, inicio, paginador, proximamente, ruta-protegida |
| entrenamiento | dominio | entrenamiento, record-batido, serie |
| entrenamiento | aplicacion · presentacion | iniciar-entrenamiento · entrenamiento-en-curso; registrar-serie · entrenamiento-en-curso; finalizar-entrenamiento · finalizar-entrenamiento; consultar-entrenamiento-en-curso · estado-del-dia (T25) |
| entrenamiento | infraestructura | api (`apiEntrenamiento.ts`) |

## Nombres de archivo

| Tipo | Patrón | Capa |
| :-- | :-- | :-- |
| Tipos y validaciones | `<nombre>.ts` | dominio |
| Caso de uso de UI (hook) | `usar<Accion>.ts` | aplicacion |
| Cliente de API del módulo | `api<Modulo>.ts` | infraestructura |
| Página / componente | `Pagina<Nombre>.tsx` / `<Nombre>.tsx` | presentacion |
| Test unitario / integración | `*.test.ts` / `*.int.test.tsx` | junto al archivo |
