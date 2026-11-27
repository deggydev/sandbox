/* =========================================================================
   PIAD-224 · Sistemas Operativos y Comunicación de Datos
   Presentaciones interactivas basadas en los temas y actividades del plan
   de sesión de cada semana, ampliadas con el Material Técnico de Apoyo
   PIAD-224 (Tareas 01 a 04).

   Tipos nuevos: "visual" (animación + ideas clave), "flow" (recorrido paso
   a paso), "compare" (tarjetas que se abren). Los ejercicios aceptan
   "minutes" (temporizador) y "visual" (animación). "steps" (por pasos,
   figuras que aparecen en secuencia) vive en piad-224-steps.ts.
   ========================================================================= */

import { w15EncapSteps, w15MacSwitchSteps, w15IntranetSteps, w15PtGuideSteps, w16Ipv4Steps, w16BinaryAndSteps, w16VlsmSteps, w16DhcpSteps, w16DnsHttpSteps, w16DiagSteps, w16SubnetSteps, w15CaseSteps, w16CaseSteps } from './piad-224-steps';

const OS_LAYERS = [
  { icon: 'mdi:account', label: 'Usuario' },
  { icon: 'mdi:console', label: 'Shell' },
  { icon: 'mdi:api', label: 'API' },
  { icon: 'mdi:atom', label: 'Kernel' },
  { icon: 'mdi:chip', label: 'Hardware' },
];

/* ============================== SEMANA 13 ============================== */

export const week13Theory = [
  {
    id: 'w13-t-1', type: 'cover', title: 'Arquitectura de Sistemas Operativos', subtitle: 'Conocimiento Teórico · Semana 13',
    visual: { kind: 'orbit', center: 'mdi:layers-triple', label: 'Sistema operativo', satellites: ['mdi:cpu-64-bit', 'mdi:memory', 'mdi:harddisk', 'mdi:keyboard-outline', 'mdi:monitor', 'mdi:printer', 'mdi:wifi'] },
  },
  { id: "w13-t-index", type: "interactive-list", title: "¿Qué aprenderemos en esta semana?", items: ["Fundamentos y funciones del sistema operativo.", "Arquitectura básica: kernel, shell y API.", "Tipos de kernel: monolítico, microkernel e híbrido.", "Gestión de procesos, estados, memoria virtual y E/S.", "Tipos de sistemas operativos.", "Hardware, periféricos, controladores e interrupciones.", "Relación con la comunicación de datos.", "Ética, seguridad e higiene."], code: `USUARIO -> SHELL -> API -> KERNEL -> HARDWARE\n                     ^\n                solicitud de una aplicación`, language: "text", notes: "" },
  {
    id: 'w13-t-2', type: 'visual', title: '¿Qué es un sistema operativo?',
    content: 'Es el <b>software principal</b> de la computadora. Hace de puente entre las personas, los programas y el hardware.',
    points: ['Administra <b>procesos, memoria y archivos</b>.', 'Controla los <b>dispositivos y periféricos</b>.', 'Ofrece una <b>interfaz</b> para usar el equipo.', 'Sin SO, el hardware no trabaja de forma coordinada.'],
    visual: { kind: 'layers', layers: [{ icon: 'mdi:account', label: 'Usuario' }, { icon: 'mdi:application-outline', label: 'Aplicaciones' }, { icon: 'mdi:layers-triple', label: 'Sistema operativo' }, { icon: 'mdi:chip', label: 'Hardware' }] },
    caption: 'Cada capa usa los servicios de la capa de abajo',
  },
  {
    id: 'w13-t-2b', type: 'visual', title: 'Funciones principales del SO', kicker: 'Fundamentos', icon: 'mdi:cog-outline', reverse: true,
    content: 'El SO <b>coordina</b> todo el equipo para garantizar <b>estabilidad, rendimiento y seguridad</b>.',
    points: ['Gestiona <b>procesos</b> y administra la <b>memoria</b>.', 'Controla los dispositivos de <b>entrada y salida</b>.', 'Gestiona <b>archivos y almacenamiento</b>.', 'Comunica <b>hardware y software</b>.', 'Brinda <b>seguridad y control de acceso</b> (usuarios y permisos).'],
    visual: { kind: 'orbit', center: 'mdi:layers-triple', label: 'Sistema operativo', satellites: ['mdi:cpu-64-bit', 'mdi:memory', 'mdi:keyboard-outline', 'mdi:folder-outline', 'mdi:swap-horizontal', 'mdi:shield-lock-outline'] },
    caption: 'Seis funciones que trabajan al mismo tiempo',
  },
  {
    id: 'w13-t-3', type: 'flow', title: 'Arquitectura: kernel, shell y API', kicker: 'Viaje de una orden',
    content: 'Haz clic en cada paso o reproduce el recorrido: <i>abrir un archivo</i>.',
    steps: [
      { icon: 'mdi:account', label: 'Usuario', detail: 'Hace doble clic en <b>informe.docx</b> o escribe una orden.' },
      { icon: 'mdi:console', label: 'Shell', detail: 'Es la <b>interfaz</b> (gráfica o de comandos). Interpreta lo que pide el usuario.' },
      { icon: 'mdi:api', label: 'API', detail: 'Es el <b>contrato</b>: funciones que los programas usan para pedir servicios al SO sin tocar el hardware.' },
      { icon: 'mdi:atom', label: 'Kernel', detail: 'Es el <b>núcleo</b>. Decide qué recursos usar: CPU, memoria y disco.' },
      { icon: 'mdi:harddisk', label: 'Hardware', detail: 'El disco entrega los datos y el archivo aparece en pantalla. ✔' },
    ],
    visual: { kind: 'layers', layers: OS_LAYERS },
  },
  {
    id: 'w13-t-3b', type: 'compare', title: 'Tipos de kernel', kicker: 'El núcleo del SO',
    content: 'El kernel administra memoria, procesos y dispositivos. Según <b>cuántas funciones</b> mete dentro del núcleo, hay tres tipos.',
    cards: [
      { icon: 'mdi:cube', title: 'Monolítico', tag: 'Linux', text: 'Integra <b>casi todas las funciones</b> en un solo núcleo.', visual: { kind: 'kernel', mode: 'mono' }, details: ['✔ Muy <b>rápido</b>: todo se comunica dentro del núcleo.', '✘ Un driver con fallas puede afectar a todo el sistema.', 'Ejemplos: <b>Linux</b>, Unix clásico.'] },
      { icon: 'mdi:cube-outline', title: 'Microkernel', tag: 'Minix', text: 'Solo lo <b>esencial</b> en el núcleo; el resto son servicios aparte.', visual: { kind: 'kernel', mode: 'micro' }, details: ['✔ Más <b>estable y seguro</b>: si falla un servicio, se reinicia solo ese.', '✘ Algo más lento por los mensajes entre servicios.', 'Ejemplos: <b>Minix</b>, QNX.'] },
      { icon: 'mdi:cube-scan', title: 'Híbrido', tag: 'Windows', text: '<b>Combina</b> lo mejor de ambos.', visual: { kind: 'kernel', mode: 'hybrid' }, details: ['Base de microkernel con partes monolíticas por rendimiento.', 'Ejemplos: <b>Windows</b> (NT) y <b>macOS</b> (XNU).'] },
    ],
  },
  {
    id: 'w13-t-3c', type: 'compare', title: 'La shell: CLI y GUI', kicker: 'Interfaz con el usuario',
    content: 'La <b>shell</b> interpreta tus instrucciones y las envía al kernel. Puede ser de <b>texto</b> o <b>gráfica</b>.',
    cards: [
      { icon: 'mdi:console', title: 'CLI', tag: 'Comandos', text: '<b>Command Line Interface</b>: escribes órdenes en texto.', visual: { kind: 'terminal', title: 'PowerShell', prompt: 'PS C:\\>', lines: [{ cmd: 'Get-Process | Select -First 2', out: ['chrome   312 MB', 'explorer  98 MB'] }] }, details: ['Ejemplos: <b>CMD</b>, <b>PowerShell</b>, <b>Bash</b>.', '✔ Rápida, automatizable con scripts y liviana.', '✘ Hay que aprender los comandos.'] },
      { icon: 'mdi:monitor-dashboard', title: 'GUI', tag: 'Ventanas', text: '<b>Graphical User Interface</b>: ventanas, íconos y mouse.', visual: { kind: 'orbit', center: 'mdi:monitor', label: 'Escritorio', satellites: ['mdi:folder-outline', 'mdi:cursor-default-outline', 'mdi:application-outline', 'mdi:image-outline', 'mdi:cog-outline'] }, details: ['Ejemplos: <b>Escritorio de Windows</b>, <b>GNOME</b>, <b>Finder</b> de macOS.', '✔ Intuitiva y fácil de aprender.', '✘ Consume más recursos (RAM, GPU).'] },
    ],
  },
  {
    id: 'w13-t-3d', type: 'visual', title: 'API: el puente para los programas', kicker: 'Arquitectura básica', icon: 'mdi:api',
    content: 'La <b>API</b> (Application Programming Interface) son <b>funciones predefinidas</b> que los programas usan para pedir servicios al SO.',
    points: ['Acceso a <b>archivos</b> y uso de <b>memoria</b>.', 'Comunicación de <b>red</b> y gestión de <b>ventanas</b>.', 'Control de <b>dispositivos</b>.', 'Ejemplos: <b>WinAPI</b> en Windows y <b>POSIX</b> en Linux/Unix.', 'Gracias a la API, un programador no necesita conocer el hardware.'],
    visual: { kind: 'flow', nodes: [{ icon: 'mdi:application-outline', label: 'Programa', sub: 'guardar()' }, { icon: 'mdi:api', label: 'API', sub: 'WriteFile' }, { icon: 'mdi:atom', label: 'Kernel' }, { icon: 'mdi:harddisk', label: 'Disco' }] },
    caption: 'Un programa guarda un archivo a través de la API',
  },
  {
    id: 'w13-t-4', type: 'visual', title: 'Gestión de procesos', kicker: 'Gestión de recursos', icon: 'mdi:cpu-64-bit',
    content: 'Un <b>proceso</b> es un programa en ejecución. El SO los crea, los planifica y los finaliza.',
    points: ['La CPU atiende un proceso a la vez, pero <b>cambia muy rápido</b>.', 'El <b>planificador</b> decide a quién le toca el turno.', 'Por eso parece que todo funciona al mismo tiempo.'],
    visual: { kind: 'scheduler' },
    caption: 'Planificación round-robin: cada proceso usa la CPU por turnos',
  },
  {
    id: 'w13-t-4b', type: 'flow', title: 'Estados de un proceso', kicker: 'Ciclo de vida',
    content: 'Desde que abres un programa hasta que lo cierras, el proceso pasa por estos estados. El SO se encarga de <b>crear, suspender, finalizar y asignar tiempo de CPU</b>.',
    steps: [
      { icon: 'mdi:plus-circle-outline', label: 'Nuevo', detail: 'Haces doble clic en el navegador: el SO <b>crea</b> el proceso y le reserva memoria.' },
      { icon: 'mdi:timer-sand', label: 'Listo', detail: 'El proceso está preparado y <b>espera su turno</b> de CPU en la cola del planificador.' },
      { icon: 'mdi:cpu-64-bit', label: 'En ejecución', detail: 'La CPU ejecuta sus instrucciones durante un <b>quantum</b> (unos milisegundos).' },
      { icon: 'mdi:pause-circle-outline', label: 'En espera', detail: 'Necesita algo lento (descargar, leer el disco, que pulses una tecla): queda <b>bloqueado</b> hasta que llegue. Luego vuelve a <i>Listo</i>.' },
      { icon: 'mdi:stop-circle-outline', label: 'Finalizado', detail: 'Cierras el programa: el SO <b>libera</b> su memoria y sus recursos. ✔' },
    ],
    visual: { kind: 'process-states' },
  },
  {
    id: 'w13-t-5', type: 'visual', title: 'Memoria y entrada/salida', kicker: 'Gestión de recursos', icon: 'mdi:memory', reverse: true,
    content: 'El SO <b>asigna memoria</b> a cada proceso y la <b>recupera</b> cuando se cierra. También coordina la entrada y salida (E/S) con los dispositivos.',
    points: ['<b>Memoria:</b> cada programa recibe su espacio, sin chocar con otros.', '<b>E/S:</b> leer del teclado, guardar en el disco, imprimir.', 'Buena gestión = <b>estabilidad y rendimiento</b>.'],
    visual: { kind: 'memory' },
    caption: 'La RAM se llena y se libera según los programas abiertos',
  },
  {
    id: 'w13-t-5b', type: 'visual', title: 'Memoria virtual', kicker: 'Gestión de memoria', icon: 'mdi:harddisk',
    content: 'Cuando la RAM se llena, el SO usa <b>parte del disco como extensión de la RAM</b>.',
    points: ['El SO administra <b>asignación, liberación y protección</b> entre procesos.', 'Lo que no se usa ahora se mueve al disco; lo que se necesita vuelve a la RAM.', 'Windows: archivo <code>pagefile.sys</code> · Linux: partición o archivo <b>swap</b>.', 'Es útil, pero el disco es <b>mucho más lento</b> que la RAM: si se usa mucho, el equipo se pone lento.'],
    visual: { kind: 'vmemory' },
    caption: 'Los datos van y vienen entre la RAM y el disco',
  },
  {
    id: 'w13-t-6', type: 'compare', title: 'Tipos de sistemas operativos',
    content: 'Se clasifican por cuántas <b>tareas</b> y cuántos <b>usuarios</b> atienden. Toca cada tarjeta.',
    cards: [
      { icon: 'mdi:numeric-1-box-outline', title: 'Monotarea', tag: 'Tareas', text: 'Ejecuta <b>una tarea a la vez</b>.', visual: { kind: 'tasks', mode: 'mono' }, details: ['Ejemplo: MS-DOS o una caja registradora simple.', 'La siguiente tarea espera a que termine la actual.'] },
      { icon: 'mdi:layers-triple-outline', title: 'Multitarea', tag: 'Tareas', text: 'Ejecuta <b>varias tareas</b> de forma concurrente.', visual: { kind: 'tasks', mode: 'multi' }, details: ['Ejemplo: Windows, Linux, macOS, Android.', 'La CPU alterna entre procesos muy rápido.'] },
      { icon: 'mdi:account', title: 'Monousuario', tag: 'Usuarios', text: 'Atiende a <b>un usuario</b> a la vez.', visual: { kind: 'users', mode: 'mono' }, details: ['Ejemplo: una PC personal con una sola sesión.', 'Un usuario usa todos los recursos.'] },
      { icon: 'mdi:account-group', title: 'Multiusuario', tag: 'Usuarios', text: 'Permite <b>varios usuarios</b> sobre el mismo sistema.', visual: { kind: 'users', mode: 'multi' }, details: ['Ejemplo: un servidor Linux o Windows Server.', 'Cada usuario tiene su cuenta y sus permisos.'] },
    ],
  },
  {
    id: 'w13-t-6b', type: 'compare', title: 'Hardware y periféricos', kicker: 'Componentes físicos',
    content: 'El <b>hardware</b> son las partes físicas del equipo. Los <b>periféricos</b> se conectan a él para ingresar, mostrar o guardar datos.',
    cards: [
      { icon: 'mdi:desktop-tower', title: 'Componentes principales', tag: 'Interno', text: 'El corazón del equipo.', visual: { kind: 'orbit', center: 'mdi:desktop-tower', satellites: ['mdi:cpu-64-bit', 'mdi:memory', 'mdi:harddisk', 'mdi:expansion-card', 'mdi:ethernet'] }, details: ['<b>CPU</b>: procesa.', '<b>RAM</b>: memoria de trabajo.', '<b>Disco duro / SSD</b>: almacena.', '<b>Tarjeta madre</b>: conecta todo.', '<b>Tarjeta de red</b>: comunica.'] },
      { icon: 'mdi:keyboard-outline', title: 'Entrada', tag: '→ al equipo', text: 'Ingresan datos.', visual: { kind: 'peripherals', mode: 'in' }, details: ['Teclado, mouse, cámara web.', 'Escáner, micrófono.'] },
      { icon: 'mdi:monitor', title: 'Salida', tag: 'equipo →', text: 'Muestran o entregan resultados.', visual: { kind: 'peripherals', mode: 'out' }, details: ['Monitor, impresora.', 'Proyector, parlantes.'] },
      { icon: 'mdi:gesture-tap', title: 'Mixtos', tag: 'E/S', text: 'Hacen <b>ambas cosas</b>.', visual: { kind: 'peripherals', mode: 'mixed' }, details: ['Pantalla táctil.', 'Memoria USB, impresora multifuncional.'] },
    ],
  },
  {
    id: 'w13-t-7', type: 'flow', title: 'Drivers e interrupciones', kicker: 'Hardware y periféricos',
    content: '¿Qué pasa en milisegundos cuando presionas una tecla?',
    steps: [
      { icon: 'mdi:keyboard-outline', label: 'Tecla', detail: 'Presionas la tecla <b>A</b>. El teclado genera una señal eléctrica.' },
      { icon: 'mdi:bell-ring-outline', label: 'Interrupción', detail: 'El hardware envía una <b>interrupción</b>: un aviso a la CPU de que necesita atención.' },
      { icon: 'mdi:cpu-64-bit', label: 'CPU', detail: 'La CPU pausa lo que hacía y atiende el aviso.' },
      { icon: 'mdi:puzzle-outline', label: 'Driver', detail: 'El <b>controlador (driver)</b> traduce la señal para que el SO la entienda. Sin driver, el dispositivo no funciona.' },
      { icon: 'mdi:application-outline', label: 'Aplicación', detail: 'La letra aparece en tu documento. ✔' },
    ],
    visual: { kind: 'interrupt' },
  },
  {
    id: 'w13-t-8', type: 'visual', title: 'Buses del sistema', kicker: 'Hardware', icon: 'mdi:transit-connection-horizontal',
    content: 'Los <b>buses</b> son las autopistas que conectan la CPU, la memoria y los periféricos.',
    points: ['<b>Bus de datos:</b> lleva la información.', '<b>Bus de direcciones:</b> indica a dónde va.', '<b>Bus de control:</b> envía las órdenes (leer, escribir).'],
    visual: { kind: 'bus' },
    caption: 'Tres carriles: datos, direcciones y control',
  },
  {
    id: 'w13-t-9', type: 'visual', title: 'SO y comunicación de datos', kicker: 'Flujo de información', icon: 'mdi:swap-horizontal', reverse: true,
    content: 'Todo viaja en <b>binario</b> (ceros y unos). El SO usa drivers, puertos y protocolos para enviar y recibir datos.',
    points: ['La letra <b>A</b> se convierte en <code>01000001</code>.', 'Los <b>periféricos</b> ingresan, muestran, guardan o comunican datos.', 'El SO cuida que la información <b>llegue completa</b>.'],
    visual: { kind: 'binary', char: 'A' },
    caption: 'De la tecla a la pantalla, en binario',
  },
  {
    id: 'w13-t-10', type: 'callout', calloutType: 'warning', title: 'Ética, seguridad e higiene',
    content: 'Usa los recursos de forma <b>responsable</b>: respeta licencias y protege la información.<br/><br/>Antes de tocar hardware: <b>desconecta el equipo</b>, revisa los cables y reporta los daños.',
    visual: { kind: 'shield', label: 'Uso responsable y seguro' },
  },
  {
    id: 'w13-t-11', type: 'quiz', title: 'Comprobación rápida',
    question: '¿Qué componente interpreta las órdenes del usuario y las comunica al kernel?',
    options: ['Kernel', 'Shell', 'API', 'Driver'], answer: 'Shell',
    explanation: 'El shell es la interfaz que recibe las órdenes del usuario y las transmite al kernel.',
  },
  {
    id: 'w13-t-11b', type: 'quiz', title: 'Comprobación rápida',
    question: 'Linux integra casi todas sus funciones dentro de un solo núcleo. ¿Qué tipo de kernel tiene?',
    options: ['Microkernel', 'Monolítico', 'Híbrido', 'Monotarea'], answer: 'Monolítico',
    explanation: 'Linux es monolítico: memoria, procesos, drivers y archivos viven en el mismo núcleo. Windows es híbrido y Minix es microkernel.',
  },
  {
    id: 'w13-t-11c', type: 'quiz', title: 'Comprobación rápida',
    question: 'Descargas un archivo y el proceso queda detenido esperando los datos de la red. ¿En qué estado está?',
    options: ['Nuevo', 'En ejecución', 'En espera', 'Finalizado'], answer: 'En espera',
    explanation: 'Mientras espera un evento de E/S (red, disco, teclado), el proceso está en espera (bloqueado) y no usa la CPU.',
  },
  { id: 'w13-t-12', type: 'closing', title: 'Fin de la teoría', subtitle: '¿Preguntas antes de pasar al taller?', visual: { kind: 'layers', layers: OS_LAYERS } },
];

