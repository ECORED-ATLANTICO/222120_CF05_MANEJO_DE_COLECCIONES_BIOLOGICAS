export default {
  global: {
    Name: 'Técnicas para el alistamiento de recursos y la recolección de especímenes de audio ',
    Description:
      'Este componente formativo aborda los lineamientos técnicos, científicos y normativos para la planeación, captura, análisis y curaduría de especímenes de audio de la biodiversidad. El aprendiz desarrolla capacidades en bioacústica y ecoacústica, manejo de equipos y programas especializados (<em>Raven Pro y Audacity</em>), muestreo activo y pasivo, control de ruido, georreferenciación (SIG) y gestión de metadatos (<em>Darwin Core</em>), contribuyendo a la preservación del patrimonio bioacústico nacional, conforme a la normativa ambiental y de seguridad y salud en el trabajo.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Registro acústico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Características y alcances',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Parámetros y condiciones de captura',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo:
              'Protocolos de calidad de audio y técnicas de control de ruido',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Bioacústica y ecoacústica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Tipos de señales',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Técnicas y parámetros de identificación',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Grupos biológicos de interés bioacústico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Características de emisión sonora',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Tipos de hábitat',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Equipos y tecnologías de grabación bioacústica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Características técnicas',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Criterios de selección',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Protocolos para grabación',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Sistema de información geográfica y georreferenciación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Cálculo de la posición de fauna a distancia',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Fundamento trigonométrico del azimut',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Muestreo acústico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Protocolos de diseño',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Definición de las unidades y el esfuerzo de muestreo',
            hash: 't_6_2',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Gestión de información bioacústica y ecoacústica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Tipos de datos acústicos y metadatos',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo:
              'Estándar Darwin Core (DwC) y formato de migración IAvH-CSA',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Tipos y técnicas de <em>software</em>',
            hash: 't_7_3',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Normativa ambiental y de seguridad y salud en el trabajo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo: 'Normativa ambiental',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo: 'Normativa de seguridad y salud en el trabajo',
            hash: 't_8_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Frecuencia pico (fpico)',
      significado:
        'Frecuencia en la que una señal sonora concentra la mayor cantidad de energía de su espectro de potencia.',
    },
    {
      termino: 'Geofonía',
      significado:
        'Sonidos no biológicos generados por elementos naturales inanimados del entorno, como la lluvia, el viento, el agua en movimiento y los truenos.',
    },
    {
      termino: 'Georreferenciación',
      significado:
        'Proceso de asignación de coordenadas geográficas o proyectadas a un lugar, registro o espécimen para documentar su ubicación espacial.',
    },
    {
      termino: 'Metadatos',
      significado:
        'Información estructurada que describe el origen, las condiciones y las características de un espécimen o archivo digital.',
    },
    {
      termino: 'Monitoreo acústico pasivo (MAP)',
      significado:
        'Técnica de muestreo no invasiva mediante grabadoras autónomas fijas programadas para registrar sonidos ambientales sin la presencia directa del observador.',
    },
    {
      termino: 'Paisaje sonoro',
      significado:
        'Suma de todas las señales acústicas (biofonía, geofonía y antropofonía) que confluyen en un espacio geográfico y en un momento determinado.',
    },
    {
      termino: 'Tasa de muestreo',
      significado:
        'Número de muestras tomadas por segundo de una señal analógica para convertirla en una señal digital.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Capacidad de rastrear y verificar la historia, la ubicación y el procesamiento de un espécimen desde su recolección en campo hasta su depósito definitivo.',
    },
    {
      termino: 'Ultrasonido',
      significado:
        'Ondas sonoras con frecuencias superiores al límite de audición humana, generalmente por encima de 20 kHz.',
    },
  ],
  referencias: [
    {
      referencia:
        'Arcila-Pérez, L. F., Barona-Cortés, E., Marín-Zúñiga, D., Martínez-Medina, D., David-Gutiérrez, D., Gómez-Morales, D. A., Mendoza-Henao, A., & Pantoja-Sánchez, H. (2024). Protocolo de grabación, procesamiento y depósito de especímenes de audio. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: '',
    },
    {
      referencia:
        'Carreño, M. F., Castaño Rivera, A., Castiblanco, H. D., Lozano Flórez, J., Tobón, J. C., Cifuentes Acevedo, S., Gómez Rangel, S. Y., & Reyes-Amaya, N. (2026). Manual para la toma de muestras biológicas en mamíferos silvestres con fines de investigación y vigilancia de patógenos virales por laboratorio. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt; Instituto Nacional de Salud.',
      link: '',
    },
    {
      referencia:
        'Martínez-Medina, D., Acevedo-Charry, O., Medellín-Becerra, S., Rodríguez-Fuentes, J., López-Casas, S., Muñoz-Duque, S., Rivera-Correa, M., López-Aguirre, Y., Vargas-Salinas, F., Laverde-R., O., & Rodríguez-Posada, M. E. (2021). Estado, desarrollo y tendencias de los estudios en acústica de la fauna en Colombia. Biota Colombiana, 22(1), 7–25.',
      link: 'https://revistas.humboldt.org.co/index.php/biota/article/view/882/969',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2013, 27 de junio). Decreto 1376 de 2013: Por el cual se reglamenta el permiso de recolección de especímenes de especies silvestres de la diversidad biológica con fines de investigación científica no comercial. Diario Oficial n.º 48.834.',
      link: 'https://www.minambiente.gov.co/documento-entidad/decreto-1376-de-2013/',
    },
    {
      referencia:
        'Muñoz García, C. I., Rendón Franco, E., López Díaz, O., Ruiz Romero, R. A., Aréchiga Ceballos, N., Villanueva García, C., Rodas-Martínez, A. Z., Valle Lira, C., Trillanes, C., & Arellano Aguilar, O. (2016). Colecta y conservación de muestras de fauna silvestre en condiciones de campo. Universidad Autónoma Metropolitana, Unidad Xochimilco.',
      link: 'https://casadelibrosabiertos.uam.mx/contenido/contenido/Libroelectronico/colecta_fauna_silvestre.pdf',
    },
    {
      referencia:
        'Soto, J. (2025, 22 de abril). Cómo georreferenciar avistamientos de fauna en campo con QGIS y <em>apps</em> SIG móviles. Geoinnova.',
      link: 'https://geoinnova.org/blog-territorio/como-georreferenciar-avistamientos-de-fauna-en-campo-con-qgis-y-apps-sig-moviles/',
    },
    {
      referencia:
        'Soto-Calderón, I. D., Salazar-Meneses, M. F., Maldonado, A. M., Mendoza, A. P., Del Valle-Useche, C. M., & Ussa-Pérez, D. A. (Eds.). (2023). Guía para la colecta de muestras biológicas de especies silvestres para análisis genéticos (Versión 1.0). Universidad de Antioquia.',
      link: 'https://www.entropika.org/_files/ugd/beb95d_82c3f05cb21a465b8e0f5e7656b4a04d.pdf',
    },
    {
      referencia:
        'Tovar García, J. D., & Acevedo-Charry, O. (2021). Conjunto de datos de monitoreo acústico pasivo en la Reserva Natural Los Yátaros, Gachantivá, Boyacá, Colombia. Biota Colombiana, 22(1), 200–208.',
      link: 'https://doi.org/10.21068/c2021.v22n01a13',
    },
    {
      referencia:
        'Villarreal, H., Álvarez, M., Córdoba, S., Escobar, F., Fagua, G., Gast, F., Mendoza, H., Ospina, M., & Umaña, A. M. (2004). Manual de métodos para el desarrollo de inventarios de biodiversidad. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: 'https://www.zin.ru/Animalia/Coleoptera/pdf/villareal_et_al_2004.pdf',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Jonathan Adié Villafañe',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
