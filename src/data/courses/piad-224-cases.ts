import type { StepElement, StepInfo } from '../../components/slides/StepSlide';

/* =========================================================================
   Casos guiados del taller de la semana 16 (type: 'steps').
   Cada caso es UNA diapositiva y cada paso es una "subdiapositiva": la nota
   de la derecha dice dónde hacer clic y el escenario muestra la tabla, los
   comandos o el plano de ese paso. Escenario de 900 × 500.
   ========================================================================= */

/* ------------------- Caso 1 · Distribuidora Los Andes (/26) ------------------- */

const PC_Y = 410;

const andesSteps: StepInfo[] = [
  {
    title: 'El pedido',
    text: 'La <b>Distribuidora Los Andes</b> recibió de su proveedor la red <b>192.168.10.0/24</b> para 3 oficinas: Ventas (40 PCs), Contabilidad (25) y Sistemas (50).<br/><br/>Cada oficina debe tener <b>su propia subred</b> y un router que las una. En Packet Tracer armamos <b>2 PCs por oficina</b>: las demás se agregan igual.',
  },
  {
    title: '¿Cuántos bits presto?',
    text: '1. Busco el menor <i>n</i> con 2ⁿ ≥ 3 oficinas: <b>n = 2</b> → 4 subredes (una queda libre).<br/>2. Quedan 6 bits de host: 2⁶ = 64 direcciones → <b>62 equipos</b> por subred. Alcanza para Sistemas (50).<br/>3. Prefijo: 24 + 2 = <b>/26</b> → máscara <b>255.255.255.192</b>.',
  },
  {
    title: 'La tabla de subredes',
    text: '1. Salto: 256 − 192 = <b>64</b> → las subredes empiezan en .0, .64, .128 y .192.<br/>2. La primera dirección es la <b>red</b> y la última, el <b>broadcast</b>.<br/>3. El <b>gateway</b> es la primera IP útil: va en el puerto del router.<br/><br/>Copia esta tabla en tu cuaderno: la usarás en todos los pasos.',
  },
  {
    title: 'Arma y conecta la red',
    text: '1. Panel de abajo a la izquierda: <b>Network Devices → Routers → 2911</b>; <b>Switches → 2960</b> (3 veces); <b>End Devices → PC</b> (6 veces). Arrástralos al área blanca.<br/>2. Nombre: clic en el equipo → pestaña <b>Config</b> → <b>Display Name</b>.<br/>3. Clic en el <b>rayo</b> (Connections) → <b>Copper Straight-Through</b> (línea negra continua).<br/>4. Clic en el router → <b>GigabitEthernet0/0</b>; clic en SW-VENTAS → <b>GigabitEthernet0/1</b>. Sigue igual con los puertos del dibujo.<br/>5. Los cables del router quedan en <b>rojo</b> hasta configurarlo: es normal.',
  },
  {
    title: 'Configura el router',
    text: '1. Clic en <b>R-ANDES</b> → pestaña <b>CLI</b>.<br/>2. Si pregunta <i>“initial configuration dialog? [yes/no]”</i>, escribe <code>no</code> y Enter. Da Enter hasta ver <code>Router&gt;</code>.<br/>3. Escribe los comandos uno por uno (Enter en cada línea). La tecla <b>Tab</b> completa las palabras.<br/>4. Revisa con <code>show ip interface brief</code>: los 3 puertos en <b>up up</b> y los cables en <b>verde</b>.',
  },
  {
    title: 'Pon las IPs a las PCs',
    text: '1. Clic en la PC → pestaña <b>Desktop</b> → <b>IP Configuration</b>.<br/>2. Marca <b>Static</b>.<br/>3. Escribe la <b>IPv4 Address</b>. Al hacer clic en <b>Subnet Mask</b> aparece 255.255.255.0: <b>bórrala</b> y escribe 255.255.255.192.<br/>4. Escribe el <b>Default Gateway</b> de su oficina.<br/>5. Cierra con la X: se guarda solo.',
  },
  {
    title: 'Prueba con ping',
    text: '1. Clic en la PC de la columna DESDE → <b>Desktop → Command Prompt</b>.<br/>2. Escribe el comando y presiona Enter. Debe salir <b>Reply from…</b><br/>3. La primera vez puede salir <i>Request timed out</i>: la PC está buscando la MAC (ARP). Repite.<br/>4. Si falla solo hacia otra oficina, revisa el <b>gateway</b> de la PC y el puerto del router.',
  },
];

