<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Siembra a tasa variable y configuración de la dosificación

    .bloque-texto-g.tema5-bloque-apertura.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 En un mismo lote de maíz, algunos sectores conservan mejor la humedad, mientras que otros tienen suelos menos profundos o se secan con mayor rapidez. Estas diferencias pueden modificar la cantidad de plantas que el terreno puede sostener. La siembra a tasa variable permite adaptar la cantidad de semilla a las condiciones de cada zona, siempre que exista una razón agronómica para ajustar la densidad.

    p.mb-0 La decisión comienza con el reconocimiento del lote y se traduce en un mapa con las dosis que debe aplicar la sembradora. Durante el trabajo se comprueba si el equipo cambia la tasa donde corresponde y deposita la cantidad prevista. Después de la emergencia y la cosecha, los resultados permiten decidir si conviene mantener o ajustar la prescripción.

    Separador
    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.1 Siembra a tasa variable: concepto y aplicaciones

    p.mb-4 La siembra a tasa variable consiste en modificar la cantidad de semillas por unidad de superficie según la zona del lote. En un sistema automático basado en mapas, un receptor satelital determina la posición de la máquina y la terminal consulta la dosis asignada a ese lugar. El controlador ajusta el accionamiento de los dosificadores para entregar la tasa correspondiente mientras la sembradora avanza.

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-6.col-9.mb-4.mb-lg-0
        img.tema5-seccion-imagen(src='@/assets/curso/temas/t5/img2.png', alt='')
      .col-lg-6
        .cajon.color-secundario.h-100.p-4
          p.mb-0 Esta técnica puede utilizarse cuando hay diferencias de suelo, disponibilidad de agua o respuesta del cultivo que justifican probar distintas densidades. Por ejemplo, si un sector presenta limitaciones recurrentes de humedad, se puede evaluar una densidad menor para reducir la competencia entre plantas. En otro sector, con mejores condiciones para sostener el cultivo, se puede probar una densidad superior si la recomendación para el híbrido y la evidencia local respaldan esa decisión.

    p.mb-4 La siguiente figura muestra cómo se representa una prescripción en el lote de maíz de 24 hectáreas. Cada zona tiene una dosis expresada en semillas por hectárea, que es la unidad utilizada para programar la entrega del equipo:

    .row.justify-content-center.mb-4
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 8.
          span Mapa de prescripción del lote de maíz
        figure.d-none.d-md-block
          img.w-100(src='@/assets/curso/temas/t5/img3.svg', alt='Figura 8 que muestra un lote de maíz dividido en tres zonas de manejo. La zona A tiene una prescripción de 70.000 semillas por hectárea, la zona B de 75.000 y la zona C de 80.000.')
        figure.d-block.d-md-none
          img.w-100(src='@/assets/curso/temas/t5/img3_1.svg', alt='Figura 8 que muestra un lote de maíz dividido en tres zonas de manejo. La zona A tiene una prescripción de 70.000 semillas por hectárea, la zona B de 75.000 y la zona C de 80.000.')

    Separador
    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.2 Variabilidad espacial, determinación de la densidad por zona y cálculo del suministro de semilla

    p.mb-4 La variabilidad espacial es el cambio de las condiciones del suelo o del comportamiento del cultivo entre sectores de un mismo lote. Para identificarla, se pueden combinar mapas de rendimiento de varias cosechas, análisis de suelo, información del relieve y observaciones de campo. Una zona de bajo rendimiento observada en una sola temporada puede deberse a un problema puntual. Antes de convertirla en una zona de manejo, conviene comprobar si esa diferencia se repite y qué factores la explican.

    .row.g-0.align-items-stretch.tema5-panel.mb-4
      .col-lg-7.p-4
        p.mb-0 Una zona de manejo agrupa sectores con condiciones suficientemente similares para aplicar una misma decisión de siembra. Para definir la densidad se considera la población de plantas que se espera establecer, las características del híbrido y las pérdidas previstas. En el caso trabajado, una germinación del 90 % y una pérdida adicional en campo del 4 % dan un factor de establecimiento de 0,90 × 0,96 = 0,864. Así, para establecer 64.800 plantas por hectárea en la zona B, se requieren 64.800 ÷ 0,864 = 75.000 semillas por hectárea. Si las expectativas de establecimiento son distintas entre zonas, se revisa el factor utilizado para cada una.
      .col-lg-5
        img.tema5-panel__imagen(src='@/assets/curso/temas/t5/img4.png', alt='')

    .titulo-pastilla.tema5-pastilla.mb-4
      .tema5-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Delimitación de las zonas de manejo

    p.mb-4 Para delimitar las zonas de manejo, primero se buscan diferencias que se repitan dentro del lote. Los mapas de rendimiento de varias cosechas permiten ubicar sectores con comportamientos distintos. Luego se revisan esos sectores en campo para comprobar si las diferencias coinciden con cambios en la profundidad del suelo, la humedad, el drenaje u otras condiciones que puedan explicar la respuesta del cultivo.

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-4.col-9.mb-4.mb-lg-0
        img.tema5-seccion-imagen(src='@/assets/curso/temas/t5/img5.png', alt='')
      .col-lg-8
        p En el ejercicio de las 24 hectáreas, la zona A reúne los sectores con limitaciones recurrentes de humedad, la zona B representa las condiciones de referencia de la finca y la zona C agrupa los sectores donde vale la pena evaluar una densidad mayor. Una vez delimitadas, se mide el área de cada zona y se comprueba que, en conjunto, cubran la superficie que se va a sembrar. Con esas áreas y las dosis asignadas se calcula el suministro de semilla.
        .cajon.color-primario.p-4
          h5 Ejemplo aplicado al lote de maíz
          p.mb-0 Para el ejercicio, la finca conserva la dosis de referencia de 75.000 semillas por hectárea en la zona B y asigna dosis de 70.000 y 80.000 semillas por hectárea a las zonas A y C, respectivamente. El suministro se calcula multiplicando el área de cada zona por su densidad de siembra. Para expresar el resultado en kilogramos, se utiliza el peso de mil semillas del lote, que es de 320 g.

    p.mb-4 Complementando lo anterior, la tabla 8 reúne estos cálculos y permite determinar cuánta semilla se necesita para cada zona y para el lote completo:

    .titulo-sexto.color-acento-contenido
      h5 Tabla 8.
      span Cálculo del suministro de semilla por zona de manejo

    .tabla-a.color-acento-contenido.tema5-tabla.mb-4
      table
        thead
          tr
            th Zona de manejo
            th Área
            th Densidad prescrita
            th Semillas requeridas
            th Masa de semilla
        tbody
          tr
            td Zona A
            td 6 ha
            td 70.000 semillas/ha
            td 420.000
            td 134,4 kg
          tr
            td Zona B
            td 12 ha
            td 75.000 semillas/ha
            td 900.000
            td 288,0 kg
          tr
            td Zona C
            td 6 ha
            td 80.000 semillas/ha
            td 480.000
            td 153,6 kg
          tr
            td #[strong Total del lote]
            td #[strong 24 ha]
            td #[strong 75.000 semillas/ha en promedio]
            td #[strong 1.800.000]
            td #[strong 576,0 kg]

    .cajon.color-primario.p-4.mb-0
      p.mb-0 En la zona A, 6 × 70.000 = 420.000 semillas. Esta cantidad equivale a 420 grupos de mil semillas. Al multiplicar 420 × 320 g, se obtienen 134.400 g, es decir, 134,4 kg. Con las áreas y las dosis del ejercicio, la finca requiere los mismos 576 kg estimados para la siembra uniforme. En este caso, el cambio está en cómo se distribuye la semilla entre las zonas.

    Separador
    #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.3 Sistemas de dosificación a tasa variable: tipos, componentes y funcionamiento

    p En un sistema basado en mapas, la posición geográfica indica qué tasa corresponde y la velocidad de avance permite convertir esa tasa en una orden para los dosificadores. Por ejemplo, para mantener la misma cantidad de semillas por metro cuando la sembradora avanza más rápido, el sistema debe aumentar la entrega de semillas por unidad de tiempo, dentro del rango de trabajo del equipo.
    p.mb-4 A continuación, se describe la función de los componentes que intervienen desde la lectura de la prescripción hasta la entrega de la semilla:

    .BGF03.p-5.mb-4
      .tema3-metodo-slide
        PasosB.color-acento-botones.p-4
          .row(titulo='')
            .col-lg-6.mb-4.mb-lg-0
              img.w-100(src='@/assets/curso/temas/t5/img6.png', alt='')
            .col-lg-6
              h4 Receptor GNSS y fuente de velocidad
              p.mb-0 El receptor ubica el equipo dentro del lote. La velocidad puede provenir del mismo receptor o de otro sensor compatible, según la configuración de la máquina.
          .row(titulo='')
            .col-lg-6.mb-4.mb-lg-0
              img.w-100(src='@/assets/curso/temas/t5/img7.png', alt='')
            .col-lg-6
              h4 Terminal y controlador
              p.mb-0 La terminal permite cargar y visualizar la prescripción. El controlador utiliza la tasa seleccionada y los datos del equipo para ordenar el giro de los dosificadores. Ambas funciones pueden estar integradas en un mismo sistema.
          .row(titulo='')
            .col-lg-6.mb-4.mb-lg-0
              img.w-100(src='@/assets/curso/temas/t5/img8.png', alt='')
            .col-lg-6
              h4 Accionamiento eléctrico o hidráulico
              p.mb-0 En algunos equipos, un motor eléctrico controla cada cuerpo o grupo de cuerpos. En otros, un motor hidráulico acciona un conjunto de dosificadores. La capacidad de aplicar tasas distintas al mismo tiempo en diferentes partes de la sembradora depende de cómo estén agrupados y controlados los accionamientos.
          .row(titulo='')
            .col-lg-6.mb-4.mb-lg-0
              img.w-100(src='@/assets/curso/temas/t5/img9.png', alt='')
            .col-lg-6
              h4 Sensores de dosificación
              p.mb-0 Según el modelo, registran el giro del dosificador, el paso de las semillas o ambas variables. Estas señales permiten detectar diferencias durante el trabajo y orientan las comprobaciones en el surco.

    p.mb-0 Cuando el equipo cruza de una zona a otra, transcurre un intervalo entre la orden de cambio y la entrega de la nueva dosis. Algunos sistemas permiten compensar ese intervalo según la velocidad de avance y la posición de los cuerpos de siembra respecto de la antena. Una pasada de prueba a través del límite entre dos zonas permite comprobar dónde ocurre el cambio y si el ajuste funciona en las condiciones del lote.

    Separador
    #t_5_4.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.4 Configuración del sistema: técnicas, procedimientos, criterios de operación, #[em firmware] y #[em software]

    p.mb-4 La configuración reúne los datos del lote, la sembradora y el mapa de prescripción. La terminal necesita reconocer el archivo, las unidades de dosis y la ubicación de los cuerpos de siembra para ejecutar el cambio en el lugar previsto. Un mapa bien elaborado puede producir una aplicación incorrecta si se carga con otra unidad o si se selecciona un lote diferente.

    .row.g-0.align-items-stretch.tema5-panel.mb-4
      .col-lg-7.p-4
        p.mb-0 El #[em software] incluye los programas que permiten preparar los mapas, visualizarlos y analizar los datos de la labor. El #[em firmware] es el programa integrado en dispositivos como el receptor, la terminal o el controlador. Antes de actualizar alguno de estos componentes se revisan las versiones compatibles, se respaldan los archivos y las configuraciones y se sigue el procedimiento del fabricante. Después de la actualización se comprueba que los dispositivos se comuniquen y que la terminal reconozca el archivo de prescripción.
      .col-lg-5
        img.tema5-panel__imagen(src='@/assets/curso/temas/t5/img10.png', alt='')

    .titulo-pastilla.tema5-pastilla.mb-4
      .tema5-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para configurar la dosificación a tasa variable

    p.mb-4 La configuración comienza con la revisión del equipo y termina con una prueba del cambio de tasa en campo. La ubicación de las opciones depende del modelo, pero las siguientes comprobaciones permiten verificar que la prescripción esté lista para ejecutarse:

    .BGF05.p-4.px-5.mb-0
      PasosA.color-primario(tipo="n")
        .row.align-items-center
          .col-lg-9.mb-4.mb-lg-0
            h4 Confirmar la compatibilidad del sistema
            p.mb-0 Se verifica que la terminal, el receptor, el controlador y los accionamientos sean compatibles y que el equipo admita la aplicación de tasas variables mediante un mapa.
          .col-lg-3.d-none.d-lg-block
            img.tema5-paso-icono(src='@/assets/curso/temas/t5/img11.svg', alt='')
        .row.align-items-center
          .col-lg-3.d-none.d-lg-block
            img.tema5-paso-icono(src='@/assets/curso/temas/t5/img12.svg', alt='')
          .col-lg-9
            h4 Registrar los datos de la sembradora
            p.text-left.mb-0 Se ingresan el número de cuerpos activos, la separación entre surcos y las medidas que solicita el sistema para calcular la posición de los dosificadores. También se selecciona la fuente de velocidad y se comprueba la calibración de la entrega.
        .row.align-items-center
          .col-lg-9.mb-4.mb-lg-0
            h4 Cargar y revisar la prescripción
            p.mb-0 Se abre el archivo del lote y se comprueba que las zonas coincidan con sus límites, que el mapa cubra el área prevista y que las dosis se interpreten en semillas por hectárea. En el lote de maíz, la terminal debe mostrar las tasas de 70.000, 75.000 y 80.000 semillas por hectárea.
          .col-lg-3.d-none.d-lg-block
            img.tema5-paso-icono(src='@/assets/curso/temas/t5/img13.svg', alt='')
        .row.align-items-center
          .col-lg-3.d-none.d-lg-block
            img.tema5-paso-icono(src='@/assets/curso/temas/t5/img14.svg', alt='')
          .col-lg-9
            h4 Definir cómo responder ante una interrupción
            p.text-left.mb-0 Se revisa qué hace el equipo si pierde la señal de posición o si entra en un área sin dosis asignada. Cuando el sistema admite una dosis de respaldo, se configura de acuerdo con la decisión agronómica de la finca y las instrucciones del fabricante.
        .row.align-items-center
          .col-lg-9.mb-4.mb-lg-0
            h4 Realizar una pasada de prueba
            p.mb-0 Se cruza el límite entre dos zonas a la velocidad prevista para la labor. Se observa si cambia la tasa objetivo en la terminal y se comprueba la cantidad de semillas depositadas a ambos lados del límite antes de continuar con el resto del lote.
          .col-lg-3.d-none.d-lg-block
            img.tema5-paso-icono(src='@/assets/curso/temas/t5/img15.svg', alt='')

    Separador
    #t_5_5.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.5 Comprobación de la tasa aplicada y evaluación de los resultados

    p.mb-4 La verificación comienza durante la siembra y continúa después de la emergencia. El mapa de prescripción indica la tasa que se esperaba aplicar en cada zona. El mapa de aplicación, si el equipo lo genera, muestra los valores registrados durante el recorrido. Para interpretarlo, se identifica si el sistema registró la tasa ordenada al dosificador o una estimación basada en sensores, y se contrastan esos valores con conteos en el surco.

    .bloque-texto-g.tema5-bloque-comprobacion.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 En la zona C del lote de maíz, la meta de 80.000 semillas por hectárea con surcos separados 0,80 m equivale a 6,4 semillas por metro de surco. En un tramo de 10 m se esperan aproximadamente 64 semillas. Si en varias muestras representativas se encuentran cerca de 60, la entrega se aproxima a 75.000 semillas por hectárea. En ese caso, conviene confirmar la ubicación de los tramos, la tasa seleccionada en la terminal y el funcionamiento del dosificador antes de atribuir la diferencia a una falla específica.

    p.mb-4 Para interpretar el resultado completo, se comparan los datos en tres momentos, desde la entrega de la semilla hasta la cosecha, de la siguiente manera:

    AcordionA.tema5-acordeon.mb-0(tipo='a', clase-tarjeta='tarjeta tema5-acordeon__tarjeta')
      .row.align-items-center(titulo='Durante la siembra')
        .col-lg-8.mb-4.mb-lg-0.order-2.order-lg-1
          p Se compara la tasa prescrita con los registros de la sembradora y con el número de semillas depositadas en tramos de igual longitud, distribuidos en varios surcos de cada zona. El conteo directo permite comprobar si la entrega en el surco coincide con la tasa que muestra el monitor.
          p.mb-0 En los límites entre zonas se revisa dónde ocurrió el cambio de dosis. Por ejemplo, al pasar de la zona B a la C, la entrega debe aumentar de 75.000 a 80.000 semillas por hectárea. Si el cambio aparece más adelante de lo previsto, se revisan la ubicación del límite en el mapa y la configuración del equipo antes de repetir la prueba.
        .col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2
          img.tema5-acordeon__imagen(src='@/assets/curso/temas/t5/img17.png', alt='')
      .row.align-items-center(titulo='Después de la emergencia')
        .col-lg-8.mb-4.mb-lg-0.order-2.order-lg-1
          p Se cuentan las plantas establecidas en tramos representativos de cada zona y se estima la población por hectárea. El resultado se compara con la población objetivo de esa zona. También se observa si las plantas están distribuidas de manera uniforme o si hay tramos con espacios vacíos.
          p.mb-0 Si el conteo durante la siembra confirmó la cantidad prevista de semillas, pero después de la emergencia se encuentran menos plantas de las esperadas, se revisan la profundidad a la que quedaron depositadas, la humedad del suelo y la presencia de costras superficiales. Esta revisión ayuda a identificar qué pudo limitar el establecimiento del cultivo antes de modificar la dosis para la siguiente siembra.
        .col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2
          img.tema5-acordeon__imagen(src='@/assets/curso/temas/t5/img18.png', alt='')
      .row.align-items-center(titulo='Después de la cosecha')
        .col-lg-8.mb-4.mb-lg-0.order-2.order-lg-1
          p Se comparan el rendimiento por hectárea y el costo de la semilla en áreas de la misma zona. Si la finca dejó franjas de referencia sembradas a 75.000 semillas por hectárea, puede contrastarlas con las franjas a tasa variable que se encuentran en condiciones similares de suelo y manejo.
          p.mb-0 Por ejemplo, en la zona C se compara el rendimiento de las franjas sembradas a 80.000 semillas por hectárea con el de las franjas de referencia. Si la dosis mayor produjo más grano, se comprueba si el valor adicional de la cosecha compensó el costo de las semillas extra. Este resultado orienta la decisión de mantener la dosis, ajustarla o volver a probarla en la siguiente temporada.
        .col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2
          img.tema5-acordeon__imagen(src='@/assets/curso/temas/t5/img19.png', alt='')

    Separador
    #t_5_6.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 5.6 Configuración y aplicación de agroinsumos a tasa variable

    .row.g-0.align-items-stretch.tema5-panel.mb-4
      .col-lg-6
        img.tema5-panel__imagen(src='@/assets/curso/temas/t5/img20.png', alt='')
      .col-lg-6.p-4
        p En una dosificación homogénea se mantiene una misma tasa objetivo en toda la superficie definida. Esta opción facilita la programación cuando el diagnóstico indica necesidades similares en el lote. En una dosificación a tasa variable, la entrega cambia según las necesidades comprobadas en cada zona. Puede utilizarse un mapa de prescripción preparado con anterioridad o, en sistemas compatibles, información captada por sensores durante el recorrido.
        .row
          .col-auto.d-none.d-lg-block
            img.tema5-icono(src='@/assets/curso/temas/t5/img21.svg', alt='')
          .col
            p.mb-0 Al configurar una pulverizadora se distingue entre el volumen de líquido aplicado en L/ha y la dosis de producto por hectárea. Si el líquido del tanque tiene una concentración uniforme, al cambiar el volumen también cambia la cantidad de producto depositada por hectárea. Por ello, el mapa debe indicar qué variable controla el equipo y las dosis previstas deben ajustarse a las condiciones de uso del producto.

    .titulo-pastilla.tema5-pastilla.mb-4
      .tema5-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para configurar y comprobar el cambio de tasa

    p.mb-4 La preparación comienza con la revisión del mapa y termina con una prueba de transición entre zonas. La siguiente secuencia permite comprobar que los cambios previstos se puedan ejecutar con el equipo disponible:

    .row.align-items-start.justify-content-center.mb-4
      .col-lg-7.mb-4.mb-lg-0.order-2.order-lg-1
        LineaTiempoD.color-acento-botones.tema5-linea-tiempo
          .row(numero='1', titulo='Revisar la información por zona')
            .col-12
              p.mb-0 Se verifican el diagnóstico, los límites y las unidades del mapa. Las zonas definidas para sembrar maíz pueden servir como referencia espacial, pero la dosis de un agroinsumo se determina a partir de la necesidad que motiva esa aplicación.
          .row(numero='2', titulo='Configurar el equipo')
            .col-12
              p.mb-0 Se registran el ancho de trabajo, las secciones activas y la fuente de velocidad. También se comprueba el funcionamiento del caudalímetro y del mecanismo que regula la entrega.
          .row(numero='3', titulo='Comprobar el <em>software</em> y el <em>firmware</em>')
            .col-12
              p.mb-0 El #[em software] permite elaborar o cargar la prescripción y consultar los registros. El #[em firmware] ejecuta funciones internas de los dispositivos. Se revisa la compatibilidad entre la terminal, el controlador y el receptor antes de actualizar o cargar archivos.
          .row(numero='4', titulo='Probar el cambio de tasa con agua limpia')
            .col-12
              p.mb-0 Se realiza una pasada entre dos zonas y se comprueba que el cambio se produzca en el lugar previsto. Se verifica que ambas tasas puedan mantenerse dentro del rango de trabajo de las boquillas.
          .row(numero='5', titulo='Definir la respuesta ante interrupciones')
            .col-12
              p.mb-0 Se establece de antemano qué hacer ante una pérdida de señal, una alarma de caudal o una zona sin dosis asignada. Durante la aplicación se vigilan las condiciones climáticas y se respetan las áreas de exclusión y las restricciones del producto.
      .col-lg-5.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        img.tema5-instructora(src='@/assets/curso/temas/t5/img22.png', alt='')

    p.mb-4 Al terminar la jornada, se conservan el mapa de prescripción y, si el equipo lo genera, el mapa de aplicación. Para comparar ambos, se identifica si el registro muestra la tasa ordenada al equipo o una estimación obtenida a partir de la medición del caudal.

    .row.g-0.tema5-reflexion.mb-0
      .col-lg-1.tema2-reflexion__icono.p-3
        img(src='@/assets/curso/temas/t5/img23.svg', alt='')
      .col.tema2-reflexion__contenido.p-4
        h5 Para reflexionar
        p.mb-0 La finca utilizó 576 kg de semilla tanto en la planeación a tasa uniforme como en la prescripción a tasa variable. Si la zona C recibe más semillas por hectárea y la zona A recibe menos, ¿qué datos recogería durante la siembra, después de la emergencia y en la cosecha para determinar si esa redistribución mejoró el resultado?
</template>

<script>
export default { name: 'Tema5' }
</script>
