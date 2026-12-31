export default {
  global: {
    Name: 'Siembra mecanizada y de precisión de cultivos',
    Description:
      'Este componente aborda la planeación, ejecución, verificación y mejora de la siembra mecanizada y de precisión. Incluye semillas, germinación, parámetros de siembra, selección de equipos, calibración, ajustes y operación de la sembradora abonadora. También desarrolla la siembra en media montaña y a tasa variable, la seguridad laboral, la gestión ambiental y la elaboración de registros e informes.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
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
        titulo: 'Planeación de la siembra y gestión de riesgos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Planeación de la siembra: concepto, función, tipos, características y aplicaciones',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Ventana de siembra, días aptos y programación de actividades',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Cálculo de recursos y selección preliminar de equipos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo:
              'Normativa de seguridad y salud en el trabajo: ergonomía y elementos de protección personal',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo:
              'Normativa ambiental: clasificación y disposición de residuos y función de las entidades competentes',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Selección de agroinsumos y condiciones para su aplicación',
            hash: 't_1_6',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Calidad de la semilla, germinación y parámetros de siembra',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Semilla: concepto, partes, tipos, selección y clasificación',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Manejo, rotulado, medidas sanitarias y tratamientos de la semilla',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Pruebas de germinación: finalidad, materiales, métodos y procedimiento',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Cálculo e interpretación del porcentaje de germinación',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo:
              'Parámetros de siembra: profundidad, distancias, densidad y población objetivo',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo:
              'Pérdidas por germinación y en campo, peso de mil semillas y cálculo de la cantidad de semilla',
            hash: 't_2_6',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Selección, calibración y ajustes de la sembradora abonadora',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Equipos de siembra: concepto, función, tecnologías, tipos y aplicaciones',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo:
              'Criterios de selección, sistemas y componentes, consulta de manuales y mantenimiento',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Calibración: concepto, finalidad, tipos y métodos de comprobación',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo:
              'Calibración de la dosificación de semillas y fertilizante en siembra de precisión y a chorrillo',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo:
              'Transmisión por engranajes: relaciones de transmisión y cálculo de sitios de siembra, distancia y población',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo:
              'Ajustes del tren de siembra, regulación de la profundidad y comprobación de los resultados',
            hash: 't_3_6',
          },
          {
            numero: '3.7',
            titulo: 'Equipos de aplicación líquida y selección de boquillas',
            hash: 't_3_7',
          },
          {
            numero: '3.8',
            titulo: 'Calibración de boquillas y regulación del equipo',
            hash: 't_3_8',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo:
          'Operación de la sembradora abonadora y siembra en media montaña',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Alistamiento, métodos de operación y cierre de la labor',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Selección de la velocidad y su efecto en la calidad de la siembra',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Sistemas de guiado, monitores de siembra y sensores',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Capacidad de trabajo y eficiencia de campo',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo:
              'Siembra en media montaña: características del terreno, métodos y criterios de selección del equipo',
            hash: 't_4_5',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Siembra a tasa variable y configuración de la dosificación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Siembra a tasa variable: concepto y aplicaciones',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'Variabilidad espacial, determinación de la densidad por zona y cálculo del suministro de semilla',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo:
              'Sistemas de dosificación a tasa variable: tipos, componentes y funcionamiento',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo:
              'Configuración del sistema: técnicas, procedimientos, criterios de operación, <em>firmware</em> y <em>software</em>',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo:
              'Comprobación de la tasa aplicada y evaluación de los resultados',
            hash: 't_5_5',
          },
          {
            numero: '5.6',
            titulo: 'Configuración y aplicación de agroinsumos a tasa variable',
            hash: 't_5_6',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Verificación, registros, informes y mejora de la siembra',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo:
              'Verificación de la siembra: concepto, importancia, tipos y momentos de control',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo:
              'Métodos de muestreo, procedimientos de verificación e identificación de fallas',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo:
              'Registros de siembra: finalidad, tipos, formatos, diligenciamiento y uso para la trazabilidad',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo:
              'Acciones de mejora: concepto, importancia, análisis de causas, ajustes y comprobación de su efecto',
            hash: 't_6_4',
          },
          {
            numero: '6.5',
            titulo:
              'Informe técnico de siembra: finalidad, estructura y redacción',
            hash: 't_6_5',
          },
          {
            numero: '6.6',
            titulo: 'Evaluación de la uniformidad de aplicación',
            hash: 't_6_6',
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
        download: 'downloads/722105_CF14_CFA.zip',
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
      termino: 'Agroinsumo',
      significado:
        'Producto utilizado en la producción agrícola para aportar nutrientes, proteger el cultivo o complementar una aplicación.',
    },
    {
      termino: 'Boquilla',
      significado:
        'Componente del equipo de pulverización que regula la salida del líquido y forma el patrón de aspersión. Su tipo, tamaño y presión de trabajo influyen en el caudal y el tamaño de las gotas.',
    },
    {
      termino: 'Calibración',
      significado:
        'Procedimiento para comprobar y ajustar que la sembradora entregue la cantidad de semilla o fertilizante deseada.',
    },
    {
      termino: 'Densidad de siembra',
      significado:
        'Cantidad de semilla que se siembra por unidad de área o de longitud, en kilogramos o semillas.',
    },
    {
      termino: 'Dosificador',
      significado:
        'Mecanismo de la sembradora que separa y entrega la semilla o el fertilizante en la cantidad programada.',
    },
    {
      termino: 'Emergencia',
      significado: 'Aparición de la plántula sobre la superficie del suelo.',
    },
    {
      termino: 'Germinación',
      significado:
        'Proceso por el cual el embrión de la semilla reanuda su crecimiento y forma una plántula.',
    },
    {
      termino: 'Mapa de prescripción',
      significado:
        'Archivo georreferenciado que asigna una densidad de siembra o una dosis de aplicación a cada zona de manejo del lote.',
    },
    {
      termino: 'Población objetivo',
      significado:
        'Número de plantas que se espera establecer por unidad de superficie, generalmente expresado en plantas por hectárea.',
    },
    {
      termino: 'Relación de transmisión',
      significado:
        'Número de vueltas que da el eje conducido por cada vuelta del eje conductor, según la convención utilizada en el componente. En una etapa de cadena y piñones, se calcula dividiendo los dientes del piñón conductor entre los del conducido.',
    },
    {
      termino: 'Rueda motriz',
      significado:
        'Rueda de la sembradora que, al girar sobre el suelo, acciona los dosificadores.',
    },
    {
      termino: 'Tasa variable',
      significado:
        'Aplicación de dosis o densidades diferentes según las características de cada zona del lote.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Capacidad de reconstruir qué se utilizó, dónde, cuándo y en qué condiciones se realizó la labor, a partir de registros que vinculan el lote de terreno, los insumos y las verificaciones.',
    },
    {
      termino: 'Tren de siembra',
      significado:
        'Conjunto de órganos de la sembradora que cortan, abren el surco, depositan la semilla y lo cierran.',
    },
    {
      termino: 'Uniformidad de aplicación',
      significado:
        'Grado de regularidad con que se distribuye el líquido pulverizado sobre el área objetivo.',
    },
  ],
  referencias: [
    {
      referencia:
        'Cid, R. & Masiá, G. (2011). Manual para agroaplicadores. Uso responsable y eficiente de fitosanitarios. Ediciones INTA.',
      link: '',
    },
    {
      referencia:
        'Ciro Basto, P. C. & Villegas Estrada, B. (2009). Mis buenas prácticas agrícolas. Guía para agroempresarios. Corporación Colombia Internacional.',
      link: '',
    },
    {
      referencia:
        'Ferrari, H. & Ferrari, C. (2011). Manual de equipos para la siembra de granos. Instituto Nacional de Tecnología Agropecuaria, Estación Experimental Agropecuaria Concepción del Uruguay.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2024). Resolución 15141 de 2024, por la cual se establecen los requisitos y condiciones para la producción, importación, exportación y almacenamiento de semillas producto del mejoramiento genético para la investigación, comercialización y siembra en el país, así como el registro de las Unidades de Evaluación Agronómica y/o Unidades de Investigación en Fitomejoramiento y se dictan otras disposiciones. Diario Oficial n.º 52.918.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2015). Decreto 1076 de 2015, por medio del cual se expide el Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible, Escobar Ocampo, D., Neira Cuéllar, C., López Miranda, C., Alarcón Mora, R., Uscátegui Ruiz, N. & Blanco Redondo, M. (2024). Guía ambiental para la gestión de los plaguicidas químicos de uso agrícola (PQUA) en Colombia. Ministerio de Ambiente y Desarrollo Sostenible.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2015). Decreto 1072 de 2015, por medio del cual se expide el Decreto Único Reglamentario del Sector Trabajo.',
      link: '',
    },
    {
      referencia:
        'Musso, J., Madio, L. & Heredia, F. (2010). Dosificación variable de insumos en maíz. En Revista Técnica Especial: Agricultura de Precisión y Manejo por Ambientes. Asociación Argentina de Productores en Siembra Directa.',
      link: '',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura. (2011). Semillas en emergencias. Manual técnico (Estudio FAO Producción y Protección Vegetal n.º 202).',
      link: '',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura. (2018). Guía de buenas prácticas para la gestión y uso sostenible de los suelos en áreas rurales.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez ',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Jorge Enrique Rodríguez Vargas',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Andrés Felipe Velandia Espitia ',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jose Yobani Penagos Mora',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Veimar Celis Meléndez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Ernesto Navarro Jaimes ',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'María Fernanda Pineda Mora',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Jorge Bustos Gómez',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia Creative Commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