export const week13Workshop = [
  { id: 'w13-w-1', type: 'cover', title: 'Analiza la arquitectura del SO', subtitle: 'Taller práctico · Semana 13 · HT-01', visual: { kind: 'layers', layers: OS_LAYERS } },
  {
    id: 'w13-w-2', type: 'interactive-list', title: 'Ruta del taller',
    items: ['Identifica kernel, shell y API en tu equipo.', 'Observa procesos, memoria y E/S en vivo (GUI y CLI).', 'Elabora el inventario de hardware de tu PC.', 'Revisa drivers, interrupciones (IRQ) y memoria virtual.', 'Investiga el mercado actual de sistemas operativos.', 'Arma el cuadro comparativo de periféricos.', 'Entrega el informe HT-01.'],
  },
  {
    id: 'w13-w-3', type: 'flow', title: 'Ejemplo guiado: imprimir un documento', kicker: 'Antes de empezar',
    steps: [
      { icon: 'mdi:cursor-default-click-outline', label: 'Clic', detail: 'Presionas <b>Imprimir</b> en Word.' },
      { icon: 'mdi:application-outline', label: 'Aplicación', detail: 'Word pide el servicio de impresión mediante la <b>API</b>.' },
      { icon: 'mdi:atom', label: 'Kernel', detail: 'Coloca el trabajo en la <b>cola de impresión</b>.' },
      { icon: 'mdi:puzzle-outline', label: 'Driver', detail: 'Traduce el documento al lenguaje de la impresora.' },
      { icon: 'mdi:printer', label: 'Impresora', detail: 'Recibe los datos por USB o red y saca la hoja. ✔' },
    ],
    visual: { kind: 'flow', nodes: [{ icon: 'mdi:application-outline', label: 'App' }, { icon: 'mdi:atom', label: 'Kernel' }, { icon: 'mdi:puzzle-outline', label: 'Driver' }, { icon: 'mdi:printer', label: 'Impresora' }] },
  },
  {
    id: 'w13-w-4', type: 'exercise', title: 'Ejercicio 1', subtitle: 'Kernel, shell y API en tu equipo', minutes: 20,
    functionsToUse: ['winver', 'cmd', 'systeminfo', 'Explorador'],
    content: '1. Ejecuta <code>winver</code> y anota el SO y su versión.<br/>2. Usa dos shells: el <b>Explorador</b> (gráfico) y <b>CMD</b> (comandos).<br/>3. Ejecuta <code>systeminfo</code> y anota la versión del kernel.<br/>4. Escribe el recorrido de una orden: usuario → shell → API → kernel → hardware.',
    visual: { kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\Users\\estudiante>', lines: [{ cmd: 'winver' }, { cmd: 'systeminfo', out: ['Nombre del SO: Microsoft Windows 11 Pro', 'Versión del SO: 10.0.26200', 'Tipo de sistema: x64-based PC'] }] },
    caption: 'Comandos para reconocer tu sistema',
  },
  {
    id: 'w13-w-5', type: 'exercise', title: 'Ejercicio 2', subtitle: 'Procesos, memoria y E/S en vivo', minutes: 20,
    functionsToUse: ['Ctrl + Shift + Esc', 'Procesos', 'Rendimiento'],
    content: 'Abre el <b>Administrador de tareas</b>.<br/><br/>1. Abre el navegador y el editor: ¿cuántos procesos aparecen?<br/>2. Observa cuánta <b>memoria</b> usa cada uno.<br/>3. Cierra una app: ¿se libera memoria?<br/>4. Copia un archivo grande y mira la actividad del <b>disco</b>.',
    visual: { kind: 'memory' },
    code: `SITUACIÓN                    RECURSO     OBSERVACIÓN
Navegador + editor abiertos  ________    ______________
Cerrar una aplicación        ________    ______________
Copiar un archivo grande     ________    ______________
Enviar a imprimir            ________    ______________`,
    language: 'text',
  },
  {
    id: 'w13-w-5b', type: 'exercise', title: 'Ejercicio 2B', subtitle: 'Procesos desde la shell (CLI vs GUI)', minutes: 15,
    functionsToUse: ['tasklist', 'Get-Process', 'taskkill', 'Administrador de tareas'],
    content: 'Haz lo mismo del ejercicio anterior, pero <b>con comandos</b>:<br/><br/>1. Abre el Bloc de notas.<br/>2. En CMD ejecuta <code>tasklist | findstr notepad</code> y anota su <b>PID</b>.<br/>3. En PowerShell ejecuta <code>Get-Process notepad</code>.<br/>4. Ciérralo con <code>taskkill /PID número</code>.<br/>5. Compara: ¿qué fue más rápido, la GUI o la CLI?',
    visual: { kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\>', lines: [{ cmd: 'tasklist | findstr notepad', out: ['Notepad.exe   8412 Console   1   24.560 KB'] }, { cmd: 'taskkill /PID 8412', out: ['Correcto: se envió la señal de término al proceso con PID 8412.'] }] },
    caption: 'Crear, observar y finalizar un proceso desde la CLI',
  },
  {
    id: 'w13-w-6', type: 'exercise', title: 'Ejercicio 3', subtitle: 'Inventario de hardware', minutes: 25,
    functionsToUse: ['msinfo32', 'devmgmt.msc', 'dxdiag'],
    content: '1. Ejecuta <code>msinfo32</code>.<br/>2. Registra procesador, RAM y almacenamiento.<br/>3. En el <b>Administrador de dispositivos</b>, anota dos periféricos y su driver.<br/>4. Presenta todo en una tabla ordenada.',
    visual: { kind: 'orbit', center: 'mdi:desktop-tower-monitor', satellites: ['mdi:cpu-64-bit', 'mdi:memory', 'mdi:harddisk', 'mdi:keyboard-outline', 'mdi:mouse', 'mdi:monitor'] },
    code: `COMPONENTE      MARCA/MODELO   CAPACIDAD   DRIVER
Procesador      ____________   _________   ________
Memoria RAM     ____________   _________   ________
Almacenamiento  ____________   _________   ________
Periférico 1    ____________   _________   ________
Periférico 2    ____________   _________   ________`,
    language: 'text',
  },
  {
    id: 'w13-w-6b', type: 'exercise', title: 'Ejercicio 3B', subtitle: 'Drivers e interrupciones en tu PC', minutes: 15,
    functionsToUse: ['driverquery', 'devmgmt.msc', 'Recursos por tipo', 'IRQ'],
    content: '1. Ejecuta <code>driverquery</code> y anota 3 drivers (teclado, red, audio).<br/>2. En el <b>Administrador de dispositivos</b> → menú <b>Ver</b> → <b>Recursos por tipo</b>.<br/>3. Abre <b>Solicitud de interrupción (IRQ)</b> y anota el número del teclado y de la tarjeta de red.<br/>4. Explica con tus palabras: ¿qué hace la CPU cuando llega una interrupción? (pausa → atiende → retoma).',
    visual: { kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\>', lines: [{ cmd: 'driverquery', out: ['Nombre     Nombre para mostrar        Tipo', 'kbdclass   Keyboard Class Driver      Kernel', 'e1i68x64   Intel(R) Ethernet          Kernel'] }] },
    code: `DISPOSITIVO        DRIVER          IRQ
Teclado            ____________    ____
Tarjeta de red     ____________    ____
Audio              ____________    ____`,
    language: 'text',
  },
  {
    id: 'w13-w-6c', type: 'exercise', title: 'Ejercicio 3C', subtitle: 'Encuentra la memoria virtual', minutes: 10,
    functionsToUse: ['systeminfo', 'sysdm.cpl', 'Opciones avanzadas', 'pagefile.sys'],
    content: '1. Ejecuta <code>systeminfo</code> y anota la <b>memoria física total</b> y la <b>memoria virtual</b>.<br/>2. Ejecuta <code>sysdm.cpl</code> → <b>Opciones avanzadas</b> → Rendimiento <b>Configuración</b> → <b>Opciones avanzadas</b> → Memoria virtual.<br/>3. Anota el tamaño del archivo de paginación. <b>Solo observa, no lo cambies.</b><br/>4. ¿Por qué el equipo se pone lento si usa mucha memoria virtual?',
    visual: { kind: 'memory' },
    code: `DATO                         VALOR
Memoria física total         ________
Memoria virtual: máximo      ________
Archivo de paginación        ________
¿Por qué es más lenta?       __________________`,
    language: 'text',
  },
  {
    id: 'w13-w-7', type: 'exercise', title: 'Ejercicio 4', subtitle: 'Mercado actual de sistemas operativos', minutes: 20,
    functionsToUse: ['StatCounter', 'Licencia', 'Multitarea', 'Multiusuario'],
    content: '1. Busca la participación de mercado en una fuente confiable.<br/>2. Compara 3 SO de escritorio y 2 móviles.<br/>3. Registra licencia, multitarea y multiusuario.<br/>4. Escribe una conclusión de 3 líneas e indica la fuente y la fecha.',
    visual: { kind: 'orbit', center: 'mdi:earth', satellites: ['mdi:microsoft-windows', 'mdi:apple', 'mdi:linux', 'mdi:android', 'mdi:ubuntu', 'mdi:apple-ios'] },
    code: `SO            % MERCADO   LICENCIA    MULTITAREA   MULTIUSUARIO
___________   ________    _________   __________   ____________
___________   ________    _________   __________   ____________
___________   ________    _________   __________   ____________`,
    language: 'text',
  },
  {
    id: 'w13-w-8', type: 'exercise', title: 'Ejercicio 5', subtitle: 'Cuadro comparativo de periféricos', minutes: 20,
    functionsToUse: ['Entrada', 'Salida', 'Almacenamiento', 'Comunicación'],
    content: 'Elige 5 periféricos y completa el cuadro:<br/><br/>1. <b>Tipo:</b> entrada, salida, almacenamiento o comunicación.<br/>2. <b>Conexión:</b> USB, HDMI, Bluetooth, Wi-Fi…<br/>3. <b>Driver</b> que necesita.<br/>4. <b>Función</b> en el sistema de información.',
    visual: { kind: 'bus' },
    code: `PERIFÉRICO   TIPO        CONEXIÓN   DRIVER    FUNCIÓN
__________   _________   ________   _______   ______________
__________   _________   ________   _______   ______________
__________   _________   ________   _______   ______________`,
    language: 'text',
  },
  {
    id: 'w13-w-9', type: 'exercise', title: 'Reto integrador', subtitle: 'HT-01 Analiza arquitectura SO', minutes: 30,
    functionsToUse: ['Kernel', 'Shell', 'API', 'Procesos', 'Memoria', 'E/S', 'Driver', 'Bus'],
    content: 'Une todo en un informe técnico:<br/><br/>1. Arquitectura del SO de tu equipo.<br/>2. Gestión de procesos, memoria y E/S (con capturas).<br/>3. Tipo de SO y su justificación.<br/>4. Inventario y cuadro de periféricos.<br/>5. Conclusión sobre el uso responsable de recursos.',
    code: `INFORME HT-01
1. Arquitectura:      kernel / shell / API
2. Recursos:          procesos / memoria / E/S
3. Tipo de SO:        ________  porque ________
4. Hardware:          inventario + periféricos
5. Conclusión:        ___________________________`,
    language: 'text',
  },
  {
    id: 'w13-w-10', type: 'callout', calloutType: 'warning', title: 'Seguridad en el taller',
    content: 'Antes de abrir o conectar hardware:<br/>• <b>Desconecta</b> el equipo de la corriente.<br/>• Revisa cables y enchufes.<br/>• Usa pulsera antiestática al tocar componentes.<br/>• Reporta cualquier daño.',
    visual: { kind: 'shield', label: 'Prevención de riesgos eléctricos' },
  },
  {
    id: 'w13-w-11', type: 'quiz', title: 'Reto del taller',
    question: '¿Qué elemento permite que el sistema operativo reconozca y controle un periférico?',
    options: ['Shell', 'API', 'Driver', 'Bus'], answer: 'Driver',
    explanation: 'El driver (controlador) traduce las órdenes del SO al lenguaje del dispositivo.',
  },
  {
    id: 'w13-w-11b', type: 'quiz', title: 'Reto del taller',
    question: '¿Qué comando de CMD muestra la lista de procesos en ejecución con su PID?',
    options: ['ipconfig', 'tasklist', 'winver', 'mkdir'], answer: 'tasklist',
    explanation: 'tasklist lista los procesos y su PID; con taskkill /PID se finalizan. En PowerShell el equivalente es Get-Process.',
  },
  { id: 'w13-w-12', type: 'closing', title: 'Fin del taller', subtitle: 'Presenta tu inventario, el cuadro comparativo y el informe HT-01.' },
];

/* ============================== SEMANA 14 ============================== */

export const week14Theory = [
  { id: 'w14-t-1', type: 'cover', title: 'Virtualización y Máquinas Virtuales', subtitle: 'Conocimiento Teórico · Semana 14', visual: { kind: 'hypervisor', type: 2 } },
  { id: "w14-t-index", type: "interactive-list", title: "¿Qué aprenderemos en esta semana?", items: ["Conceptos y usos de la virtualización.", "Host, guest e hipervisor.", "Tipos de hipervisor.", "Software de virtualización.", "Formatos de disco y creación de una VM.", "Instantáneas, modos de red y VT-x.", "Sistemas de archivos, arranque e instalación.", "Comandos de archivos en Linux.", "Licenciamiento y eficiencia energética."], code: `HOST -> HIPERVISOR -> GUEST\nCPU + RAM + DISCO       Ubuntu virtual`, language: "text", notes: "" },
  {
    id: 'w14-t-2', type: 'visual', title: '¿Qué es la virtualización?', icon: 'mdi:layers-triple',
    content: 'Es crear <b>computadoras virtuales</b> dentro de una computadora real. Cada una funciona como un equipo independiente.',
    points: ['<b>Host:</b> el equipo físico real.', '<b>Guest:</b> el sistema operativo que corre dentro de la VM.', '<b>Hipervisor:</b> el software que reparte CPU, RAM y disco entre las VMs.'],
    visual: { kind: 'orbit', center: 'mdi:layers-triple', label: 'Hipervisor', satellites: ['mdi:linux', 'mdi:microsoft-windows', 'mdi:apple', 'mdi:ubuntu', 'mdi:server'] },
    caption: 'Un solo equipo físico, varios sistemas operativos',
  },
  {
    id: 'w14-t-2b', type: 'visual', title: '¿Qué se virtualiza y dónde se usa?', kicker: 'Virtualización hoy', icon: 'mdi:cloud-outline', reverse: true,
    content: 'Se pueden crear versiones virtuales de <b>sistemas operativos, servidores, discos, redes y aplicaciones</b>.',
    points: ['<b>Centros de datos:</b> muchos servidores en pocos equipos.', '<b>Cloud computing:</b> AWS, Azure o Google Cloud venden VMs.', '<b>Laboratorios de redes:</b> practicar sin comprar equipos.', '<b>Desarrollo de software:</b> probar en varios SO.', '<b>Ciberseguridad:</b> analizar amenazas en un entorno aislado (ej. Kali Linux).'],
    visual: { kind: 'orbit', center: 'mdi:cloud-outline', label: 'Usos', satellites: ['mdi:server', 'mdi:lan', 'mdi:code-braces', 'mdi:shield-search', 'mdi:school-outline', 'mdi:database-outline'] },
    caption: 'Optimiza recursos y facilita pruebas',
  },
  {
    id: 'w14-t-2c', type: 'flow', title: 'Host, hipervisor y guest', kicker: 'Los tres actores',
    content: 'Ejemplo real: una <b>laptop con Windows 11</b> donde instalamos <b>VirtualBox</b> para correr <b>Ubuntu</b>.',
    steps: [
      { icon: 'mdi:laptop', label: 'Host', detail: 'La <b>computadora física</b>. Proporciona CPU, RAM y almacenamiento, y ejecuta el hipervisor. Ej.: laptop con Windows 11.' },
      { icon: 'mdi:layers-triple', label: 'Hipervisor', detail: 'El software que <b>crea y administra</b> las VMs: asigna recursos, controla las máquinas y gestiona la comunicación host ↔ guest. Ej.: VirtualBox.' },
      { icon: 'mdi:ubuntu', label: 'Guest', detail: 'El <b>SO virtual</b> instalado dentro de la VM. Usa los recursos del host. Ej.: Ubuntu, Windows Server o Kali Linux virtualizados.' },
    ],
    visual: { kind: 'hypervisor', type: 2 },
  },
  {
    id: 'w14-t-3', type: 'compare', title: 'Hipervisor tipo 1 y tipo 2',
    content: 'La diferencia está en <b>dónde se instala</b> el hipervisor.',
    cards: [
      { icon: 'mdi:server', title: 'Tipo 1 · bare-metal', tag: 'Servidores', text: 'Se instala <b>directo sobre el hardware</b>. Más rendimiento.', visual: { kind: 'hypervisor', type: 1 }, details: ['Ejemplos: VMware ESXi, Hyper-V, Proxmox (KVM).', 'Se usa en <b>centros de datos</b>.'] },
      { icon: 'mdi:monitor', title: 'Tipo 2 · hosted', tag: 'Escritorio', text: 'Se instala <b>sobre un SO anfitrión</b>, como una aplicación.', visual: { kind: 'hypervisor', type: 2 }, details: ['Ejemplos: VirtualBox, VMware Workstation.', 'Ideal para <b>aprender y hacer pruebas</b>.'] },
    ],
  },
  {
    id: 'w14-t-4', type: 'compare', title: 'Software de virtualización',
    content: 'Las herramientas más usadas. Toca cada una para ver detalles.',
    cards: [
      { icon: 'mdi:cube-outline', title: 'VirtualBox', tag: 'Tipo 2', text: 'Gratuito y multiplataforma (Oracle).', details: ['Usa discos <b>VDI</b>.', 'Lo usaremos en el taller.'] },
      { icon: 'mdi:server-network', title: 'VMware', tag: 'Tipo 1 y 2', text: 'Workstation (escritorio) y ESXi (servidores).', details: ['Usa discos <b>VMDK</b>.', 'Muy usado en empresas.'] },
      { icon: 'mdi:microsoft-windows', title: 'Hyper-V', tag: 'Tipo 1', text: 'Incluido en Windows Pro y Windows Server.', details: ['Usa discos <b>VHD/VHDX</b>.', 'Se activa desde “Características de Windows”.'] },
      { icon: 'mdi:linux', title: 'KVM / Proxmox', tag: 'Tipo 1', text: 'Integrado en el kernel de Linux.', details: ['Usa discos <b>QCOW2</b>.', 'Libre y de código abierto.'] },
    ],
  },
  {
    id: 'w14-t-5', type: 'compare', title: 'Formatos de disco virtual',
    content: 'El disco de una VM es un <b>archivo</b> guardado en el disco del host. Puede ser <b>dinámico</b> (crece según uso) o <b>fijo</b> (ocupa todo desde el inicio).',
    cards: [
      { icon: 'mdi:harddisk', title: 'VDI', tag: 'VirtualBox', text: 'Virtual Disk Image.', details: ['Formato nativo de VirtualBox.'] },
      { icon: 'mdi:harddisk', title: 'VMDK', tag: 'VMware', text: 'Virtual Machine Disk.', details: ['También lo abre VirtualBox.'] },
      { icon: 'mdi:harddisk', title: 'VHD / VHDX', tag: 'Hyper-V', text: 'Virtual Hard Disk de Microsoft.', details: ['VHDX admite discos más grandes y es más resistente a fallos.'] },
      { icon: 'mdi:harddisk', title: 'QCOW2', tag: 'KVM', text: 'QEMU Copy On Write.', details: ['Permite instantáneas (snapshots).'] },
    ],
  },
  {
    id: 'w14-t-5b', type: 'flow', title: 'Creación de una máquina virtual', kicker: 'Pasos básicos',
    content: 'Seis pasos que sirven para cualquier hipervisor.',
    steps: [
      { icon: 'mdi:download', label: 'Instalar', detail: 'Instala el software de virtualización. Ej.: <b>VirtualBox</b>.' },
      { icon: 'mdi:plus-box-outline', label: 'Nueva VM', detail: 'Configura <b>nombre</b>, <b>tipo de SO</b>, <b>memoria RAM</b> y <b>CPU</b>.' },
      { icon: 'mdi:harddisk-plus', label: 'Disco virtual', detail: 'Crea el disco y elige su formato: <b>VDI</b>, <b>VHD</b> o <b>VMDK</b>.' },
      { icon: 'mdi:disc', label: 'Montar ISO', detail: 'La <b>imagen ISO</b> es el archivo con el instalador del SO.' },
      { icon: 'mdi:cog-outline', label: 'Instalar SO', detail: 'Sigue el asistente: idioma y región, particiones, usuario y contraseña.' },
      { icon: 'mdi:check-decagram-outline', label: 'Verificar', detail: 'Comprueba <b>red</b>, <b>audio</b>, <b>almacenamiento</b> y <b>resolución de pantalla</b>. ✔' },
    ],
    visual: { kind: 'flow', nodes: [{ icon: 'mdi:plus-box-outline', label: 'VM' }, { icon: 'mdi:harddisk-plus', label: 'Disco' }, { icon: 'mdi:disc', label: 'ISO' }, { icon: 'mdi:cog-outline', label: 'Instalar' }, { icon: 'mdi:check-circle-outline', label: 'Listo' }] },
  },
  {
    id: 'w14-t-5c', type: 'compare', title: 'Herramientas clave de una VM', kicker: 'Más allá de crearla',
    content: 'Funciones que usarás todo el tiempo en VirtualBox y que <b>te salvan</b> en el laboratorio.',
    cards: [
      { icon: 'mdi:camera-outline', title: 'Instantánea', tag: 'Snapshot', text: 'Guarda el <b>estado exacto</b> de la VM para volver a él.', visual: { kind: 'snapshot' }, details: ['Tómala antes de instalar algo riesgoso.', 'Si algo falla, restauras en segundos.'] },
      { icon: 'mdi:content-copy', title: 'Clonar', tag: 'Copia', text: 'Crea una <b>copia idéntica</b> de la VM.', details: ['Útil para tener varias VMs iguales en un laboratorio.'] },
      { icon: 'mdi:router-network', title: 'Red NAT', tag: 'Por defecto', text: 'La VM sale a Internet <b>a través del host</b>.', visual: { kind: 'vmnet', mode: 'nat' }, details: ['Fácil y segura.', 'Los otros equipos de la red no ven a la VM.'] },
      { icon: 'mdi:lan-connect', title: 'Adaptador puente', tag: 'Bridge', text: 'La VM se conecta a la red <b>como un equipo más</b>.', visual: { kind: 'vmnet', mode: 'bridge' }, details: ['Recibe una IP del mismo router que el host.', 'Ideal para servidores y prácticas de red.'] },
    ],
  },
  {
    id: 'w14-t-5d', type: 'callout', calloutType: 'info', title: 'Antes de virtualizar: VT-x / AMD-V',
    content: 'Para que las VMs funcionen bien, el procesador debe tener activada la <b>virtualización por hardware</b>:<br/><br/>• Intel: <b>VT-x</b> · AMD: <b>AMD-V (SVM)</b>.<br/>• Compruébalo en <b>Administrador de tareas → Rendimiento → CPU → Virtualización: Habilitado</b>.<br/>• Si dice <i>Deshabilitado</i>, se activa en la <b>BIOS/UEFI</b>.<br/>• Regla práctica: no asignes a la VM más de la <b>mitad</b> de la RAM ni de los núcleos del host.',
    visual: { kind: 'gauge', value: 50, label: 'RAM máxima para la VM', unit: '%' },
  },
  {
    id: 'w14-t-6', type: 'visual', title: 'Sistemas de archivos', kicker: 'Almacenamiento', icon: 'mdi:file-tree',
    content: 'Organizan cómo se <b>guardan y encuentran</b> los archivos en un disco.',
    points: ['<b>NTFS:</b> Windows. Permisos y archivos grandes.', '<b>EXT4:</b> Linux. Estable, con registro de cambios (journaling).', '<b>APFS:</b> macOS. Optimizado para SSD y con cifrado.'],
    visual: { kind: 'filetree' },
    caption: 'Árbol de directorios de Linux (EXT4): todo nace en /',
  },
  {
    id: 'w14-t-7', type: 'flow', title: 'Proceso de arranque e instalación', kicker: 'Del botón al escritorio',
    content: 'En una VM pasa lo mismo, pero el “disco de instalación” es un archivo <b>ISO</b>.',
    steps: [
      { icon: 'mdi:power', label: 'Encendido', detail: 'Presionas el botón: llega energía a la placa base.' },
      { icon: 'mdi:chip', label: 'BIOS / UEFI', detail: 'Revisa el hardware (<b>POST</b>) y busca un dispositivo de arranque.' },
      { icon: 'mdi:rocket-launch-outline', label: 'Gestor de arranque', detail: '<b>GRUB</b> o <b>Windows Boot Manager</b> carga el sistema elegido.' },
      { icon: 'mdi:atom', label: 'Kernel', detail: 'El núcleo se carga en memoria e inicia drivers y servicios.' },
      { icon: 'mdi:login', label: 'Inicio de sesión', detail: 'Aparece la pantalla de login: el sistema está listo. ✔' },
    ],
    visual: { kind: 'boot' },
  },
  {
    id: 'w14-t-7b', type: 'visual', title: 'Instalar un sistema operativo', kicker: 'Requisitos y pasos', icon: 'mdi:disc', reverse: true,
    content: '<b>Requisitos:</b> imagen ISO, espacio en disco, RAM suficiente y configurar el arranque desde la ISO (o USB).',
    points: ['1. Crear la máquina virtual y <b>montar la ISO</b>.', '2. Iniciar la instalación y elegir <b>idioma y región</b>.', '3. Crear <b>particiones</b> (en una VM: usar todo el disco virtual).', '4. Instalar el sistema operativo.', '5. Configurar <b>usuario y contraseña</b>.', 'En un equipo real: arranca desde un <b>USB booteable</b> (creado con Rufus o Ventoy).'],
    visual: { kind: 'flow', nodes: [{ icon: 'mdi:disc', label: 'ISO' }, { icon: 'mdi:translate', label: 'Idioma' }, { icon: 'mdi:chart-pie', label: 'Particiones' }, { icon: 'mdi:cog-outline', label: 'Instalar' }, { icon: 'mdi:account-key', label: 'Usuario' }] },
    caption: 'Del archivo ISO al primer inicio de sesión',
  },
  {
    id: 'w14-t-7c', type: 'compare', title: 'Sistemas de archivos en detalle', kicker: 'NTFS · EXT4 · APFS',
    content: 'Cada SO usa su propio sistema de archivos. Fuera de su SO, a veces solo se pueden <b>leer</b>.',
    cards: [
      { icon: 'mdi:microsoft-windows', title: 'NTFS', tag: 'Windows', text: 'Seguridad avanzada y permisos de acceso.', details: ['Soporta <b>archivos grandes</b> (más de 4 GB).', 'Permisos por usuario y cifrado (EFS).', 'Linux y macOS lo leen; escribir requiere herramientas extra.'] },
      { icon: 'mdi:linux', title: 'EXT4', tag: 'Linux', text: 'Alto rendimiento y estabilidad.', details: ['<b>Bajo nivel de fragmentación</b>.', '<b>Journaling</b>: registra cambios para recuperarse de apagones.', 'Windows no lo lee por defecto.'] },
      { icon: 'mdi:apple', title: 'APFS', tag: 'macOS', text: 'Optimizado para SSD.', details: ['<b>Seguridad y cifrado</b> integrados.', 'Instantáneas del sistema (Time Machine).'] },
      { icon: 'mdi:usb-flash-drive-outline', title: 'FAT32 / exFAT', tag: 'USB', text: 'Compatible con <b>todos</b> los SO.', details: ['FAT32: máximo <b>4 GB por archivo</b>.', 'exFAT: sin ese límite, ideal para memorias USB.'] },
    ],
  },
  {
    id: 'w14-t-8', type: 'visual', title: 'Comandos básicos en Linux', kicker: 'Terminal', icon: 'mdi:console',
    content: 'La <b>terminal</b> permite gestionar archivos y carpetas rápidamente.',
    points: ['<code>pwd</code> dónde estoy · <code>ls</code> qué hay aquí', '<code>mkdir</code> crear carpeta · <code>cd</code> entrar a ella', '<code>touch</code> crear archivo · <code>cp</code> copiar · <code>mv</code> mover · <code>rm</code> borrar'],
    visual: {
      kind: 'terminal', title: 'Lubuntu · Terminal',
      lines: [
        { cmd: 'pwd', out: ['/home/estudiante'] },
        { cmd: 'mkdir practica && cd practica' },
        { cmd: 'touch informe.txt' },
        { cmd: 'cp informe.txt copia.txt' },
        { cmd: 'ls', out: ['copia.txt  informe.txt'] },
      ],
    },
    caption: 'Observa cómo se escriben los comandos',
  },
  {
    id: 'w14-t-8b', type: 'compare', title: 'Los 9 comandos de archivos', kicker: 'Chuleta de Linux',
    content: 'Toca cada grupo para ver el comando y un ejemplo.',
    cards: [
      { icon: 'mdi:map-marker-outline', title: 'Ubicarte', tag: 'pwd · ls · cd', text: 'Saber dónde estás y moverte.', details: ['<code>pwd</code> muestra la ubicación actual.', '<code>ls</code> lista archivos · <code>ls -l</code> con detalles.', '<code>cd carpeta</code> entra · <code>cd ..</code> sube · <code>cd ~</code> va a tu carpeta personal.'] },
      { icon: 'mdi:folder-plus-outline', title: 'Crear', tag: 'mkdir · touch', text: 'Crear carpetas y archivos.', details: ['<code>mkdir proyectos</code> crea una carpeta.', '<code>mkdir -p a/b/c</code> crea varias anidadas.', '<code>touch nota.txt</code> crea un archivo vacío.'] },
      { icon: 'mdi:content-copy', title: 'Copiar y mover', tag: 'cp · mv', text: 'Duplicar, mover o renombrar.', details: ['<code>cp a.txt b.txt</code> copia.', '<code>mv a.txt docs/</code> mueve.', '<code>mv viejo.txt nuevo.txt</code> <b>renombra</b>.'] },
      { icon: 'mdi:delete-outline', title: 'Borrar y limpiar', tag: 'rm · clear', text: 'Eliminar con cuidado.', details: ['<code>rm a.txt</code> elimina un archivo.', '<code>rm -r carpeta</code> elimina una carpeta.', '⚠ <b>No hay papelera</b>: lo borrado no se recupera.', '<code>clear</code> limpia la terminal.'] },
    ],
  },
  {
    id: 'w14-t-9', type: 'compare', title: 'Licenciamiento de software',
    content: 'Una licencia dice <b>qué puedes hacer</b> con un programa. Usar software sin licencia es ilegal y riesgoso.',
    cards: [
      { icon: 'mdi:license', title: 'Propietario', text: 'Pagas por usarlo; el código es cerrado.', details: ['Windows, macOS, Microsoft Office.'] },
      { icon: 'mdi:open-source-initiative', title: 'Libre / código abierto', text: 'Puedes usarlo, estudiarlo, modificarlo y compartirlo.', details: ['Linux (GPL), Lubuntu, LibreOffice.'] },
      { icon: 'mdi:gift-outline', title: 'Freeware', text: 'Gratis, pero el código es cerrado.', details: ['Ej.: algunos lectores de PDF.'] },
      { icon: 'mdi:calendar-clock', title: 'Prueba / suscripción', text: 'Uso por tiempo limitado o pago mensual.', details: ['Ej.: Microsoft 365, versiones de evaluación de Windows.'] },
    ],
  },
  {
    id: 'w14-t-10', type: 'visual', title: 'Unidades y eficiencia energética', kicker: 'Configura con criterio', icon: 'mdi:leaf',
    content: 'La RAM y el disco de una VM se configuran en <b>MB y GB</b>. Convierte bien antes de asignar.',
    points: ['1 KB = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB', 'Un servidor con varias VMs <b>ahorra energía</b> frente a muchos equipos físicos.', 'Apaga las VMs y los equipos que no uses.'],
    visual: { kind: 'units', value: 4, unit: 'GB' },
    caption: 'Prueba el conversor: escribe un valor y elige la unidad',
  },
  {
    id: 'w14-t-11', type: 'quiz', title: 'Comprobación rápida',
    question: '¿Qué tipo de hipervisor es VirtualBox?',
    options: ['Tipo 1 (bare-metal)', 'Tipo 2 (hosted)', 'Un sistema de archivos', 'Un formato de disco'], answer: 'Tipo 2 (hosted)',
    explanation: 'VirtualBox se instala sobre un sistema operativo anfitrión, como cualquier aplicación.',
  },
  {
    id: 'w14-t-11b', type: 'quiz', title: 'Comprobación rápida',
    question: 'Recibes un disco virtual con extensión .vhdx. ¿Con qué hipervisor fue creado?',
    options: ['VirtualBox', 'VMware', 'Hyper-V', 'KVM'], answer: 'Hyper-V',
    explanation: 'VHD/VHDX es el formato de Microsoft (Hyper-V). VDI es de VirtualBox y VMDK de VMware.',
  },
  {
    id: 'w14-t-11c', type: 'quiz', title: 'Comprobación rápida',
    question: 'En el arranque, ¿qué etapa verifica el hardware y busca el dispositivo de inicio?',
    options: ['Kernel', 'Bootloader', 'BIOS / UEFI', 'Inicio de sesión'], answer: 'BIOS / UEFI',
    explanation: 'La BIOS/UEFI hace el POST (revisión del hardware) y luego entrega el control al bootloader (GRUB o Windows Boot Manager).',
  },
  { id: 'w14-t-12', type: 'closing', title: 'Fin de la teoría', subtitle: '¿Preguntas antes de crear nuestras máquinas virtuales?', visual: { kind: 'hypervisor', type: 2 } },
];

export const week14Workshop = [
  { id: 'w14-w-1', type: 'cover', title: 'Implementa máquinas virtuales', subtitle: 'Taller práctico · Semana 14 · HT-02', visual: { kind: 'orbit', center: 'mdi:cube-outline', label: 'VirtualBox', satellites: ['mdi:ubuntu', 'mdi:linux', 'mdi:microsoft-windows', 'mdi:apple', 'mdi:harddisk', 'mdi:memory'] } },
  {
    id: 'w14-w-2', type: 'interactive-list', title: 'Ruta del taller',
    items: ['Documenta Windows, Linux y macOS.', 'Verifica que tu PC puede virtualizar (VT-x).', 'Instala VirtualBox y crea la VM.', 'Instala Lubuntu como sistema invitado.', 'Usa instantáneas y prueba los modos de red.', 'Practica comandos de archivos en Linux.', 'Identifica los sistemas de archivos.', 'Compara el rendimiento host vs guest.', 'Revisa licencias y convierte unidades.', 'Entrega el informe HT-02.'],
  },
  {
    id: 'w14-w-3', type: 'exercise', title: 'Ejercicio 1', subtitle: 'Documenta Windows, Linux y macOS', minutes: 15,
    functionsToUse: ['Desarrollador', 'Licencia', 'Sistema de archivos', 'Uso típico'],
    content: 'Investiga y completa la tabla de los tres sistemas.<br/><br/>Agrega una conclusión: ¿cuál conviene para un servidor, para diseño y para uso en oficina?',
    visual: { kind: 'orbit', center: 'mdi:monitor', satellites: ['mdi:microsoft-windows', 'mdi:linux', 'mdi:apple'] },
    code: `SO        DESARROLLADOR   LICENCIA   SIST. ARCHIVOS   USO TÍPICO
Windows   _____________   ________   ______________   __________
Linux     _____________   ________   ______________   __________
macOS     _____________   ________   ______________   __________`,
    language: 'text',
  },
  {
    id: 'w14-w-3b', type: 'exercise', title: 'Antes de empezar', subtitle: '¿Tu PC puede virtualizar?', minutes: 5,
    functionsToUse: ['Ctrl + Shift + Esc', 'Rendimiento → CPU', 'systeminfo'],
    content: '1. Abre el <b>Administrador de tareas</b> → <b>Rendimiento</b> → <b>CPU</b>.<br/>2. Busca <b>Virtualización: Habilitado</b>.<br/>3. Anota la RAM total y los núcleos de tu host.<br/>4. Calcula lo máximo que puedes darle a la VM: <b>la mitad</b>.',
    visual: { kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\>', lines: [{ cmd: 'systeminfo | findstr /C:"Memoria física total"', out: ['Memoria física total:  8.192 MB'] }] },
    code: `DATO DEL HOST            VALOR      MÁXIMO PARA LA VM
Virtualización (VT-x)    ________   —
RAM total                ________   ________ (la mitad)
Núcleos de CPU           ________   ________ (la mitad)`,
    language: 'text',
  },
  {
    id: 'w14-w-4', type: 'flow', title: 'Crea tu máquina virtual en VirtualBox', kicker: 'Paso a paso',
    steps: [
      { icon: 'mdi:download', label: 'Descargar', detail: 'Instala VirtualBox (virtualbox.org) y descarga la ISO de Lubuntu (lubuntu.me).' },
      { icon: 'mdi:plus-box-outline', label: 'Nueva VM', detail: 'Clic en <b>Nueva</b>: nombre <i>Lubuntu-SENATI</i>, tipo Linux, Ubuntu 64-bit.' },
      { icon: 'mdi:memory', label: 'RAM y CPU', detail: 'Asigna <b>2048 MB</b> de RAM y 2 núcleos. Nunca más de la mitad del host.' },
      { icon: 'mdi:harddisk-plus', label: 'Disco', detail: 'Crea un disco <b>VDI dinámico</b> de 25 GB.' },
      { icon: 'mdi:disc', label: 'ISO', detail: 'En <b>Almacenamiento</b>, carga la ISO en la unidad óptica.' },
      { icon: 'mdi:play-circle-outline', label: 'Iniciar', detail: 'Clic en <b>Iniciar</b>: la VM arranca desde la ISO. ✔' },
    ],
    visual: { kind: 'hypervisor', type: 2 },
  },
  {
    id: 'w14-w-5', type: 'exercise', title: 'Ejercicio 2', subtitle: 'Instala Lubuntu y verifica', minutes: 30,
    functionsToUse: ['ISO Lubuntu', 'Guest Additions', 'Borrar disco (solo VM)'],
    content: '1. Elige idioma y teclado <b>Español (Latinoamérica)</b>.<br/>2. Tipo de instalación: <b>Borrar disco</b> (solo afecta al disco virtual).<br/>3. Crea tu usuario y contraseña.<br/>4. Reinicia y retira la ISO.<br/>5. Verifica red, sonido y resolución de pantalla.',
    visual: { kind: 'flow', nodes: [{ icon: 'mdi:disc', label: 'ISO' }, { icon: 'mdi:cog-outline', label: 'Instalar' }, { icon: 'mdi:account-plus', label: 'Usuario' }, { icon: 'mdi:restart', label: 'Reiniciar' }, { icon: 'mdi:check-circle-outline', label: 'Listo' }] },
    code: `VERIFICACIÓN          OK / FALLA   OBSERVACIÓN
Arranca sin la ISO    ________     ____________
Conexión a Internet   ________     ____________
Resolución correcta   ________     ____________
Sonido                ________     ____________`,
    language: 'text',
  },
  {
    id: 'w14-w-5b', type: 'exercise', title: 'Ejercicio 2B', subtitle: 'Instantánea: tu botón de rescate', minutes: 15,
    functionsToUse: ['Instantáneas', 'Tomar', 'Restaurar'],
    content: '1. Con la VM apagada, ve a <b>Instantáneas</b> → <b>Tomar</b>: nómbrala <i>Lubuntu-recien-instalado</i>.<br/>2. Inicia la VM y crea una carpeta <code>prueba</code> en el escritorio.<br/>3. Apaga la VM y <b>restaura</b> la instantánea.<br/>4. Inicia otra vez: ¿sigue la carpeta? Explica por qué.',
    visual: { kind: 'snapshot' },
    caption: 'Siempre toma una instantánea antes de un cambio riesgoso',
  },
  {
    id: 'w14-w-5c', type: 'exercise', title: 'Ejercicio 2C', subtitle: 'Red NAT vs adaptador puente', minutes: 15,
    functionsToUse: ['Configuración → Red', 'NAT', 'Adaptador puente', 'ip a', 'ping'],
    content: '1. Con la red en <b>NAT</b>, abre la terminal y ejecuta <code>ip a</code>: anota la IP (suele ser 10.0.2.15).<br/>2. Apaga la VM y cambia a <b>Adaptador puente</b>.<br/>3. Inicia y ejecuta <code>ip a</code> otra vez: ¿de qué red es ahora la IP?<br/>4. Desde el host haz <code>ping</code> a la IP de la VM. ¿Responde en ambos modos?',
    visual: { kind: 'vmnet', mode: 'bridge' },
    caption: 'Adaptador puente: la VM recibe una IP de tu misma red',
    code: `MODO DE RED        IP DE LA VM       ¿PING DESDE EL HOST?
NAT                ______________    ______
Adaptador puente   ______________    ______`,
    language: 'text',
  },
  {
    id: 'w14-w-6', type: 'exercise', title: 'Ejercicio 3', subtitle: 'Comandos de archivos en Linux', minutes: 20,
    functionsToUse: ['pwd', 'ls', 'mkdir', 'cd', 'touch', 'cp', 'mv', 'rm'],
    content: 'En la terminal de Lubuntu:<br/><br/>1. Crea la carpeta <code>senati</code> y dentro <code>semana14</code>.<br/>2. Crea <code>notas.txt</code> y cópialo como <code>respaldo.txt</code>.<br/>3. Mueve <code>respaldo.txt</code> a tu carpeta personal.<br/>4. Lista el resultado con <code>ls -l</code>.<br/>5. Borra <code>respaldo.txt</code>.',
    visual: {
      kind: 'terminal', title: 'Lubuntu · Terminal',
      lines: [
        { cmd: 'mkdir -p senati/semana14' },
        { cmd: 'cd senati/semana14 && touch notas.txt' },
        { cmd: 'cp notas.txt respaldo.txt' },
        { cmd: 'mv respaldo.txt ~/' },
        { cmd: 'ls -l', out: ['-rw-rw-r-- 1 estudiante estudiante 0 notas.txt'] },
      ],
    },
  },
  {
    id: 'w14-w-6b', type: 'exercise', title: 'Ejercicio 3B', subtitle: '¿Qué sistema de archivos usas?', minutes: 10,
    functionsToUse: ['df -T', 'lsblk -f', 'diskmgmt.msc', 'fsutil'],
    content: '1. En Lubuntu ejecuta <code>df -T /</code> y <code>lsblk -f</code>: ¿qué sistema de archivos tiene el disco?<br/>2. En Windows abre <code>diskmgmt.msc</code> y anota el sistema de archivos de C: y de una memoria USB.<br/>3. ¿Por qué una película de 6 GB no se puede copiar a una USB en FAT32?',
    visual: { kind: 'terminal', title: 'Lubuntu · Terminal', lines: [{ cmd: 'df -T /', out: ['S.ficheros  Tipo  Tamaño  Usados  Disp  Montado en', '/dev/sda2   ext4    24G    6,1G   17G  /'] }] },
    code: `UNIDAD          SO         SISTEMA DE ARCHIVOS
Disco de la VM  Lubuntu    ____________
C:              Windows    ____________
Memoria USB     —          ____________`,
    language: 'text',
  },
  {
    id: 'w14-w-7', type: 'exercise', title: 'Ejercicio 4', subtitle: 'Rendimiento host vs guest', minutes: 20,
    functionsToUse: ['Administrador de tareas', 'htop', 'Cronómetro'],
    content: 'Compara tu PC física con la VM:<br/><br/>1. Tiempo de arranque.<br/>2. Tiempo para abrir el navegador.<br/>3. Uso de RAM y CPU.<br/>4. Conclusión: ¿por qué la VM es más lenta?',
    visual: { kind: 'gauge', value: 65, label: 'Ejemplo: RAM del host con la VM encendida' },
    code: `PRUEBA               HOST       GUEST (VM)
Arranque (segundos)  ________   ________
Abrir navegador      ________   ________
Uso de RAM           ________   ________
Uso de CPU           ________   ________`,
    language: 'text',
  },
  {
    id: 'w14-w-8', type: 'exercise', title: 'Ejercicio 5', subtitle: 'Licencias y conversión de unidades', minutes: 15,
    functionsToUse: ['GPL', 'Propietaria', '× 1024', '÷ 1024'],
    content: '1. ¿Qué licencia tienen VirtualBox, Lubuntu y Windows?<br/>2. Convierte: 25 GB a MB, 2048 MB a GB y 1 TB a GB.<br/>3. Comprueba tus respuestas con el conversor.',
    visual: { kind: 'units', value: 25, unit: 'GB' },
    caption: 'Conversor interactivo',
  },
  {
    id: 'w14-w-9', type: 'exercise', title: 'Reto integrador', subtitle: 'HT-02 Implementa máquinas virtuales', minutes: 30,
    functionsToUse: ['Host', 'Guest', 'Hipervisor', 'VDI', 'EXT4', 'Licencia'],
    content: 'Informe técnico con capturas:<br/><br/>1. Configuración de la VM (RAM, CPU, disco).<br/>2. Instalación de Lubuntu paso a paso.<br/>3. Comandos practicados y resultado.<br/>4. Tabla de rendimiento host vs guest.<br/>5. Licencias y uso responsable.',
    code: `INFORME HT-02
1. VM:          RAM ____  CPU ____  Disco ____ (VDI)
2. Instalación: capturas paso a paso
3. Comandos:    mkdir, cd, touch, cp, mv, rm
4. Rendimiento: host vs guest
5. Licencias y conclusiones`,
    language: 'text',
  },
  {
    id: 'w14-w-10', type: 'callout', calloutType: 'warning', title: 'Uso responsable y energía',
    content: '• Usa solo software <b>con licencia</b> o libre.<br/>• No asignes a la VM más de la mitad de la RAM del host.<br/>• Apaga las VMs al terminar: ahorras energía.<br/>• Mantén la ventilación del equipo libre.',
    visual: { kind: 'shield', label: 'Software legal y equipos seguros' },
  },
  {
    id: 'w14-w-11', type: 'quiz', title: 'Reto del taller',
    question: 'Al instalar Lubuntu en la VM eliges “Borrar disco”. ¿Qué ocurre?',
    options: ['Se borra el disco del host', 'Solo se usa el disco virtual de la VM', 'Se desinstala VirtualBox', 'Se formatea la memoria RAM'], answer: 'Solo se usa el disco virtual de la VM',
    explanation: 'La VM solo ve su propio disco virtual (archivo VDI). Los datos del host no se tocan.',
  },
  {
    id: 'w14-w-11b', type: 'quiz', title: 'Reto del taller',
    question: '¿Qué comando de Linux usarías para renombrar notas.txt como apuntes.txt?',
    options: ['cp notas.txt apuntes.txt', 'mv notas.txt apuntes.txt', 'rm notas.txt', 'touch apuntes.txt'], answer: 'mv notas.txt apuntes.txt',
    explanation: 'mv mueve o renombra. cp crearía una copia y dejaría el archivo original.',
  },
  { id: 'w14-w-12', type: 'closing', title: 'Fin del taller', subtitle: 'Presenta tu informe HT-02 y la comparación de rendimiento.' },
];

/* ============================== SEMANA 15 ==============================
   Orden del plan de sesión (Temas teóricos 1 a 10 y Prácticas 1 a 8).
   ======================================================================== */

export const week15Theory = [
  { id: 'w15-t-1', type: 'cover', title: 'Componentes de Red', subtitle: 'Conocimiento Teórico · Semana 15', visual: { kind: 'orbit', center: 'mdi:router-network', label: 'Red', satellites: ['mdi:laptop', 'mdi:cellphone', 'mdi:printer', 'mdi:server', 'mdi:monitor', 'mdi:tablet'] } },
  { id: "w15-t-index", type: "interactive-list", title: "¿Qué aprenderemos en esta semana?", items: ["Fundamentos de networking y dispositivos de red.", "Clasificación LAN, MAN, WAN y WLAN.", "Modelos OSI y TCP/IP (y cómo viajan los datos).", "Topologías estrella, bus, anillo y malla.", "Cable de par trenzado y sus categorías.", "Fibra óptica y Wi-Fi.", "Dirección MAC y cómo la usa el switch.", "Protocolos principales de red.", "Requerimientos de una Intranet.", "Funcionamiento cliente-servidor."], code: `PC -> SWITCH -> ROUTER -> SERVIDOR\n     LAN       WAN       servicio`, language: "text", notes: "" },
  {
    id: 'w15-t-2', type: 'visual', title: '¿Qué es una red?', kicker: 'Tema 1 · Fundamentos de networking', icon: 'mdi:lan',
    content: 'Dos o más dispositivos conectados para <b>compartir información y recursos</b>.',
    points: ['<b>Dispositivos finales:</b> PC, laptop, celular, impresora.', '<b>Dispositivos de red:</b> switch, router, access point.', '<b>Medios:</b> cable, fibra o aire (Wi-Fi).', '<b>Protocolos:</b> reglas que todos entienden.'],
    visual: { kind: 'network', topology: 'star' },
    caption: 'Los datos viajan en paquetes entre los equipos',
  },
  {
    id: 'w15-t-2b', type: 'compare', title: 'Dispositivos de red', kicker: 'Tema 1 · Fundamentos de networking',
    content: 'Cada equipo de red cumple un papel distinto. Toca cada uno.',
    cards: [
      { icon: 'mdi:router-network', title: 'Router', tag: 'Capa 3 · Red', text: 'Conecta <b>redes distintas</b> y elige la mejor ruta.', visual: { kind: 'nat' }, details: ['Es el <b>gateway</b> de la LAN hacia Internet.', 'Trabaja con direcciones <b>IP</b>.', 'En casa suele incluir switch, Wi-Fi y DHCP.'] },
      { icon: 'mdi:lan', title: 'Switch', tag: 'Capa 2 · Enlace', text: 'Conecta equipos <b>dentro de la LAN</b>.', visual: { kind: 'mac-switch' }, details: ['Entrega cada trama solo al puerto correcto usando la <b>MAC</b>.', 'Es el centro de la topología <b>estrella</b>.', 'Reemplazó al <b>hub</b>, que repetía todo a todos.'] },
      { icon: 'mdi:access-point', title: 'Access Point', tag: 'Wi-Fi', text: 'Crea la red <b>inalámbrica</b> (WLAN).', details: ['Conecta los equipos Wi-Fi a la red cableada.', 'Estándar <b>IEEE 802.11</b>.'] },
      { icon: 'mdi:router-wireless', title: 'Módem / ONT', tag: 'Proveedor', text: 'Conecta tu red con el <b>proveedor de Internet</b>.', details: ['<b>ONT</b>: convierte la fibra óptica del proveedor en Ethernet.', 'Módem: para enlaces de cobre o coaxial.'] },
    ],
  },
  {
    id: 'w15-t-3', type: 'visual', title: 'Tipos de redes según su alcance', kicker: 'Tema 2 · Clasificación de redes', icon: 'mdi:earth', reverse: true,
    content: 'Cuanto más grande el área, más compleja la red.',
    points: ['<b>LAN:</b> una casa, un aula, una oficina.', '<b>WLAN:</b> una LAN inalámbrica (Wi-Fi).', '<b>MAN:</b> una ciudad (ej. sedes de una municipalidad).', '<b>WAN:</b> países o el mundo (Internet).'],
    visual: { kind: 'scopes' },
  },
  {
    id: 'w15-t-3b', type: 'compare', title: 'LAN, MAN, WAN y WLAN en detalle', kicker: 'Tema 2 · Clasificación de redes',
    content: 'Se clasifican por su <b>alcance geográfico</b> y su <b>forma de conexión</b>.',
    cards: [
      { icon: 'mdi:home-city-outline', title: 'LAN', tag: 'Local', text: 'Oficinas, laboratorios, hogares.', details: ['✔ Alta velocidad y bajo costo.', '✘ Cobertura limitada.', 'Ej.: la red interna de una universidad.'] },
      { icon: 'mdi:city-variant-outline', title: 'MAN', tag: 'Ciudad', text: 'Une varias redes dentro de una ciudad.', details: ['Cobertura metropolitana.', 'Interconecta sedes.', 'Ej.: la red de una municipalidad.'] },
      { icon: 'mdi:earth', title: 'WAN', tag: 'Mundial', text: 'Conecta ciudades o países.', details: ['Usa enlaces <b>públicos y privados</b>.', 'Ej.: <b>Internet</b>.'] },
      { icon: 'mdi:wifi', title: 'WLAN', tag: 'Inalámbrica', text: 'Una LAN basada en <b>Wi-Fi</b>.', details: ['✔ Movilidad y fácil instalación.', '✔ Comunicación sin cables.', 'Ej.: la red Wi-Fi de una empresa.'] },
    ],
  },
  {
    id: 'w15-t-4', type: 'visual', title: 'Modelos OSI y TCP/IP', kicker: 'Tema 3 · Modelos OSI y TCP/IP', icon: 'mdi:layers-outline',
    content: 'Dividen la comunicación en <b>capas</b>. Cada capa tiene una sola tarea.',
    points: ['OSI tiene <b>7 capas</b>: modelo de referencia para entender.', 'TCP/IP tiene <b>4 capas</b>: es el que usa Internet.', 'Al enviar, los datos <b>bajan</b> por las capas; al recibir, <b>suben</b>.'],
    visual: { kind: 'osi' },
    caption: 'Cada capa de TCP/IP agrupa una o más capas OSI',
  },
  {
    id: 'w15-t-4b', type: 'flow', title: 'Las 7 capas del modelo OSI', kicker: 'Tema 3 · De arriba hacia abajo',
    content: 'Truco para recordarlas (de la 7 a la 1): <b>A</b>prende <b>P</b>rimero <b>S</b>us <b>T</b>emas <b>R</b>ápido <b>E</b>n <b>F</b>amilia.',
    steps: [
      { icon: 'mdi:application-outline', label: '7 Aplicación', detail: 'Lo que usa el usuario: navegador, correo. Protocolos <b>HTTP, DNS, FTP</b>.' },
      { icon: 'mdi:translate', label: '6 Presentación', detail: 'Da <b>formato</b> a los datos: codificación, compresión y <b>cifrado</b>.' },
      { icon: 'mdi:handshake-outline', label: '5 Sesión', detail: 'Abre, mantiene y cierra la <b>conversación</b> entre dos equipos.' },
      { icon: 'mdi:truck-delivery-outline', label: '4 Transporte', detail: 'Divide los datos en <b>segmentos</b> y asegura que lleguen. <b>TCP</b> (confiable) y <b>UDP</b> (rápido). Usa <b>puertos</b>.' },
      { icon: 'mdi:map-marker-path', label: '3 Red', detail: 'Pone la <b>dirección IP</b> y elige la ruta. Aquí trabaja el <b>router</b>. Unidad: <b>paquete</b>.' },
      { icon: 'mdi:link-variant', label: '2 Enlace', detail: 'Entrega dentro de la misma red usando la <b>MAC</b>. Aquí trabaja el <b>switch</b>. Unidad: <b>trama</b>.' },
      { icon: 'mdi:ethernet-cable', label: '1 Física', detail: 'Convierte todo en <b>bits</b>: señales eléctricas, luz o radio por el cable, la fibra o el aire.' },
    ],
    visual: { kind: 'osi' },
  },
  {
    id: 'w15-t-4c', type: 'compare', title: 'Modelo TCP/IP: capas y protocolos', kicker: 'Tema 3 · El modelo de Internet',
    content: 'Es el modelo que <b>realmente se usa</b> en Internet. Tiene 4 capas.',
    cards: [
      { icon: 'mdi:application-outline', title: 'Aplicación', tag: 'OSI 5-6-7', text: 'Servicios para el usuario.', details: ['<b>HTTP/HTTPS</b>: web.', '<b>DNS</b>: nombres → IP.', '<b>FTP</b>: transferencia de archivos.'] },
      { icon: 'mdi:truck-delivery-outline', title: 'Transporte', tag: 'OSI 4', text: 'Entrega entre aplicaciones.', details: ['<b>TCP</b>: confirma cada entrega (web, correo).', '<b>UDP</b>: sin confirmación, más rápido (video, juegos).'] },
      { icon: 'mdi:ip-network', title: 'Internet', tag: 'OSI 3', text: 'Direccionamiento y rutas.', details: ['<b>IP</b>: dirección de cada equipo.', '<b>ICMP</b>: diagnóstico (ping).'] },
      { icon: 'mdi:ethernet', title: 'Acceso a red', tag: 'OSI 1-2', text: 'El medio físico y la MAC.', details: ['<b>Ethernet</b> (802.3) y <b>Wi-Fi</b> (802.11).'] },
    ],
  },
  w15EncapSteps,
  {
    id: 'w15-t-5', type: 'compare', title: 'Topologías de red', kicker: 'Tema 4 · Topologías',
    content: 'La topología es la <b>forma</b> en que se conectan los equipos.',
    cards: [
      { icon: 'mdi:star-outline', title: 'Estrella', text: 'Todos se conectan a un <b>switch</b> central.', visual: { kind: 'network', topology: 'star' }, details: ['✔ Fácil de administrar.', '✘ Si falla el switch, cae la red.'] },
      { icon: 'mdi:minus', title: 'Bus', text: 'Todos comparten <b>un solo cable</b>.', visual: { kind: 'network', topology: 'bus' }, details: ['✔ Barata.', '✘ Un corte afecta a todos.'] },
      { icon: 'mdi:circle-outline', title: 'Anillo', text: 'Los datos circulan <b>en círculo</b>.', visual: { kind: 'network', topology: 'ring' }, details: ['✔ Orden en la transmisión.', '✘ Un equipo caído puede cortar el anillo.'] },
      { icon: 'mdi:vector-polyline', title: 'Malla', text: 'Cada equipo con <b>varios caminos</b>.', visual: { kind: 'network', topology: 'mesh' }, details: ['✔ Muy confiable.', '✘ Más cara y compleja.'] },
    ],
  },
  {
    id: 'w15-t-6', type: 'compare', title: 'Medios de transmisión', kicker: 'Temas 5 y 6 · Cobre, fibra y aire',
    content: 'Por dónde viajan los datos.',
    cards: [
      { icon: 'mdi:ethernet-cable', title: 'Par trenzado', tag: 'Cobre', text: 'Cable UTP con conector RJ-45.', visual: { kind: 'media', medium: 'twisted' }, details: ['<b>Cat 5e:</b> 1 Gbps.', '<b>Cat 6:</b> 1 Gbps (10 Gbps en tramos cortos).', '<b>Cat 6A:</b> 10 Gbps hasta 100 m.'] },
      { icon: 'mdi:flare', title: 'Fibra óptica', tag: 'Luz', text: 'Pulsos de luz en un hilo de vidrio.', visual: { kind: 'media', medium: 'fiber' }, details: ['<b>Monomodo:</b> kilómetros de distancia.', '<b>Multimodo:</b> distancias cortas (edificios).', 'Inmune a interferencias eléctricas.'] },
      { icon: 'mdi:wifi', title: 'Inalámbrico (Wi-Fi)', tag: 'Aire', text: 'Ondas de radio en 2.4, 5 o 6 GHz.', visual: { kind: 'media', medium: 'wireless' }, details: ['Estándar <b>IEEE 802.11</b> (Wi-Fi 5, 6, 7).', 'Movilidad, pero más interferencias.'] },
    ],
  },
  {
    id: 'w15-t-6b', type: 'visual', title: 'Cable UTP: norma T568B', kicker: 'Tema 5 · Par trenzado en la práctica', icon: 'mdi:ethernet-cable',
    content: 'El cable UTP tiene <b>4 pares</b> (8 hilos) trenzados para reducir interferencias. Se ponchan con conector <b>RJ-45</b> siguiendo una norma.',
    points: ['<b>T568B</b> (pin 1 → 8): blanco-naranja, naranja, blanco-verde, azul, blanco-azul, verde, blanco-marrón, marrón.', '<b>Cable directo:</b> T568B en ambos extremos → PC a switch.', '<b>Cable cruzado:</b> T568A en un extremo y T568B en el otro → equipos iguales (hoy casi no se usa: los puertos <b>Auto-MDIX</b> lo detectan).', 'Longitud máxima por tramo: <b>100 m</b>.'],
    visual: { kind: 'utp' },
    caption: 'Los pares trenzados cancelan el ruido eléctrico',
  },
  {
    id: 'w15-t-7', type: 'visual', title: 'La dirección MAC', kicker: 'Tema 7 · Direccionamiento físico', icon: 'mdi:card-account-details-outline',
    content: 'Es la <b>identificación física</b> de la tarjeta de red. Viene grabada de fábrica.',
    points: ['Tiene <b>48 bits</b> en hexadecimal: <code>00-1A-2B-3C-4D-5E</code>.', 'Los primeros 24 bits identifican al <b>fabricante</b>.', 'El switch usa la MAC para entregar los datos al equipo correcto.'],
    visual: {
      kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\>',
      lines: [
        { cmd: 'ipconfig /all', out: ['Adaptador de Ethernet:', '  Descripción . . . : Intel(R) Ethernet', '  Dirección física . : 00-1A-2B-3C-4D-5E'] },
        { cmd: 'getmac', out: ['00-1A-2B-3C-4D-5E'] },
      ],
    },
    caption: 'En Windows: ipconfig /all → “Dirección física”',
  },
  w15MacSwitchSteps,
  {
    id: 'w15-t-8', type: 'compare', title: 'Protocolos principales', kicker: 'Tema 8 · Protocolos de red',
    content: 'Un protocolo es un <b>conjunto de reglas</b> para comunicarse.',
    cards: [
      { icon: 'mdi:web', title: 'HTTP / HTTPS', tag: 'Web', text: 'Carga páginas web. HTTPS va <b>cifrado</b>.', details: ['Puertos 80 y 443.'] },
      { icon: 'mdi:swap-horizontal', title: 'TCP / UDP', tag: 'Transporte', text: 'TCP es confiable; UDP es más rápido.', details: ['TCP: correo, web. UDP: video, juegos.'] },
      { icon: 'mdi:ip-network', title: 'IP', tag: 'Red', text: 'Pone dirección a cada paquete y lo enruta.', details: ['IPv4 (32 bits) e IPv6 (128 bits). Lo vemos a fondo en la semana 16.'] },
      { icon: 'mdi:dns', title: 'DNS / DHCP', tag: 'Servicios', text: 'DNS traduce nombres a IP; DHCP asigna IP automática.', details: ['DNS: puerto 53. DHCP: 67/68.'] },
    ],
  },
  w15IntranetSteps,
  {
    id: 'w15-t-10', type: 'callout', calloutType: 'warning', title: 'Seguridad e higiene',
    content: '• No pises ni dobles los cables; ordénalos.<br/>• <b>Nunca mires</b> directo a un conector de fibra óptica: usa láser.<br/>• Desconecta los equipos antes de manipularlos.<br/>• Mantén las bebidas lejos de los equipos.',
    visual: { kind: 'shield', label: 'Trabajo seguro con redes' },
  },
  {
    id: 'w15-t-11', type: 'quiz', title: 'Comprobación rápida',
    question: '¿Qué topología conecta todos los equipos a un dispositivo central?',
    options: ['Bus', 'Anillo', 'Estrella', 'Malla'], answer: 'Estrella',
    explanation: 'En la topología estrella todos los equipos se conectan a un switch o hub central.',
  },
  {
    id: 'w15-t-11b', type: 'quiz', title: 'Comprobación rápida',
    question: '¿En qué capa del modelo OSI trabaja la dirección MAC?',
    options: ['Física', 'Enlace de datos', 'Red', 'Transporte'], answer: 'Enlace de datos',
    explanation: 'La MAC es el direccionamiento físico de la capa 2 (enlace de datos). La IP pertenece a la capa 3 (red).',
  },
  {
    id: 'w15-t-11c', type: 'quiz', title: 'Comprobación rápida',
    question: 'El switch recibe una trama para una MAC que todavía no está en su tabla. ¿Qué hace?',
    options: ['La descarta', 'La envía por todos los demás puertos', 'La manda al router', 'Espera un minuto'], answer: 'La envía por todos los demás puertos',
    explanation: 'Si no conoce el destino, el switch inunda (flooding). Cuando el destino responde, aprende su MAC y desde ahí envía directo.',
  },
  { id: 'w15-t-12', type: 'closing', title: 'Fin de la teoría', subtitle: '¿Preguntas antes de pasar a Packet Tracer?', visual: { kind: 'network', topology: 'mesh' } },
];

export const week15Workshop = [
  { id: 'w15-w-1', type: 'cover', title: 'Identifica componentes de red', subtitle: 'Caso real en Cisco Packet Tracer · Semana 15 · HT-03', visual: { kind: 'network', topology: 'star', center: 'mdi:lan' } },
  {
    id: 'w15-w-2', type: 'interactive-list', title: 'Ruta del taller: la red de la Botica Santa Rosa',
    items: ['Ejemplo guiado: tu primera red en Packet Tracer.', 'El caso: la Botica Santa Rosa.', 'Parte 1: arma la red (equipos y cables).', 'Parte 2: asigna las IPs.', 'Parte 3: configura el router.', 'Parte 4: Wi-Fi e Intranet.', 'Parte 5: pruebas con ping (completa la tabla).', 'Entrega HT-03.'],
  },
  w15PtGuideSteps,
  {
    id: 'w15-w-3', type: 'exercise', title: 'El caso', subtitle: 'Botica Santa Rosa', minutes: 5,
    functionsToUse: ['Router 2911', 'Switch 2960', 'PC-PT', 'Printer-PT', 'Server-PT', 'AccessPoint-PT', 'Laptop-PT'],
    content: 'La <b>Botica Santa Rosa</b> abre un local nuevo y necesita su red:<br/><br/>• 3 PCs: <b>Caja</b>, <b>Almacén</b> y <b>Gerencia</b>.<br/>• 1 <b>impresora</b> de red para las boletas.<br/>• 1 <b>servidor</b> con la Intranet (lista de precios).<br/>• <b>Wi-Fi</b> para la laptop del gerente.<br/>• 1 <b>router</b>: será la salida a Internet.<br/><br/>Son pocos equipos: basta <b>una sola red</b>, <code>192.168.1.0/24</code> (254 IPs). Aquí no hace falta subnetear.',
    visual: { kind: 'orbit', center: 'mdi:store', label: 'Botica', satellites: ['mdi:router', 'mdi:switch', 'mdi:desktop-classic', 'mdi:printer', 'mdi:server', 'mdi:laptop'] },
    code: `---
EQUIPO EN PT | NOMBRE (Display Name) | CANT.
Router 2911 | R-BOTICA | 1
Switch 2960 | SW-BOTICA | 1
PC-PT | PC-CAJA, PC-ALMACEN, PC-GERENCIA | 3
Printer-PT | IMPRESORA | 1
Server-PT | SRV-INTRANET | 1
AccessPoint-PT | AP-BOTICA | 1
Laptop-PT | LAPTOP-GERENTE | 1`,
    language: 'text',
  },
  w15CaseSteps,
  {
    id: 'w15-w-4', type: 'exercise', title: 'Parte 1', subtitle: 'Arma la red: equipos y cables', minutes: 15,
    functionsToUse: ['Display Name', 'Copper Straight-Through', 'WPC300N', 'Luces verdes'],
    content: '1. Arrastra los equipos de la lista y cámbiales el nombre (clic → Config → <b>Display Name</b>).<br/>2. Conecta todo con <b>Copper Straight-Through</b> en los puertos de la tabla.<br/>3. Laptop: pestaña Physical → apágala, quita su tarjeta, pon la <b>WPC300N</b> y préndela.<br/>4. Espera a que todas las luces estén en <b>verde</b> (las del router se prenden en la Parte 3).',
    visual: { kind: 'network', topology: 'star', center: 'mdi:lan' },
    code: `---
DESDE | PUERTO | HACIA | PUERTO
R-BOTICA | G0/0 | SW-BOTICA | G0/1
PC-CAJA | FastEthernet0 | SW-BOTICA | Fa0/1
PC-ALMACEN | FastEthernet0 | SW-BOTICA | Fa0/2
PC-GERENCIA | FastEthernet0 | SW-BOTICA | Fa0/3
IMPRESORA | FastEthernet0 | SW-BOTICA | Fa0/4
SRV-INTRANET | FastEthernet0 | SW-BOTICA | Fa0/5
AP-BOTICA | Port 0 | SW-BOTICA | Fa0/6
LAPTOP-GERENTE | Wi-Fi (WPC300N) | AP-BOTICA | —`,
    language: 'text',
  },
  {
    id: 'w15-w-5b', type: 'exercise', title: 'Parte 2', subtitle: 'Asigna las IPs', minutes: 15,
    functionsToUse: ['IP Configuration', 'Static', '255.255.255.0', 'Gateway 192.168.1.1'],
    content: '1. En cada PC, servidor y laptop → Desktop → <b>IP Configuration</b> → <b>Static</b>.<br/>2. Impresora: Config → <b>FastEthernet0</b>.<br/>3. Escribe la IP, la máscara y el gateway de la tabla.<br/><br/>Todos usan la misma máscara y el mismo gateway: están en <b>la misma red</b>.',
    visual: { kind: 'ipv4', ip: '192.168.1.11', prefix: 24 },
    code: `---
EQUIPO | IP | MÁSCARA | GATEWAY
R-BOTICA (G0/0) | 192.168.1.1 | 255.255.255.0 | — (en la Parte 3)
SRV-INTRANET | 192.168.1.10 | 255.255.255.0 | 192.168.1.1
PC-CAJA | 192.168.1.11 | 255.255.255.0 | 192.168.1.1
PC-ALMACEN | 192.168.1.12 | 255.255.255.0 | 192.168.1.1
PC-GERENCIA | 192.168.1.13 | 255.255.255.0 | 192.168.1.1
IMPRESORA | 192.168.1.20 | 255.255.255.0 | 192.168.1.1
LAPTOP-GERENTE | 192.168.1.30 | 255.255.255.0 | 192.168.1.1`,
    language: 'text',
  },
  {
    id: 'w15-w-6', type: 'exercise', title: 'Parte 3', subtitle: 'Configura el router', minutes: 10,
    functionsToUse: ['enable', 'configure terminal', 'interface g0/0', 'no shutdown'],
    content: '1. Clic en R-BOTICA → pestaña <b>CLI</b>.<br/>2. Si pregunta <i>“initial configuration dialog? [yes/no]”</i>, escribe <code>no</code> y Enter.<br/>3. Escribe los comandos de abajo, uno por línea.<br/>4. La luz entre el router y el switch se pone en <b>verde</b>.',
    visual: { kind: 'terminal', title: 'R-BOTICA · CLI', prompt: 'R-BOTICA#', lines: [{ cmd: 'show ip interface brief', out: ['GigabitEthernet0/0  192.168.1.1  YES manual up  up'] }] },
    code: `enable
configure terminal
hostname R-BOTICA
interface g0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
end
copy running-config startup-config
show ip interface brief`,
    language: 'bash',
  },
  {
    id: 'w15-w-7', type: 'exercise', title: 'Parte 4', subtitle: 'Wi-Fi e Intranet', minutes: 15,
    functionsToUse: ['AccessPoint-PT', 'SSID', 'Wireless0', 'Services → HTTP', 'Web Browser'],
    content: '<b>Wi-Fi</b><br/>1. AP-BOTICA → Config → <b>Port 1</b>: SSID <code>Botica-WiFi</code>.<br/>2. LAPTOP-GERENTE → Config → <b>Wireless0</b>: SSID <code>Botica-WiFi</code>. Verás las ondas hacia el AP.<br/><br/><b>Intranet</b><br/>3. SRV-INTRANET → Services → <b>HTTP</b> → edita <code>index.html</code> con el texto de abajo.<br/>4. Desde PC-CAJA → Desktop → <b>Web Browser</b>: abre <code>http://192.168.1.10</code>.',
    visual: { kind: 'client-server', request: 'GET /', response: '200 OK' },
    code: `<html>
  <body>
    <h1>Botica Santa Rosa - Intranet</h1>
    <p>Lista de precios del día</p>
  </body>
</html>`,
    language: 'html',
  },
  {
    id: 'w15-w-8', type: 'exercise', title: 'Parte 5', subtitle: 'Pruebas con ping: completa la tabla', minutes: 15,
    functionsToUse: ['Command Prompt', 'ping', 'show mac address-table', 'Simulation'],
    content: 'Desde <b>Desktop → Command Prompt</b> de cada equipo haz estos ping. Todos deben responder <b>Reply from…</b><br/><br/>• El primer intento puede salir <i>Request timed out</i>: la PC está buscando la MAC (ARP). Repite.<br/>• Si falla: revisa luces verdes, IP, máscara y gateway.<br/>• Al final: SW-BOTICA → CLI → <code>show mac address-table</code> y captura un ping en modo <b>Simulation</b>.',
    visual: { kind: 'ping', target: '192.168.1.12' },
    code: `---
N° | DESDE | HACER | QUÉ PRUEBA | ✔
1 | PC-CAJA | ping 192.168.1.12 | PC a PC | ☐
2 | PC-CAJA | ping 192.168.1.1 | llega al router | ☐
3 | PC-ALMACEN | ping 192.168.1.20 | la impresora | ☐
4 | PC-GERENCIA | ping 192.168.1.10 | el servidor | ☐
5 | LAPTOP-GERENTE | ping 192.168.1.11 | Wi-Fi a cable | ☐
6 | LAPTOP-GERENTE | ping 192.168.1.1 | Wi-Fi al router | ☐
7 | PC-CAJA | http://192.168.1.10 | la Intranet | ☐`,
    language: 'text',
  },
  {
    id: 'w15-w-9', type: 'exercise', title: 'Entrega', subtitle: 'HT-03 La red de la Botica', minutes: 10,
    functionsToUse: ['.pkt', 'Note', 'Capturas'],
    content: 'Sube tu archivo <b>HT03_Apellido.pkt</b> y un documento con:<br/><br/>1. Captura del plano, rotulado con la herramienta <b>Note</b>.<br/>2. La tabla de ping completa (Parte 5) con capturas.<br/>3. La Intranet abierta en el Web Browser.<br/>4. La salida de <code>show mac address-table</code>.<br/>5. Responde: ¿es LAN o WLAN? ¿Qué topología es? ¿Qué cables usaste?',
    code: `---
CHECKLIST HT-03 | ✔
Equipos con su nombre (Display Name) | ☐
Cables en los puertos de la tabla | ☐
IPs, máscara y gateway en todos | ☐
Router con hostname e IP en G0/0 | ☐
Laptop conectada a Botica-WiFi | ☐
7 pruebas de ping/web correctas | ☐`,
    language: 'text',
  },
  {
    id: 'w15-w-10', type: 'callout', calloutType: 'warning', title: 'Seguridad del taller',
    content: '• Guarda tu archivo <b>.pkt</b> cada cierto tiempo.<br/>• No desconectes cables del laboratorio sin autorización.<br/>• No mires a un conector de fibra óptica.<br/>• Reporta equipos dañados.',
    visual: { kind: 'shield', label: 'Laboratorio seguro' },
  },
  {
    id: 'w15-w-11', type: 'quiz', title: 'Reto del taller',
    question: 'En la botica, ¿qué cable usas para conectar PC-CAJA al switch?',
    options: ['Copper Cross-Over', 'Copper Straight-Through', 'Console', 'Serial DCE'], answer: 'Copper Straight-Through',
    explanation: 'Equipos distintos (PC y switch) se unen con cable directo. El cruzado es para equipos iguales; el de consola, para configurar.',
  },
  {
    id: 'w15-w-11b', type: 'quiz', title: 'Reto del taller',
    question: 'PC-CAJA hace ping a 192.168.1.1 y no responde, pero sí llega a las otras PCs. ¿Qué revisas primero?',
    options: ['La impresora', 'El router: IP de G0/0 y no shutdown', 'El Wi-Fi', 'El servidor'], answer: 'El router: IP de G0/0 y no shutdown',
    explanation: 'Si la LAN funciona pero el .1 no responde, el problema está en el router: falta su IP o el puerto sigue apagado (sin no shutdown).',
  },
  { id: 'w15-w-12', type: 'closing', title: 'Fin del taller', subtitle: 'Entrega HT03_Apellido.pkt con la Intranet de la botica funcionando.' },
];

/* ============================== SEMANA 16 ==============================
   Orden del plan de sesión. Las operaciones binarias (tema 9) van antes del
   subneteo porque se necesitan para calcularlo.
   ======================================================================== */

export const week16Theory = [
  { id: 'w16-t-1', type: 'cover', title: 'Configuración de Redes LAN/WLAN', subtitle: 'Conocimiento Teórico · Semana 16', visual: { kind: 'waves' } },
  { id: "w16-t-index", type: "interactive-list", title: "¿Qué aprenderemos en esta semana?", items: ["Protocolo IPv4: octetos y el /prefijo.", "Clases, máscara, gateway y DNS.", "Operaciones binarias: IP AND máscara.", "Subnetting básico y VLSM.", "Protocolos DHCP, DNS, HTTP e ICMP.", "Arquitectura cliente-servidor.", "Servicios de Intranet y servidores locales.", "Comandos ipconfig y ping.", "Seguridad en redes abiertas y en equipos energizados."], code: `CLIENTE -> SWITCH -> ROUTER -> SERVIDOR\n         IP local   gateway   servicio`, language: "text", notes: "" },
  w16Ipv4Steps,
  {
    id: 'w16-t-3', type: 'compare', title: 'Clases, máscara, gateway y DNS', kicker: 'Tema 2 · Los 4 datos de red',
    content: 'Los cuatro datos que necesita un equipo para conectarse.',
    cards: [
      { icon: 'mdi:alpha-c-box-outline', title: 'Clases', text: 'A, B y C según el primer octeto.', details: ['<b>A:</b> 1–126 · /8', '<b>B:</b> 128–191 · /16', '<b>C:</b> 192–223 · /24', 'Privadas: 10.x · 172.16–31.x · 192.168.x'] },
      { icon: 'mdi:filter-outline', title: 'Máscara', text: 'Separa la red del host.', details: ['255.255.255.0 = <b>/24</b>', '255.255.0.0 = <b>/16</b>'] },
      { icon: 'mdi:boom-gate-outline', title: 'Gateway', text: 'La <b>puerta de salida</b> a otras redes: el router.', details: ['Ej.: 192.168.1.1'] },
      { icon: 'mdi:dns', title: 'DNS', text: 'Traduce nombres a IP.', details: ['senati.edu.pe → dirección IP', 'Ej.: 8.8.8.8 · 1.1.1.1'] },
    ],
  },
  {
    id: 'w16-t-3b', type: 'visual', title: 'IP pública, IP privada y NAT', kicker: 'Tema 2 · Direccionamiento', icon: 'mdi:earth-arrow-right', reverse: true,
    content: 'Dentro de tu LAN usas IPs <b>privadas</b>. Para salir a Internet, el router las traduce a una IP <b>pública</b>: eso es <b>NAT</b>.',
    points: ['<b>Privadas</b> (se repiten en millones de casas): <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>.', '<b>Pública:</b> única en Internet, la asigna tu proveedor.', '<code>127.0.0.1</code> es <b>localhost</b>: tu propio equipo.', 'Las IPv4 se agotaron: por eso existe <b>IPv6</b> (128 bits, ej. <code>2001:db8::1</code>).'],
    visual: { kind: 'nat' },
    caption: 'Muchas IPs privadas salen con una sola IP pública',
  },
  {
    id: 'w16-t-4', type: 'visual', title: 'Operaciones binarias', kicker: 'Tema 9 · Base para subnetting', icon: 'mdi:calculator-variant',
    content: 'Para calcular subredes necesitas pasar de <b>binario a decimal</b>.',
    points: ['Cada bit vale: 128, 64, 32, 16, 8, 4, 2, 1.', 'Suma los bits encendidos: 11000000 = 128 + 64 = <b>192</b>.', '<b>AND</b> entre IP y máscara = dirección de red.'],
    visual: { kind: 'bits', value: 192 },
    caption: 'Interactivo: toca los bits y mira el resultado',
  },
  w16BinaryAndSteps,
  {
    id: 'w16-t-5', type: 'visual', title: 'Subnetting básico', kicker: 'Tema 3 · Dividir la red', icon: 'mdi:chart-tree', reverse: true,
    content: 'Dividir una red grande en <b>subredes</b> más pequeñas: más orden y más seguridad.',
    points: ['Cada bit que tomas del host <b>duplica</b> las subredes.', 'Equipos útiles = 2<sup>n</sup> − 2 (se restan red y broadcast).', '<b>VLSM:</b> subredes de distinto tamaño según la necesidad.'],
    visual: { kind: 'subnet', base: '192.168.1.0', prefix: 26 },
    caption: 'Mueve el control: /24 → /30',
  },
  w16VlsmSteps,
  w16DhcpSteps,
  w16DnsHttpSteps,
  {
    id: 'w16-t-7b', type: 'compare', title: 'Arquitectura cliente-servidor', kicker: 'Tema 5 · Infraestructura lógica',
    content: 'Varios <b>clientes</b> solicitan servicios o recursos a un <b>servidor</b> central.',
    cards: [
      { icon: 'mdi:laptop', title: 'Cliente', tag: 'Solicita', text: 'El dispositivo que <b>pide</b> información o servicios.', visual: { kind: 'client-server', request: 'GET /notas', response: '200 OK' }, details: ['Ejemplos: computadoras, smartphones, navegadores web.', 'Inicia siempre la comunicación.'] },
      { icon: 'mdi:server', title: 'Servidor', tag: 'Responde', text: 'El equipo que <b>proporciona</b> servicios y recursos.', visual: { kind: 'orbit', center: 'mdi:server', satellites: ['mdi:laptop', 'mdi:cellphone', 'mdi:monitor', 'mdi:tablet', 'mdi:laptop'] }, details: ['Almacena información y gestiona usuarios.', 'Comparte archivos y administra servicios de red.', 'Ejemplos: servidor web, de archivos, DNS.'] },
    ],
  },
  {
    id: 'w16-t-8', type: 'visual', title: 'Intranet y servidores locales', kicker: 'Tema 6 · Servicios de Intranet', icon: 'mdi:server',
    content: 'En una Intranet, los <b>servidores locales</b> ofrecen servicios solo a la red interna. En Packet Tracer, el <b>Server-PT</b> los trae todos en la pestaña Services.',
    points: ['<b>Web (HTTP):</b> la página interna de la empresa.', '<b>Archivos (FTP):</b> carpetas compartidas.', '<b>DHCP y DNS:</b> direcciones y nombres internos.', '<b>Correo e impresión:</b> para toda la oficina.'],
    visual: { kind: 'orbit', center: 'mdi:server', label: 'Servidor local', satellites: ['mdi:web', 'mdi:folder-network', 'mdi:dns', 'mdi:printer', 'mdi:account-group', 'mdi:email-outline'] },
  },
  {
    id: 'w16-t-9', type: 'visual', title: 'Diagnóstico: ipconfig y ping', kicker: 'Tema 7 · Comandos', icon: 'mdi:console', reverse: true,
    content: 'Dos comandos para saber si tu red funciona.',
    points: ['<code>ipconfig</code>: muestra tu IP, máscara y gateway.', '<code>ping</code>: comprueba si otro equipo responde.', 'Si el ping falla: revisa cable, IP y firewall.'],
    visual: {
      kind: 'terminal', title: 'Símbolo del sistema', prompt: 'C:\\>',
      lines: [
        { cmd: 'ipconfig', out: ['Dirección IPv4. . . : 192.168.1.10', 'Máscara de subred . : 255.255.255.0', 'Puerta de enlace . : 192.168.1.1'] },
        { cmd: 'ping 192.168.1.1', out: ['Respuesta desde 192.168.1.1: bytes=32 tiempo=2ms TTL=64', 'Paquetes: enviados = 4, recibidos = 4, perdidos = 0'] },
      ],
    },
  },
  {
    id: 'w16-t-9b', type: 'compare', title: 'Más comandos de diagnóstico', kicker: 'Tema 7 · Caja de herramientas',
    content: 'Además de <code>ipconfig</code> y <code>ping</code>, estos comandos te ayudan a encontrar el problema.',
    cards: [
      { icon: 'mdi:refresh', title: 'Renovar IP', tag: 'DHCP', text: 'Pide una IP nueva al servidor DHCP.', details: ['<code>ipconfig /release</code> suelta la IP.', '<code>ipconfig /renew</code> pide una nueva.', 'Si obtienes <code>169.254.x.x</code>: <b>no hay respuesta del DHCP</b>.'] },
      { icon: 'mdi:dns', title: 'Probar DNS', tag: 'nslookup', text: 'Pregunta la IP de un nombre.', details: ['<code>nslookup senati.edu.pe</code>', '<code>ipconfig /flushdns</code> borra la caché DNS.'] },
      { icon: 'mdi:map-marker-path', title: 'Seguir la ruta', tag: 'tracert', text: 'Muestra cada router del camino.', visual: { kind: 'tracert' }, details: ['<code>tracert google.com</code>', 'Indica en qué salto se corta la comunicación.'] },
      { icon: 'mdi:table-network', title: 'Ver conexiones', tag: 'netstat · arp', text: 'Conexiones abiertas y vecinos.', details: ['<code>netstat -an</code> puertos y conexiones.', '<code>arp -a</code> IP ↔ MAC de la LAN.'] },
    ],
  },
  w16DiagSteps,
  {
    id: 'w16-t-10', type: 'callout', calloutType: 'warning', title: 'Seguridad en redes y equipos',
    content: '<b>Redes abiertas:</b> evita ingresar contraseñas o datos bancarios. Usa <b>HTTPS</b> y, si puedes, una VPN.<br/><br/><b>Tu Wi-Fi:</b> usa WPA2/WPA3 y una clave robusta.<br/><br/><b>Equipos energizados:</b> no manipules racks ni fuentes encendidas.',
    visual: { kind: 'shield', label: 'Información protegida' },
  },
  {
    id: 'w16-t-11', type: 'quiz', title: 'Comprobación rápida',
    question: 'Con la máscara 255.255.255.0 (/24), ¿cuántos equipos útiles tiene la red?',
    options: ['256', '254', '255', '128'], answer: '254',
    explanation: '2⁸ = 256 direcciones, menos la de red y la de broadcast = 254 equipos útiles.',
  },
  {
    id: 'w16-t-11b', type: 'quiz', title: 'Comprobación rápida',
    question: 'Un área necesita 25 equipos. Con VLSM, ¿qué prefijo es el más ajustado?',
    options: ['/24', '/26', '/27', '/28'], answer: '/27',
    explanation: '/27 deja 5 bits de host: 2⁵ − 2 = 30 equipos útiles. /28 solo da 14 (no alcanza) y /26 da 62 (desperdicia).',
  },
  {
    id: 'w16-t-11c', type: 'quiz', title: 'Comprobación rápida',
    question: 'ping 8.8.8.8 funciona, pero ping google.com falla. ¿Qué servicio está fallando?',
    options: ['DHCP', 'DNS', 'El cable de red', 'El gateway'], answer: 'DNS',
    explanation: 'Si llegas a Internet por IP pero no por nombre, la traducción nombre → IP (DNS) es la que falla.',
  },
  { id: 'w16-t-12', type: 'closing', title: 'Fin de la teoría', subtitle: '¿Preguntas antes de configurar nuestra red en Packet Tracer?', visual: { kind: 'waves' } },
];

export const week16Workshop = [
  { id: 'w16-w-1', type: 'cover', title: 'Configura redes LAN/WLAN', subtitle: 'Caso real en Cisco Packet Tracer · Semana 16 · HT-04', visual: { kind: 'network', topology: 'star', center: 'mdi:router-wireless' } },
  {
    id: 'w16-w-2', type: 'interactive-list', title: 'Ruta del taller: la red de la Ferretería El Constructor',
    items: ['Ejemplo guiado: subredes para tres oficinas.', 'El caso: Ferretería El Constructor.', 'Parte 1: el subneteo (tabla de redes).', 'Parte 2: arma la red.', 'Parte 3: configura el router.', 'Parte 4: configura los switches.', 'Parte 5: IPs de PCs y servidor.', 'Parte 6: servidor web, DNS y Wi-Fi seguro.', 'Parte 7: pruebas con ping (completa la tabla).', 'Extra: DHCP en el router.', 'Entrega HT-04.'],
  },
  w16SubnetSteps,
  {
    id: 'w16-w-3', type: 'exercise', title: 'El caso', subtitle: 'Ferretería El Constructor', minutes: 5,
    functionsToUse: ['Router 2911', 'Switch 2960 ×3', 'PC-PT', 'Server-PT', 'AccessPoint-PT', 'Laptop-PT'],
    content: 'La <b>Ferretería El Constructor</b> tiene 3 áreas y su proveedor le dio la red <code>192.168.20.0/24</code>:<br/><br/>• <b>Ventas</b>: 20 equipos (con laptops por Wi-Fi).<br/>• <b>Almacén</b>: 12 equipos.<br/>• <b>Administración</b>: 8 equipos y el servidor.<br/><br/>Cada área debe tener <b>su propia subred</b> y el router las une. En Packet Tracer armamos 2 equipos por área: los demás se agregan igual.',
    visual: { kind: 'orbit', center: 'mdi:hammer-wrench', label: 'Ferretería', satellites: ['mdi:router', 'mdi:switch', 'mdi:desktop-classic', 'mdi:server', 'mdi:access-point', 'mdi:laptop'] },
    code: `---
EQUIPO EN PT | NOMBRE | ÁREA
Router 2911 | R-FERRETERIA | une las 3 áreas
Switch 2960 | SW-VENTAS | Ventas
Switch 2960 | SW-ALMACEN | Almacén
Switch 2960 | SW-ADMIN | Administración
PC-PT | PC-V1, PC-V2 | Ventas
AccessPoint-PT | AP-VENTAS | Ventas
Laptop-PT | LAPTOP-V1 | Ventas (Wi-Fi)
PC-PT | PC-A1, PC-A2 | Almacén
Server-PT | SRV-FERRETERIA | Administración
PC-PT | PC-ADM1 | Administración`,
    language: 'text',
  },
  {
    id: 'w16-w-4b', type: 'exercise', title: 'Parte 1', subtitle: 'El subneteo', minutes: 15,
    functionsToUse: ['20 equipos → /27', 'Máscara .224', 'Salto 32', 'Gateway = 1.ª IP útil'],
    content: '1. El área más grande tiene <b>20</b> equipos: 2⁵ − 2 = 30 ≥ 20 → <b>5 bits</b> de host.<br/>2. Prefijo: 32 − 5 = <b>/27</b> → máscara <code>255.255.255.224</code>.<br/>3. Salto: 256 − 224 = <b>32</b> → las subredes empiezan en .0, .32 y .64.<br/>4. El <b>gateway</b> de cada área es su primera IP útil: va en el puerto del router.<br/><br/>Usa esta tabla en todas las partes que siguen.',
    visual: { kind: 'subnet', base: '192.168.20.0', prefix: 27 },
    code: `---
ÁREA | RED | MÁSCARA | GATEWAY | RANGO ÚTIL | BROADCAST
Ventas | 192.168.20.0/27 | 255.255.255.224 | .1 | .1 – .30 | .31
Almacén | 192.168.20.32/27 | 255.255.255.224 | .33 | .33 – .62 | .63
Administración | 192.168.20.64/27 | 255.255.255.224 | .65 | .65 – .94 | .95
Libre | 192.168.20.96 en adelante | — | — | para crecer | —`,
    language: 'text',
  },
  w16CaseSteps,
  {
    id: 'w16-w-5', type: 'exercise', title: 'Parte 2', subtitle: 'Arma la red: equipos y cables', minutes: 15,
    functionsToUse: ['Display Name', 'Copper Straight-Through', 'WPC300N'],
    content: '1. Arrastra los equipos y cámbiales el nombre (Config → <b>Display Name</b>).<br/>2. Conecta todo con <b>Copper Straight-Through</b> en los puertos de la tabla.<br/>3. LAPTOP-V1: apágala, pon la tarjeta <b>WPC300N</b> y préndela.<br/>4. Los cables del router quedan en rojo hasta la Parte 3: es normal.',
    visual: { kind: 'network', topology: 'star', center: 'mdi:router-network' },
    code: `---
DESDE | PUERTO | HACIA | PUERTO
R-FERRETERIA | G0/0 | SW-VENTAS | G0/1
R-FERRETERIA | G0/1 | SW-ALMACEN | G0/1
R-FERRETERIA | G0/2 | SW-ADMIN | G0/1
PC-V1 / PC-V2 | FastEthernet0 | SW-VENTAS | Fa0/1 / Fa0/2
AP-VENTAS | Port 0 | SW-VENTAS | Fa0/3
PC-A1 / PC-A2 | FastEthernet0 | SW-ALMACEN | Fa0/1 / Fa0/2
SRV-FERRETERIA | FastEthernet0 | SW-ADMIN | Fa0/1
PC-ADM1 | FastEthernet0 | SW-ADMIN | Fa0/2
LAPTOP-V1 | Wi-Fi (WPC300N) | AP-VENTAS | —`,
    language: 'text',
  },
  {
    id: 'w16-w-6', type: 'exercise', title: 'Parte 3', subtitle: 'Configura el router', minutes: 15,
    functionsToUse: ['interface g0/x', 'ip address', 'no shutdown', 'show ip interface brief'],
    content: '1. R-FERRETERIA → <b>CLI</b>. Si pregunta <i>“initial configuration dialog?”</i>, responde <code>no</code>.<br/>2. Cada puerto lleva el <b>gateway</b> de su área (Parte 1).<br/>3. Al final, <code>show ip interface brief</code> debe mostrar los 3 puertos en <b>up up</b>.',
    visual: { kind: 'terminal', title: 'R-FERRETERIA · CLI', prompt: 'R-FERRETERIA#', lines: [{ cmd: 'show ip interface brief', out: ['Gig0/0  192.168.20.1   up  up', 'Gig0/1  192.168.20.33  up  up', 'Gig0/2  192.168.20.65  up  up'] }] },
    code: `enable
configure terminal
hostname R-FERRETERIA
interface g0/0
 description VENTAS
 ip address 192.168.20.1 255.255.255.224
 no shutdown
interface g0/1
 description ALMACEN
 ip address 192.168.20.33 255.255.255.224
 no shutdown
interface g0/2
 description ADMINISTRACION
 ip address 192.168.20.65 255.255.255.224
 no shutdown
end
copy running-config startup-config
show ip interface brief`,
    language: 'bash',
  },
  {
    id: 'w16-w-7', type: 'exercise', title: 'Parte 4', subtitle: 'Configura los switches', minutes: 15,
    functionsToUse: ['hostname', 'enable secret', 'interface vlan 1', 'ip default-gateway'],
    content: 'En cada switch → <b>CLI</b>. El ejemplo es SW-VENTAS; en los otros dos cambia el nombre, la IP y el gateway:<br/><br/>• <b>SW-VENTAS</b>: IP <code>192.168.20.2</code> · gateway <code>192.168.20.1</code><br/>• <b>SW-ALMACEN</b>: IP <code>192.168.20.34</code> · gateway <code>192.168.20.33</code><br/>• <b>SW-ADMIN</b>: IP <code>192.168.20.66</code> · gateway <code>192.168.20.65</code><br/><br/>La IP del switch sirve para administrarlo; el gateway, para que responda desde otras áreas.',
    visual: { kind: 'network', topology: 'star', center: 'mdi:switch' },
    code: `enable
configure terminal
hostname SW-VENTAS
enable secret Ferre2026
interface vlan 1
 ip address 192.168.20.2 255.255.255.224
 no shutdown
exit
ip default-gateway 192.168.20.1
end
copy running-config startup-config`,
    language: 'bash',
  },
  {
    id: 'w16-w-8', type: 'exercise', title: 'Parte 5', subtitle: 'IPs de las PCs y el servidor', minutes: 15,
    functionsToUse: ['IP Configuration', 'Static', 'Gateway del área', 'DNS 192.168.20.70'],
    content: 'Desktop → <b>IP Configuration</b> → <b>Static</b> en cada equipo.<br/><br/><b>¡Ojo!</b> El gateway <b>cambia según el área</b>: es la IP del puerto del router de esa área. Es el error más común: si lo pones mal, el ping a otra área falla.',
    visual: { kind: 'ipv4', ip: '192.168.20.42', prefix: 27 },
    code: `---
EQUIPO | IP | MÁSCARA | GATEWAY | DNS
PC-V1 | 192.168.20.10 | 255.255.255.224 | 192.168.20.1 | 192.168.20.70
PC-V2 | 192.168.20.11 | 255.255.255.224 | 192.168.20.1 | 192.168.20.70
LAPTOP-V1 | 192.168.20.12 | 255.255.255.224 | 192.168.20.1 | 192.168.20.70
PC-A1 | 192.168.20.42 | 255.255.255.224 | 192.168.20.33 | 192.168.20.70
PC-A2 | 192.168.20.43 | 255.255.255.224 | 192.168.20.33 | 192.168.20.70
SRV-FERRETERIA | 192.168.20.70 | 255.255.255.224 | 192.168.20.65 | —
PC-ADM1 | 192.168.20.74 | 255.255.255.224 | 192.168.20.65 | 192.168.20.70`,
    language: 'text',
  },
  {
    id: 'w16-w-9', type: 'exercise', title: 'Parte 6', subtitle: 'Servidor web, DNS y Wi-Fi seguro', minutes: 20,
    functionsToUse: ['Services → HTTP', 'Services → DNS', 'WPA2-PSK', 'Wireless0'],
    content: '<b>Servidor</b><br/>1. SRV-FERRETERIA → Services → <b>HTTP</b>: edita <code>index.html</code> con el texto de abajo.<br/>2. Services → <b>DNS</b> → On. Name <code>ferreteria.local</code>, Type <b>A Record</b>, Address <code>192.168.20.70</code> → <b>Add</b>.<br/><br/><b>Wi-Fi seguro</b><br/>3. AP-VENTAS → Config → <b>Port 1</b>: SSID <code>Ferreteria-Ventas</code>, <b>WPA2-PSK</b>, clave <code>Ventas2026!</code>.<br/>4. LAPTOP-V1 → Config → <b>Wireless0</b>: el mismo SSID, WPA2-PSK y la misma clave.',
    visual: { kind: 'client-server', request: 'GET /', response: '200 OK' },
    code: `<html>
  <body>
    <h1>Ferretería El Constructor - Intranet</h1>
    <p>Stock y precios por área</p>
  </body>
</html>`,
    language: 'html',
  },
  {
    id: 'w16-w-10', type: 'exercise', title: 'Parte 7', subtitle: 'Pruebas con ping: completa la tabla', minutes: 15,
    functionsToUse: ['Command Prompt', 'ping', 'Web Browser', 'ipconfig'],
    content: 'Desde <b>Desktop → Command Prompt</b>. Todos deben responder <b>Reply from…</b><br/><br/>• El primer ping a otra área puede perder 1 o 2 respuestas (ARP): repite.<br/>• Si falla solo hacia otras áreas: revisa el <b>gateway</b> de la PC y el puerto del router.<br/>• Si falla por nombre pero no por IP: revisa el <b>DNS</b>.',
    visual: { kind: 'troubleshoot' },
    code: `---
N° | DESDE | HACER | QUÉ PRUEBA | ✔
1 | PC-V1 | ping 192.168.20.11 | misma área (switch) | ☐
2 | PC-V1 | ping 192.168.20.1 | su gateway | ☐
3 | PC-V1 | ping 192.168.20.42 | otra área (pasa el router) | ☐
4 | PC-A1 | ping 192.168.20.70 | llega al servidor | ☐
5 | LAPTOP-V1 | ping 192.168.20.74 | Wi-Fi → Administración | ☐
6 | PC-ADM1 | ping 192.168.20.2 | el switch de Ventas | ☐
7 | PC-A2 | ping ferreteria.local | el DNS | ☐
8 | PC-V2 | http://ferreteria.local | la Intranet (Web Browser) | ☐`,
    language: 'text',
  },
  {
    id: 'w16-w-11', type: 'exercise', title: 'Extra', subtitle: 'DHCP en el router para Almacén', minutes: 10,
    functionsToUse: ['ip dhcp excluded-address', 'ip dhcp pool', 'default-router', 'dns-server'],
    content: 'Que las PCs de Almacén reciban su IP solas:<br/><br/>1. En R-FERRETERIA → CLI escribe los comandos de abajo.<br/>2. En PC-A2 → IP Configuration → <b>DHCP</b>.<br/>3. Debe recibir una IP desde <code>.46</code>, máscara .224, gateway .33 y DNS .70. Compruébalo con <code>ipconfig</code>.<br/>4. Repite el ping n.° 7 desde PC-A2.',
    visual: { kind: 'dhcp' },
    code: `configure terminal
ip dhcp excluded-address 192.168.20.33 192.168.20.45
ip dhcp pool ALMACEN
 network 192.168.20.32 255.255.255.224
 default-router 192.168.20.33
 dns-server 192.168.20.70
end`,
    language: 'bash',
  },
  {
    id: 'w16-w-12', type: 'exercise', title: 'Entrega', subtitle: 'HT-04 La red de la ferretería', minutes: 10,
    functionsToUse: ['.pkt', 'Capturas', 'show ip interface brief'],
    content: 'Sube tu archivo <b>HT04_Apellido.pkt</b> y un documento con:<br/><br/>1. La tabla de subredes (Parte 1).<br/>2. <code>show ip interface brief</code> del router.<br/>3. La configuración de un switch (<code>show running-config</code>).<br/>4. La tabla de ping completa (Parte 7) con capturas.<br/>5. La Intranet abierta con <code>http://ferreteria.local</code>.<br/>6. La laptop conectada con WPA2.',
    code: `---
CHECKLIST HT-04 | ✔
Subredes /27 correctas (Ventas, Almacén, Adm.) | ☐
Router: 3 puertos up up con su gateway | ☐
Switches: nombre, clave, IP y gateway | ☐
PCs y servidor con IP, máscara, gateway y DNS | ☐
Wi-Fi Ferreteria-Ventas con WPA2-PSK | ☐
8 pruebas de ping/web correctas | ☐`,
    language: 'text',
  },
  {
    id: 'w16-w-13', type: 'callout', calloutType: 'warning', title: 'Seguridad del taller',
    content: '• Guarda tu archivo <b>.pkt</b> cada cierto tiempo.<br/>• No manipules routers ni switches reales <b>energizados</b> por dentro.<br/>• No compartas la clave del Wi-Fi.<br/>• No te conectes a redes abiertas para hacer el trabajo.',
    visual: { kind: 'shield', label: 'Red y equipos seguros' },
  },
  {
    id: 'w16-w-14', type: 'quiz', title: 'Reto del taller',
    question: 'PC-A1 (192.168.20.42) llega a PC-A2, pero no a Ventas. ¿Qué gateway debe tener?',
    options: ['192.168.20.1', '192.168.20.33', '192.168.20.65', '192.168.20.70'], answer: '192.168.20.33',
    explanation: 'PC-A1 está en Almacén (192.168.20.32/27). Su gateway es el puerto G0/1 del router: 192.168.20.33.',
  },
  {
    id: 'w16-w-14b', type: 'quiz', title: 'Reto del taller',
    question: 'ping 192.168.20.70 responde, pero ping ferreteria.local falla. ¿Qué falta?',
    options: ['El gateway', 'El registro en el DNS del servidor', 'El cable del switch', 'La máscara'], answer: 'El registro en el DNS del servidor',
    explanation: 'Si llegas por IP pero no por nombre, el problema es el DNS: revisa que el servicio esté en On y que exista el registro ferreteria.local.',
  },
  { id: 'w16-w-15', type: 'closing', title: 'Fin del taller', subtitle: 'Entrega HT04_Apellido.pkt y tu informe. ¡Buen cierre de módulo!' },
];