const andesElements: StepElement[] = [
  /* Paso 1: el pedido */
  { id: 'box-net', kind: 'box', step: 0, to: 0, at: 0.2, x: 300, y: 18, w: 300, title: 'Red del proveedor', icon: 'mdi:ip-network', size: 17, lines: [{ text: '192.168.10.0/24', bold: true }, { text: '254 equipos en total', tone: 'muted' }] },
  { id: 'off-1', kind: 'device', step: 0, to: 0, at: 0.9, x: 180, y: 290, r: 36, icon: 'mdi:account-group-outline', label: 'Ventas', sub: '40 PCs', tone: 'primary' },
  { id: 'off-2', kind: 'device', step: 0, to: 0, at: 1.3, x: 450, y: 290, r: 36, icon: 'mdi:account-group-outline', label: 'Contabilidad', sub: '25 PCs', tone: 'violet' },
  { id: 'off-3', kind: 'device', step: 0, to: 0, at: 1.7, x: 720, y: 290, r: 36, icon: 'mdi:account-group-outline', label: 'Sistemas', sub: '50 PCs', tone: 'green' },
  { id: 'ln-off-1', kind: 'line', step: 0, to: 0, at: 2.1, points: [[420, 132], [200, 252]], dashed: true, arrow: true },
  { id: 'ln-off-2', kind: 'line', step: 0, to: 0, at: 2.3, points: [[450, 132], [450, 248]], dashed: true, arrow: true },
  { id: 'ln-off-3', kind: 'line', step: 0, to: 0, at: 2.5, points: [[480, 132], [700, 252]], dashed: true, arrow: true },
  { id: 'tag-3', kind: 'sticker', step: 0, to: 0, at: 2.9, x: 770, y: 70, text: '3 oficinas', rotate: 7, tone: 'rose' },
  { id: 'chip-q', kind: 'chip', step: 0, to: 0, at: 3.5, x: 450, y: 430, tone: 'amber', mono: false, size: 16, text: '¿Qué rango de IP le toca a cada oficina?' },

  /* Paso 2: bits prestados */
  { id: 'brace-borrow', kind: 'brace', step: 1, to: 1, at: 1.0, x1: 210, x2: 330, y: 188, up: true, tone: 'amber', label: '2 bits prestados → 2² = 4 subredes' },
  { id: 'bits-oct', kind: 'bits', step: 1, to: 1, at: 0.2, x: 210, y: 195, bits: '11000000', net: 2, cell: 60, cellH: 56, netTone: 'amber', hostTone: 'green' },
  { id: 'brace-hosts', kind: 'brace', step: 1, to: 1, at: 1.7, x1: 330, x2: 690, y: 258, tone: 'green', label: '6 bits de host → 2⁶ = 64 direcciones' },
  { id: 'txt-26', kind: 'text', step: 1, to: 1, at: 2.4, x: 450, y: 368, size: 38, weight: 800, mono: true, text: [{ text: '/24 + 2 = ' }, { text: '/26', tone: 'amber' }] },
  { id: 'chip-mask26', kind: 'chip', step: 1, to: 1, at: 3.0, x: 450, y: 422, text: 'Máscara /26 = 255.255.255.192  (128 + 64)' },

  /* Paso 3: tabla de subredes */
  { id: 'chip-base', kind: 'chip', step: 2, to: 2, at: 0.1, x: 450, y: 40, size: 14, tone: 'muted', text: 'Todas empiezan con 192.168.10 · máscara 255.255.255.192' },
  {
    id: 'tbl-ranges', kind: 'table', step: 2, to: 2, at: 0.5, x: 40, y: 80, rowGap: 0.6,
    cols: [{ label: 'Oficina', w: 170, align: 'start' }, { label: 'Red', w: 120 }, { label: 'Rango para equipos', w: 230 }, { label: 'Broadcast', w: 140 }, { label: 'Gateway', w: 160 }],
    rows: [
      ['Ventas', '.0', '.1 – .62', '.63', '.1'],
      ['Contabilidad', '.64', '.65 – .126', '.127', '.65'],
      ['Sistemas', '.128', '.129 – .190', '.191', '.129'],
      ['Libre (crecer)', '.192', '.193 – .254', '.255', '—'],
    ],
  },
  { id: 'chip-jump', kind: 'chip', step: 2, to: 2, at: 3.4, x: 320, y: 360, tone: 'amber', text: 'Salto = 256 − 192 = 64  →  0 · 64 · 128 · 192' },
  { id: 'tag-gw', kind: 'sticker', step: 2, to: 2, at: 4.0, x: 735, y: 360, text: 'Gateway = 1.ª IP útil', rotate: -5, size: 15, tone: 'rose' },
  { id: 'txt-copy', kind: 'text', step: 2, to: 2, at: 4.6, x: 450, y: 440, size: 16, tone: 'muted', text: 'Cópiala: la usarás en el router y en las PCs' },

  /* Paso 4: armar y conectar */
  { id: 'r1', kind: 'device', step: 3, to: 3, at: 0.1, x: 450, y: 75, r: 36, icon: 'mdi:router', label: 'R-ANDES', sub: 'Router 2911', tone: 'amber', side: 'left' },
  { id: 'sw1', kind: 'device', step: 3, to: 3, at: 0.5, x: 160, y: 260, r: 30, icon: 'mdi:switch', label: 'SW-VENTAS', sub: 'Switch 2960', tone: 'primary' },
  { id: 'sw2', kind: 'device', step: 3, to: 3, at: 0.7, x: 450, y: 260, r: 30, icon: 'mdi:switch', label: 'SW-CONTA', sub: 'Switch 2960', tone: 'violet' },
  { id: 'sw3', kind: 'device', step: 3, to: 3, at: 0.9, x: 740, y: 260, r: 30, icon: 'mdi:switch', label: 'SW-SISTEMAS', sub: 'Switch 2960', tone: 'green' },
  { id: 'ln-r-sw1', kind: 'line', step: 3, to: 3, at: 1.2, points: [[420, 95], [185, 240]], tone: 'primary', width: 3 },
  { id: 'ln-r-sw2', kind: 'line', step: 3, to: 3, at: 1.4, points: [[450, 111], [450, 230]], tone: 'violet', width: 3 },
  { id: 'ln-r-sw3', kind: 'line', step: 3, to: 3, at: 1.6, points: [[480, 95], [715, 240]], tone: 'green', width: 3 },
  { id: 'if-g00', kind: 'chip', step: 3, to: 3, at: 1.9, x: 290, y: 172, size: 13, tone: 'primary', text: 'G0/0 ↔ G0/1' },
  { id: 'if-g01', kind: 'chip', step: 3, to: 3, at: 2.1, x: 450, y: 172, size: 13, tone: 'violet', text: 'G0/1 ↔ G0/1' },
  { id: 'if-g02', kind: 'chip', step: 3, to: 3, at: 2.3, x: 610, y: 172, size: 13, tone: 'green', text: 'G0/2 ↔ G0/1' },
  { id: 'ln-pc0', kind: 'line', step: 3, to: 3, at: 2.6, points: [[150, 340], [108, PC_Y - 26]], tone: 'primary' },
  { id: 'ln-pc1', kind: 'line', step: 3, to: 3, at: 2.6, points: [[170, 340], [212, PC_Y - 26]], tone: 'primary' },
  { id: 'ln-pc2', kind: 'line', step: 3, to: 3, at: 2.6, points: [[440, 340], [398, PC_Y - 26]], tone: 'violet' },
  { id: 'ln-pc3', kind: 'line', step: 3, to: 3, at: 2.6, points: [[460, 340], [502, PC_Y - 26]], tone: 'violet' },
  { id: 'ln-pc4', kind: 'line', step: 3, to: 3, at: 2.6, points: [[730, 340], [688, PC_Y - 26]], tone: 'green' },
  { id: 'ln-pc5', kind: 'line', step: 3, to: 3, at: 2.6, points: [[750, 340], [792, PC_Y - 26]], tone: 'green' },
  { id: 'pc0', kind: 'device', step: 3, to: 3, at: 2.9, x: 100, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-V1', sub: '→ Fa0/1', tone: 'primary' },
  { id: 'pc1', kind: 'device', step: 3, to: 3, at: 3.0, x: 220, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-V2', sub: '→ Fa0/2', tone: 'primary' },
  { id: 'pc2', kind: 'device', step: 3, to: 3, at: 3.1, x: 390, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-C1', sub: '→ Fa0/1', tone: 'violet' },
  { id: 'pc3', kind: 'device', step: 3, to: 3, at: 3.2, x: 510, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-C2', sub: '→ Fa0/2', tone: 'violet' },
  { id: 'pc4', kind: 'device', step: 3, to: 3, at: 3.3, x: 680, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-S1', sub: '→ Fa0/1', tone: 'green' },
  { id: 'pc5', kind: 'device', step: 3, to: 3, at: 3.4, x: 800, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-S2', sub: '→ Fa0/2', tone: 'green' },
  { id: 'chip-cable', kind: 'chip', step: 3, to: 3, at: 3.8, x: 150, y: 30, size: 13, tone: 'muted', text: 'Cable: Copper Straight-Through' },
  { id: 'tag-port', kind: 'sticker', step: 3, to: 3, at: 4.3, x: 735, y: 60, text: 'Fa0/x = puerto del switch', rotate: 5, size: 14, tone: 'rose' },

  /* Paso 5: router */
  {
    id: 'cli-r', kind: 'box', step: 4, to: 4, at: 0.2, x: 15, y: 10, w: 470, title: 'R-ANDES · CLI', icon: 'mdi:console', tone: 'amber', size: 14,
    lines: [
      'Router> enable',
      'Router# configure terminal',
      'hostname R-ANDES',
      { text: 'interface g0/0', tone: 'primary', bold: true },
      ' description VENTAS',
      ' ip address 192.168.10.1 255.255.255.192',
      { text: ' no shutdown', tone: 'green', bold: true },
      { text: 'interface g0/1', tone: 'violet', bold: true },
      ' description CONTABILIDAD',
      ' ip address 192.168.10.65 255.255.255.192',
      { text: ' no shutdown', tone: 'green', bold: true },
      { text: 'interface g0/2', tone: 'green', bold: true },
      ' description SISTEMAS',
      ' ip address 192.168.10.129 255.255.255.192',
      { text: ' no shutdown', tone: 'green', bold: true },
      'end',
      'copy running-config startup-config',
      { text: '(Enter para confirmar)', tone: 'muted' },
    ],
  },
  {
    id: 'cli-check', kind: 'box', step: 4, to: 4, at: 1.4, x: 505, y: 10, w: 385, title: 'Verifica', icon: 'mdi:check-circle-outline', tone: 'green', size: 13,
    lines: [{ text: 'R-ANDES# show ip interface brief', bold: true }, 'Gig0/0  192.168.10.1    up  up', 'Gig0/1  192.168.10.65   up  up', 'Gig0/2  192.168.10.129  up  up'],
  },
  { id: 'tag-no', kind: 'sticker', step: 4, to: 4, at: 2.0, x: 697, y: 215, text: '[yes/no] → no', rotate: -5, size: 16, tone: 'rose' },
  { id: 'chip-tab', kind: 'chip', step: 4, to: 4, at: 2.5, x: 697, y: 290, size: 14, tone: 'primary', text: 'Tab completa la palabra' },
  { id: 'chip-inv', kind: 'chip', step: 4, to: 4, at: 2.9, x: 697, y: 345, size: 14, tone: 'amber', text: '% Invalid input → corrige y repite' },
  { id: 'chip-green', kind: 'chip', step: 4, to: 4, at: 3.3, x: 697, y: 400, size: 14, tone: 'green', text: 'Cables del router: rojo → verde' },

  /* Paso 6: IPs de las PCs */
  {
    id: 'tbl-ips', kind: 'table', step: 5, to: 5, at: 0.2, x: 30, y: 15, rowGap: 0.35,
    cols: [{ label: 'PC', w: 120, align: 'start' }, { label: 'Oficina', w: 170 }, { label: 'IPv4 Address', w: 190 }, { label: 'Subnet Mask', w: 200 }, { label: 'Gateway', w: 160 }],
    rows: [
      ['PC-V1', 'Ventas', '192.168.10.10', '255.255.255.192', '192.168.10.1'],
      ['PC-V2', 'Ventas', '192.168.10.11', '255.255.255.192', '192.168.10.1'],
      ['PC-C1', 'Contabilidad', '192.168.10.70', '255.255.255.192', '192.168.10.65'],
      ['PC-C2', 'Contabilidad', '192.168.10.71', '255.255.255.192', '192.168.10.65'],
      ['PC-S1', 'Sistemas', '192.168.10.140', '255.255.255.192', '192.168.10.129'],
      ['PC-S2', 'Sistemas', '192.168.10.141', '255.255.255.192', '192.168.10.129'],
    ],
  },
  {
    id: 'form-pc', kind: 'box', step: 5, to: 5, at: 2.6, x: 30, y: 345, w: 440, title: 'PC-C1 · IP Configuration · Static', icon: 'mdi:desktop-classic', size: 13,
    lines: ['IPv4 Address     192.168.10.70', { text: 'Subnet Mask      255.255.255.192', tone: 'amber', bold: true }, { text: 'Default Gateway  192.168.10.65', tone: 'violet', bold: true }],
  },
  { id: 'tag-gw2', kind: 'sticker', step: 5, to: 5, at: 3.2, x: 690, y: 385, text: 'El gateway cambia por oficina', rotate: -5, size: 15, tone: 'rose' },
  { id: 'chip-mask', kind: 'chip', step: 5, to: 5, at: 3.7, x: 690, y: 455, size: 14, tone: 'amber', text: 'Máscara: borra la .0 y pon .192' },

  /* Paso 7: pruebas */
  {
    id: 'tbl-ping', kind: 'table', step: 6, at: 0.2, x: 55, y: 15, rowH: 38, rowGap: 0.35,
    cols: [{ label: 'N°', w: 50 }, { label: 'Desde', w: 120 }, { label: 'Comando', w: 260 }, { label: 'Qué prueba', w: 300 }, { label: '✔', w: 60 }],
    rows: [
      ['1', 'PC-V1', 'ping 192.168.10.11', 'misma oficina (switch)', '☐'],
      ['2', 'PC-V1', 'ping 192.168.10.1', 'su gateway (router)', '☐'],
      ['3', 'PC-V1', 'ping 192.168.10.70', 'Contabilidad (vía router)', '☐'],
      ['4', 'PC-C1', 'ping 192.168.10.140', 'Sistemas (vía router)', '☐'],
      ['5', 'PC-S2', 'ping 192.168.10.11', 'Ventas (vía router)', '☐'],
    ],
  },
  {
    id: 'cmd', kind: 'box', step: 6, at: 2.4, x: 55, y: 295, w: 480, title: 'PC-V1 · Command Prompt', icon: 'mdi:console', tone: 'amber', size: 13,
    lines: [{ text: 'C:\\> ping 192.168.10.70', bold: true }, { text: 'Request timed out.', tone: 'rose' }, 'Reply from 192.168.10.70: bytes=32 TTL=127', { text: 'Lost = 1 (25% loss) → repite: 0% ✓', tone: 'green', bold: true }],
  },
  { id: 'tag-reply', kind: 'sticker', step: 6, at: 3.2, x: 720, y: 330, text: 'Reply ✓', rotate: -6, tone: 'green' },
  { id: 'chip-arp', kind: 'chip', step: 6, at: 3.7, x: 720, y: 410, size: 14, tone: 'amber', text: '1.ª pérdida = ARP: es normal' },
];

export const w16Case1Steps = {
  id: 'w16-w-case1',
  type: 'steps',
  kicker: 'Caso 1 · Guiado · Distribuidora Los Andes',
  icon: 'mdi:lan-connect',
  title: 'Tres oficinas,',
  titleAccent: 'tres subredes /26',
  minutes: 35,
  steps: andesSteps,
  elements: andesElements,
  sources: 'Cisco Packet Tracer 8.2: Router 2911, Switch 2960-24TT y PC-PT · IETF RFC 950 (subredes) · RFC 4632 (CIDR).',
};

/* ------------------- Caso 2 · Ferretería El Constructor (/27) ------------------- */

const FY = 390;

const ferreSteps: StepInfo[] = [
  {
    title: 'El pedido',
    text: 'La <b>Ferretería El Constructor</b> tiene 3 áreas y su proveedor le dio la red <b>192.168.20.0/24</b>:<br/>• <b>Ventas</b>: 20 equipos, con laptops por Wi-Fi.<br/>• <b>Almacén</b>: 12 equipos.<br/>• <b>Administración</b>: 8 equipos y el servidor.<br/><br/>Cada área tendrá <b>su propia subred</b>. Estos son los equipos que vas a usar.',
  },
  {
    title: 'El subneteo',
    text: '1. El área más grande tiene <b>20</b> equipos: 2⁵ − 2 = <b>30</b> alcanza → 5 bits de host.<br/>2. Prefijo: 32 − 5 = <b>/27</b> → máscara <b>255.255.255.224</b>.<br/>3. Salto: 256 − 224 = <b>32</b> → las redes empiezan en .0, .32 y .64.<br/>4. El <b>gateway</b> es la primera IP útil de cada red.<br/><br/>Copia esta tabla: la usarás en todos los pasos.',
  },
  {
    title: 'Arma y conecta',
    text: '1. Panel de abajo: <b>Network Devices → Routers → 2911</b>; <b>Switches → 2960</b> (3); <b>Wireless Devices → AccessPoint-PT</b>; <b>End Devices</b>: PC (5), Server y Laptop.<br/>2. Nombre: clic → <b>Config → Display Name</b>.<br/>3. <b>Rayo → Copper Straight-Through</b>. El texto debajo de cada equipo es el <b>puerto del switch</b> donde va.<br/>4. Laptop: clic → <b>Physical</b> → apágala con el botón → arrastra su tarjeta afuera → arrastra la <b>WPC300N</b> al hueco → préndela.',
  },
  {
    title: 'Configura el router',
    text: '1. Clic en <b>R-FERRETERIA</b> → pestaña <b>CLI</b>. Si pregunta <i>[yes/no]</i>, escribe <code>no</code> y Enter.<br/>2. Escribe los comandos uno por uno. Cada puerto lleva el <b>gateway</b> de su área.<br/>3. <code>copy running-config startup-config</code> guarda la configuración: da Enter para confirmar.<br/>4. Revisa con <code>show ip interface brief</code>: los 3 en <b>up up</b>.',
  },
  {
    title: 'Configura los switches',
    text: '1. Clic en <b>SW-VENTAS</b> → <b>CLI</b> → Enter.<br/>2. Escribe los comandos del ejemplo.<br/>3. Repite en <b>SW-ALMACEN</b> y <b>SW-ADMIN</b>: cambia el nombre, la IP y el gateway según la tabla.<br/><br/>La IP del switch sirve para <b>administrarlo</b> desde la red. <code>enable secret</code> le pone clave a su configuración.',
  },
  {
    title: 'IPs de PCs, laptop y servidor',
    text: '1. Clic en el equipo → <b>Desktop → IP Configuration → Static</b>.<br/>2. Escribe la IP. En <b>Subnet Mask</b> borra la .0 que aparece y pon <b>.224</b>.<br/>3. Escribe el <b>Default Gateway</b> y el <b>DNS Server</b> de la tabla.<br/>4. Cierra con la X.<br/><br/><b>¡Ojo!</b> El gateway <b>cambia según el área</b>. Es el error más común.',
  },
  {
    title: 'Página web y DNS',
    text: '<b>Página web</b><br/>1. Clic en <b>SRV-FERRETERIA</b> → <b>Services → HTTP</b>.<br/>2. En <code>index.html</code> clic en <b>(edit)</b>, borra todo y escribe el código → <b>Save</b> → Yes.<br/><br/><b>DNS</b><br/>3. <b>Services → DNS</b> → DNS Service en <b>On</b>.<br/>4. Llena Name, Type y Address como en el cuadro → <b>Add</b>.<br/>5. Prueba desde PC-V2 con el <b>Web Browser</b>.',
  },
  {
    title: 'Wi-Fi con contraseña (WPA2)',
    text: '1. Clic en <b>AP-VENTAS</b> → <b>Config → Port 1</b>.<br/>2. SSID: <code>Ferreteria-Ventas</code>. Authentication: <b>WPA2-PSK</b>. PSK Pass Phrase: <code>Ventas2026!</code><br/>3. Clic en <b>LAPTOP-V1</b> → <b>Config → Wireless0</b>: el mismo SSID, WPA2-PSK y la misma clave.<br/>4. Cierra la ventana: aparecen las <b>ondas</b> entre la laptop y el AP.',
  },
  {
    title: 'Pruebas: completa la tabla',
    text: '1. Clic en el equipo de DESDE → <b>Desktop → Command Prompt</b>. La prueba 8 va en <b>Web Browser</b>.<br/>2. Marca ✔ las que respondan <b>Reply from…</b><br/>3. Si falla solo hacia otras áreas: revisa el <b>gateway</b>.<br/>4. Si responde por IP pero no por nombre: revisa el <b>DNS</b>.',
  },
  {
    title: 'Extra: DHCP para Almacén',
    text: '1. Clic en <b>R-FERRETERIA → CLI</b> y escribe los comandos.<br/>2. Clic en <b>PC-A2 → Desktop → IP Configuration</b> → marca <b>DHCP</b>.<br/>3. Espera el mensaje <i>DHCP request successful</i>: recibe una IP desde la <b>.46</b>, con gateway .33 y DNS .70.<br/>4. Compruébalo con <code>ipconfig</code> y repite la prueba 7.',
  },
];

const ferreElements: StepElement[] = [
  /* Paso 1: el pedido */
  { id: 'f-net', kind: 'chip', step: 0, to: 0, at: 0.1, x: 450, y: 30, size: 16, tone: 'amber', mono: false, text: 'Red del proveedor: 192.168.20.0/24 → una subred por área' },
  { id: 'f-a1', kind: 'device', step: 0, to: 0, at: 0.5, x: 180, y: 105, r: 28, icon: 'mdi:cart-outline', label: 'Ventas', sub: '20 equipos + Wi-Fi', tone: 'primary' },
  { id: 'f-a2', kind: 'device', step: 0, to: 0, at: 0.7, x: 450, y: 105, r: 28, icon: 'mdi:package-variant-closed', label: 'Almacén', sub: '12 equipos', tone: 'violet' },
  { id: 'f-a3', kind: 'device', step: 0, to: 0, at: 0.9, x: 720, y: 105, r: 28, icon: 'mdi:briefcase-outline', label: 'Administración', sub: '8 + servidor', tone: 'green' },
  {
    id: 'f-eq', kind: 'table', step: 0, to: 0, at: 1.4, x: 60, y: 200, rowH: 34, rowGap: 0.3,
    cols: [{ label: 'Equipo en PT', w: 190, align: 'start' }, { label: 'Nombre (Display Name)', w: 390 }, { label: 'Área', w: 200 }],
    rows: [
      ['Router 2911', 'R-FERRETERIA', 'une las 3'],
      ['Switch 2960 ×3', 'SW-VENTAS · SW-ALMACEN · SW-ADMIN', 'uno por área'],
      ['PC-PT ×5', 'PC-V1 · PC-V2 · PC-A1 · PC-A2 · PC-ADM1', 'V · V · A · A · Adm.'],
      ['Server-PT', 'SRV-FERRETERIA', 'Administración'],
      ['AccessPoint-PT', 'AP-VENTAS', 'Ventas'],
      ['Laptop-PT', 'LAPTOP-V1', 'Ventas (Wi-Fi)'],
    ],
  },

  /* Paso 2: subneteo */
  { id: 'f-c1', kind: 'chip', step: 1, to: 1, at: 0.1, x: 450, y: 35, tone: 'amber', text: '20 equipos → 2⁵ − 2 = 30 ≥ 20 → /27' },
  { id: 'f-c2', kind: 'chip', step: 1, to: 1, at: 0.6, x: 450, y: 85, tone: 'primary', text: 'Máscara 255.255.255.224 · salto 256 − 224 = 32' },
  {
    id: 'f-sub', kind: 'table', step: 1, to: 1, at: 1.1, x: 45, y: 125, rowGap: 0.5,
    cols: [{ label: 'Área', w: 190, align: 'start' }, { label: 'Red', w: 200 }, { label: 'Gateway', w: 110 }, { label: 'Rango útil', w: 160 }, { label: 'Broadcast', w: 150 }],
    rows: [
      ['Ventas', '192.168.20.0/27', '.1', '.1 – .30', '.31'],
      ['Almacén', '192.168.20.32/27', '.33', '.33 – .62', '.63'],
      ['Administración', '192.168.20.64/27', '.65', '.65 – .94', '.95'],
      ['Libre', '192.168.20.96 →', '—', 'para crecer', '—'],
    ],
  },
  { id: 'f-gw', kind: 'sticker', step: 1, to: 1, at: 3.4, x: 450, y: 420, text: 'Gateway = 1.ª IP útil → va en el router', rotate: -4, size: 16, tone: 'rose' },

  /* Paso 3: topología */
  { id: 'f-cable', kind: 'chip', step: 2, to: 2, at: 0.1, x: 140, y: 30, size: 13, tone: 'muted', text: 'Copper Straight-Through' },
  { id: 'f-r', kind: 'device', step: 2, to: 2, at: 0.2, x: 450, y: 60, r: 28, icon: 'mdi:router', label: 'R-FERRETERIA', sub: 'Router 2911', side: 'right', tone: 'amber' },
  { id: 'f-sw1', kind: 'device', step: 2, to: 2, at: 0.5, x: 150, y: 200, r: 26, icon: 'mdi:switch', label: 'SW-VENTAS', sub: 'sube por G0/1', tone: 'primary' },
  { id: 'f-sw2', kind: 'device', step: 2, to: 2, at: 0.7, x: 450, y: 200, r: 26, icon: 'mdi:switch', label: 'SW-ALMACEN', sub: 'sube por G0/1', tone: 'violet' },
  { id: 'f-sw3', kind: 'device', step: 2, to: 2, at: 0.9, x: 750, y: 200, r: 26, icon: 'mdi:switch', label: 'SW-ADMIN', sub: 'sube por G0/1', tone: 'green' },
  { id: 'f-l1', kind: 'line', step: 2, to: 2, at: 1.1, points: [[428, 76], [170, 182]], tone: 'primary', width: 3 },
  { id: 'f-l2', kind: 'line', step: 2, to: 2, at: 1.2, points: [[450, 88], [450, 174]], tone: 'violet', width: 3 },
  { id: 'f-l3', kind: 'line', step: 2, to: 2, at: 1.3, points: [[472, 76], [730, 182]], tone: 'green', width: 3 },
  { id: 'f-g0', kind: 'chip', step: 2, to: 2, at: 1.6, x: 299, y: 129, size: 13, tone: 'primary', text: 'G0/0' },
  { id: 'f-g1', kind: 'chip', step: 2, to: 2, at: 1.7, x: 450, y: 131, size: 13, tone: 'violet', text: 'G0/1' },
  { id: 'f-g2', kind: 'chip', step: 2, to: 2, at: 1.8, x: 601, y: 129, size: 13, tone: 'green', text: 'G0/2' },
  { id: 'f-lv1', kind: 'line', step: 2, to: 2, at: 2.1, points: [[138, 280], [64, 368]], tone: 'primary' },
  { id: 'f-lv2', kind: 'line', step: 2, to: 2, at: 2.1, points: [[150, 282], [150, 368]], tone: 'primary' },
  { id: 'f-lv3', kind: 'line', step: 2, to: 2, at: 2.1, points: [[162, 280], [240, 368]], tone: 'primary' },
  { id: 'f-la1', kind: 'line', step: 2, to: 2, at: 2.1, points: [[440, 280], [405, 368]], tone: 'violet' },
  { id: 'f-la2', kind: 'line', step: 2, to: 2, at: 2.1, points: [[460, 280], [495, 368]], tone: 'violet' },
  { id: 'f-ld1', kind: 'line', step: 2, to: 2, at: 2.1, points: [[740, 280], [695, 368]], tone: 'green' },
  { id: 'f-ld2', kind: 'line', step: 2, to: 2, at: 2.1, points: [[760, 280], [805, 368]], tone: 'green' },
  { id: 'f-pv1', kind: 'device', step: 2, to: 2, at: 2.4, x: 55, y: FY, r: 22, icon: 'mdi:desktop-classic', label: 'PC-V1', sub: 'Fa0/1', tone: 'primary' },
  { id: 'f-pv2', kind: 'device', step: 2, to: 2, at: 2.5, x: 150, y: FY, r: 22, icon: 'mdi:desktop-classic', label: 'PC-V2', sub: 'Fa0/2', tone: 'primary' },
  { id: 'f-ap', kind: 'device', step: 2, to: 2, at: 2.6, x: 248, y: FY, r: 22, icon: 'mdi:access-point', label: 'AP-VENTAS', sub: 'Fa0/3 · Port 0', tone: 'cyan' },
  { id: 'f-lap', kind: 'device', step: 2, to: 2, at: 2.9, x: 310, y: 300, r: 20, icon: 'mdi:laptop', label: 'LAPTOP-V1', sub: 'WPC300N', side: 'right', tone: 'cyan' },
  { id: 'f-wifi', kind: 'line', step: 2, to: 2, at: 3.1, points: [[256, 370], [298, 316]], tone: 'cyan', dashed: true },
  { id: 'f-pa1', kind: 'device', step: 2, to: 2, at: 2.7, x: 400, y: FY, r: 22, icon: 'mdi:desktop-classic', label: 'PC-A1', sub: 'Fa0/1', tone: 'violet' },
  { id: 'f-pa2', kind: 'device', step: 2, to: 2, at: 2.8, x: 500, y: FY, r: 22, icon: 'mdi:desktop-classic', label: 'PC-A2', sub: 'Fa0/2', tone: 'violet' },
  { id: 'f-srv', kind: 'device', step: 2, to: 2, at: 2.9, x: 690, y: FY, r: 22, icon: 'mdi:server', label: 'SRV-FERRETERIA', sub: 'Fa0/1', tone: 'green' },
  { id: 'f-pd1', kind: 'device', step: 2, to: 2, at: 3.0, x: 810, y: FY, r: 22, icon: 'mdi:desktop-classic', label: 'PC-ADM1', sub: 'Fa0/2', tone: 'green' },
  { id: 'f-tag', kind: 'sticker', step: 2, to: 2, at: 3.6, x: 755, y: 36, text: 'Router G0/x ↔ switch G0/1', rotate: 4, size: 14, tone: 'rose' },

  /* Paso 4: router */
  {
    id: 'f-cli-r', kind: 'box', step: 3, to: 3, at: 0.2, x: 15, y: 10, w: 480, title: 'R-FERRETERIA · CLI', icon: 'mdi:console', tone: 'amber', size: 13,
    lines: [
      'Router> enable',
      'Router# configure terminal',
      'hostname R-FERRETERIA',
      { text: 'interface g0/0', tone: 'primary', bold: true },
      ' description VENTAS',
      ' ip address 192.168.20.1 255.255.255.224',
      { text: ' no shutdown', tone: 'green', bold: true },
      { text: 'interface g0/1', tone: 'violet', bold: true },
      ' description ALMACEN',
      ' ip address 192.168.20.33 255.255.255.224',
      { text: ' no shutdown', tone: 'green', bold: true },
      { text: 'interface g0/2', tone: 'green', bold: true },
      ' description ADMINISTRACION',
      ' ip address 192.168.20.65 255.255.255.224',
      { text: ' no shutdown', tone: 'green', bold: true },
      'end',
      'copy running-config startup-config',
      { text: '(Enter para confirmar)', tone: 'muted' },
    ],
  },
  {
    id: 'f-check', kind: 'box', step: 3, to: 3, at: 1.4, x: 515, y: 10, w: 375, title: 'Verifica', icon: 'mdi:check-circle-outline', tone: 'green', size: 13,
    lines: [{ text: '# show ip interface brief', bold: true }, 'Gig0/0  192.168.20.1   up  up', 'Gig0/1  192.168.20.33  up  up', 'Gig0/2  192.168.20.65  up  up'],
  },
  { id: 'f-no', kind: 'sticker', step: 3, to: 3, at: 2.0, x: 702, y: 215, text: '[yes/no] → no', rotate: -5, size: 16, tone: 'rose' },
  { id: 'f-tab', kind: 'chip', step: 3, to: 3, at: 2.5, x: 702, y: 290, size: 14, tone: 'primary', text: 'Tab completa la palabra' },
  { id: 'f-inv', kind: 'chip', step: 3, to: 3, at: 2.9, x: 702, y: 345, size: 14, tone: 'amber', text: '% Invalid input → corrige y repite' },
  { id: 'f-grn', kind: 'chip', step: 3, to: 3, at: 3.3, x: 702, y: 400, size: 14, tone: 'green', text: 'Cables del router: rojo → verde' },

  /* Paso 5: switches */
  {
    id: 'f-cli-s', kind: 'box', step: 4, to: 4, at: 0.2, x: 15, y: 10, w: 470, title: 'SW-VENTAS · CLI', icon: 'mdi:console', tone: 'primary', size: 14,
    lines: [
      'Switch> enable',
      'Switch# configure terminal',
      { text: 'hostname SW-VENTAS', bold: true },
      'enable secret Ferre2026',
      'interface vlan 1',
      { text: ' ip address 192.168.20.2 255.255.255.224', bold: true },
      { text: ' no shutdown', tone: 'green', bold: true },
      'exit',
      { text: 'ip default-gateway 192.168.20.1', bold: true },
      'end',
      'copy running-config startup-config',
    ],
  },
  {
    id: 'f-sw-tbl', kind: 'table', step: 4, to: 4, at: 1.2, x: 505, y: 10, rowH: 38, rowGap: 0.4,
    cols: [{ label: 'Switch', w: 145, align: 'start' }, { label: 'IP vlan 1', w: 125 }, { label: 'Gateway', w: 115 }],
    rows: [
      ['SW-VENTAS', '.2', '.1'],
      ['SW-ALMACEN', '.34', '.33'],
      ['SW-ADMIN', '.66', '.65'],
    ],
  },
  { id: 'f-sw-base', kind: 'chip', step: 4, to: 4, at: 2.6, x: 697, y: 205, size: 13, tone: 'muted', text: 'Todas empiezan con 192.168.20' },
  { id: 'f-sw-rep', kind: 'sticker', step: 4, to: 4, at: 3.0, x: 697, y: 275, text: 'Repite en los 3 switches', rotate: -4, size: 15, tone: 'rose' },
  { id: 'f-sw-key', kind: 'chip', step: 4, to: 4, at: 3.4, x: 697, y: 345, size: 14, tone: 'amber', text: 'Clave enable: Ferre2026' },
  { id: 'f-sw-show', kind: 'chip', step: 4, to: 4, at: 3.8, x: 250, y: 345, size: 13, tone: 'primary', text: 'Revisa: show running-config' },

  /* Paso 6: IPs */
  {
    id: 'f-ips', kind: 'table', step: 5, to: 5, at: 0.2, x: 30, y: 10, rowH: 36, rowGap: 0.3,
    cols: [{ label: 'Equipo', w: 170, align: 'start' }, { label: 'IP', w: 170 }, { label: 'Máscara', w: 180 }, { label: 'Gateway', w: 160 }, { label: 'DNS', w: 160 }],
    rows: [
      ['PC-V1', '192.168.20.10', '255.255.255.224', '192.168.20.1', '192.168.20.70'],
      ['PC-V2', '192.168.20.11', '255.255.255.224', '192.168.20.1', '192.168.20.70'],
      ['LAPTOP-V1', '192.168.20.12', '255.255.255.224', '192.168.20.1', '192.168.20.70'],
      ['PC-A1', '192.168.20.42', '255.255.255.224', '192.168.20.33', '192.168.20.70'],
      ['PC-A2', '192.168.20.43', '255.255.255.224', '192.168.20.33', '192.168.20.70'],
      ['SRV-FERRETERIA', '192.168.20.70', '255.255.255.224', '192.168.20.65', '—'],
      ['PC-ADM1', '192.168.20.74', '255.255.255.224', '192.168.20.65', '192.168.20.70'],
    ],
  },
  {
    id: 'f-form', kind: 'box', step: 5, to: 5, at: 2.8, x: 30, y: 350, w: 430, title: 'PC-A1 · IP Configuration · Static', icon: 'mdi:desktop-classic', size: 13,
    lines: ['IPv4 Address     192.168.20.42', { text: 'Subnet Mask      255.255.255.224', tone: 'amber', bold: true }, { text: 'Default Gateway  192.168.20.33', tone: 'violet', bold: true }, 'DNS Server       192.168.20.70'],
  },
  { id: 'f-gw-tag', kind: 'sticker', step: 5, to: 5, at: 3.4, x: 680, y: 400, text: '¡El gateway cambia por área!', rotate: -5, size: 15, tone: 'rose' },
  { id: 'f-mask', kind: 'chip', step: 5, to: 5, at: 3.9, x: 680, y: 465, size: 14, tone: 'amber', text: 'Máscara: borra la .0 y pon .224' },

  /* Paso 7: web y DNS */
  {
    id: 'f-http', kind: 'box', step: 6, to: 6, at: 0.2, x: 15, y: 10, w: 430, title: 'Services → HTTP → index.html', icon: 'mdi:web', tone: 'green', size: 13,
    lines: ['<html>', '  <body>', { text: '    <h1>Ferretería El Constructor</h1>', bold: true }, '    <p>Stock y precios por área</p>', '  </body>', '</html>'],
  },
  {
    id: 'f-dns', kind: 'box', step: 6, to: 6, at: 1.2, x: 465, y: 10, w: 425, title: 'Services → DNS', icon: 'mdi:dns', tone: 'cyan', size: 14,
    lines: [{ text: 'DNS Service  (•) On', tone: 'green', bold: true }, 'Name     ferreteria.local', 'Type     A Record', 'Address  192.168.20.70', { text: '→ clic en Add', tone: 'cyan', bold: true }],
  },
  { id: 'f-web-pc', kind: 'device', step: 6, to: 6, at: 2.0, x: 150, y: 330, r: 30, icon: 'mdi:desktop-classic', label: 'PC-V2', sub: 'Web Browser', tone: 'primary' },
  { id: 'f-web-srv', kind: 'device', step: 6, to: 6, at: 2.2, x: 750, y: 330, r: 30, icon: 'mdi:server', label: 'SRV-FERRETERIA', sub: '.70', tone: 'green' },
  { id: 'f-web-ln', kind: 'line', step: 6, to: 6, at: 2.4, points: [[185, 330], [715, 330]], tone: 'muted', dashed: true },
  { id: 'f-web-get', kind: 'packet', step: 6, to: 6, at: 2.7, points: [[150, 330], [750, 330]], tone: 'primary', dur: 2.5, label: 'http://ferreteria.local' },
  { id: 'f-web-ok', kind: 'packet', step: 6, to: 6, at: 3.9, points: [[750, 330], [150, 330]], tone: 'green', dur: 2.5, label: '200 OK' },
  { id: 'f-web-go', kind: 'chip', step: 6, to: 6, at: 3.2, x: 450, y: 450, size: 14, tone: 'primary', text: 'PC-V2 → Desktop → Web Browser → URL → Go' },

  /* Paso 8: Wi-Fi WPA2 */
  {
    id: 'f-ap-cfg', kind: 'box', step: 7, to: 7, at: 0.2, x: 15, y: 10, w: 425, title: 'AP-VENTAS · Config → Port 1', icon: 'mdi:access-point', tone: 'cyan', size: 14,
    lines: ['SSID             Ferreteria-Ventas', { text: 'Authentication   (•) WPA2-PSK', bold: true }, 'PSK Pass Phrase  Ventas2026!'],
  },
  {
    id: 'f-lap-cfg', kind: 'box', step: 7, to: 7, at: 1.2, x: 460, y: 10, w: 430, title: 'LAPTOP-V1 · Config → Wireless0', icon: 'mdi:laptop', tone: 'cyan', size: 14,
    lines: ['SSID             Ferreteria-Ventas', { text: 'Authentication   (•) WPA2-PSK', bold: true }, 'PSK Pass Phrase  Ventas2026!'],
  },
  { id: 'f-wap', kind: 'device', step: 7, to: 7, at: 2.0, x: 250, y: 320, r: 34, icon: 'mdi:access-point', label: 'AP-VENTAS', tone: 'cyan' },
  { id: 'f-wlap', kind: 'device', step: 7, to: 7, at: 2.3, x: 650, y: 320, r: 32, icon: 'mdi:laptop', label: 'LAPTOP-V1', sub: '192.168.20.12', tone: 'cyan' },
  { id: 'f-wln', kind: 'line', step: 7, to: 7, at: 2.6, points: [[290, 320], [612, 320]], tone: 'cyan', dashed: true },
  { id: 'f-wkey', kind: 'chip', step: 7, to: 7, at: 3.0, x: 450, y: 285, size: 14, tone: 'amber', text: 'misma red + misma clave' },
  { id: 'f-wok', kind: 'sticker', step: 7, to: 7, at: 3.6, x: 450, y: 440, text: 'Ondas = conectada ✓', rotate: -4, size: 16, tone: 'green' },

  /* Paso 9: pruebas */
  {
    id: 'f-ping', kind: 'table', step: 8, to: 8, at: 0.2, x: 35, y: 10, rowH: 34, rowGap: 0.3,
    cols: [{ label: 'N°', w: 50 }, { label: 'Desde', w: 140 }, { label: 'Hacer', w: 280 }, { label: 'Qué prueba', w: 300 }, { label: '✔', w: 60 }],
    rows: [
      ['1', 'PC-V1', 'ping 192.168.20.11', 'misma área (switch)', '☐'],
      ['2', 'PC-V1', 'ping 192.168.20.1', 'su gateway', '☐'],
      ['3', 'PC-V1', 'ping 192.168.20.42', 'otra área (pasa el router)', '☐'],
      ['4', 'PC-A1', 'ping 192.168.20.70', 'llega al servidor', '☐'],
      ['5', 'LAPTOP-V1', 'ping 192.168.20.74', 'Wi-Fi → Administración', '☐'],
      ['6', 'PC-ADM1', 'ping 192.168.20.2', 'el switch de Ventas', '☐'],
      ['7', 'PC-A2', 'ping ferreteria.local', 'el DNS', '☐'],
      ['8', 'PC-V2', 'http://ferreteria.local', 'la web (Web Browser)', '☐'],
    ],
  },
  { id: 'f-p-arp', kind: 'chip', step: 8, to: 8, at: 3.2, x: 250, y: 405, size: 14, tone: 'amber', text: '1.ª respuesta perdida = ARP → repite' },
  { id: 'f-p-gw', kind: 'chip', step: 8, to: 8, at: 3.6, x: 660, y: 405, size: 14, tone: 'rose', text: 'Falla a otra área → gateway' },
  { id: 'f-p-dns', kind: 'chip', step: 8, to: 8, at: 4.0, x: 450, y: 460, size: 14, tone: 'cyan', text: 'Responde la IP pero no el nombre → DNS' },

  /* Paso 10: DHCP */
  {
    id: 'f-dhcp', kind: 'box', step: 9, at: 0.2, x: 15, y: 10, w: 475, title: 'R-FERRETERIA · CLI', icon: 'mdi:console', tone: 'amber', size: 14,
    lines: [
      'R-FERRETERIA# configure terminal',
      { text: 'ip dhcp excluded-address 192.168.20.33 192.168.20.45', bold: true },
      { text: 'ip dhcp pool ALMACEN', tone: 'violet', bold: true },
      ' network 192.168.20.32 255.255.255.224',
      ' default-router 192.168.20.33',
      ' dns-server 192.168.20.70',
      'end',
    ],
  },
  {
    id: 'f-dhcp-pc', kind: 'box', step: 9, at: 1.4, x: 510, y: 10, w: 380, title: 'PC-A2 · IP Configuration', icon: 'mdi:desktop-classic', tone: 'violet', size: 13,
    lines: [{ text: '(•) DHCP', bold: true }, { text: 'DHCP request successful.', tone: 'green' }, 'IPv4 Address     192.168.20.46', 'Default Gateway  192.168.20.33', 'DNS Server       192.168.20.70'],
  },
  { id: 'f-d-r', kind: 'device', step: 9, at: 2.0, x: 200, y: 370, r: 30, icon: 'mdi:router', label: 'R-FERRETERIA', sub: 'servidor DHCP', tone: 'amber' },
  { id: 'f-d-pc', kind: 'device', step: 9, at: 2.2, x: 700, y: 370, r: 30, icon: 'mdi:desktop-classic', label: 'PC-A2', sub: 'pide su IP', tone: 'violet' },
  { id: 'f-d-ln', kind: 'line', step: 9, at: 2.4, points: [[235, 370], [665, 370]], tone: 'muted', dashed: true },
  { id: 'f-d-pk1', kind: 'packet', step: 9, at: 2.6, points: [[700, 360], [200, 360]], tone: 'primary', dur: 2.4, label: 'Discover · Request' },
  { id: 'f-d-pk2', kind: 'packet', step: 9, at: 3.8, points: [[200, 380], [700, 380]], tone: 'green', dur: 2.4, label: 'Offer · Ack' },
  { id: 'f-d-ex', kind: 'chip', step: 9, at: 3.4, x: 450, y: 465, size: 13, tone: 'amber', text: 'excluded-address: IPs fijas que el DHCP no reparte (.33 a .45)' },
];

export const w16Case2Steps = {
  id: 'w16-w-case2',
  type: 'steps',
  kicker: 'Caso 2 · Guiado · Ferretería El Constructor',
  icon: 'mdi:hammer-wrench',
  title: 'Subredes /27, switches,',
  titleAccent: 'web, DNS y Wi-Fi',
  minutes: 60,
  steps: ferreSteps,
  elements: ferreElements,
  sources: 'Cisco Packet Tracer 8.2: Router 2911, Switch 2960, Server-PT (HTTP y DNS), AccessPoint-PT y WPC300N · IETF RFC 950 (subredes) · RFC 2131 (DHCP).',
};
