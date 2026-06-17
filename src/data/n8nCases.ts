export type DifficultyLevel = 'Básico' | 'Intermedio' | 'Avanzado';

export type N8nCase = {
  id: string;
  number: string;
  level: DifficultyLevel;
  levelColor: string;
  levelBg: string;
  title: string;
  subtitle: string;
  objective: string;
  concepts: string[];
  architecture: string[];
  resources: {
    label: string;
    value: string;
    isCode?: boolean;
  }[];
  steps: {
    node: string;
    nodeType: 'trigger' | 'http' | 'condition' | 'gmail' | 'sheets' | 'webhook' | 'airtable' | 'loop';
    details: {
      label: string;
      value: string;
      isCode?: boolean;
    }[];
    note?: string;
  }[];
  accent: string;
  accentSoft: string;
};

export const n8nCases: N8nCase[] = [
  {
    id: 'divisas',
    number: '01',
    level: 'Básico',
    levelColor: '#16a34a',
    levelBg: 'rgba(22, 163, 74, 0.08)',
    title: 'Monitor de Cotización de Divisas',
    subtitle: 'Alerta condicional automática',
    objective:
      'Consultar una API pública sin autenticación y tomar una decisión lógica basada en un valor numérico.',
    concepts: ['Schedule Trigger', 'HTTP Request (GET)', 'Parseo JSON', 'Lógica Condicional (If)'],
    architecture: ['Schedule', 'HTTP Request', 'If', 'Gmail'],
    resources: [
      { label: 'API Pública', value: 'DolarAPI (Argentina)' },
      { label: 'Endpoint (GET)', value: 'https://dolarapi.com/v1/dolares/blue', isCode: true },
      { label: 'Credenciales', value: 'Google App Password (nodo Gmail)' },
    ],
    steps: [
      {
        node: 'Schedule Trigger',
        nodeType: 'trigger',
        details: [
          { label: 'Frecuencia', value: 'Diariamente a hora fija (o manual para pruebas)' },
        ],
        note: 'Para la clase, usar trigger manual permite ver el resultado en tiempo real sin esperar.',
      },
      {
        node: 'HTTP Request',
        nodeType: 'http',
        details: [
          { label: 'Método', value: 'GET' },
          { label: 'URL', value: 'https://dolarapi.com/v1/dolares/blue', isCode: true },
        ],
        note: 'Inspeccionar el JSON de salida: verán campos como compra, venta, fechaActualizacion.',
      },
      {
        node: 'If (Condicional)',
        nodeType: 'condition',
        details: [
          { label: 'Condición', value: 'Number' },
          { label: 'Valor 1', value: '{{ $json.venta }}', isCode: true },
          { label: 'Operador', value: 'Larger (Mayor que)' },
          { label: 'Valor 2', value: '1500 (umbral de clase)', isCode: false },
        ],
        note: 'Discutir con los alumnos cómo cambiar el umbral según el caso de negocio real.',
      },
      {
        node: 'Gmail',
        nodeType: 'gmail',
        details: [
          { label: 'Rama', value: 'true (condición cumplida)' },
          { label: 'Operación', value: 'Send Email' },
          { label: 'Asunto', value: 'Alerta de Cotización: Dólar a ${{ $json.venta }}', isCode: true },
          { label: 'Cuerpo', value: 'El dólar blue superó el límite. Cotización actual de venta: ${{ $json.venta }}.', isCode: true },
        ],
      },
    ],
    accent: '#16a34a',
    accentSoft: 'rgba(22, 163, 74, 0.07)',
  },
  {
    id: 'newsletter',
    number: '02',
    level: 'Intermedio',
    levelColor: '#d97706',
    levelBg: 'rgba(217, 119, 6, 0.08)',
    title: 'Generador de Newsletter Diario',
    subtitle: 'Lectura y envío masivo automatizado',
    objective:
      'Leer contenido dinámico de una API pública, obtener una lista de suscriptores desde Airtable e iterar sobre cada uno para enviar un correo personalizado de forma automática.',
    concepts: [
      'Schedule Trigger',
      'HTTP Request (GET)',
      'Manejo de Arrays JSON',
      'Airtable (List Records)',
      'Loop Over Items',
      'Gmail (envío masivo)',
    ],
    architecture: ['Schedule', 'HTTP Request', 'Airtable', 'Loop', 'Gmail'],
    resources: [
      { label: 'API de Contenido', value: 'ZenQuotes.io (frases motivacionales, sin auth)' },
      { label: 'Endpoint (GET)', value: 'https://zenquotes.io/api/random', isCode: true },
      { label: 'Respuesta', value: '[{ "q": "texto", "a": "autor", "h": "html" }]', isCode: true },
      { label: 'Base de datos', value: 'Airtable — tabla "Suscriptores"' },
      { label: 'Campos Airtable', value: 'Nombre (texto), Email (email)' },
      { label: 'Credenciales', value: 'Airtable API Key + Google App Password (Gmail)' },
    ],
    steps: [
      {
        node: 'Schedule Trigger',
        nodeType: 'trigger',
        details: [
          { label: 'Frecuencia', value: 'Diariamente (ej. 9:00 AM)' },
          { label: 'Para clase', value: 'Usar trigger manual para ver resultados en tiempo real' },
        ],
        note: 'Este trigger activa todo el flujo una vez por día. Durante la demostración, el trigger manual ahorra tiempo de espera.',
      },
      {
        node: 'HTTP Request',
        nodeType: 'http',
        details: [
          { label: 'Método', value: 'GET' },
          { label: 'URL', value: 'https://zenquotes.io/api/random', isCode: true },
          { label: 'Tipo de respuesta', value: 'Array JSON — el resultado es una lista, no un objeto' },
          { label: 'Acceder a la frase', value: '{{ $json[0].q }}', isCode: true },
          { label: 'Acceder al autor', value: '{{ $json[0].a }}', isCode: true },
        ],
        note: 'CONCEPTO CLAVE: La API devuelve un array [ {...} ]. En el Output Panel se ve el índice [0]. Para acceder al primer elemento se usa $json[0].q, no $json.q.',
      },
      {
        node: 'Airtable (List Records)',
        nodeType: 'airtable',
        details: [
          { label: 'Operación', value: 'List Records (leer múltiples filas)' },
          { label: 'Base', value: 'Seleccionar la base de suscriptores creada' },
          { label: 'Table', value: 'Suscriptores' },
          { label: 'Salida', value: 'Cada fila de Airtable se convierte en un item separado de n8n' },
        ],
        note: 'A diferencia del caso anterior (un solo registro), aquí usamos "List" para obtener toda la tabla. n8n convierte cada fila en un item independiente.',
      },
      {
        node: 'Loop Over Items',
        nodeType: 'loop',
        details: [
          { label: 'Función', value: 'Procesar los suscriptores uno por uno' },
          { label: 'Batch Size', value: '1 (un suscriptor por iteración)' },
          { label: 'Por qué usarlo', value: 'Hace visible la iteración que n8n realiza internamente' },
        ],
        note: 'n8n ya procesa los items en paralelo de forma nativa, pero el nodo Loop hace explícito el ciclo para fines didácticos y permite controlar el flujo entre iteraciones.',
      },
      {
        node: 'Gmail',
        nodeType: 'gmail',
        details: [
          { label: 'Operación', value: 'Send Email' },
          { label: 'Para', value: '{{ $json.fields.Email }}', isCode: true },
          { label: 'Asunto', value: 'Tu inspiración del día 📬', isCode: false },
          {
            label: 'Cuerpo (ejemplo)',
            value: "Hola {{ $json.fields.Nombre }}, tu frase de hoy: \"{{ $('HTTP Request').item.json[0].q }}\" — {{ $('HTTP Request').item.json[0].a }}",
            isCode: true,
          },
        ],
        note: 'Para referenciar el nodo HTTP Request desde dentro del Loop se usa $("HTTP Request").item.json[0].q. Los campos del suscriptor se leen con $json.fields.Nombre.',
      },
    ],
    accent: '#0891b2',
    accentSoft: 'rgba(8, 145, 178, 0.07)',
  },
  {
    id: 'tareas',
    number: '03',
    level: 'Intermedio',
    levelColor: '#d97706',
    levelBg: 'rgba(217, 119, 6, 0.08)',
    title: 'Registro de Tareas en Hoja de Cálculo',
    subtitle: 'API externa → Google Sheets',
    objective:
      'Obtener datos de una API externa y volcarlos de manera ordenada y persistente en una base de datos (Google Sheets).',
    concepts: ['OAuth2 / Service Account', 'Mapeo de columnas', 'Append Row', 'HTTP Request (GET)'],
    architecture: ['Manual Trigger', 'HTTP Request', 'Google Sheets'],
    resources: [
      { label: 'API Pública', value: 'JSONPlaceholder (simulación de sistema externo)' },
      { label: 'Endpoint único', value: 'https://jsonplaceholder.typicode.com/todos/1', isCode: true },
      { label: 'Endpoint múltiple', value: 'https://jsonplaceholder.typicode.com/todos', isCode: true },
      { label: 'Credenciales', value: 'Cuenta de Google conectada a n8n' },
      { label: 'Preparación', value: 'Google Sheet con columnas: ID, Tarea, Completada' },
    ],
    steps: [
      {
        node: 'Manual Trigger',
        nodeType: 'trigger',
        details: [
          { label: 'Tipo', value: 'Trigger manual (demanda)' },
        ],
        note: 'Permite inyectar datos en cualquier momento durante la demostración.',
      },
      {
        node: 'HTTP Request',
        nodeType: 'http',
        details: [
          { label: 'Método', value: 'GET' },
          { label: 'URL', value: 'https://jsonplaceholder.typicode.com/todos/1', isCode: true },
        ],
        note: 'Simula la recepción de un ticket de soporte o tarea de un sistema corporativo.',
      },
      {
        node: 'Google Sheets',
        nodeType: 'sheets',
        details: [
          { label: 'Operación', value: 'Append Row' },
          { label: 'Documento', value: 'Seleccionar la hoja creada en preparación' },
          { label: 'ID', value: '{{ $json.id }}', isCode: true },
          { label: 'Tarea', value: '{{ $json.title }}', isCode: true },
          { label: 'Completada', value: '{{ $json.completed }}', isCode: true },
        ],
        note: 'El mapeo de columnas es el concepto clave: cada campo del JSON se asigna a una columna.',
      },
    ],
    accent: '#d97706',
    accentSoft: 'rgba(217, 119, 6, 0.07)',
  },
  {
    id: 'webhook',
    number: '04',
    level: 'Avanzado',
    levelColor: '#dc2626',
    levelBg: 'rgba(220, 38, 38, 0.08)',
    title: 'Enriquecimiento por Webhook',
    subtitle: 'Ingesta dinámica y reporte automatizado',
    objective:
      'Recibir datos desde un sistema externo vía Webhook, extraer una variable dinámica, consultar otra API con esa variable y enviar un reporte estructurado.',
    concepts: ['Webhooks', 'Variables dinámicas en URLs', 'HTTP Request (GET)', 'Gmail'],
    architecture: ['Webhook', 'HTTP Request', 'Gmail'],
    resources: [
      { label: 'API Pública', value: 'Genderize.io (probabilidad de género por nombre)' },
      { label: 'Endpoint (GET)', value: 'https://api.genderize.io?name=VALOR_DINAMICO', isCode: true },
      { label: 'Herramienta externa', value: 'Postman o formulario HTML para enviar el POST' },
    ],
    steps: [
      {
        node: 'Webhook Trigger',
        nodeType: 'webhook',
        details: [
          { label: 'Método', value: 'POST' },
          { label: 'Path', value: 'nuevo-lead', isCode: true },
          { label: 'Body de prueba', value: '{ "nombre": "Santiago" }', isCode: true },
        ],
        note: 'Pedir a un alumno que envíe el JSON de prueba desde Postman o la consola del navegador.',
      },
      {
        node: 'HTTP Request',
        nodeType: 'http',
        details: [
          { label: 'Método', value: 'GET' },
          { label: 'URL dinámica', value: 'https://api.genderize.io?name={{ $json.body.nombre }}', isCode: true },
        ],
        note: 'Clave del caso: n8n construye la URL en tiempo real usando lo que recibió el Webhook.',
      },
      {
        node: 'Gmail',
        nodeType: 'gmail',
        details: [
          { label: 'Operación', value: 'Send Email' },
          { label: 'Asunto', value: "Nuevo Lead Enriquecido: {{ $('Webhook').item.json.body.nombre }}", isCode: true },
          { label: 'Cuerpo', value: "Probabilidad del {{ $json.probability * 100 }}% de que el nombre corresponda a un perfil {{ $json.gender }}.", isCode: true },
        ],
      },
    ],
    accent: '#dc2626',
    accentSoft: 'rgba(220, 38, 38, 0.07)',
  },
];
