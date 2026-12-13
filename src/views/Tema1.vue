<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-4
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Planeación de la siembra y gestión de riesgos
    .bloque-texto-g.tema1-bloque-inicial.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 La siembra de un cultivo comienza antes de que la primera semilla llegue al suelo. La disponibilidad de insumos, las condiciones del lote, el estado de los equipos y la organización del personal influyen en la posibilidad de realizar la labor en el momento previsto. Una demora en la entrega de la semilla o una falla en la sembradora puede reducir el tiempo disponible y obligar a reorganizar las jornadas de trabajo.

    p.mb-4 Incluso en una misma finca, dos lotes pueden requerir decisiones diferentes. Después de una lluvia, uno puede estar en condiciones adecuadas para sembrar, mientras el otro conserva demasiada humedad para el tránsito de la maquinaria. Anticipar estas variaciones permite ajustar el orden de trabajo, preparar alternativas y proteger tanto al personal como al suelo y a las fuentes de agua cercanas.

    p.mb-4 Como contexto para comprender cómo se organiza una jornada de siembra, esta línea de tiempo relaciona las decisiones de la temporada con las condiciones que se comprueban en campo:

    .row.justify-content-center
      .col-sm-6.col-lg-3.mb-4.mb-lg-0
        .tarjeta.tema1-tarjeta-jornada.p-4.h-100
          figure.mb-3
            img.tema1-icono.tema1-icono--base(src='@/assets/curso/temas/t1/img2.svg', alt='Bandejas con plántulas que representan la planeación de la temporada')
            img.tema1-icono.tema1-icono--hover(src='@/assets/curso/temas/t1/img2_1.svg', alt='', aria-hidden='true')
          h4.text-center Al planear la temporada
          p.mb-0 Se define qué cultivo se sembrará, en cuáles lotes y cuántas hectáreas se destinarán a la labor. Con esta información se estiman las necesidades de semilla, maquinaria y personal.

      .col-sm-6.col-lg-3.mb-4.mb-lg-0
        .tarjeta.tema1-tarjeta-jornada.p-4.h-100
          figure.mb-3
            img.tema1-icono.tema1-icono--base(src='@/assets/curso/temas/t1/img3.svg', alt='Planta y listas de verificación para preparar la jornada')
            img.tema1-icono.tema1-icono--hover(src='@/assets/curso/temas/t1/img3_1.svg', alt='', aria-hidden='true')
          h4.text-center Antes de la jornada
          p.mb-0 Se confirma la disponibilidad de los insumos y del equipo. También se asignan los responsables, se organiza el abastecimiento y se establece el orden previsto de los lotes.

      .col-sm-6.col-lg-3.mb-4.mb-sm-0
        .tarjeta.tema1-tarjeta-jornada.p-4.h-100
          figure.mb-3
            img.tema1-icono.tema1-icono--base(src='@/assets/curso/temas/t1/img4.svg', alt='Técnica de campo verificando las condiciones al iniciar la jornada')
            img.tema1-icono.tema1-icono--hover(src='@/assets/curso/temas/t1/img4_1.svg', alt='', aria-hidden='true')
          h4.text-center Al iniciar la jornada
          p.mb-0 Se comprueba si las condiciones del suelo permiten comenzar en el lote programado. Si el terreno está demasiado húmedo, se evalúa si otro lote está en condiciones adecuadas o si es necesario aplazar la labor.

      .col-sm-6.col-lg-3
        .tarjeta.tema1-tarjeta-jornada.p-4.h-100
          figure.mb-3
            img.tema1-icono.tema1-icono--base(src='@/assets/curso/temas/t1/img5.svg', alt='Lote cultivado que representa el cierre y registro de la jornada')
            img.tema1-icono.tema1-icono--hover(src='@/assets/curso/temas/t1/img5_1.svg', alt='', aria-hidden='true')
          h4.text-center Al cerrar la jornada
          p.mb-0 Se registra el área sembrada, se compara con lo programado y se anotan las novedades. Si quedan hectáreas pendientes, se actualiza la programación de las jornadas siguientes.

    Separador
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.1 Planeación de la siembra: concepto, función, tipos, características y aplicaciones

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-8.mb-4.mb-lg-0.order-2.order-lg-1
        .cajon.color-secundario.p-4.mb-4
          p.mb-0 La planeación de la siembra consiste en definir con anticipación qué se va a sembrar, dónde, cuándo, con qué recursos y quién se encargará de cada tarea. Su función es coordinar las decisiones agronómicas y operativas. Por ejemplo, una vez definido el cultivo y el área, se puede estimar la cantidad de semilla y establecer cuándo deben estar disponibles la maquinaria y el personal.
        p.mb-0 La planeación puede organizarse en tres niveles. La tabla 1 muestra cómo se relacionan en una finca que se prepara para sembrar maíz en dos lotes. La decisión sobre el área orienta la asignación de recursos, y esa asignación permite organizar las tareas de cada jornada:
      .col-lg-4.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src='@/assets/curso/temas/t1/img6.png', alt='')

    .titulo-sexto.color-acento-contenido
      h5 Tabla 1.
      span Niveles de planeación de la siembra

    .tabla-a.color-acento-contenido.tema1-tabla.mb-4
      table
        thead
          tr
            th Nivel
            th Qué define
            th Aplicación en la finca
        tbody
          tr
            td Estratégico.
            td El cultivo, el área y los objetivos de la temporada.
            td Definir que se sembrarán 24 hectáreas de maíz en dos lotes.
          tr
            td Táctico.
            td La distribución de recursos y la programación general de la labor.
            td Calcular los insumos, reservar la sembradora y asignar al personal.
          tr
            td Operativo.
            td Las tareas, los responsables y las condiciones de trabajo de cada jornada.
            td Confirmar el lote de inicio, revisar las condiciones del suelo y registrar el avance del día.

    p.mb-0 Un plan debe ser anticipado para conseguir los recursos a tiempo, viable para ajustarse a la capacidad real de trabajo, flexible para responder a imprevistos y verificable para comparar lo programado con lo ejecutado. Estas características se reflejan en decisiones concretas. Si la sembradora solo estará disponible durante cuatro días, el responsable puede comprobar si ese tiempo alcanza para atender ambos lotes y prever una alternativa si resulta insuficiente.

    Separador
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.2 Ventana de siembra, días aptos y programación de actividades

    .row.g-0.tema1-ventana.mb-4
      .col-lg-5
        img.tema1-ventana__imagen(src='@/assets/curso/temas/t1/img7.png', alt='Personal de campo revisando un cultivo durante la planeación de la siembra')
      .col-lg-7
        .tema1-ventana__contenido.p-4.h-100
          p La ventana de siembra es el periodo recomendado para establecer un cultivo en una zona. Para definirla se tienen en cuenta el calendario agrícola, el comportamiento del clima, los requerimientos del cultivo y las recomendaciones técnicas de la región. Su propósito es ubicar el establecimiento del cultivo en condiciones favorables para su desarrollo.
          .row
            .col-auto.d-none.d-lg-block
              img.tema1-dia-icono(src='@/assets/curso/temas/t1/img8.svg', alt='Día soleado y cultivo en crecimiento')
            .col
              p.mb-0 Dentro de esa ventana, un día apto es aquel en el que las condiciones del lote permiten sembrar. Una fecha puede estar dentro del periodo recomendado y, aun así, ser poco adecuada para trabajar si una lluvia reciente dejó el terreno demasiado húmedo. La ventana sirve para organizar la labor con anticipación. La revisión del lote ayuda a decidir si puede ejecutarse en la jornada prevista.

    .row.justify-content-center.align-items-center
      .col-lg-8
        .tema1-titulo-pastilla.rounded-pill.py-2.text-center.mb-4
          span Para convertir la ventana de siembra en un cronograma, se relacionan tres decisiones:

    .row.justify-content-center
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Orden de los lotes')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t1/img9.png', alt='Trabajadora revisando las condiciones del terreno en un lote')
          .crd_hover_txt--body
            h5.t1.mb-3 Orden de los lotes
            h5.t2.mb-3 Orden de los lotes
            p.mb-0 Se revisan las condiciones del terreno, el acceso y la distancia entre lotes. Si el primero queda demasiado húmedo, se puede priorizar otro que esté en condiciones adecuadas y reorganizar el recorrido del equipo.

      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Área por jornada')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t1/img10.png', alt='Lote organizado en surcos para calcular el área de trabajo')
          .crd_hover_txt--body
            h5.t1.mb-3 Área por jornada
            h5.t2.mb-3 Área por jornada
            p.mb-0 Se estima cuántas hectáreas pueden sembrarse según la capacidad del equipo y el tiempo disponible. Al programar la labor se consideran los tiempos de abastecimiento, desplazamiento y verificación.

      .col-md-6.col-lg-4
        .crd_hover_txt(tabindex='0', role='group', aria-label='Margen para imprevistos')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t1/img11.png', alt='Lote con acumulación de agua después de una lluvia')
          .crd_hover_txt--body
            h5.t1.mb-3 Margen para imprevistos
            h5.t2.mb-3 Margen para imprevistos
            p.mb-0 Se identifica una alternativa para responder a lluvias, retrasos de insumos o fallas de la maquinaria. Esto puede implicar reservar otra jornada apta o confirmar la disponibilidad de un equipo de apoyo.

    Separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.3 Cálculo de recursos y selección preliminar de equipos

    p.mb-4 El cálculo de recursos comienza con el área por sembrar, la población objetivo y el tiempo disponible. La población objetivo indica cuántas plantas se espera establecer por hectárea. Para calcular la cantidad de semilla se consideran también el porcentaje de germinación del lote de semillas y las pérdidas previstas en campo. La planeación incluye el fertilizante previsto, el personal, el combustible y el tiempo necesario para ejecutar la labor.

    .tema1-seleccion-equipo.mb-4
      img.tema1-seleccion-equipo__imagen(src='@/assets/curso/temas/t1/img12.png', alt='Tractor y equipo de cómputo utilizados para planear la labor en un cultivo')
      .tema1-seleccion-equipo__contenido.p-4
        p.mb-0 La selección preliminar de equipos permite identificar qué combinación de tractor, sembradora y equipos de apoyo se ajusta al trabajo. Se consideran el cultivo, el sistema de dosificación, la distancia entre surcos, las condiciones del terreno y la capacidad efectiva de la sembradora. También se revisan la compatibilidad con el tractor, el estado del equipo, sus necesidades de mantenimiento y las fechas en que estará disponible.

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ejemplo aplicado al lote de maíz

    .tema1-ejemplo-lote.p-4.mb-4
      .row.align-items-stretch.justify-content-center
        .col-lg-4.col-8.mb-4.mb-lg-0
          img(src='@/assets/curso/temas/t1/img13.png', alt='Cultivo de maíz con representación gráfica de datos para la planeación')
        .col-lg-7
          p Una finca debe sembrar #[strong 24 hectáreas de maíz] y dispone de una sembradora con una capacidad efectiva estimada de #[strong 0,8 hectáreas por hora]. Para determinar el tiempo necesario, se divide el área entre la capacidad efectiva del equipo:
          .tema1-calculo.p-4.mb-3
            .tema2-calculo__operacion
              span 24 ha
              span.mx-2 ÷
              span 0.8
              span.tema2-fraccion.mx-2
                span.tema2-fraccion__numerador ha
                span.tema2-fraccion__denominador h
              span.mx-2 =
              strong 30 horas
          .cajon.color-secundario.p-4
            p.mb-0 Si la finca #[strong tiene cuatro días aptos de siete horas de trabajo cada uno], dispone de #[strong 28 horas]. A ese ritmo, la sembradora cubriría #[strong 22,4 hectáreas] y quedarían #[strong 1,6 hectáreas pendientes]. Con este resultado, el responsable puede ajustar la programación antes de iniciar la labor, por ejemplo, reservando otra jornada apta o evaluando la disponibilidad de un equipo de apoyo.

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Programación del abastecimiento en el lote

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-5.col-8.mb-4.mb-lg-0
        img(src='@/assets/curso/temas/t1/img14.png', alt='Persona calculando los recursos necesarios para una jornada de siembra')
      .col-lg-7
        p El área que se espera sembrar en una jornada permite calcular cuánta semilla y cuánto fertilizante deben estar disponibles. En el caso del maíz, si la sembradora cubre 0,8 ha/h y se dispone de 7 horas de trabajo, el área prevista es de 5,6 ha. Con una necesidad de 24 kg de semilla por hectárea, se requieren 134,4 kg de semilla para esa jornada. Si la dosis prevista de fertilizante es de 120 kg/ha, también se necesitan 672 kg de producto.
        .cajon.color-primario.p-4.mb-4
          p.mb-0 Para organizar las recargas, se compara ese consumo con la capacidad útil de las tolvas. Con esa información se define cuánto material llevar al punto de abastecimiento y en qué momento reponerlo. Al finalizar la jornada, se compara el consumo previsto con el registrado y se ajusta la entrega de insumos para el área que queda pendiente.
        p.mb-0 Antes de iniciar la labor, el personal responsable puede revisar en campo el orden de trabajo, las condiciones del lote y la disponibilidad de la maquinaria. La siguiente figura ilustra ese momento de coordinación entre la técnica de campo y el operador:
    
    .row.justify-content-center.align-items-center
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 1.
          span Preparación de la jornada de siembra en campo
        figure
          img.tema1-figura-jornada(src='@/assets/curso/temas/t1/img15.png', alt='Técnica de campo y operador coordinando la jornada junto a un tractor y una sembradora')

    Separador
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.4 Normativa de seguridad y salud en el trabajo: ergonomía y elementos de protección personal

    p.mb-4 La seguridad y salud en el trabajo busca prevenir lesiones y enfermedades asociadas a las condiciones laborales. En la planeación de la siembra, esto implica identificar los peligros de cada tarea, valorar los riesgos y definir medidas de control antes de iniciar la jornada. Entre las situaciones que requieren atención están el tránsito de maquinaria, la manipulación de cargas y el contacto con semillas tratadas.

    p.mb-4 Los siguientes ejemplos relacionan las tareas de la jornada con las medidas que se pueden prever desde la planeación:

    SlyderB.tema1-slyder.p-4.mb-4(:datos='datosSlyder')

    .row.align-items-center.justify-content-center.mb-4
      .col-auto.mb-3.mb-md-0.d-none.d-lg-block
        img.tema1-decisiones__icono(src='@/assets/curso/temas/t1/img19.svg', alt='Decisiones de seguridad incorporadas al plan de trabajo')
      .col-md-9
        .tema1-decisiones__texto.p-3
          p.mb-0 Estas decisiones se incorporan al plan de trabajo al definir qué recursos se necesitan, quién verifica su disponibilidad y qué condiciones deben comprobarse antes de comenzar.

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Protección durante el manejo de agroinsumos

    .row.align-items-stretch
      .col-lg-4.mb-4.mb-lg-0
        img.tema1-proteccion-imagen(src='@/assets/curso/temas/t1/img20.png', alt='Mano protegida con guante manipulando un producto para uso agrícola')
      .col-lg-8
        .cajon.color-secundario.p-4.mb-4
          p.mb-0 La protección se define según el producto y la tarea. Durante el almacenamiento se comprueban el estado de los envases, la legibilidad de las etiquetas y las condiciones del lugar. En la preparación de una mezcla puede haber contacto con el producto concentrado. Durante la aplicación y la limpieza se consideran la exposición al líquido pulverizado, las salpicaduras y los residuos que quedan en el equipo.
        p.mb-0 Antes de asignar estas tareas, se consultan la etiqueta y la ficha de datos de seguridad para identificar los elementos de protección requeridos y las medidas aplicables en caso de derrame o exposición. En el plan de trabajo se deja definido quién prepara la mezcla, quién opera el equipo y quién verifica las condiciones del área antes de iniciar.

    Separador
    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.5 Normativa ambiental: clasificación y disposición de residuos y función de las entidades competentes

    .row.g-0.tema1-ambiental.mb-4
      .col-lg-7
        .tema1-ambiental__contenido.p-4.h-100
          p La normativa ambiental establece disposiciones para proteger los recursos naturales, prevenir la contaminación y gestionar los residuos. En una jornada de siembra, su aplicación comienza al prever los lugares de abastecimiento, las condiciones de almacenamiento temporal y la ruta de entrega de los residuos que se generen. Organizar estas tareas desde el inicio facilita la separación de los materiales en el lugar donde se producen.
          .row.align-items-center
            .col-auto.d-none.d-lg-block
              img.tema1-ambiental__icono(src='@/assets/curso/temas/t1/img21.svg', alt='Clasificación y manejo adecuado de residuos')
            .col
              p.mb-0 Para elegir la ruta de manejo, se identifica el residuo y se comprueba si estuvo en contacto con alguna sustancia peligrosa. La tabla 2 presenta ejemplos de residuos que pueden generarse durante el alistamiento o la ejecución de la siembra y muestra cómo cambia su manejo según la clasificación:
      .col-lg-5
        img.tema1-ambiental__imagen(src='@/assets/curso/temas/t1/img22.png', alt='Productora rural revisando criterios ambientales para la actividad agrícola')

    .titulo-sexto.color-acento-contenido
      h5 Tabla 2.
      span Clasificación y manejo de residuos generados durante la siembra

    .tabla-a.color-acento-contenido.tema1-tabla.mb-4
      table
        thead
          tr
            th Clasificación
            th Ejemplo
            th Manejo previsto
        tbody
          tr
            td Aprovechable.
            td Cartón limpio y seco del embalaje exterior de insumos.
            td Separarlo en el lugar donde se genera y entregarlo por la ruta de aprovechamiento disponible.
          tr
            td No aprovechable.
            td Papel de uso general sucio y sin contacto con sustancias peligrosas.
            td Separarlo y entregarlo por la ruta de recolección ordinaria correspondiente.
          tr
            td Peligroso sujeto a posconsumo.
            td Envases, empaques o embalajes contaminados con plaguicidas.
            td Mantenerlos separados y entregarlos según las condiciones del programa de devolución aplicable.
          tr
            td Peligroso que requiere gestión diferenciada.
            td Material absorbente usado para contener un derrame de combustible.
            td Identificarlo, almacenarlo temporalmente según el procedimiento aplicable y coordinar su entrega a un gestor autorizado.

    .bloque-texto-g.tema1-bloque-ambiental.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 En Colombia, el #[strong Ministerio de Ambiente y Desarrollo Sostenible] formula políticas y expide reglamentación ambiental en el ámbito nacional. Las #[strong Corporaciones Autónomas Regionales (CAR)] ejercen funciones de autoridad ambiental dentro de sus jurisdicciones. Para gestionar un residuo, la finca identifica la autoridad competente según su ubicación y coordina la entrega con el programa de devolución o el gestor autorizado, según corresponda. Así, desde la planeación quedan definidos el responsable de la separación, el lugar de almacenamiento temporal y la ruta de entrega.

    Separador
    #t_1_6.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 1.6 Selección de agroinsumos y condiciones para su aplicación

    .row.align-items-center.mb-4
      .col-auto.d-none.d-lg-block
        img.tema1-agroinsumos-icono(src='@/assets/curso/temas/t1/img24.svg', alt='Selección de productos e insumos agrícolas')
      .col
        p.mb-0 Los agroinsumos son productos que se utilizan para atender necesidades del cultivo, como aportar nutrientes, proteger las plantas o complementar una aplicación. Pueden clasificarse según su finalidad, composición, formulación y forma de uso. La selección parte del diagnóstico del lote y de la identificación del producto adecuado para el cultivo y el objetivo de la labor.

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Información del producto y preparación de la mezcla

    p.mb-4 La revisión previa permite determinar si el producto puede utilizarse en el cultivo, qué condiciones deben cumplirse y cómo se debe preparar. Para ello se consultan los siguientes aspectos:

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-4.col-8.mb-4.mb-lg-0
        img(src='@/assets/curso/temas/t1/img25.png', alt='Persona con guantes revisando el envase de un producto agrícola')
      .col-lg-8
        AcordionA.tema1-acordeon(tipo='b', clase-tarjeta='tarjeta tema1-acordeon__tarjeta')
          .row(titulo='Etiqueta e información toxicológica')
            .col-12
              p.mb-0 Se revisan el uso autorizado, la dosis, las restricciones de aplicación y las indicaciones de protección. En los productos que lo requieran, se consultan las advertencias de peligro, las vías de exposición, el periodo de reingreso y el intervalo entre la aplicación y la cosecha. La ficha de datos de seguridad amplía la información sobre el manejo y la respuesta ante incidentes.
          .row(titulo='Almacenamiento y manejo')
            .col-12
              p.mb-0 Se comprueba que los productos estén identificados, dentro de sus envases originales y en condiciones adecuadas de almacenamiento. Antes de retirar un producto, se revisan el estado del envase, la identificación del lote y la cantidad requerida para la jornada.
          .row(titulo='Calidad del agua')
            .col-12
              p.mb-0 Se evalúan aspectos físicos, como la turbidez y la presencia de sedimentos, y aspectos químicos, como el pH y la dureza, de acuerdo con los requisitos del producto. El agua visiblemente clara también puede requerir comprobaciones. La filtración retira partículas, mientras que el pH y la dureza se evalúan por separado.
          .row(titulo='Orden de mezclado')
            .col-12
              p.mb-0 El orden de incorporación depende de las formulaciones y de las instrucciones aplicables a los productos. Antes de cargar el tanque, se confirma que la combinación esté permitida y se revisan los requisitos de agitación y compatibilidad. Si se indica una prueba de compatibilidad física, se realiza antes de preparar el volumen completo.

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Evaluación de las condiciones para iniciar la labor

    p.mb-4 En el lote se revisan la velocidad y la dirección del viento, la presencia de ráfagas, la temperatura, la humedad relativa y la probabilidad de lluvia. La dirección del viento permite identificar si las gotas podrían desplazarse hacia áreas sensibles. La temperatura y la humedad del aire influyen en la evaporación, mientras que el pronóstico de lluvia se compara con las indicaciones del producto sobre el tiempo que debe transcurrir después de la aplicación.

    .row.align-items-center.justify-content-center.mb-4
      .col-lg-11.mb-3.mb-md-0
        .tema1-decisiones__texto.p-2.px-4
          p.mb-0 El contenido de humedad del suelo se revisa para determinar si el equipo puede transitar y, cuando la aplicación se dirige al suelo, si las condiciones son adecuadas para el producto. En una aplicación foliar también se observa si hay rocío o agua sobre las hojas. Estas comprobaciones se actualizan durante la jornada cuando cambian las condiciones.
      .col-lg-1.d-none.d-lg-block
        img.tema1-decisiones__icono(src='@/assets/curso/temas/t1/img26.svg', alt='Verificación de las condiciones del cultivo antes de la aplicación')

    .titulo-pastilla.tema1-pastilla.mb-4
      .tema1-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ejemplo aplicado al lote de maíz

    .row.g-0.tema1-ejemplo-aplicacion.mb-4
      .col-lg-4
        img.tema1-ejemplo-aplicacion__imagen(src='@/assets/curso/temas/t1/img27.png', alt='Cultivo de maíz en condiciones de campo')
      .col-lg-8
        .tema1-ejemplo-aplicacion__texto.p-4.h-100
          p.mb-0 La finca tiene programada una aplicación foliar. Al llegar al lote, el viento cambia de dirección y se orienta hacia una zona sensible. Además, se pronostica lluvia durante el periodo que exige la etiqueta. Con estos datos, el responsable aplaza la preparación de la mezcla y vuelve a revisar las condiciones antes de reprogramar la labor. Registra el motivo del aplazamiento para que el personal y los insumos estén disponibles cuando se pueda trabajar.

    .row.g-0.tema2-reflexion.mb-4
      .col-lg-1.tema2-reflexion__icono.p-3
        img(src='@/assets/curso/temas/t2/img23.svg', alt='Persona analizando información para tomar una decisión')
      .col.tema2-reflexion__contenido.p-4
          h5 Para reflexionar
          p.mb-0 Una finca debe sembrar 24 hectáreas de maíz y ya tiene el personal, la semilla y la maquinaria listos. Sin embargo, una lluvia durante la noche dejó el primer lote demasiado húmedo para el tránsito de la sembradora. ¿Qué información revisaría antes de decidir si inicia en otro lote o aplaza la jornada? ¿Qué ajustes haría al plan para aprovechar los días aptos y proteger al personal y al suelo?
