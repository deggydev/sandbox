import type { StepElement, StepInfo } from '../../components/slides/StepSlide';

/* =========================================================================
   Diapositivas por pasos (type: 'steps') de PIAD-224.
   Escenario de 900 × 500. Cada elemento: step (paso en que aparece),
   to (último paso en que se ve) y at (segundos dentro del paso).
   ========================================================================= */

/* ------------------- Semana 16 · Tema 1 · IPv4, máscara, gateway y DNS ------------------- */

const ipv4Steps: StepInfo[] = [
  {
    title: 'Una IPv4 son 4 números',
    text: 'Cada número se llama <b>octeto</b> porque usa 8 bits. Con 8 bits se forman 256 combinaciones, por eso cada octeto va de <b>0 a 255</b>. Una IP como 192.168.10.300 no existe.',
  },
  {
    title: 'Red y host: ¿qué es el /24?',
    text: 'La IP tiene dos partes: la <b>red</b> (como la calle) y el <b>host</b> (el número de cada casa). El número después de la barra dice cuántos bits son de red. En <b>/24</b>, los 3 primeros octetos son la red y el último identifica a cada equipo.',
  },
  {
    title: 'La máscara de red',
    text: 'Es el mismo /24 escrito en decimal. En binario, los <b>1</b> marcan la red y los <b>0</b> marcan los equipos. La PC la usa para decidir: si el destino está en su red, lo envía directo; si no, se lo pasa al <b>gateway</b>.',
  },
  {
    title: '¿Por qué esos rangos?',
    text: 'Cada bit que se le da a la red parte a la mitad la cantidad de equipos. Con /24 quedan 8 bits: 2⁸ = 256 direcciones. Se restan 2: la primera es la <b>dirección de red</b> y la última es el <b>broadcast</b> (mensaje para todos). Por eso un /24 admite 254 equipos.',
  },
  {
    title: 'Gateway y DNS',
    text: '<b>Default gateway</b>: la IP del router dentro de tu red. Todo lo que va hacia otra red sale por ahí. <b>DNS</b>: el servidor que traduce nombres como senati.edu.pe a una IP. 8.8.8.8 es el DNS público de Google y 1.1.1.1 el de Cloudflare.',
  },
];

const ipv4Elements: StepElement[] = [
  /* Paso 1: los 4 octetos */
  { id: 'oct-plain', kind: 'octets', step: 0, to: 0, at: 0.2, x: 130, y: 40, ip: '192.168.10.25', caption: '8 BITS' },
  { id: 'oct-color', kind: 'octets', step: 1, at: 0, anim: 'fade', x: 130, y: 40, ip: '192.168.10.25', net: 24, caption: '8 BITS' },
  { id: 'tag-ipv4', kind: 'sticker', step: 0, at: 1.5, x: 835, y: 38, text: 'IPv4', rotate: -8, tone: 'rose' },
  { id: 'brace-32', kind: 'brace', step: 0, to: 0, at: 1.9, x1: 130, x2: 770, y: 170, label: '4 octetos × 8 bits = 32 bits' },
  { id: 'chip-256', kind: 'chip', step: 0, to: 0, at: 2.8, x: 450, y: 265, tone: 'amber', text: [{ text: '8 bits → 2⁸ = 256 valores → ' }, { text: 'de 0 a 255', tone: 'amber' }] },
  { id: 'txt-total', kind: 'text', step: 0, to: 0, at: 3.5, x: 450, y: 330, size: 17, tone: 'muted', text: '2³² ≈ 4300 millones de direcciones IPv4 en todo el mundo' },
  { id: 'chip-bad', kind: 'chip', step: 0, to: 0, at: 4.2, x: 450, y: 400, tone: 'rose', text: [{ text: '192.168.10.' }, { text: '300', tone: 'rose' }, { text: '  ✘ no existe' }] },

  /* Paso 2: red y host, el /24 */
  { id: 'brace-net', kind: 'brace', step: 1, to: 2, at: 0.5, x1: 130, x2: 600, y: 170, label: 'RED · 24 bits', tone: 'primary' },
  { id: 'brace-host', kind: 'brace', step: 1, to: 2, at: 1.1, x1: 640, x2: 770, y: 170, label: 'HOST · 8 bits', tone: 'green' },
  { id: 'txt-cidr', kind: 'text', step: 1, to: 1, at: 1.8, x: 450, y: 290, size: 40, weight: 800, mono: true, text: [{ text: '192.168.10.25' }, { text: '/24', tone: 'amber' }] },
  { id: 'line-prefix', kind: 'line', step: 1, to: 1, at: 2.5, points: [[690, 338], [622, 304]], tone: 'amber', arrow: true },
  { id: 'tag-prefix', kind: 'sticker', step: 1, to: 1, at: 2.9, x: 730, y: 352, text: 'Prefijo', rotate: -6, tone: 'amber' },
  { id: 'txt-same', kind: 'text', step: 1, to: 1, at: 3.6, x: 450, y: 440, size: 16, tone: 'muted', text: 'Todos los equipos que empiezan con 192.168.10 están en la misma red' },

  /* Paso 3: la máscara */
  { id: 'bits-mask', kind: 'bits', step: 2, to: 2, at: 0.3, x: 113, y: 245, bits: '11111111.11111111.11111111.00000000', net: 24, cell: 19, gap: 22, labels: ['255', '255', '255', '0'] },
  { id: 'txt-mask', kind: 'text', step: 2, to: 2, at: 1.9, x: 450, y: 370, size: 34, weight: 800, mono: true, text: [{ text: '255.255.255.0' }, { text: '  =  ', tone: 'muted' }, { text: '/24', tone: 'amber' }] },
  { id: 'chip-ones', kind: 'chip', step: 2, to: 2, at: 2.6, x: 450, y: 432, text: [{ text: '1 = red', tone: 'primary' }, { text: '  ·  ' }, { text: '0 = host', tone: 'green' }, { text: '  →  cuenta los 1: son 24' }] },

  /* Paso 4: tabla de prefijos */
  {
    id: 'tbl-prefix', kind: 'table', step: 3, to: 3, at: 0.2, x: 125, y: 165,
    cols: [{ label: 'Prefijo', w: 110 }, { label: 'Máscara', w: 220 }, { label: 'Direcciones', w: 160 }, { label: 'Equipos útiles', w: 160 }],
    rows: [
      ['/8', '255.0.0.0', '16 777 216', '16 777 214'],
      ['/16', '255.255.0.0', '65 536', '65 534'],
      ['/24', '255.255.255.0', '256', '254'],
      ['/26', '255.255.255.192', '64', '62'],
      ['/30', '255.255.255.252', '4', '2'],
    ],
    highlight: 2,
  },
  { id: 'chip-formula', kind: 'chip', step: 3, to: 3, at: 2.9, x: 420, y: 452, tone: 'amber', text: 'Equipos útiles = 2^(32 − prefijo) − 2' },
  { id: 'tag-minus2', kind: 'sticker', step: 3, to: 3, at: 3.6, x: 770, y: 452, text: '−2: red y broadcast', rotate: 4, size: 15, tone: 'rose' },

  /* Paso 5: gateway y DNS */
  {
    id: 'box-pc', kind: 'box', step: 4, at: 0.2, x: 40, y: 170, w: 400, title: 'PC0 · IP Configuration', icon: 'mdi:desktop-classic',
    lines: [
      'IPv4 Address     192.168.10.25',
      'Subnet Mask      255.255.255.0',
      { text: 'Default Gateway  192.168.10.1', tone: 'amber', bold: true },
      { text: 'DNS Server       8.8.8.8', tone: 'cyan', bold: true },
    ],
  },
  { id: 'dev-router', kind: 'device', step: 4, at: 1.1, x: 640, y: 262, r: 34, icon: 'mdi:router', label: 'Router', sub: '192.168.10.1', tone: 'amber' },
  { id: 'line-gw', kind: 'line', step: 4, at: 1.5, points: [[444, 270], [600, 264]], tone: 'amber', arrow: true },
  { id: 'dev-net', kind: 'device', step: 4, at: 2.1, x: 830, y: 262, r: 30, icon: 'mdi:earth', label: 'Internet', tone: 'primary' },
  { id: 'line-net', kind: 'line', step: 4, at: 2.4, points: [[676, 262], [794, 262]], tone: 'primary', arrow: true },
  { id: 'pkt-out', kind: 'packet', step: 4, at: 2.9, points: [[444, 270], [606, 264], [800, 262]], tone: 'amber', dur: 2.6 },
  { id: 'tag-exit', kind: 'sticker', step: 4, at: 3.0, x: 560, y: 188, text: 'Puerta de salida', rotate: -7, size: 15, tone: 'amber' },
  { id: 'dev-dns', kind: 'device', step: 4, at: 3.5, x: 660, y: 405, r: 28, icon: 'mdi:dns', label: 'DNS 8.8.8.8', sub: 'Google', tone: 'cyan' },
  { id: 'line-dns', kind: 'line', step: 4, at: 3.8, points: [[444, 293], [560, 405], [626, 405]], tone: 'cyan', dashed: true, arrow: true },
  { id: 'chip-dns', kind: 'chip', step: 4, at: 4.4, x: 812, y: 405, tone: 'cyan', size: 14, text: 'senati.edu.pe → IP' },
  { id: 'chip-private', kind: 'chip', step: 4, at: 5.0, x: 235, y: 400, tone: 'violet', size: 13, text: 'IP privadas: 10.x · 172.16–31.x · 192.168.x' },
];

export const w16Ipv4Steps = {
  id: 'w16-t-2',
  type: 'steps',
  kicker: 'Tema 1 · Protocolo IPv4',
  icon: 'mdi:ip-network',
  title: '¿Qué es una IPv4',
  titleAccent: 'y qué significa el /24?',
  steps: ipv4Steps,
  elements: ipv4Elements,
  sources: 'IETF RFC 791 (IPv4) · RFC 4632 (CIDR, notación /prefijo) · RFC 1918 (direcciones privadas) · Google Public DNS (8.8.8.8).',
};

/* ------------------- Semana 16 · Taller · Subneteo en Cisco Packet Tracer ------------------- */

const subnetSteps: StepInfo[] = [
  {
    title: 'El problema',
    text: 'Nos dan una sola red: <b>192.168.10.0/24</b>, para 3 oficinas. Si todos están juntos, el tráfico de una oficina llega a todas y no hay orden. <b>Subnetear</b> es partir esa red en redes más pequeñas: una por oficina.',
  },
  {
    title: '¿Cuántos bits presto?',
    text: 'Busco el menor <i>n</i> con 2ⁿ ≥ 3 oficinas: <b>n = 2</b>. Con 2 bits salen 4 subredes (una queda libre para crecer). Los 6 bits que quedan dan 64 direcciones por subred: <b>62 equipos</b>, alcanza para la oficina más grande (50).',
  },
  {
    title: 'El rango de cada oficina',
    text: 'Sumo el salto de 64: las subredes empiezan en <b>.0, .64, .128 y .192</b>. En cada una, la primera dirección es la red, la última es el broadcast y lo del medio es para los equipos. Al router (gateway) le damos la <b>primera IP útil</b>.',
  },
  {
    title: 'Arma la red en Packet Tracer',
    text: 'Usa un <b>Router 2911</b> (trae 3 puertos: G0/0, G0/1 y G0/2), un <b>Switch 2960</b> por oficina y <b>PC-PT</b>. Conecta todo con cable <b>directo de cobre</b> (Copper Straight-Through). Cada puerto del router es el gateway de una oficina.',
  },
  {
    title: 'Configura y prueba',
    text: 'En el router entra a cada interfaz, ponle la primera IP de su subred con la máscara 255.255.255.192 y actívala con <code>no shutdown</code>. En cada PC: IP, máscara y gateway de su oficina. Prueba con <code>ping</code> de una oficina a otra: si responde, el router une bien las subredes.',
  },
];

