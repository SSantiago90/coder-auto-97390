export type CaseStudy = {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  tables: { name: string; role: string }[];
  prompt: string;
  interfacePrompt: string;
  automation: {
    title: string;
    steps: string[];
  };
  icon: 'crm' | 'projects' | 'content' | 'finance';
  accent: string;
  accentSoft: string;
};

export const cases: CaseStudy[] = [
  {
    id: 'crm',
    number: '01',
    category: 'CRM',
    title: 'CRM de Emprendedor',
    subtitle: 'Leads y embudo de ventas',
    description:
      'Centraliza prospectos, interacciones comerciales y oportunidades de venta en un solo lugar, con un embudo visual claro y accionable.',
    problem:
      'Los emprendedores reciben leads desde múltiples canales y pierden el seguimiento de las conversaciones, los estados de cada prospecto y las acciones de follow-up.',
    solution:
      'Una base con dos tablas relacionadas: Leads como entidad principal y Acciones como bitácora de cada interacción comercial, gestionada desde una vista Kanban por estado.',
    result:
      'Visibilidad total del pipeline comercial, seguimiento consistente de cada prospecto y automatización del primer email cuando un lead se cierra como cliente.',
    tables: [
      { name: 'Leads', role: 'Entidad principal del CRM' },
      { name: 'Acciones', role: 'Registro de interacciones' },
    ],
    prompt: `Generar un CRM para emprendedores independientes.
Crea dos tablas relacionadas:

Tabla: Leads
Campos:
- Nombre (Texto)
- Empresa (Texto)
- Email (Email)
- Fuente (Single Select)
- Estado (Single Select: Prospecto, Negociación, Cerrado)

Tabla: Acciones
Campos:
- Tipo (Single Select)
- Fecha (Date)
- Notas (Long Text)

Vincular Acciones a Leads mediante un campo de registro vinculado.`,
    interfacePrompt:
      'Crea un Dashboard con una vista Kanban de la tabla Leads, agrupada por el campo Estado. Añade un formulario lateral para registrar nuevas acciones vinculadas a la tabla Acciones.',
    automation: {
      title: 'Email de seguimiento automático',
      steps: [
        'Disparador: Registro actualizado en Leads',
        'Condición: El campo Estado es igual a Cerrado',
        'Acción: Enviar email de bienvenida al cliente',
      ],
    },
    icon: 'crm',
    accent: '#ff8200',
    accentSoft: 'rgba(255, 130, 0, 0.08)',
  },
  {
    id: 'projects',
    number: '02',
    category: 'Proyectos',
    title: 'Control de Proyectos Freelance',
    subtitle: 'Tareas, prioridades y entregables',
    description:
      'Sistema para hacer seguimiento de entregables, tareas, prioridades y cronogramas en proyectos de servicios profesionales.',
    problem:
      'Los freelancers manejan varios clientes en paralelo y se pierde el control de qué tarea corresponde a qué proyecto, cuál es urgente y qué se entrega hoy.',
    solution:
      'Dos tablas: Proyectos como contenedor y Tareas como unidad operativa, vinculadas en relación uno-a-muchos, vistas filtradas por estado de entrega.',
    result:
      'Una vista tipo cuadrícula que muestra solo las tareas pendientes agrupadas por proyecto, con recordatorios diarios automáticos de vencimientos.',
    tables: [
      { name: 'Proyectos', role: 'Contenedor principal' },
      { name: 'Tareas', role: 'Unidad operativa' },
    ],
    prompt: `<contexto>Sistema de gestión de tareas para proyectos de servicios profesionales.</contexto>
<instrucciones>Crea una base de datos relacional:</instrucciones>

<tabla nombre="Proyectos">
  Campos:
  - Nombre (Texto)
  - Cliente (Texto)
  - Estado (Single Select)
  - Fecha Entrega (Date)
</tabla>

<tabla nombre="Tareas">
  Campos:
  - Nombre (Texto)
  - Prioridad (Single Select)
  - Estado (Single Select)
  - Fecha Límite (Date)
</tabla>

<relacion>Cada tarea debe estar vinculada a un proyecto único.</relacion>`,
    interfacePrompt:
      'Crea una vista de cuadrícula de tareas pendientes, filtrada para mostrar solo las tareas no completadas y agrupada por el campo Proyecto.',
    automation: {
      title: 'Recordatorio de vencimiento',
      steps: [
        'Disparador: Programado diariamente a las 9:00 AM',
        'Acción: Buscar tareas con Fecha Límite = Hoy y Estado ≠ Completado',
        'Acción: Enviar notificación con la lista de tareas pendientes',
      ],
    },
    icon: 'projects',
    accent: '#8b3dff',
    accentSoft: 'rgba(139, 61, 255, 0.08)',
  },
  {
    id: 'content',
    number: '03',
    category: 'Contenido',
    title: 'Content Planning',
    subtitle: 'Calendario editorial de redes',
    description:
      'Calendario editorial completo para organizar ideas, planificar, programar y publicar contenidos en múltiples plataformas sociales.',
    problem:
      'Los equipos creativos pierden de vista qué se publica, en qué plataforma y en qué fecha, generando superposiciones, olvidos y publicaciones inconsistentes.',
    solution:
      'Una tabla Contenido como pieza central y una tabla Plataformas para distribuir cada idea en uno o más canales, visualizadas en un calendario editorial.',
    result:
      'Flujo editorial claro en formato calendario con notificaciones automáticas al equipo cada vez que un contenido pasa al estado Programado.',
    tables: [
      { name: 'Contenido', role: 'Pieza editorial' },
      { name: 'Plataformas', role: 'Canal de distribución' },
    ],
    prompt: `Planificador de contenidos para redes sociales.
Generar una estructura de base de datos eficiente:

Tabla: Contenido
Campos:
- Título (Texto)
- Descripción (Long Text)
- Fecha (Date)
- Estado (Single Select: Idea, Programado, Publicado)

Tabla: Plataformas
Campos:
- Red (Single Select)
- Link (URL)

Relacionar cada ítem de Contenido con una o más Plataformas.`,
    interfacePrompt:
      'Crea una vista de tipo Calendario basada en el campo Fecha de la tabla Contenido para visualizar el flujo editorial.',
    automation: {
      title: 'Notificación de programación',
      steps: [
        'Disparador: Registro actualizado en Contenido',
        'Condición: El campo Estado es igual a Programado',
        'Acción: Notificar al equipo creativo con la fecha de publicación',
      ],
    },
    icon: 'content',
    accent: '#e83e8c',
    accentSoft: 'rgba(232, 62, 140, 0.08)',
  },
  {
    id: 'finance',
    number: '04',
    category: 'Finanzas',
    title: 'Gestión Financiera',
    subtitle: 'Caja, presupuesto y desvíos',
    description:
      'Sistema para controlar caja, ingresos, gastos, presupuestos por categoría y detectar desvíos financieros a tiempo.',
    problem:
      'Sin un sistema centralizado, los freelancers y pequeños negocios no saben en tiempo real cuánto gastaron, en qué categoría y si están excediendo el presupuesto.',
    solution:
      'Dos tablas: Transacciones como registro de cada movimiento y Categorías como clasificador presupuestario, vinculadas para calcular rollups de gasto acumulado.',
    result:
      'Dashboard con gráfico circular de gastos por categoría y barras mensuales comparativas, más alertas automáticas cuando se supera el presupuesto definido.',
    tables: [
      { name: 'Transacciones', role: 'Registro de ingresos y gastos' },
      { name: 'Categorías', role: 'Clasificación presupuestaria' },
    ],
    prompt: `<contexto>Sistema de contabilidad simplificada para freelancers.</contexto>
<instrucciones>Crear tablas para seguimiento financiero:</instrucciones>

<tabla nombre="Transacciones">
  Campos:
  - Concepto (Texto)
  - Monto (Currency)
  - Tipo (Single Select: Ingreso, Gasto)
  - Fecha (Date)
  - Estado (Single Select)
</tabla>

<tabla nombre="Categorías">
  Campos:
  - Nombre (Texto)
  - Presupuesto (Currency)
</tabla>

<relacion>Vincular cada transacción a una categoría para permitir cálculos de rollups.</relacion>`,
    interfacePrompt:
      'Genera un Dashboard con un gráfico circular que distribuya los gastos totales por categoría y un gráfico de barras comparativo mensual.',
    automation: {
      title: 'Alerta de sobrecosto',
      steps: [
        'Disparador: Registro creado en Transacciones',
        'Acción: Calcular la suma (Rollup) de gastos por categoría',
        'Condición: Si Gasto Acumulado > Presupuesto',
        'Acción: Enviar alerta de exceso de presupuesto',
      ],
    },
    icon: 'finance',
    accent: '#18bfff',
    accentSoft: 'rgba(24, 191, 255, 0.08)',
  },
];