</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    datosSlyder: [
      {
        titulo: 'Organización del tránsito de maquinaria',
        texto:
          'Durante el abastecimiento de la sembradora pueden coincidir el tractor y el personal de apoyo. Definir las zonas de circulación y los puntos de cargue ayuda a mantener al personal fuera de las trayectorias de la maquinaria.',
        imagen: '@/assets/curso/temas/t1/img16.png',
      },
      {
        titulo: 'Aplicación de la ergonomía',
        texto:
          'La ergonomía adapta las tareas y las condiciones de trabajo a las personas. Si el llenado de la tolva exige transportar bultos repetidamente, se puede acercar el punto de abastecimiento o prever una ayuda mecánica. Estas medidas reducen la distancia de traslado y la manipulación manual de cargas.',
        imagen: '@/assets/curso/temas/t1/img17.png',
      },
      {
        titulo: 'Selección de elementos de protección personal',
        texto:
          'Los elementos se eligen según los riesgos de cada tarea. Para manipular semillas tratadas, se revisan las indicaciones de la etiqueta, la ficha de datos de seguridad cuando corresponda y el procedimiento de trabajo de la finca. La protección personal complementa las demás medidas de control aplicadas a la operación.',
        imagen: '@/assets/curso/temas/t1/img18.png',
      },
    ],
  }),
}
</script>