const PC_Y = 410;

const subnetElements: StepElement[] = [
  /* Paso 1: el problema */
  { id: 'box-net', kind: 'box', step: 0, to: 2, at: 0.2, x: 300, y: 18, w: 300, title: 'Red asignada', icon: 'mdi:ip-network', size: 17, lines: [{ text: '192.168.10.0/24', bold: true }, { text: '254 equipos en total', tone: 'muted' }] },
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
  { id: 'txt-rule', kind: 'text', step: 1, to: 1, at: 3.6, x: 450, y: 478, size: 15, tone: 'muted', text: 'Regla: el menor n con 2ⁿ ≥ 3 oficinas → n = 2' },

  /* Paso 3: tabla de rangos */
  { id: 'chip-base', kind: 'chip', step: 2, to: 2, at: 0.1, x: 450, y: 160, size: 14, tone: 'muted', text: 'Todas empiezan con 192.168.10' },
  {
    id: 'tbl-ranges', kind: 'table', step: 2, to: 2, at: 0.5, x: 40, y: 190, rowGap: 0.6,
    cols: [{ label: 'Oficina', w: 170, align: 'start' }, { label: 'Red', w: 120 }, { label: 'Rango para equipos', w: 230 }, { label: 'Broadcast', w: 140 }, { label: 'Gateway', w: 160 }],
    rows: [
      ['Ventas', '.0', '.1 – .62', '.63', '.1'],
      ['Contabilidad', '.64', '.65 – .126', '.127', '.65'],
      ['Sistemas', '.128', '.129 – .190', '.191', '.129'],
      ['Libre (crecer)', '.192', '.193 – .254', '.255', '—'],
    ],
  },
  { id: 'chip-jump', kind: 'chip', step: 2, to: 2, at: 3.4, x: 320, y: 445, tone: 'amber', text: 'Salto = 256 − 192 = 64  →  0 · 64 · 128 · 192' },
  { id: 'tag-gw', kind: 'sticker', step: 2, to: 2, at: 4.0, x: 735, y: 445, text: 'Gateway = 1.ª IP útil', rotate: -5, size: 15, tone: 'rose' },

  /* Paso 4: topología en Packet Tracer */
  { id: 'r1', kind: 'device', step: 3, at: 0.1, x: 450, y: 75, r: 36, icon: 'mdi:router', label: 'Router 2911', sub: 'R1', tone: 'amber', side: 'left' },
  { id: 'sw1', kind: 'device', step: 3, at: 0.6, x: 160, y: 260, r: 30, icon: 'mdi:switch', label: 'Switch 2960', sub: 'Ventas', tone: 'primary' },
  { id: 'sw2', kind: 'device', step: 3, at: 0.9, x: 450, y: 260, r: 30, icon: 'mdi:switch', label: 'Switch 2960', sub: 'Contabilidad', tone: 'violet' },
  { id: 'sw3', kind: 'device', step: 3, at: 1.2, x: 740, y: 260, r: 30, icon: 'mdi:switch', label: 'Switch 2960', sub: 'Sistemas', tone: 'green' },
  { id: 'ln-r-sw1', kind: 'line', step: 3, at: 1.5, points: [[420, 95], [185, 240]], tone: 'primary' },
  { id: 'ln-r-sw2', kind: 'line', step: 3, at: 1.7, points: [[450, 111], [450, 230]], tone: 'violet' },
  { id: 'ln-r-sw3', kind: 'line', step: 3, at: 1.9, points: [[480, 95], [715, 240]], tone: 'green' },
  { id: 'if-g00', kind: 'chip', step: 3, at: 2.2, x: 302, y: 168, size: 13, tone: 'primary', text: 'G0/0 · .1' },
  { id: 'if-g01', kind: 'chip', step: 3, at: 2.5, x: 450, y: 170, size: 13, tone: 'violet', text: 'G0/1 · .65' },
  { id: 'if-g02', kind: 'chip', step: 3, at: 2.8, x: 598, y: 168, size: 13, tone: 'green', text: 'G0/2 · .129' },
  { id: 'ln-pc0', kind: 'line', step: 3, at: 3.0, points: [[150, 340], [108, PC_Y - 26]], tone: 'primary' },
  { id: 'ln-pc1', kind: 'line', step: 3, at: 3.0, points: [[170, 340], [212, PC_Y - 26]], tone: 'primary' },
  { id: 'ln-pc2', kind: 'line', step: 3, at: 3.0, points: [[440, 340], [398, PC_Y - 26]], tone: 'violet' },
  { id: 'ln-pc3', kind: 'line', step: 3, at: 3.0, points: [[460, 340], [502, PC_Y - 26]], tone: 'violet' },
  { id: 'ln-pc4', kind: 'line', step: 3, at: 3.0, points: [[730, 340], [688, PC_Y - 26]], tone: 'green' },
  { id: 'ln-pc5', kind: 'line', step: 3, at: 3.0, points: [[750, 340], [792, PC_Y - 26]], tone: 'green' },
  { id: 'pc0', kind: 'device', step: 3, at: 3.3, x: 100, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC0', sub: '.10', tone: 'primary' },
  { id: 'pc1', kind: 'device', step: 3, at: 3.4, x: 220, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC1', sub: '.11', tone: 'primary' },
  { id: 'pc2', kind: 'device', step: 3, at: 3.5, x: 390, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC2', sub: '.70', tone: 'violet' },
  { id: 'pc3', kind: 'device', step: 3, at: 3.6, x: 510, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC3', sub: '.71', tone: 'violet' },
  { id: 'pc4', kind: 'device', step: 3, at: 3.7, x: 680, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC4', sub: '.140', tone: 'green' },
  { id: 'pc5', kind: 'device', step: 3, at: 3.8, x: 800, y: PC_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC5', sub: '.141', tone: 'green' },
  { id: 'tag-cable', kind: 'sticker', step: 3, to: 3, at: 4.3, x: 780, y: 90, text: 'Cable directo', rotate: 6, size: 15, tone: 'rose' },
  { id: 'chip-objs', kind: 'chip', step: 3, to: 3, at: 4.8, x: 175, y: 36, size: 13, tone: 'muted', text: 'Router 2911 · Switch 2960 · PC-PT' },

  /* Paso 5: configuración y ping */
  {
    id: 'box-cli', kind: 'box', step: 4, at: 0.2, x: 10, y: 10, w: 290, title: 'R1 · CLI', icon: 'mdi:console', tone: 'amber', size: 13,
    lines: [
      { text: 'R1(config)# interface g0/0', bold: true },
      ' ip address 192.168.10.1',
      '            255.255.255.192',
      { text: ' no shutdown', tone: 'green', bold: true },
    ],
  },
  {
    id: 'box-pc0', kind: 'box', step: 4, at: 0.9, x: 570, y: 10, w: 320, title: 'PC0 · IP Configuration', icon: 'mdi:desktop-classic', size: 13,
    lines: [
      'IP        192.168.10.10',
      'Máscara   255.255.255.192',
      { text: 'Gateway   192.168.10.1', tone: 'amber', bold: true },
      { text: 'PC0> ping 192.168.10.140', tone: 'cyan', bold: true },
    ],
  },
  { id: 'pkt-ping', kind: 'packet', step: 4, at: 1.8, points: [[100, PC_Y], [160, 260], [450, 75], [740, 260], [680, PC_Y]], tone: 'amber', dur: 4, label: 'ping' },
  { id: 'tag-reply', kind: 'sticker', step: 4, at: 3.2, x: 590, y: 345, text: 'Reply ✓', rotate: -6, tone: 'green' },
];

export const w16SubnetSteps = {
  id: 'w16-w-4',
  type: 'steps',
  kicker: 'Ejemplo guiado · Cisco Packet Tracer',
  icon: 'mdi:lan-connect',
  title: '¿Qué rango le toca',
  titleAccent: 'a cada oficina?',
  steps: subnetSteps,
  elements: subnetElements,
  sources: 'Cisco Networking Academy. Packet Tracer 8.2: Router 2911, Switch 2960-24TT y PC-PT · IETF RFC 950 (subredes) · RFC 4632 (CIDR).',
};

/* =========================================================================
   Semana 15
   ========================================================================= */

/* ------------------- Tema 3 · Encapsulamiento ------------------- */

export const w15EncapSteps = {
  id: 'w15-t-4d',
  type: 'steps',
  kicker: 'Tema 3 · Modelos OSI y TCP/IP',
  icon: 'mdi:email-multiple-outline',
  title: '¿Cómo viaja tu mensaje',
  titleAccent: 'por las capas?',
  steps: [
    { title: 'Capa 7 · Los datos', text: 'Escribes un mensaje o abres una página. La aplicación (el navegador) prepara los <b>datos</b>. Ahora empieza el viaje hacia abajo por las capas.' },
    { title: 'Capa 4 · Segmento', text: 'Transporte agrega la cabecera <b>TCP</b> con los <b>puertos</b> (443 = HTTPS). Datos + TCP se llama <b>segmento</b>.' },
    { title: 'Capa 3 · Paquete', text: 'Red agrega la cabecera <b>IP</b> con la IP de origen y la de destino. Ahora es un <b>paquete</b>. Esta parte la lee el <b>router</b>.' },
    { title: 'Capa 2 · Trama', text: 'Enlace agrega la <b>MAC</b> de origen y destino adelante y el <b>FCS</b> (control de errores) atrás. Ahora es una <b>trama</b>. Esta parte la lee el <b>switch</b>.' },
    { title: 'Capa 1 · Bits', text: 'Física convierte la trama en <b>bits</b>: electricidad en el cable, luz en la fibra u ondas en el Wi-Fi. Al llegar, el otro equipo hace todo al revés y quita cada sobre: <b>desencapsula</b>.' },
  ] as StepInfo[],
  elements: [
    { id: 'lay-7', kind: 'text', step: 0, to: 0, at: 0.1, x: 450, y: 80, size: 30, weight: 800, tone: 'cyan', text: '7 · Aplicación' },
    { id: 'box-data', kind: 'box', step: 0, at: 0.4, x: 455, y: 140, w: 240, title: 'DATOS', tone: 'cyan', size: 13, lines: ['«Hola»'] },
    { id: 'tag-sobre', kind: 'sticker', step: 0, at: 1.2, x: 770, y: 60, text: 'Encapsular = meter en sobres', rotate: 5, size: 14, tone: 'rose' },

    { id: 'lay-4', kind: 'text', step: 1, to: 1, at: 0.1, x: 450, y: 80, size: 30, weight: 800, tone: 'green', text: '4 · Transporte' },
    { id: 'box-tcp', kind: 'box', step: 1, at: 0.4, x: 330, y: 140, w: 120, title: 'TCP', tone: 'green', size: 13, lines: [':443'] },
    { id: 'br-seg', kind: 'brace', step: 1, at: 1.0, x1: 330, x2: 695, y: 232, tone: 'green', label: 'Segmento' },

    { id: 'lay-3', kind: 'text', step: 2, to: 2, at: 0.1, x: 450, y: 80, size: 30, weight: 800, tone: 'primary', text: '3 · Red' },
    { id: 'box-ip', kind: 'box', step: 2, at: 0.4, x: 205, y: 140, w: 120, title: 'IP', tone: 'primary', size: 13, lines: ['.10 → .20'] },
    { id: 'br-pkt', kind: 'brace', step: 2, at: 1.0, x1: 205, x2: 695, y: 290, tone: 'primary', label: 'Paquete' },

    { id: 'lay-2', kind: 'text', step: 3, to: 3, at: 0.1, x: 450, y: 80, size: 30, weight: 800, tone: 'violet', text: '2 · Enlace de datos' },
    { id: 'box-mac', kind: 'box', step: 3, at: 0.4, x: 60, y: 140, w: 140, title: 'MAC', tone: 'violet', size: 13, lines: ['A1 → B2'] },
    { id: 'box-fcs', kind: 'box', step: 3, at: 0.8, x: 700, y: 140, w: 100, title: 'FCS', tone: 'violet', size: 13, lines: ['✓ error'] },
    { id: 'br-frame', kind: 'brace', step: 3, at: 1.4, x1: 60, x2: 800, y: 348, tone: 'violet', label: 'Trama' },

    { id: 'lay-1', kind: 'text', step: 4, to: 4, at: 0.1, x: 450, y: 80, size: 30, weight: 800, tone: 'amber', text: '1 · Física' },
    { id: 'txt-bits', kind: 'text', step: 4, at: 0.5, x: 450, y: 428, size: 22, weight: 700, mono: true, tone: 'amber', text: '01001000 01101111 01101100 01100001 …' },
    { id: 'pkt-bits', kind: 'packet', step: 4, at: 1.2, points: [[60, 472], [840, 472]], tone: 'amber', dur: 3, label: 'bits' },
  ] as StepElement[],
  sources: 'ISO/IEC 7498-1 (modelo OSI) · IETF RFC 1122 (capas TCP/IP) · Cisco Networking Academy, Introducción a las redes.',
};

/* ------------------- Tema 7 · El switch aprende las MAC ------------------- */

export const w15MacSwitchSteps = {
  id: 'w15-t-7b',
  type: 'steps',
  kicker: 'Tema 7 · Direccionamiento físico MAC',
  icon: 'mdi:table-network',
  title: '¿Cómo sabe el switch',
  titleAccent: 'a qué puerto enviar?',
  steps: [
    { title: 'Una LAN con un switch', text: 'Tres PCs conectadas a un <b>Switch 2960</b>, cada una a un puerto (Fa0/1, Fa0/2, Fa0/3). Cada tarjeta de red tiene su <b>MAC</b>. Al prenderse, la <b>tabla MAC</b> del switch está vacía.' },
    { title: 'PC-A envía a PC-B', text: 'Llega una trama por Fa0/1. El switch lee la <b>MAC de origen</b> y anota: “A1 está en Fa0/1”. Así aprende, solo, sin que nadie lo configure.' },
    { title: 'No sabe dónde está B', text: 'B todavía no está en la tabla. El switch envía una copia por todos los demás puertos: eso se llama <b>inundar</b> (flooding). B la recibe; C ve que no es para él y la descarta.' },
    { title: 'PC-B responde', text: 'Llega la respuesta por Fa0/2 y el switch anota “B2 está en Fa0/2”. Como ya conoce a A, la manda <b>solo por Fa0/1</b>.' },
    { title: 'Desde ahora, directo', text: 'Con la tabla llena, cada trama va <b>solo al puerto correcto</b>. Por eso el switch es más rápido y seguro que el antiguo hub. En Packet Tracer lo ves con <code>show mac address-table</code>.' },
  ] as StepInfo[],
  elements: [
    { id: 'sw', kind: 'device', step: 0, at: 0.1, x: 450, y: 110, r: 34, icon: 'mdi:switch', label: 'Switch 2960', sub: 'SW1', side: 'right', tone: 'primary' },
    { id: 'pc-a', kind: 'device', step: 0, at: 0.5, x: 150, y: 380, r: 28, icon: 'mdi:desktop-classic', label: 'PC-A', sub: 'MAC …A1', tone: 'violet' },
    { id: 'pc-b', kind: 'device', step: 0, at: 0.7, x: 450, y: 380, r: 28, icon: 'mdi:desktop-classic', label: 'PC-B', sub: 'MAC …B2', tone: 'green' },
    { id: 'pc-c', kind: 'device', step: 0, at: 0.9, x: 750, y: 380, r: 28, icon: 'mdi:desktop-classic', label: 'PC-C', sub: 'MAC …C3', tone: 'cyan' },
    { id: 'ln-a', kind: 'line', step: 0, at: 1.2, points: [[420, 135], [170, 355]], tone: 'violet' },
    { id: 'ln-b', kind: 'line', step: 0, at: 1.3, points: [[450, 146], [450, 350]], tone: 'green' },
    { id: 'ln-c', kind: 'line', step: 0, at: 1.4, points: [[480, 135], [730, 355]], tone: 'cyan' },
    { id: 'p1', kind: 'chip', step: 0, at: 1.8, x: 295, y: 245, size: 13, tone: 'violet', text: 'Fa0/1' },
    { id: 'p2', kind: 'chip', step: 0, at: 1.9, x: 450, y: 250, size: 13, tone: 'green', text: 'Fa0/2' },
    { id: 'p3', kind: 'chip', step: 0, at: 2.0, x: 605, y: 245, size: 13, tone: 'cyan', text: 'Fa0/3' },
    { id: 'tbl-0', kind: 'box', step: 0, to: 0, at: 2.4, x: 640, y: 20, w: 240, title: 'Tabla MAC', icon: 'mdi:table-network', size: 14, lines: [{ text: '(vacía)', tone: 'muted' }] },

    { id: 'pk-ab', kind: 'packet', step: 1, to: 1, at: 0.2, points: [[150, 380], [450, 110]], tone: 'violet', dur: 2.2, label: 'para B' },
    { id: 'tbl-1', kind: 'table', step: 1, to: 2, at: 1.2, x: 640, y: 20, rowH: 34, cols: [{ label: 'Puerto', w: 90 }, { label: 'MAC', w: 150 }], rows: [['Fa0/1', '…A1']], highlight: 0 },
    { id: 'tag-learn', kind: 'sticker', step: 1, to: 1, at: 1.9, x: 740, y: 150, text: 'Aprende la MAC de origen', rotate: -4, size: 14, tone: 'violet' },

    { id: 'pk-fb', kind: 'packet', step: 2, to: 2, at: 0.3, points: [[450, 110], [450, 380]], tone: 'amber', dur: 2, label: 'copia' },
    { id: 'pk-fc', kind: 'packet', step: 2, to: 2, at: 0.3, points: [[450, 110], [750, 380]], tone: 'amber', dur: 2, label: 'copia' },
    { id: 'tag-flood', kind: 'sticker', step: 2, to: 2, at: 0.9, x: 300, y: 45, text: 'Inunda: no sabe dónde está B', rotate: -5, size: 15, tone: 'amber' },
    { id: 'ok-b', kind: 'chip', step: 2, to: 2, at: 2.0, x: 450, y: 475, size: 13, tone: 'green', text: 'PC-B: ¡es para mí! ✓' },
    { id: 'no-c', kind: 'chip', step: 2, to: 2, at: 2.4, x: 750, y: 475, size: 13, tone: 'rose', text: 'PC-C: no es para mí ✘' },

    { id: 'pk-ba', kind: 'packet', step: 3, to: 3, at: 0.2, points: [[450, 380], [450, 110], [150, 380]], tone: 'green', dur: 3, label: 'respuesta' },
    { id: 'tbl-2', kind: 'table', step: 3, at: 1.2, x: 640, y: 20, rowH: 34, cols: [{ label: 'Puerto', w: 90 }, { label: 'MAC', w: 150 }], rows: [['Fa0/1', '…A1'], ['Fa0/2', '…B2']], highlight: 1 },
    { id: 'tag-direct', kind: 'sticker', step: 3, to: 3, at: 2.0, x: 300, y: 45, text: 'Ya conoce a A: va directo', rotate: -5, size: 15, tone: 'green' },

    {
      id: 'cli', kind: 'box', step: 4, at: 0.2, x: 10, y: 10, w: 380, title: 'SW1 · CLI', icon: 'mdi:console', tone: 'amber', size: 13,
      lines: [{ text: 'SW1# show mac address-table', bold: true }, 'Vlan  Mac Address       Ports', '1     000a.aaaa.00a1    Fa0/1', '1     000b.bbbb.00b2    Fa0/2'],
    },
    { id: 'pk-ab2', kind: 'packet', step: 4, at: 1.0, points: [[150, 380], [450, 110], [450, 380]], tone: 'violet', dur: 3, label: 'directo' },
    { id: 'tag-solo', kind: 'sticker', step: 4, at: 1.8, x: 740, y: 160, text: 'Aprendió solo ✓', rotate: -4, size: 15, tone: 'green' },
  ] as StepElement[],
  sources: 'IEEE 802.1D (aprendizaje de direcciones en puentes y switches) · IEEE 802.3 (Ethernet) · Cisco IOS: show mac address-table.',
};

/* ------------------- Temas 9 y 10 · Intranet y cliente-servidor ------------------- */

export const w15IntranetSteps = {
  id: 'w15-t-9',
  type: 'steps',
  kicker: 'Temas 9 y 10 · Intranet y cliente-servidor',
  icon: 'mdi:server',
  title: '¿Qué necesita una Intranet',
  titleAccent: 'y cómo responde el servidor?',
  steps: [
    { title: 'Equipos de red', text: 'Una <b>Intranet</b> es la red privada de una empresa: usa la misma tecnología que Internet, pero solo para su gente. Primero necesita equipos: <b>router</b>, <b>switch</b>, <b>access point</b> y los equipos de los usuarios.' },
    { title: 'Cableado y Wi-Fi', text: 'Los equipos fijos van con cable <b>UTP</b> al switch. Las laptops y celulares entran por el <b>access point</b> (Wi-Fi).' },
    { title: 'Servidor, IPs y seguridad', text: 'Falta el <b>servidor</b>, que guarda la página interna, los archivos y la impresión. Cada equipo necesita su <b>IP</b> dentro de la misma red. Y <b>seguridad</b>: usuarios, contraseñas y permisos.' },
    { title: 'El cliente pide', text: 'El <b>cliente</b> (el navegador de PC-1) siempre empieza la conversación: envía una solicitud <b>HTTP GET</b> al servidor.' },
    { title: 'El servidor responde', text: 'El <b>servidor</b> busca lo pedido y responde <b>200 OK</b> con la página. Un servidor atiende a muchos clientes a la vez. Todo esto pasa dentro de la empresa, <b>sin salir a Internet</b>.' },
  ] as StepInfo[],
  elements: [
    { id: 'rt', kind: 'device', step: 0, at: 0.1, x: 450, y: 62, r: 28, icon: 'mdi:router', label: 'Router', sub: 'gateway .1', side: 'right', tone: 'amber' },
    { id: 'sw', kind: 'device', step: 0, at: 0.4, x: 450, y: 200, r: 30, icon: 'mdi:switch', label: 'Switch', side: 'left', tone: 'primary' },
    { id: 'pc1', kind: 'device', step: 0, at: 0.7, x: 150, y: 400, r: 26, icon: 'mdi:desktop-classic', label: 'PC-1', sub: '.21', tone: 'primary' },
    { id: 'pc2', kind: 'device', step: 0, at: 0.8, x: 330, y: 400, r: 26, icon: 'mdi:desktop-classic', label: 'PC-2', sub: '.22', tone: 'primary' },
    { id: 'ap', kind: 'device', step: 0, at: 0.9, x: 560, y: 400, r: 26, icon: 'mdi:access-point', label: 'Access Point', tone: 'cyan' },
    { id: 'lap', kind: 'device', step: 0, at: 1.0, x: 760, y: 400, r: 26, icon: 'mdi:laptop', label: 'Laptop', sub: '.23', tone: 'cyan' },
    { id: 'req-1', kind: 'chip', step: 0, at: 1.5, x: 180, y: 40, size: 14, tone: 'amber', text: '✓ Router, switch y AP' },

    { id: 'l-rs', kind: 'line', step: 1, at: 0.2, points: [[450, 90], [450, 170]], tone: 'text' },
    { id: 'l-s1', kind: 'line', step: 1, at: 0.4, points: [[428, 220], [168, 378]], tone: 'text' },
    { id: 'l-s2', kind: 'line', step: 1, at: 0.5, points: [[440, 228], [342, 376]], tone: 'text' },
    { id: 'l-sa', kind: 'line', step: 1, at: 0.6, points: [[468, 226], [548, 376]], tone: 'text' },
    { id: 'l-wifi', kind: 'line', step: 1, at: 0.9, points: [[588, 400], [732, 400]], tone: 'cyan', dashed: true },
    { id: 'req-2', kind: 'chip', step: 1, at: 1.4, x: 180, y: 85, size: 14, tone: 'primary', text: '✓ Cable UTP y Wi-Fi' },

    { id: 'srv', kind: 'device', step: 2, at: 0.2, x: 760, y: 200, r: 32, icon: 'mdi:server', label: 'Servidor', sub: '192.168.1.10', tone: 'green' },
    { id: 'l-ss', kind: 'line', step: 2, at: 0.6, points: [[482, 200], [726, 200]], tone: 'text' },
    { id: 'req-3', kind: 'chip', step: 2, at: 1.1, x: 180, y: 130, size: 14, tone: 'green', text: '✓ Servidor e IPs 192.168.1.x' },
    { id: 'req-4', kind: 'chip', step: 2, at: 1.7, x: 180, y: 175, size: 14, tone: 'violet', text: '✓ Usuarios y contraseñas' },

    { id: 'pk-get', kind: 'packet', step: 3, to: 3, at: 0.3, points: [[150, 400], [450, 200], [760, 200]], tone: 'primary', dur: 3, label: 'GET /intranet' },
    { id: 'tag-cli', kind: 'sticker', step: 3, at: 1.0, x: 140, y: 318, text: 'Cliente: pide', rotate: -6, size: 15, tone: 'primary' },

    { id: 'pk-ok', kind: 'packet', step: 4, at: 0.3, points: [[760, 200], [450, 200], [150, 400]], tone: 'green', dur: 3, label: '200 OK' },
    { id: 'tag-srv', kind: 'sticker', step: 4, at: 1.0, x: 760, y: 122, text: 'Servidor: responde', rotate: 5, size: 15, tone: 'green' },
    { id: 'chip-noint', kind: 'chip', step: 4, at: 2.0, x: 720, y: 30, size: 13, tone: 'violet', text: 'Funciona aunque no haya Internet' },
  ] as StepElement[],
  sources: 'IETF RFC 9110 (HTTP: solicitud y respuesta) · Cisco Networking Academy, Introducción a las redes (cliente-servidor).',
};

/* ------------------- Taller · Tu primera red en Packet Tracer ------------------- */

const PT_PC = 330;

export const w15PtGuideSteps = {
  id: 'w15-w-5',
  type: 'steps',
  kicker: 'Ejemplo guiado · Cisco Packet Tracer',
  icon: 'mdi:lan',
  title: 'Tu primera red',
  titleAccent: 'en Packet Tracer',
  steps: [
    { title: 'Arrastra los objetos', text: 'En el panel de abajo: <b>Network Devices → Switches → 2960</b>. Luego <b>End Devices → PC</b>, tres veces. Arrástralos al área de trabajo.' },
    { title: 'Conecta con cable directo', text: 'En <b>Connections</b> elige <b>Copper Straight-Through</b> (línea negra). Clic en la PC → FastEthernet0; clic en el switch → un puerto libre. Las luces pasan de <b>ámbar a verde</b>: el enlace está listo.' },
    { title: 'Pon las IPs', text: 'Clic en cada PC → <b>Desktop → IP Configuration</b>. Escribe la IP y la máscara <b>255.255.255.0</b>. Todas empiezan con <b>192.168.1</b>: están en la misma red.' },
    { title: 'Prueba con ping', text: 'En PC0 → <b>Desktop → Command Prompt</b> escribe <code>ping 192.168.1.11</code>. Si sale <b>Reply from…</b> y 0% de pérdida, la red funciona. ✔' },
    { title: 'Mira viajar el paquete', text: 'Abajo a la derecha cambia a modo <b>Simulation</b> y repite el ping. Con <b>Play</b> verás el sobre viajar y en la <b>Event List</b> cada salto. Clic en el sobre → pestaña <b>OSI Model</b>.' },
  ] as StepInfo[],
  elements: [
    { id: 'where', kind: 'box', step: 0, to: 0, at: 0.1, x: 10, y: 10, w: 340, title: 'Panel de dispositivos', icon: 'mdi:view-grid-outline', size: 13, lines: ['Network Devices → Switches → 2960', 'End Devices → PC  (3 veces)'] },
    { id: 'sw', kind: 'device', step: 0, at: 0.6, x: 450, y: 130, r: 32, icon: 'mdi:switch', label: 'Switch 2960', sub: 'SW1', side: 'right', tone: 'primary' },
    { id: 'pc0', kind: 'device', step: 0, at: 1.0, x: 180, y: PT_PC, r: 26, icon: 'mdi:desktop-classic', label: 'PC0', tone: 'cyan' },
    { id: 'pc1', kind: 'device', step: 0, at: 1.2, x: 450, y: PT_PC, r: 26, icon: 'mdi:desktop-classic', label: 'PC1', tone: 'cyan' },
    { id: 'pc2', kind: 'device', step: 0, at: 1.4, x: 720, y: PT_PC, r: 26, icon: 'mdi:desktop-classic', label: 'PC2', tone: 'cyan' },

    { id: 'c0', kind: 'line', step: 1, at: 0.2, points: [[426, 150], [198, 310]], tone: 'text', width: 3 },
    { id: 'c1', kind: 'line', step: 1, at: 0.5, points: [[450, 162], [450, 304]], tone: 'text', width: 3 },
    { id: 'c2', kind: 'line', step: 1, at: 0.8, points: [[474, 150], [702, 310]], tone: 'text', width: 3 },
    { id: 'f1', kind: 'chip', step: 1, at: 1.2, x: 312, y: 230, size: 13, text: 'Fa0/1' },
    { id: 'f2', kind: 'chip', step: 1, at: 1.3, x: 450, y: 233, size: 13, text: 'Fa0/2' },
    { id: 'f3', kind: 'chip', step: 1, at: 1.4, x: 588, y: 230, size: 13, text: 'Fa0/3' },
    { id: 'tag-cable', kind: 'sticker', step: 1, to: 1, at: 1.8, x: 770, y: 170, text: 'Cable directo', rotate: 6, size: 15, tone: 'rose' },
    { id: 'chip-led', kind: 'chip', step: 1, to: 1, at: 2.4, x: 450, y: 465, tone: 'amber', size: 15, text: [{ text: 'Luces: ' }, { text: 'ámbar', tone: 'amber' }, { text: ' → ' }, { text: 'verde', tone: 'green' }, { text: ' = enlace listo ✓' }] },

    { id: 'ip0', kind: 'text', step: 2, at: 0.3, x: 180, y: 400, size: 15, mono: true, tone: 'primary', text: '192.168.1.10' },
    { id: 'ip1', kind: 'text', step: 2, at: 0.6, x: 450, y: 400, size: 15, mono: true, tone: 'primary', text: '192.168.1.11' },
    { id: 'ip2', kind: 'text', step: 2, at: 0.9, x: 720, y: 400, size: 15, mono: true, tone: 'primary', text: '192.168.1.12' },
    { id: 'chip-ipcfg', kind: 'chip', step: 2, to: 2, at: 1.5, x: 450, y: 465, size: 14, text: 'Desktop → IP Configuration · Máscara 255.255.255.0' },

    {
      id: 'cli', kind: 'box', step: 3, to: 3, at: 0.2, x: 10, y: 10, w: 360, title: 'PC0 · Command Prompt', icon: 'mdi:console', tone: 'amber', size: 13,
      lines: ['C:\\> ping 192.168.1.11', 'Reply from 192.168.1.11: bytes=32', { text: 'Received = 4, Lost = 0 (0% loss)', tone: 'green', bold: true }],
    },
    { id: 'pk-ping', kind: 'packet', step: 3, to: 3, at: 0.8, points: [[180, PT_PC], [450, 130], [450, PT_PC], [450, 130], [180, PT_PC]], tone: 'amber', dur: 4, label: 'ping' },
    { id: 'tag-reply', kind: 'sticker', step: 3, to: 3, at: 2.2, x: 585, y: 300, text: 'Reply ✓', rotate: -6, tone: 'green' },

    { id: 'tag-sim', kind: 'sticker', step: 4, at: 0.1, x: 790, y: 60, text: 'Simulation ▶', rotate: 6, size: 15, tone: 'violet' },
    {
      id: 'events', kind: 'box', step: 4, at: 0.4, x: 10, y: 10, w: 360, title: 'Event List', icon: 'mdi:format-list-bulleted', tone: 'violet', size: 13,
      lines: ['PC0 → SW1     ICMP', 'SW1 → PC1     ICMP', 'PC1 → SW1     ICMP', 'SW1 → PC0     ICMP'],
    },
    { id: 'pk-sim', kind: 'packet', step: 4, at: 1.0, points: [[180, PT_PC], [450, 130], [450, PT_PC], [450, 130], [180, PT_PC]], tone: 'violet', dur: 7, label: '✉ ICMP' },
    { id: 'chip-osi', kind: 'chip', step: 4, at: 2.0, x: 450, y: 465, tone: 'violet', size: 14, text: 'Clic en el sobre → pestaña OSI Model' },
  ] as StepElement[],
  sources: 'Cisco Packet Tracer 8.2 · Switch 2960-24TT, PC-PT y cable Copper Straight-Through.',
};

/* =========================================================================
   Semana 16 · diapositivas nuevas
   ========================================================================= */

/* ------------------- Tema 9 · Operaciones binarias: IP AND máscara ------------------- */

const ROW_IP = 90;
const ROW_MASK = 160;
const ROW_NET = 250;

export const w16BinaryAndSteps = {
  id: 'w16-t-4b',
  type: 'steps',
  kicker: 'Tema 9 · Operaciones binarias',
  icon: 'mdi:calculator-variant',
  title: 'IP AND máscara',
  titleAccent: '= dirección de red',
  steps: [
    { title: 'Cada bit tiene un valor', text: 'En un octeto, los 8 bits valen <b>128, 64, 32, 16, 8, 4, 2 y 1</b>. Para pasar a decimal, suma solo los bits que están en <b>1</b>: 11000000 = 128 + 64 = <b>192</b>.' },
    { title: 'La IP en binario', text: 'Queremos saber a qué red pertenece <b>192.168.10.140/26</b>. Los tres primeros octetos ya son de red (la máscara ahí es 255), así que solo miramos el último: <b>140 = 128 + 8 + 4</b>.' },
    { title: 'La máscara en binario', text: 'Una máscara /26 termina en <b>.192</b>: en el último octeto tiene 2 bits en 1 (red) y 6 en 0 (host).' },
    { title: 'AND bit a bit', text: 'Se compara columna por columna: <b>1 AND 1 = 1</b>; si hay un 0, el resultado es 0. Queda <b>10000000 = 128</b>.' },
    { title: 'La red y su rango', text: 'La IP 192.168.10.140 está en la red <b>192.168.10.128/26</b>. Sus equipos van de .129 a .190 y el broadcast es .191. Así decide la PC si un destino está en su red o si debe enviarlo al gateway.' },
  ] as StepInfo[],
  elements: [
    ...[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => ({
      id: `pv-${v}`, kind: 'text' as const, step: 0, to: 0, at: 0.1 + i * 0.08, x: 240 + i * 60, y: 175, size: 18, weight: 800, mono: true, tone: (i < 2 ? 'amber' : 'muted') as 'amber' | 'muted', text: String(v),
    })),
    { id: 'bits-192', kind: 'bits', step: 0, to: 0, at: 0.9, x: 210, y: 190, bits: '11000000', net: 2, cell: 60, cellH: 56, netTone: 'amber', hostTone: 'muted' },
    { id: 'txt-192', kind: 'text', step: 0, to: 0, at: 1.8, x: 450, y: 320, size: 34, weight: 800, mono: true, text: [{ text: '128 + 64 = ' }, { text: '192', tone: 'amber' }] },
    { id: 'chip-rule0', kind: 'chip', step: 0, to: 0, at: 2.5, x: 450, y: 395, text: 'Bit en 1 = suma su valor · bit en 0 = no suma' },

    { id: 'q', kind: 'text', step: 1, at: 0.1, x: 450, y: 45, size: 22, text: [{ text: '¿A qué red pertenece ' }, { text: '192.168.10.140/26', tone: 'primary' }, { text: '?' }] },
    { id: 'lb-ip', kind: 'text', step: 1, at: 0.5, x: 285, y: ROW_IP + 32, size: 16, anchor: 'end', text: 'IP .140' },
    { id: 'b-ip', kind: 'bits', step: 1, at: 0.6, x: 300, y: ROW_IP, bits: '10001100', net: 2, cell: 50, cellH: 48, netTone: 'primary', hostTone: 'green' },
    { id: 'v-ip', kind: 'text', step: 1, at: 1.4, x: 720, y: ROW_IP + 32, size: 20, anchor: 'start', mono: true, text: '= 140' },
    { id: 'tag-last', kind: 'sticker', step: 1, to: 1, at: 2.0, x: 450, y: 400, text: 'Solo el último octeto', rotate: -4, size: 15, tone: 'rose' },

    { id: 'lb-mask', kind: 'text', step: 2, at: 0.2, x: 285, y: ROW_MASK + 32, size: 16, anchor: 'end', text: 'Máscara .192' },
    { id: 'b-mask', kind: 'bits', step: 2, at: 0.3, x: 300, y: ROW_MASK, bits: '11000000', net: 2, cell: 50, cellH: 48, netTone: 'amber', hostTone: 'muted' },
    { id: 'v-mask', kind: 'text', step: 2, at: 1.1, x: 720, y: ROW_MASK + 32, size: 20, anchor: 'start', mono: true, text: '= 192' },

    { id: 'ln-and', kind: 'line', step: 3, at: 0.1, points: [[300, 228], [700, 228]], tone: 'text', width: 2 },
    { id: 'lb-and', kind: 'text', step: 3, at: 0.2, x: 285, y: 234, size: 15, anchor: 'end', tone: 'amber', text: 'AND' },
    { id: 'lb-net', kind: 'text', step: 3, at: 0.4, x: 285, y: ROW_NET + 32, size: 16, anchor: 'end', text: 'Red' },
    { id: 'b-net', kind: 'bits', step: 3, at: 0.5, x: 300, y: ROW_NET, bits: '10000000', net: 2, cell: 50, cellH: 48, netTone: 'primary', hostTone: 'muted' },
    { id: 'v-net', kind: 'text', step: 3, at: 1.3, x: 720, y: ROW_NET + 32, size: 20, anchor: 'start', mono: true, tone: 'primary', text: '= 128' },
    { id: 'chip-and', kind: 'chip', step: 3, to: 3, at: 1.9, x: 450, y: 370, tone: 'amber', text: '1 AND 1 = 1 · si hay un 0 → 0' },

    { id: 'txt-net', kind: 'text', step: 4, at: 0.2, x: 450, y: 375, size: 32, weight: 800, mono: true, text: [{ text: '192.168.10.' }, { text: '128', tone: 'primary' }, { text: '/26', tone: 'amber' }] },
    { id: 'chip-range', kind: 'chip', step: 4, at: 0.9, x: 450, y: 432, tone: 'green', text: 'Equipos: .129 – .190 · Broadcast: .191' },
    { id: 'tag-pc', kind: 'sticker', step: 4, at: 1.6, x: 800, y: 330, text: 'Así lo calcula la PC', rotate: -6, size: 15, tone: 'violet' },
  ] as StepElement[],
  sources: 'IETF RFC 950 (subredes y máscara) · RFC 4632 (CIDR).',
};

/* ------------------- Tema 3 · VLSM ------------------- */

const BAR_Y = 120;

export const w16VlsmSteps = {
  id: 'w16-t-5b',
  type: 'steps',
  kicker: 'Tema 3 · Subnetting básico y VLSM',
  icon: 'mdi:chart-tree',
  title: 'VLSM: subredes',
  titleAccent: 'a la medida',
  steps: [
    { title: 'Ordena las áreas', text: 'Tenemos <b>192.168.1.0/24</b> (256 direcciones) para 4 áreas de distinto tamaño. Regla de oro: <b>asigna primero la más grande</b>; así ningún bloque queda partido.' },
    { title: 'Administración: 50 equipos', text: 'Busco el bloque más chico que alcance: 2⁶ − 2 = 62 ≥ 50 → <b>/26</b> (64 direcciones). Va de .0 a .63.' },
    { title: 'Ventas: 25 equipos', text: '2⁵ − 2 = 30 ≥ 25 → <b>/27</b> (32 direcciones). Empieza justo donde terminó la anterior: de .64 a .95.' },
    { title: 'Soporte: 10 equipos', text: '2⁴ − 2 = 14 ≥ 10 → <b>/28</b> (16 direcciones): de .96 a .111.' },
    { title: 'Servidores y lo que sobra', text: '2² − 2 = 2 → <b>/30</b> (4 direcciones): de .112 a .115. Usamos solo <b>116 de 256</b> direcciones y el resto queda libre para crecer. Con 4 bloques iguales de /26 habríamos gastado las 256.' },
  ] as StepInfo[],
  elements: [
    { id: 'txt-base', kind: 'text', step: 0, at: 0.1, x: 450, y: 100, size: 18, mono: true, text: [{ text: '192.168.1.0/24', tone: 'primary' }, { text: '  ·  256 direcciones', tone: 'muted' }] },
    { id: 'bar', kind: 'box', step: 0, at: 0.4, x: 50, y: BAR_Y, w: 800, tone: 'muted' },
    { id: 'tag-gold', kind: 'sticker', step: 0, at: 1.0, x: 770, y: 50, text: 'Primero la más grande', rotate: 5, size: 15, tone: 'rose' },
    { id: 'chip-order', kind: 'chip', step: 0, to: 0, at: 1.6, x: 450, y: 420, tone: 'amber', text: 'Admin 50 · Ventas 25 · Soporte 10 · Servidores 2' },

    { id: 'seg-adm', kind: 'line', step: 1, at: 0.2, points: [[62, BAR_Y + 15], [238, BAR_Y + 15]], width: 20, tone: 'primary' },
    { id: 'lb-adm', kind: 'text', step: 1, at: 0.6, x: 150, y: 182, size: 16, tone: 'primary', text: 'Admin · /26' },
    { id: 'rg-adm', kind: 'text', step: 1, at: 0.8, x: 150, y: 204, size: 14, mono: true, tone: 'muted', text: '.0 – .63' },
    { id: 'chip-adm', kind: 'chip', step: 1, to: 1, at: 1.3, x: 450, y: 420, tone: 'primary', text: '50 equipos → 2⁶ − 2 = 62 → /26' },

    { id: 'seg-ven', kind: 'line', step: 2, at: 0.2, points: [[262, BAR_Y + 15], [338, BAR_Y + 15]], width: 20, tone: 'violet' },
    { id: 'lb-ven', kind: 'text', step: 2, at: 0.6, x: 300, y: 182, size: 16, tone: 'violet', text: 'Ventas · /27' },
    { id: 'rg-ven', kind: 'text', step: 2, at: 0.8, x: 300, y: 204, size: 14, mono: true, tone: 'muted', text: '.64 – .95' },
    { id: 'chip-ven', kind: 'chip', step: 2, to: 2, at: 1.3, x: 450, y: 420, tone: 'violet', text: '25 equipos → 2⁵ − 2 = 30 → /27' },

    { id: 'seg-sop', kind: 'line', step: 3, at: 0.2, points: [[362, BAR_Y + 15], [388, BAR_Y + 15]], width: 20, tone: 'green' },
    { id: 'ln-sop', kind: 'line', step: 3, at: 0.5, points: [[375, 152], [375, 230]], tone: 'green' },
    { id: 'lb-sop', kind: 'text', step: 3, at: 0.8, x: 375, y: 252, size: 16, tone: 'green', text: 'Soporte · /28' },
    { id: 'rg-sop', kind: 'text', step: 3, at: 1.0, x: 375, y: 274, size: 14, mono: true, tone: 'muted', text: '.96 – .111' },
    { id: 'chip-sop', kind: 'chip', step: 3, to: 3, at: 1.5, x: 450, y: 420, tone: 'green', text: '10 equipos → 2⁴ − 2 = 14 → /28' },

    { id: 'seg-srv', kind: 'line', step: 4, at: 0.2, points: [[404, BAR_Y + 15], [409, BAR_Y + 15]], width: 12, tone: 'amber' },
    { id: 'ln-srv', kind: 'line', step: 4, at: 0.5, points: [[406, 152], [480, 300]], tone: 'amber' },
    { id: 'lb-srv', kind: 'text', step: 4, at: 0.8, x: 480, y: 322, size: 16, tone: 'amber', text: 'Servidores · /30' },
    { id: 'rg-srv', kind: 'text', step: 4, at: 1.0, x: 480, y: 344, size: 14, mono: true, tone: 'muted', text: '.112 – .115' },
    { id: 'lb-free', kind: 'text', step: 4, at: 1.4, x: 640, y: 192, size: 16, tone: 'muted', text: 'Libre para crecer: .116 – .255' },
    { id: 'chip-srv', kind: 'chip', step: 4, at: 1.9, x: 450, y: 420, tone: 'amber', text: '2 equipos → 2² − 2 = 2 → /30' },
    { id: 'tag-116', kind: 'sticker', step: 4, at: 2.5, x: 740, y: 300, text: 'Usamos 116 de 256 ✓', rotate: -5, size: 15, tone: 'green' },
  ] as StepElement[],
  sources: 'IETF RFC 1878 (máscaras de longitud variable) · RFC 4632 (CIDR) · Cisco Networking Academy, Introducción a las redes (VLSM).',
};

/* ------------------- Tema 4 · DHCP (DORA) ------------------- */

const LIFE_TOP = 168;

export const w16DhcpSteps = {
  id: 'w16-t-6',
  type: 'steps',
  kicker: 'Tema 4 · Protocolos DHCP, HTTP e ICMP',
  icon: 'mdi:server-network',
  title: 'DHCP: ¿cómo recibe',
  titleAccent: 'la PC su IP sola?',
  steps: [
    { title: 'Una PC sin IP', text: 'Una PC recién conectada no tiene IP y no puede hablar con nadie. Si está en modo <b>DHCP</b>, pide sus datos a un servidor DHCP (en casa, el router).' },
    { title: '1 · Discover', text: 'La PC grita a toda la red: “¿hay algún servidor DHCP?”. Como no sabe a quién preguntar, lo envía a <b>todos</b> (broadcast).' },
    { title: '2 · Offer', text: 'El servidor responde con una <b>oferta</b>: una IP libre de su lista, por ejemplo 192.168.1.50.' },
    { title: '3 · Request', text: 'La PC acepta: “quiero esa IP”. Si había varios servidores, así todos saben cuál eligió.' },
    { title: '4 · Ack', text: 'El servidor confirma y le presta la IP por un tiempo, junto con la <b>máscara, el gateway y el DNS</b>. Recuerda: <b>D-O-R-A</b>. Si nadie responde, Windows se pone una IP <b>169.254.x.x</b>.' },
  ] as StepInfo[],
  elements: [
    { id: 'pc', kind: 'device', step: 0, at: 0.1, x: 150, y: 80, r: 34, icon: 'mdi:desktop-classic', label: 'PC nueva', sub: 'IP: 0.0.0.0', tone: 'primary' },
    { id: 'srv', kind: 'device', step: 0, at: 0.4, x: 750, y: 80, r: 34, icon: 'mdi:server-network', label: 'Servidor DHCP', sub: 'router o Server-PT', tone: 'green' },
    { id: 'life-pc', kind: 'line', step: 0, at: 0.8, points: [[150, LIFE_TOP], [150, 420]], tone: 'muted', dashed: true },
    { id: 'life-srv', kind: 'line', step: 0, at: 0.9, points: [[750, LIFE_TOP], [750, 420]], tone: 'muted', dashed: true },
    { id: 'tag-noip', kind: 'sticker', step: 0, to: 0, at: 1.4, x: 450, y: 90, text: '¿Y mi IP?', rotate: -6, tone: 'rose' },

    { id: 'ln-d', kind: 'line', step: 1, at: 0.1, points: [[160, 200], [740, 200]], tone: 'primary', arrow: true },
    { id: 'tx-d', kind: 'text', step: 1, at: 0.4, x: 450, y: 188, size: 16, text: [{ text: '1 · Discover', tone: 'primary' }, { text: '   ¿Hay algún servidor DHCP?' }] },
    { id: 'pk-d', kind: 'packet', step: 1, to: 1, at: 0.6, points: [[150, 200], [750, 200]], tone: 'primary', dur: 2 },
    { id: 'tag-bc', kind: 'sticker', step: 1, to: 1, at: 1.4, x: 450, y: 120, text: 'Broadcast: a todos', rotate: -4, size: 15, tone: 'amber' },

    { id: 'ln-o', kind: 'line', step: 2, at: 0.1, points: [[740, 265], [160, 265]], tone: 'green', arrow: true },
    { id: 'tx-o', kind: 'text', step: 2, at: 0.4, x: 450, y: 253, size: 16, text: [{ text: '2 · Offer', tone: 'green' }, { text: '   Te ofrezco 192.168.1.50' }] },
    { id: 'pk-o', kind: 'packet', step: 2, to: 2, at: 0.6, points: [[750, 265], [150, 265]], tone: 'green', dur: 2 },

    { id: 'ln-r', kind: 'line', step: 3, at: 0.1, points: [[160, 330], [740, 330]], tone: 'primary', arrow: true },
    { id: 'tx-r', kind: 'text', step: 3, at: 0.4, x: 450, y: 318, size: 16, text: [{ text: '3 · Request', tone: 'primary' }, { text: '   Quiero esa IP' }] },
    { id: 'pk-r', kind: 'packet', step: 3, to: 3, at: 0.6, points: [[150, 330], [750, 330]], tone: 'primary', dur: 2 },

    { id: 'ln-a', kind: 'line', step: 4, at: 0.1, points: [[740, 395], [160, 395]], tone: 'green', arrow: true },
    { id: 'tx-a', kind: 'text', step: 4, at: 0.4, x: 450, y: 383, size: 16, text: [{ text: '4 · Ack', tone: 'green' }, { text: '   Listo, es tuya por 24 h' }] },
    { id: 'pk-a', kind: 'packet', step: 4, to: 4, at: 0.6, points: [[750, 395], [150, 395]], tone: 'green', dur: 2 },
    { id: 'chip-cfg', kind: 'chip', step: 4, at: 1.6, x: 450, y: 455, size: 14, tone: 'green', text: 'IP 192.168.1.50 · Máscara 255.255.255.0 · Gateway .1 · DNS 8.8.8.8' },
    { id: 'tag-dora', kind: 'sticker', step: 4, at: 2.2, x: 450, y: 40, text: 'D · O · R · A', rotate: -4, tone: 'amber' },
  ] as StepElement[],
  sources: 'IETF RFC 2131 (DHCP) · Microsoft Learn: direcciones APIPA 169.254.0.0/16.',
};

/* ------------------- Tema 4 · DNS, HTTP e ICMP ------------------- */

export const w16DnsHttpSteps = {
  id: 'w16-t-7',
  type: 'steps',
  kicker: 'Tema 4 · Protocolos DNS, HTTP e ICMP',
  icon: 'mdi:web',
  title: '¿Qué pasa al escribir',
  titleAccent: 'senati.edu.pe?',
  steps: [
    { title: 'Escribes un nombre', text: 'Tú recuerdas nombres, pero la red solo entiende <b>direcciones IP</b>. Antes de pedir la página, la PC necesita saber la IP de senati.edu.pe.' },
    { title: 'DNS: la pregunta', text: 'La PC le pregunta al <b>servidor DNS</b> que tiene configurado (por ejemplo 8.8.8.8): “¿cuál es la IP de senati.edu.pe?”. Usa el <b>puerto 53</b>.' },
    { title: 'DNS: la respuesta', text: 'El DNS responde con la IP del sitio. Es como la <b>agenda de contactos</b> del celular: buscas el nombre y te da el número.' },
    { title: 'HTTP: la solicitud', text: 'Con la IP, el navegador le envía al servidor web una solicitud <b>HTTP GET</b>: “dame la página principal”. Con HTTPS (puerto <b>443</b>) todo va cifrado.' },
    { title: 'HTTP: 200 OK', text: 'El servidor responde <b>200 OK</b> con la página y el navegador la muestra. Si algo falla, <code>ping</code> usa <b>ICMP</b> para comprobar si el servidor responde.' },
  ] as StepInfo[],
  elements: [
    { id: 'nav', kind: 'box', step: 0, at: 0.1, x: 10, y: 10, w: 300, title: 'Navegador', icon: 'mdi:web', size: 15, lines: [{ text: 'https://senati.edu.pe', bold: true }] },
    { id: 'pc', kind: 'device', step: 0, at: 0.5, x: 130, y: 250, r: 38, icon: 'mdi:laptop', label: 'Tu PC', sub: '192.168.1.10', tone: 'primary' },
    { id: 'chip-ip', kind: 'chip', step: 0, to: 0, at: 1.2, x: 450, y: 440, tone: 'amber', text: 'La red no entiende nombres: necesita la IP' },

    { id: 'dns', kind: 'device', step: 1, at: 0.1, x: 450, y: 90, r: 32, icon: 'mdi:dns', label: 'DNS 8.8.8.8', side: 'right', tone: 'cyan' },
    { id: 'ln-dns', kind: 'line', step: 1, at: 0.4, points: [[162, 226], [420, 108]], tone: 'cyan', dashed: true },
    { id: 'pk-q', kind: 'packet', step: 1, to: 1, at: 0.9, points: [[130, 250], [450, 90]], tone: 'cyan', dur: 2.5, label: '¿IP de senati.edu.pe?' },
    { id: 'chip-53', kind: 'chip', step: 1, to: 1, at: 1.5, x: 450, y: 440, tone: 'cyan', text: 'DNS · puerto 53' },

    { id: 'pk-a', kind: 'packet', step: 2, to: 2, at: 0.2, points: [[450, 90], [130, 250]], tone: 'cyan', dur: 2.5, label: 'IP del sitio' },
    { id: 'tag-agenda', kind: 'sticker', step: 2, at: 1.2, x: 660, y: 165, text: 'Nombre → IP ✓', rotate: -5, size: 15, tone: 'cyan' },

    { id: 'web', kind: 'device', step: 3, at: 0.1, x: 770, y: 250, r: 38, icon: 'mdi:server', label: 'Servidor web', sub: 'senati.edu.pe', tone: 'green' },
    { id: 'ln-web', kind: 'line', step: 3, at: 0.4, points: [[172, 250], [728, 250]], tone: 'primary' },
    { id: 'pk-get', kind: 'packet', step: 3, to: 3, at: 0.9, points: [[130, 250], [770, 250]], tone: 'primary', dur: 2.5, label: 'GET /' },
    { id: 'chip-443', kind: 'chip', step: 3, to: 3, at: 1.5, x: 450, y: 440, tone: 'primary', text: 'HTTPS · puerto 443 (cifrado)' },

    { id: 'pk-ok', kind: 'packet', step: 4, at: 0.2, points: [[770, 250], [130, 250]], tone: 'green', dur: 2.5, label: '200 OK' },
    { id: 'tag-ok', kind: 'sticker', step: 4, at: 1.2, x: 450, y: 330, text: 'Página cargada ✓', rotate: -5, tone: 'green' },
    { id: 'chip-icmp', kind: 'chip', step: 4, at: 1.8, x: 450, y: 440, tone: 'rose', text: '¿No carga? ping → ICMP: ¿el servidor responde?' },
  ] as StepElement[],
  sources: 'IETF RFC 1034/1035 (DNS) · RFC 9110 (HTTP) · RFC 792 (ICMP).',
};

/* ------------------- Tema 7 · Diagnóstico en 5 pasos ------------------- */

const DEV_Y = 170;

export const w16DiagSteps = {
  id: 'w16-t-9c',
  type: 'steps',
  kicker: 'Tema 7 · Comandos ipconfig y ping',
  icon: 'mdi:stethoscope',
  title: '“No tengo Internet”:',
  titleAccent: 'prueba en este orden',
  steps: [
    { title: 'ipconfig', text: '¿Tu PC tiene una IP válida? Si ves <b>169.254.x.x</b> o nada, no llegó la respuesta del DHCP: revisa el cable o el Wi-Fi.' },
    { title: 'ping 127.0.0.1', text: 'Es tu <b>propio equipo</b> (localhost). Si falla, el problema está en tu tarjeta de red o en TCP/IP, no en la red.' },
    { title: 'ping al gateway', text: '¿Llegas al router? Si falla, el problema está en la <b>LAN</b>: cable, switch, Wi-Fi o una IP mal puesta.' },
    { title: 'ping 8.8.8.8', text: '¿Llegas a Internet usando una IP? Si falla, el problema es del <b>router o del proveedor</b>.' },
    { title: 'ping google.com', text: 'Si 8.8.8.8 responde pero el nombre no, el problema es el <b>DNS</b>. El primer paso que falla te dice dónde está el problema.' },
  ] as StepInfo[],
  elements: [
    { id: 'pc', kind: 'device', step: 0, at: 0.1, x: 90, y: DEV_Y, r: 30, icon: 'mdi:desktop-classic', label: 'Tu PC', tone: 'primary' },
    {
      id: 'cli-0', kind: 'box', step: 0, to: 0, at: 0.5, x: 190, y: 290, w: 520, title: 'Símbolo del sistema', icon: 'mdi:console', tone: 'amber', size: 14,
      lines: [{ text: 'C:\\> ipconfig', bold: true }, 'IPv4 Address . . : 192.168.1.10', 'Default Gateway  : 192.168.1.1', { text: 'Si sale 169.254.x.x → no llegó el DHCP', tone: 'rose', bold: true }],
    },

    { id: 'pk-lo', kind: 'packet', step: 1, to: 1, at: 0.3, points: [[90, DEV_Y], [60, 120], [90, 100], [120, 120], [90, DEV_Y]], tone: 'primary', dur: 2 },
    { id: 'ok-1', kind: 'sticker', step: 1, at: 1.2, x: 90, y: 88, text: '✓ Tu equipo', rotate: -6, size: 14, tone: 'green' },
    {
      id: 'cli-1', kind: 'box', step: 1, to: 1, at: 0.5, x: 190, y: 290, w: 520, title: 'Símbolo del sistema', icon: 'mdi:console', tone: 'amber', size: 14,
      lines: [{ text: 'C:\\> ping 127.0.0.1', bold: true }, 'Reply from 127.0.0.1: time<1ms', { text: 'Si falla → problema en tu propio equipo', tone: 'rose', bold: true }],
    },

    { id: 'rt', kind: 'device', step: 2, at: 0.1, x: 330, y: DEV_Y, r: 30, icon: 'mdi:router', label: 'Router', sub: '192.168.1.1', tone: 'amber' },
    { id: 'l-1', kind: 'line', step: 2, at: 0.3, points: [[120, DEV_Y], [300, DEV_Y]], tone: 'text' },
    { id: 'pk-gw', kind: 'packet', step: 2, to: 2, at: 0.7, points: [[90, DEV_Y], [330, DEV_Y], [90, DEV_Y]], tone: 'amber', dur: 2.5 },
    { id: 'ok-2', kind: 'sticker', step: 2, at: 1.6, x: 330, y: 88, text: '✓ LAN', rotate: -6, size: 14, tone: 'green' },
    {
      id: 'cli-2', kind: 'box', step: 2, to: 2, at: 0.5, x: 190, y: 290, w: 520, title: 'Símbolo del sistema', icon: 'mdi:console', tone: 'amber', size: 14,
      lines: [{ text: 'C:\\> ping 192.168.1.1', bold: true }, 'Reply from 192.168.1.1: time=2ms', { text: 'Si falla → cable, switch o Wi-Fi (LAN)', tone: 'rose', bold: true }],
    },

    { id: 'net', kind: 'device', step: 3, at: 0.1, x: 580, y: DEV_Y, r: 30, icon: 'mdi:earth', label: 'Internet', sub: '8.8.8.8', tone: 'primary' },
    { id: 'l-2', kind: 'line', step: 3, at: 0.3, points: [[360, DEV_Y], [550, DEV_Y]], tone: 'text' },
    { id: 'pk-net', kind: 'packet', step: 3, to: 3, at: 0.7, points: [[90, DEV_Y], [580, DEV_Y], [90, DEV_Y]], tone: 'primary', dur: 3 },
    { id: 'ok-3', kind: 'sticker', step: 3, at: 1.8, x: 580, y: 88, text: '✓ Internet', rotate: -6, size: 14, tone: 'green' },
    {
      id: 'cli-3', kind: 'box', step: 3, to: 3, at: 0.5, x: 190, y: 290, w: 520, title: 'Símbolo del sistema', icon: 'mdi:console', tone: 'amber', size: 14,
      lines: [{ text: 'C:\\> ping 8.8.8.8', bold: true }, 'Reply from 8.8.8.8: time=25ms', { text: 'Si falla → router o proveedor', tone: 'rose', bold: true }],
    },

    { id: 'site', kind: 'device', step: 4, at: 0.1, x: 820, y: DEV_Y, r: 30, icon: 'mdi:dns', label: 'google.com', sub: 'por nombre', tone: 'green' },
    { id: 'l-3', kind: 'line', step: 4, at: 0.3, points: [[610, DEV_Y], [790, DEV_Y]], tone: 'text', dashed: true },
    { id: 'pk-dns', kind: 'packet', step: 4, to: 4, at: 0.7, points: [[90, DEV_Y], [820, DEV_Y], [90, DEV_Y]], tone: 'green', dur: 3.5 },
    { id: 'ok-4', kind: 'sticker', step: 4, at: 2.0, x: 820, y: 88, text: '✓ DNS', rotate: -6, size: 14, tone: 'green' },
    {
      id: 'cli-4', kind: 'box', step: 4, at: 0.5, x: 190, y: 290, w: 520, title: 'Símbolo del sistema', icon: 'mdi:console', tone: 'amber', size: 14,
      lines: [{ text: 'C:\\> ping google.com', bold: true }, 'Reply from 142.250.x.x: time=26ms', { text: 'Si solo falla con el nombre → DNS', tone: 'rose', bold: true }],
    },
    { id: 'chip-rule', kind: 'chip', step: 4, at: 2.6, x: 450, y: 470, tone: 'amber', size: 15, text: 'El primer paso que falla te dice dónde está el problema' },
  ] as StepElement[],
  sources: 'Microsoft Learn: comandos ipconfig y ping · IETF RFC 792 (ICMP) · RFC 1122 (loopback 127.0.0.1).',
};

/* =========================================================================
   Casos reales del taller (Packet Tracer)
   ========================================================================= */

/* ------------------- Semana 15 · Caso: Botica Santa Rosa ------------------- */

const BOT_Y = 390;

export const w15CaseSteps = {
  id: 'w15-w-case',
  type: 'steps',
  kicker: 'Caso real · Botica Santa Rosa',
  icon: 'mdi:store',
  title: 'El plano de la red',
  titleAccent: 'de la botica',
  steps: [
    { title: 'Los equipos', text: 'Un router <b>R-BOTICA</b>, un switch <b>SW-BOTICA</b>, 3 PCs (Caja, Almacén y Gerencia), una <b>impresora</b>, el <b>servidor</b> de la Intranet, un <b>access point</b> y la laptop del gerente. Son pocos: alcanza <b>una sola red</b>.' },
    { title: 'Los cables', text: 'Todo va al switch con <b>cable directo</b> (Copper Straight-Through). El router se conecta por su puerto <b>G0/0</b> al <b>G0/1</b> del switch. La laptop entra por <b>Wi-Fi</b>.' },
    { title: 'Las IPs', text: 'Red <b>192.168.1.0/24</b>, máscara 255.255.255.0. El router es el <b>.1</b> (gateway de todos), el servidor el <b>.10</b>, las PCs del <b>.11 al .13</b>, la impresora el <b>.20</b> y la laptop el <b>.30</b>.' },
    { title: 'Prueba con ping', text: 'Desde PC-CAJA haz ping a PC-ALMACÉN y al router. Si sale <b>Reply from…</b>, la red local funciona.' },
    { title: 'La Intranet', text: 'Desde la laptop (por Wi-Fi) abre el navegador en <b>http://192.168.1.10</b>: el servidor responde con la lista de precios. Eso es una <b>Intranet</b>.' },
  ] as StepInfo[],
  elements: [
    { id: 'tag-net', kind: 'sticker', step: 0, at: 0.1, x: 190, y: 60, text: 'Una sola red: 192.168.1.0/24', rotate: -5, size: 15, tone: 'rose' },
    { id: 'rt', kind: 'device', step: 0, at: 0.3, x: 450, y: 60, r: 28, icon: 'mdi:router', label: 'R-BOTICA', sub: 'Router 2911', side: 'right', tone: 'amber' },
    { id: 'sw', kind: 'device', step: 0, at: 0.6, x: 450, y: 190, r: 30, icon: 'mdi:switch', label: 'SW-BOTICA', sub: 'Switch 2960', side: 'left', tone: 'primary' },
    { id: 'pc1', kind: 'device', step: 0, at: 0.9, x: 80, y: BOT_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-CAJA', tone: 'cyan' },
    { id: 'pc2', kind: 'device', step: 0, at: 1.0, x: 200, y: BOT_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-ALMACÉN', tone: 'cyan' },
    { id: 'pc3', kind: 'device', step: 0, at: 1.1, x: 320, y: BOT_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-GERENCIA', tone: 'cyan' },
    { id: 'prn', kind: 'device', step: 0, at: 1.2, x: 440, y: BOT_Y, r: 24, icon: 'mdi:printer', label: 'Impresora', tone: 'violet' },
    { id: 'srv', kind: 'device', step: 0, at: 1.3, x: 560, y: BOT_Y, r: 24, icon: 'mdi:server', label: 'Servidor', tone: 'green' },
    { id: 'ap', kind: 'device', step: 0, at: 1.4, x: 760, y: 190, r: 26, icon: 'mdi:access-point', label: 'Access Point', sub: 'Botica-WiFi', tone: 'cyan' },
    { id: 'lap', kind: 'device', step: 0, at: 1.5, x: 760, y: BOT_Y, r: 24, icon: 'mdi:laptop', label: 'Laptop gerente', tone: 'cyan' },

    { id: 'c-rs', kind: 'line', step: 1, at: 0.1, points: [[450, 88], [450, 160]], tone: 'text', width: 3 },
    { id: 'c-1', kind: 'line', step: 1, at: 0.3, points: [[428, 212], [96, 370]], tone: 'text', width: 3 },
    { id: 'c-2', kind: 'line', step: 1, at: 0.4, points: [[435, 217], [210, 368]], tone: 'text', width: 3 },
    { id: 'c-3', kind: 'line', step: 1, at: 0.5, points: [[442, 219], [326, 367]], tone: 'text', width: 3 },
    { id: 'c-4', kind: 'line', step: 1, at: 0.6, points: [[450, 220], [442, 366]], tone: 'text', width: 3 },
    { id: 'c-5', kind: 'line', step: 1, at: 0.7, points: [[460, 218], [552, 367]], tone: 'text', width: 3 },
    { id: 'c-ap', kind: 'line', step: 1, at: 0.8, points: [[480, 190], [734, 190]], tone: 'text', width: 3 },
    { id: 'c-wifi', kind: 'line', step: 1, at: 1.0, points: [[760, 272], [760, 366]], tone: 'cyan', dashed: true },
    { id: 'chip-g', kind: 'chip', step: 1, at: 1.3, x: 450, y: 125, size: 13, text: 'G0/0 ↔ G0/1' },
    { id: 'chip-cable', kind: 'chip', step: 1, to: 1, at: 1.8, x: 640, y: 300, size: 13, tone: 'amber', text: 'Cable directo · Wi-Fi' },

    { id: 'ip-rt', kind: 'chip', step: 2, at: 0.1, x: 690, y: 60, size: 14, tone: 'amber', text: '192.168.1.1 · gateway' },
    { id: 'ip-1', kind: 'text', step: 2, at: 0.3, x: 80, y: 457, size: 14, mono: true, tone: 'primary', text: '.11' },
    { id: 'ip-2', kind: 'text', step: 2, at: 0.4, x: 200, y: 457, size: 14, mono: true, tone: 'primary', text: '.12' },
    { id: 'ip-3', kind: 'text', step: 2, at: 0.5, x: 320, y: 457, size: 14, mono: true, tone: 'primary', text: '.13' },
    { id: 'ip-p', kind: 'text', step: 2, at: 0.6, x: 440, y: 457, size: 14, mono: true, tone: 'primary', text: '.20' },
    { id: 'ip-s', kind: 'text', step: 2, at: 0.7, x: 560, y: 457, size: 14, mono: true, tone: 'primary', text: '.10' },
    { id: 'ip-l', kind: 'text', step: 2, at: 0.8, x: 760, y: 457, size: 14, mono: true, tone: 'primary', text: '.30' },
    { id: 'chip-mask', kind: 'chip', step: 2, to: 2, at: 1.2, x: 640, y: 300, size: 13, tone: 'primary', text: 'Máscara 255.255.255.0' },

    { id: 'pk-1', kind: 'packet', step: 3, to: 3, at: 0.2, points: [[80, BOT_Y], [450, 190], [200, BOT_Y]], tone: 'amber', dur: 3, label: 'ping' },
    { id: 'pk-2', kind: 'packet', step: 3, to: 3, at: 1.2, points: [[80, BOT_Y], [450, 190], [450, 60]], tone: 'amber', dur: 3, label: 'ping' },
    { id: 'tag-reply', kind: 'sticker', step: 3, to: 3, at: 1.8, x: 640, y: 300, text: 'Reply ✓', rotate: -6, tone: 'green' },

    { id: 'pk-get', kind: 'packet', step: 4, at: 0.2, points: [[760, BOT_Y], [760, 190], [450, 190], [560, BOT_Y]], tone: 'primary', dur: 3.5, label: 'GET /' },
    { id: 'pk-ok', kind: 'packet', step: 4, at: 1.9, points: [[560, BOT_Y], [450, 190], [760, 190], [760, BOT_Y]], tone: 'green', dur: 3.5, label: '200 OK' },
    { id: 'tag-intra', kind: 'sticker', step: 4, at: 2.4, x: 640, y: 300, text: 'Intranet ✓', rotate: -6, tone: 'green' },
  ] as StepElement[],
  sources: 'Cisco Packet Tracer 8.2 · Router 2911, Switch 2960, AccessPoint-PT, Printer-PT y Server-PT.',
};

/* ------------------- Semana 16 · Caso: Ferretería El Constructor ------------------- */

const FER_Y = 390;

export const w16CaseSteps = {
  id: 'w16-w-case',
  type: 'steps',
  kicker: 'Caso real · Ferretería El Constructor',
  icon: 'mdi:hammer-wrench',
  title: 'El plano de la red',
  titleAccent: 'de la ferretería',
  steps: [
    { title: 'Tres áreas, tres subredes', text: 'La red <b>192.168.20.0/24</b> se parte en subredes <b>/27</b> (30 equipos cada una): Ventas <b>.0</b>, Almacén <b>.32</b> y Administración <b>.64</b>. Cada área tiene su propio <b>Switch 2960</b>.' },
    { title: 'El router une las áreas', text: 'El <b>Router 2911</b> tiene un puerto por área. Cada puerto lleva la <b>primera IP útil</b> de su subred: G0/0 = .1, G0/1 = .33 y G0/2 = .65. Esa IP es el <b>gateway</b> del área.' },
    { title: 'Los equipos y sus IPs', text: 'Cada equipo usa una IP de <b>su</b> subred y el gateway de <b>su</b> área. Ventas: .10 y .11 · Almacén: .42 y .43 · Administración: servidor .70 y PC .74.' },
    { title: 'Ping dentro y fuera del área', text: 'Entre PCs de la misma área el ping va <b>directo por el switch</b>. Para llegar a otra área pasa <b>por el router</b>: si el gateway está mal, ese ping falla.' },
    { title: 'Servidor, DNS y web', text: 'El servidor (.70) responde al nombre <b>ferreteria.local</b> gracias al <b>DNS</b>. Desde cualquier área se abre la Intranet en el navegador.' },
  ] as StepInfo[],
  elements: [
    { id: 'chip-mask', kind: 'chip', step: 0, at: 0.1, x: 160, y: 40, size: 14, tone: 'amber', text: '/27 = 255.255.255.224' },
    { id: 'sw-v', kind: 'device', step: 0, at: 0.3, x: 160, y: 200, r: 30, icon: 'mdi:switch', label: 'Ventas', sub: '192.168.20.0/27', tone: 'primary' },
    { id: 'sw-a', kind: 'device', step: 0, at: 0.6, x: 450, y: 200, r: 30, icon: 'mdi:switch', label: 'Almacén', sub: '192.168.20.32/27', tone: 'violet' },
    { id: 'sw-d', kind: 'device', step: 0, at: 0.9, x: 740, y: 200, r: 30, icon: 'mdi:switch', label: 'Administración', sub: '192.168.20.64/27', tone: 'green' },

    { id: 'rt', kind: 'device', step: 1, at: 0.1, x: 450, y: 60, r: 30, icon: 'mdi:router', label: 'R-FERRETERIA', sub: 'Router 2911', side: 'right', tone: 'amber' },
    { id: 'l-v', kind: 'line', step: 1, at: 0.5, points: [[425, 80], [185, 175]], tone: 'primary', width: 3 },
    { id: 'l-a', kind: 'line', step: 1, at: 0.6, points: [[450, 90], [450, 170]], tone: 'violet', width: 3 },
    { id: 'l-d', kind: 'line', step: 1, at: 0.7, points: [[475, 80], [715, 175]], tone: 'green', width: 3 },
    { id: 'g0', kind: 'chip', step: 1, at: 1.1, x: 305, y: 128, size: 13, tone: 'primary', text: 'G0/0 · .1' },
    { id: 'g1', kind: 'chip', step: 1, at: 1.3, x: 450, y: 130, size: 13, tone: 'violet', text: 'G0/1 · .33' },
    { id: 'g2', kind: 'chip', step: 1, at: 1.5, x: 595, y: 128, size: 13, tone: 'green', text: 'G0/2 · .65' },

    { id: 'lv1', kind: 'line', step: 2, at: 0.1, points: [[140, 285], [105, 366]], tone: 'primary' },
    { id: 'lv2', kind: 'line', step: 2, at: 0.1, points: [[180, 285], [225, 366]], tone: 'primary' },
    { id: 'la1', kind: 'line', step: 2, at: 0.1, points: [[430, 285], [395, 366]], tone: 'violet' },
    { id: 'la2', kind: 'line', step: 2, at: 0.1, points: [[470, 285], [505, 366]], tone: 'violet' },
    { id: 'ld1', kind: 'line', step: 2, at: 0.1, points: [[720, 285], [675, 366]], tone: 'green' },
    { id: 'ld2', kind: 'line', step: 2, at: 0.1, points: [[760, 285], [795, 366]], tone: 'green' },
    { id: 'pv1', kind: 'device', step: 2, at: 0.4, x: 100, y: FER_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-V1', sub: '.10', tone: 'primary' },
    { id: 'pv2', kind: 'device', step: 2, at: 0.5, x: 230, y: FER_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-V2', sub: '.11', tone: 'primary' },
    { id: 'pa1', kind: 'device', step: 2, at: 0.6, x: 390, y: FER_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-A1', sub: '.42', tone: 'violet' },
    { id: 'pa2', kind: 'device', step: 2, at: 0.7, x: 510, y: FER_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-A2', sub: '.43', tone: 'violet' },
    { id: 'srv', kind: 'device', step: 2, at: 0.8, x: 670, y: FER_Y, r: 24, icon: 'mdi:server', label: 'Servidor', sub: '.70', tone: 'green' },
    { id: 'pd1', kind: 'device', step: 2, at: 0.9, x: 800, y: FER_Y, r: 24, icon: 'mdi:desktop-classic', label: 'PC-ADM1', sub: '.74', tone: 'green' },
    { id: 'tag-gw', kind: 'sticker', step: 2, to: 2, at: 1.6, x: 760, y: 60, text: 'Gateway = el router', rotate: 5, size: 14, tone: 'rose' },

    { id: 'pk-same', kind: 'packet', step: 3, to: 3, at: 0.2, points: [[100, FER_Y], [160, 200], [230, FER_Y]], tone: 'primary', dur: 2.5, label: 'ping' },
    { id: 'pk-other', kind: 'packet', step: 3, to: 3, at: 1.0, points: [[100, FER_Y], [160, 200], [450, 60], [450, 200], [390, FER_Y]], tone: 'amber', dur: 4, label: 'ping' },
    { id: 'tag-rt', kind: 'sticker', step: 3, to: 3, at: 1.6, x: 760, y: 60, text: 'Otra área: vía router', rotate: 5, size: 14, tone: 'amber' },

    { id: 'pk-web', kind: 'packet', step: 4, at: 0.2, points: [[390, FER_Y], [450, 200], [450, 60], [740, 200], [670, FER_Y]], tone: 'green', dur: 4, label: 'ferreteria.local' },
    { id: 'tag-web', kind: 'sticker', step: 4, at: 1.6, x: 760, y: 60, text: 'DNS + Web ✓', rotate: 5, size: 15, tone: 'green' },
  ] as StepElement[],
  sources: 'Cisco Packet Tracer 8.2 · Router 2911, Switch 2960, Server-PT (HTTP y DNS) · IETF RFC 950 (subredes).',
};
