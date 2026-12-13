<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Selección, calibración y ajustes de la sembradora abonadora

    .bloque-texto-g.tema3-bloque-apertura.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 Una sembradora abonadora debe depositar la semilla a la profundidad y con la distribución previstas, al tiempo que aplica la cantidad de fertilizante definida para el cultivo. Para lograrlo, el equipo debe ser compatible con el tractor, contar con dosificadores adecuados para los insumos y mantener una colocación uniforme en las condiciones del lote.

    p.mb-0 Las tablas del fabricante orientan la configuración inicial de la máquina. Su desempeño se comprueba midiendo cuánto material entrega y observando cómo queda la semilla en el suelo. Una sembradora puede depositar la cantidad prevista por hectárea y, aun así, dejar semillas dobles, espacios vacíos o profundidades desiguales. Por eso, la dosificación, la distribución y la profundidad se comprueban por separado antes de continuar la labor.

    Separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.1 Equipos de siembra: concepto, función, tecnologías, tipos y aplicaciones

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-6.col-8.mb-4.mb-lg-0
        img(src='@/assets/curso/temas/t3/img2.png', alt='Sembradora distribuyendo semillas en el terreno')
      .col-lg-6
        .cajon.color-secundario.p-4.mb-3
          p.mb-0 Los equipos de siembra son herramientas o máquinas que distribuyen semillas en el terreno según el método de establecimiento del cultivo. En la siembra en surcos, la máquina abre una ranura, dosifica la semilla, la conduce al suelo y cierra el surco para favorecer el contacto entre ambos. La sembradora abonadora incorpora un sistema adicional para dosificar y colocar el fertilizante durante la misma pasada. Su ubicación respecto de la semilla se regula de acuerdo con la recomendación agronómica y las posibilidades del equipo.
        p.mb-0 La forma de distribuir la semilla orienta la elección de la máquina. La tabla 5 relaciona los tipos de equipos con su forma de entrega, algunos usos y los resultados que pueden comprobarse en campo:

    .titulo-sexto.color-acento-contenido
      h5 Tabla 5.
      span Tipos de equipos de siembra y sus aplicaciones

    .tabla-a.color-acento-contenido.tema3-tabla.mb-4
      table
        thead
          tr
            th Tipo de equipo
            th Forma de distribuir la semilla
            th Ejemplo de aplicación
            th Qué se comprueba
        tbody
          tr
            td Sembradora de precisión o monograno.
            td Individualiza las semillas mediante un plato, un disco u otro dosificador y las entrega en sitios sucesivos sobre el surco.
            td Maíz sembrado en hileras con una separación definida entre semillas.
            td Semillas por metro, distancias entre semillas y presencia de dobles o espacios vacíos.
          tr
            td Sembradora a chorrillo.
            td Entrega un flujo continuo de semillas en cada surco. Puede utilizar rodillos acanalados u otros dosificadores de flujo continuo.
            td Trigo o arroz sembrado en líneas.
            td Dosis por hectárea y uniformidad de entrega entre salidas.
          tr
            td Equipo de siembra al voleo.
            td Esparce la semilla sobre la superficie en una franja de trabajo. La incorporación al suelo depende del sistema de establecimiento.
            td Establecimiento de algunas pasturas.
            td Dosis por hectárea y uniformidad de distribución a lo ancho de la franja.

    p.mb-4 Una sembradora monograno puede emplear platos mecánicos con celdas o discos que retienen las semillas mediante vacío o presión de aire. La dosificación y el accionamiento son características distintas. Por ejemplo, un disco neumático puede recibir el movimiento de una transmisión mecánica o de un motor eléctrico, según el modelo. Algunos equipos también incorporan sensores que detectan el paso de las semillas por los tubos de caída.

    .row.align-items-center.justify-content-center
      .col-auto.mb-3.mb-md-0.d-none.d-block
        img.tema3-icono(src='@/assets/curso/temas/t3/img3.svg', alt='Condiciones del suelo para la siembra directa')
      .col-md-10
        .tema3-nota.p-2.px-4
          p.mb-0 La siembra directa describe una condición de trabajo en la que la semilla se deposita en suelo sin labranza previa. Cuando hay residuos superficiales, la máquina debe manejar el rastrojo para abrir y cerrar el surco. Tanto una sembradora de precisión como una a chorrillo pueden estar diseñadas para trabajar en estas condiciones.

    Separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.2 Criterios de selección, sistemas y componentes, consulta de manuales y mantenimiento

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-6.mb-4.mb-lg-0.order-2.order-lg-1
        .cajon.color-primario.p-4.mb-4
          p.mb-0 La selección de la sembradora parte del cultivo, las características del lote de semillas y los parámetros definidos para la siembra. En el caso de la finca de maíz, el equipo debe trabajar con surcos separados 0,80 m y permitir una entrega cercana a 75.000 semillas por hectárea. También se comprueba su compatibilidad con el tractor, su capacidad para trabajar en el terreno disponible y el estado de los componentes.
        p.mb-0 Antes de seleccionar la sembradora, conviene revisar cómo se acopla al tractor, cómo dosifica los insumos y cómo deposita la semilla en el surco. En los siguientes ítems se explica qué función cumple cada sistema y qué se debe comprobar para determinar si el equipo es adecuado para la labor:
      .col-lg-6.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        img(src='@/assets/curso/temas/t3/img4.png', alt='Tractor con sembradora trabajando en un lote preparado')

    SlyderB.tema3-slyder.mb-4(:datos='datosSlyder')

    p.mb-4 La siguiente figura muestra cómo se disponen los componentes del tren de siembra en un cuerpo de precisión. El disco abre la ranura, la rueda limitadora controla la profundidad de trabajo, el tubo dirige la semilla y la rueda de cierre cubre el surco:

    .row.justify-content-center
      .col-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 4.
          span Tren de siembra de una sembradora de precisión
        figure.mb-4.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img9.svg', alt='Componentes del tren de siembra de una sembradora de precisión')
        figure.mb-4.d-block.d-lg-none
          img(src='@/assets/curso/temas/t3/img9_1.svg', alt='Componentes del tren de siembra de una sembradora de precisión')

    .row.align-items-stretch.justify-content-center
      .col-lg-5.col-8.mb-4.mb-lg-0.order-2.order-lg-1
        img(src='@/assets/curso/temas/t3/img10.png', alt='Técnico consultando información y revisando una sembradora')
      .col-lg-7.mb-4.mb-lg-0.order-1.order-lg-2
        p.mb-4 El manual del operador se consulta con el modelo y, cuando corresponda, con el número de serie de la sembradora. Allí se revisan las condiciones de acople y nivelación, la selección del dosificador, las tablas de dosis y los intervalos de mantenimiento. La configuración recomendada sirve como punto de partida y se comprueba con los insumos que se utilizarán en el lote.
        p.mb-0 El mantenimiento preventivo incluye limpiar las tolvas y los conductos, lubricar los puntos indicados e inspeccionar el desgaste de discos, ruedas, cadenas y dosificadores. Después de trabajar con fertilizante, se retiran los residuos según las instrucciones del fabricante. Antes de intervenir la máquina, se inmoviliza el conjunto, se apaga el tractor, se retira la llave y se aíslan las fuentes de energía. Si la tarea exige mantener elevado el implemento, se emplean los soportes o bloqueos especificados por el fabricante.

    Separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.3 Calibración: concepto, finalidad, tipos y métodos de comprobación

    p.mb-4 Calibrar la sembradora abonadora consiste en medir la cantidad de semilla o fertilizante que entrega, compararla con la dosis prevista y modificar la configuración cuando la diferencia supera el margen definido para la labor. Después de cada ajuste se repite la medición para comprobar su efecto. En las pruebas se utilizan el mismo lote de semillas y el mismo fertilizante previstos para la siembra.

    p.mb-4 A continuación, se presentan los dos métodos de comprobación. La prueba estática permite ajustar la dosis inicial con la máquina detenida, mientras que la prueba de campo permite verificar la entrega y la distribución durante el trabajo en el lote:

    .BGF03.p-5.mb-4
      .tema3-metodo-slide
        SlyderA(tipo='b').p-3
          .row.align-items-center.p-4
            .col-lg-6.mb-4.mb-lg-0.order-2.order-lg-1
              h5 Prueba estática
              p.mb-0 Se realiza con la sembradora detenida y permite comprobar la dosis inicial antes de llevar el equipo al lote. Se acciona el dosificador con la función de prueba o, en los modelos con rueda motriz que lo permiten, se simula una distancia mediante un número determinado de vueltas de la rueda. El material se recoge por separado en cada salida. Luego se cuenta o pesa la semilla, según el sistema de dosificación, y se pesa el fertilizante. Los resultados se comparan con la cantidad prevista y entre salidas para detectar diferencias. Si se realiza un ajuste, se repite la prueba con la misma distancia simulada.
            .col-lg-6.mb-4.mb-lg-0.order-1.order-lg-2
              img.tema3-metodo-imagen(src='@/assets/curso/temas/t3/img11.png', alt='Operario realizando una prueba estática en una sembradora')
          .row.align-items-center.p-4
            .col-lg-6.mb-4.mb-lg-0.order-2.order-lg-1
              h5 Prueba de campo
              p.mb-0 Se recorre una distancia conocida en un tramo representativo del lote y a la velocidad de trabajo prevista. Según lo que se quiera comprobar, se recoge el material dosificado por cada salida o se descubren las semillas depositadas en un tramo medido de surco. Esto permite verificar la cantidad aplicada e identificar diferencias entre los cuerpos de siembra. En la siembra de precisión, además del conteo, se miden las distancias entre semillas consecutivas para detectar sitios con dos semillas y espacios vacíos, incluso cuando la cantidad total coincide con la meta.
            .col-lg-6.mb-4.mb-lg-0.order-1.order-lg-2
              img.tema3-metodo-imagen(src='@/assets/curso/temas/t3/img12.png', alt='Técnico verificando una prueba de la sembradora en campo')

    p.mb-4 El promedio general sirve para estimar la dosis de la máquina. La medición por salida permite detectar diferencias que ese promedio puede ocultar. Si una línea entrega menos material que las demás, primero se revisan su dosificador y su conducto antes de modificar el ajuste general.

    .titulo-pastilla.tema3-pastilla.mb-4
      .tema3-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Interpretación de los resultados de la calibración

    p.mb-4 Al terminar la prueba, se compara la cantidad total con la dosis prevista, se revisa cuánto entregó cada salida y, en la siembra de precisión, se observan las distancias entre semillas. Estas comprobaciones ayudan a decidir si se necesita un ajuste general o si la revisión debe centrarse en un cuerpo de siembra. A continuación, se presentan tres situaciones que pueden encontrarse al interpretar los resultados:

    .row.justify-content-center
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Dosis fuera de la meta')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t3/img13.png', alt='Sembradora trabajando con una dosificación que debe comprobarse')
          .crd_hover_txt--body
            h5.t1.mb-3 Dosis fuera de la meta
            h5.t2.mb-3 Dosis fuera de la meta
            p.mb-0 Si la mayoría de las salidas entrega más o menos material del previsto, se revisa la configuración general del dosificador. Después del ajuste, se repite la prueba en la misma distancia para comprobar si la cantidad entregada se acerca a la meta.

      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Diferencias entre salidas')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t3/img14.png', alt='Sembradora de varias líneas utilizada para comparar la entrega entre salidas')
          .crd_hover_txt--body
            h5.t1.mb-3 Diferencias entre salidas
            h5.t2.mb-3 Diferencias entre salidas
            p.mb-0 Si una salida entrega menos material que las demás, se revisan su dosificador y su tubo de conducción para identificar una obstrucción, una pieza desgastada o un ajuste diferente. Después de corregir la causa, se compara de nuevo esa salida con las demás.

      .col-md-6.col-lg-4
        .crd_hover_txt(tabindex='0', role='group', aria-label='Distribución irregular')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t3/img15.png', alt='Sembradora de precisión en la que se verifica la distribución de las semillas')
          .crd_hover_txt--body
            h5.t1.mb-3 Distribución irregular
            h5.t2.mb-3 Distribución irregular
            p.mb-0 En la siembra de precisión, el conteo total puede coincidir con la meta, aunque haya sitios con dos semillas y otros vacíos. Para detectar este problema, se miden las distancias entre semillas consecutivas. Si la irregularidad se concentra en una línea, se revisa el dosificador de ese cuerpo y se repite la prueba en campo.

    Separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.4 Calibración de la dosificación de semillas y fertilizante en siembra de precisión y a chorrillo

    p.mb-4 El método de medición depende del material y de la forma en que la sembradora lo entrega. En precisión se comprueban la cantidad de semillas y las distancias entre ellas. A chorrillo se mide el flujo de semilla y se compara la entrega entre salidas. El fertilizante sólido granulado se calibra de manera independiente en ambos sistemas.

    p.mb-4 La tabla 6 relaciona cada forma de dosificación con la medición que se realiza y con los componentes que se revisan cuando aparecen diferencias:

    .titulo-sexto.color-acento-contenido
      h5 Tabla 6.
      span Comprobación de la dosificación de semilla y fertilizante

    .tabla-a.color-acento-contenido.tema3-tabla.mb-4
      table
        thead
          tr
            th Material y sistema
            th Cómo se comprueba
            th Qué se revisa si hay diferencias
        tbody
          tr
            td Semilla en siembra de precisión.
            td Se cuentan las semillas en una longitud conocida de surco y se miden las separaciones consecutivas para identificar dobles y espacios vacíos.
            td La configuración de la dosis cuando la diferencia aparece en varias líneas. El disco, el sistema de vacío, el selector de semillas o el tubo de caída cuando se concentra en un cuerpo.
          tr
            td Semilla en siembra a chorrillo.
            td Se recoge y pesa la semilla por salida durante una distancia real o simulada. Se calcula la dosis en kilogramos por hectárea y se comparan las salidas.
            td La apertura o la longitud activa del rodillo, según el equipo. Si una salida difiere de las demás, se comprueba si está obstruida o presenta desgaste.
          tr
            td Fertilizante sólido granulado en ambos sistemas.
            td Se recoge y pesa el producto por salida, se calcula la dosis en kilogramos por hectárea y se comprueba la uniformidad. En campo también se revisa la posición de la banda, cuando corresponde.
            td La apertura o el accionamiento del dosificador, el estado del fertilizante y la presencia de residuos o terrones en las salidas.

    p.mb-4 En una prueba por peso, el área representada se obtiene al multiplicar la distancia de prueba por el ancho correspondiente a las salidas que se recogieron. Si se recogen todas las salidas, se usa el ancho efectivo de la sembradora. Si se recoge una sola y los surcos tienen una separación uniforme, se usa la distancia entre surcos como ancho representado. Para calcular la dosis en kilogramos por hectárea, se dividen los kilogramos recogidos entre el área en metros cuadrados y se multiplica el resultado por 10.000.

    .titulo-pastilla.tema3-pastilla.mb-4
      .tema3-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ejemplo aplicado al lote de maíz

    .tema3-ejemplo-dosificacion.p-4
      .row.align-items-stretch
        .col-lg-5.mb-4.mb-lg-0
          img(src='@/assets/curso/temas/t3/img16.png', alt='Envase de producto junto a un cultivo joven de maíz')
        .col-lg-7
          p.mb-4 Con una meta de 75.000 semillas por hectárea y surcos a 0,80 m, se esperan 6 semillas por metro de surco. En una prueba de 10 m se deben encontrar aproximadamente 60 semillas por línea. Si el conteo coincide con la meta, se miden las separaciones consecutivas para determinar si la entrega es uniforme. Una línea puede sumar 60 semillas y presentar dobles que compensan los espacios vacíos en el conteo total.
          .tema3-ejemplo-dosificacion__destacado.p-3.px-4
            p.mb-0 Para comprobar el fertilizante, se usa una dosis de 120 kg/ha de producto como dato del ejercicio. Una sembradora de cuatro surcos a 0,80 m tiene un ancho efectivo de 3,20 m. En una prueba de 50 m, las cuatro salidas representan 160 m². Si entregan 1,92 kg en total, la dosis es 1,92 ÷ 160 × 10.000 = 120 kg/ha. También se comparan los pesos por salida para comprobar que un exceso en una línea no compense un déficit en otra.

    Separador
    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.5 Transmisión por engranajes: relaciones de transmisión y cálculo de sitios de siembra, distancia y población

    .cajon.color-secundario.p-4.mb-4
      p.mb-0 En una sembradora accionada por rueda motriz, la transmisión convierte el giro de la rueda en movimiento del dosificador. En un sistema de cadena y piñones, el piñón conductor transmite el movimiento y el piñón conducido lo recibe. Para expresar cuántas vueltas da el conducido por cada vuelta del conductor, se dividen los dientes del conductor entre los del conducido. Si la transmisión tiene varias etapas en serie, se multiplican las relaciones de cada etapa.

    p.mb-4 La siguiente figura representa la primera etapa de la transmisión que se utiliza en el ejemplo. La cadena conecta un piñón conductor de 18 dientes con uno conducido de 24 dientes. Por cada vuelta del conductor, el conducido da 0,75 vueltas:

    .row.justify-content-center.mb-4
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          p.mb-0 #[b Figura 5.] Piñones y cadena de una transmisión mecánica
        img.d-none.d-md-block.w-100(src='@/assets/curso/temas/t3/img17.svg', alt='Transmisión mecánica mediante una cadena que conecta un piñón conductor de 18 dientes con un piñón conducido de 24 dientes')
        img.d-block.d-md-none.w-100(src='@/assets/curso/temas/t3/img17_1.svg', alt='Transmisión mecánica mediante una cadena que conecta un piñón conductor de 18 dientes con un piñón conducido de 24 dientes')

    p.mb-4 Con el mismo plato y el mismo avance por vuelta de la rueda, una relación total mayor hace que el dosificador gire más por metro recorrido. En una sembradora monograno, esto aumenta el número de sitios de siembra y reduce la distancia teórica entre ellos. Para estimar el avance real por vuelta, se mide la distancia recorrida durante varias vueltas completas de la rueda motriz en condiciones de trabajo y se divide entre el número de vueltas.

    .titulo-pastilla.tema3-pastilla.mb-4
      .tema3-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ejemplo de cálculo para la sembradora de maíz

    p La sembradora tiene un plato de 24 celdas que, en condiciones ideales, deposita una semilla por celda. El plato recibe el movimiento de una transmisión de dos etapas y la rueda motriz avanza en promedio 2 m por vuelta.
    p.mb-0 En los siguientes pasos se calcula la relación total de transmisión y, a partir de ella, se determina cuántos sitios de siembra quedan por metro de surco y qué distancia los separa. Con estos resultados y la separación entre surcos de 0,80 m, se estima la densidad por hectárea y se compara con la meta de 75.000 semillas por hectárea:

    .BGF05.p-4.px-5
      PasosA.color-primario(tipo="n")
        .row.align-items-center
          .col-lg-9.mb-4.mb-md-0
            h4 Relación total
            p.mb-0 La primera etapa tiene un conductor de 18 dientes y un conducido de 24. La segunda tiene un conductor de 20 dientes y un conducido de 30. La relación total es (18 ÷ 24) × (20 ÷ 30) = 0,50. El plato da media vuelta por cada vuelta de la rueda motriz.
          .col-lg-3.d-none.d-lg-block
            img.tema3-paso-icono(src='@/assets/curso/temas/t3/img18.svg', alt='Engranaje que representa la relación total de transmisión')

        .row.align-items-center
          .col-lg-3.mb-4.mb-md-0.d-none.d-lg-block
            img.tema3-paso-icono(src='@/assets/curso/temas/t3/img19.svg', alt='Sembradora que representa los sitios de siembra por metro de surco')
          .col-lg-9
            h4 Sitios por metro de surco
            p.text-left.mb-0 Las 24 celdas del plato multiplicadas por 0,50 dan 12 sitios por vuelta de la rueda. Como en esa vuelta se recorren 2 m, se obtienen 6 sitios por metro.

        .row.align-items-center
          .col-lg-9.mb-4.mb-md-0
            h4 Distancia entre sitios
            p.mb-0 Al dividir 1 m entre 6 sitios se obtiene una separación teórica de 0,167 m, aproximadamente 16,7 cm.
          .col-lg-3.d-none.d-lg-block
            img.tema3-paso-icono(src='@/assets/curso/temas/t3/img20.svg', alt='Surco de cultivo que representa la distancia entre sitios de siembra')

        .row.align-items-center
          .col-lg-3.mb-4.mb-md-0.d-none.d-lg-block
            img.tema3-paso-icono(src='@/assets/curso/temas/t3/img21.svg', alt='Cultivo que representa la densidad teórica de siembra')
          .col-lg-9
            h4 Densidad teórica de siembra
            p.text-left.mb-0 Con surcos a 0,80 m, una hectárea contiene 12.500 m de surco. Al multiplicar esa longitud por 6 sitios por metro se obtienen 75.000 sitios por hectárea, equivalentes a 75.000 semillas por hectárea si se deposita una semilla en cada sitio.

    p.mb-0 En el caso de la finca, la población objetivo es de 64.800 plantas por hectárea, considerando la germinación y las pérdidas de establecimiento. La prueba de campo permite confirmar si la combinación de piñones entrega las 75.000 semillas por hectárea con la distribución prevista.

    Separador
    #t_3_6.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.6 Ajustes del tren de siembra, regulación de la profundidad y comprobación de los resultados

    p El ajuste del tren de siembra comienza con la nivelación del bastidor y la regulación de la profundidad según el cultivo y las condiciones del suelo. Luego se realiza una prueba en un tramo representativo del lote para comprobar si las semillas quedaron a la profundidad prevista y si el surco cerró correctamente.
    p.mb-4 Los siguientes pasos orientan la revisión desde la configuración inicial hasta la comprobación en campo. Si la profundidad varía entre surcos o la ranura queda abierta, la revisión permite identificar qué componente requiere ajuste y qué se debe verificar al repetir la prueba:

    .tarjeta.BGF02.p-4.mb-4
      LineaTiempoC.color-acento-botones.p-4(text-small)
        .row(titulo="a.")
          .col-lg-6.mb-4.mb-md-0
            img.w-100(src='@/assets/curso/temas/t3/img22.png', alt='Componentes del tren de siembra preparados para nivelar el bastidor y fijar la profundidad')
          .col-lg-6
            h4 Nivelar el bastidor y fijar la profundidad inicial
            p.mb-0 Con el equipo en la posición indicada por el fabricante, se nivela el bastidor y se configura el control de profundidad según el cultivo y las condiciones del suelo. Se comprueba el ajuste inicial en todos los cuerpos de siembra.

        .row(titulo="b.")
          .col-lg-6.mb-4.mb-md-0
            img.w-100(src='@/assets/curso/temas/t3/img23.png', alt='Discos del equipo trabajando el suelo para abrir y cerrar el surco')
          .col-lg-6
            h4 Revisar la apertura y el cierre del surco
            p.mb-0 Se comprueba el estado de los discos y el apoyo de las ruedas limitadoras. En los equipos que lo permiten, se regula la fuerza descendente para mantener la profundidad sin compactar en exceso el suelo. Las ruedas de cierre se ajustan para cubrir la semilla y evitar que la ranura quede abierta.

        .row(titulo="c.")
          .col-lg-6.mb-4.mb-md-0
            img.w-100(src='@/assets/curso/temas/t3/img24.png', alt='Sembradora trabajando un tramo del lote para comprobar el resultado')
          .col-lg-6
            h4 Sembrar un tramo y comprobar el resultado
            p.mb-0 Después de detener e inmovilizar el equipo, se descubren semillas en varios puntos de cada línea. Se mide la profundidad y se observa si el surco quedó cerrado, si hay dobles o espacios vacíos y si quedaron residuos dentro de la ranura. Cuando se aplica fertilizante en banda, se comprueba su ubicación respecto de la semilla según la recomendación agronómica.

        .row(titulo="d.")
          .col-lg-6.mb-4.mb-md-0
            img.w-100(src='@/assets/curso/temas/t3/img25.png', alt='Sembradora en campo después de corregir la configuración y repetir la prueba')
          .col-lg-6
            h4 Corregir y repetir la prueba
            p.mb-0 Si un solo cuerpo deja semillas superficiales, se revisan su regulador de profundidad, su rueda limitadora y el desgaste del disco. Después del ajuste se repite la medición. Si cambia de forma marcada la humedad, la firmeza o la cobertura del suelo, se vuelve a comprobar el resultado.
    p.mb-4 Una misma posición del regulador puede producir profundidades distintas entre surcos. En el siguiente video se muestra cómo comprobar en campo la profundidad de las semillas y el cierre del surco, y cómo repetir la medición para verificar el efecto de un ajuste:
    
    figure
      .video
        iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

    Separador
    #t_3_7.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.7 Equipos de aplicación líquida y selección de boquillas

    p.mb-4 La selección del equipo depende del área que se va a tratar, el acceso al lote, el objetivo de la aplicación y el tipo de distribución requerido. En áreas pequeñas se puede considerar un equipo portátil. Para superficies más amplias, se utilizan pulverizadoras con barra montadas, arrastradas o autopropulsadas, según las condiciones de trabajo y la capacidad necesaria.

    .bloque-texto-g.tema3-bloque-aplicacion.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 En una pulverizadora con barra, el tanque almacena el líquido, la bomba mantiene la circulación y los filtros retienen las partículas que pueden afectar la descarga. El regulador y el manómetro permiten controlar y comprobar la presión. Las válvulas distribuyen el flujo hacia las secciones y las boquillas forman el patrón de aspersión. Algunos equipos incorporan válvulas antigoteo, portaboquillas múltiples, caudalímetros y control electrónico de secciones.

    .titulo-pastilla.tema3-pastilla.mb-4
      .tema3-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Selección de la boquilla según el objetivo de aplicación

    p.mb-4 Para elegir una boquilla se relacionan el patrón de aspersión, el caudal, el tamaño de gota y el rango de presión con la cobertura que se necesita. Las siguientes opciones muestran cómo cambia esa decisión según el tipo de boquilla:

    .row.justify-content-center(data-aos="flip-down")
      .col-xl-4.col-lg-8.mb-3.mb-xl-5
        .crd.crd--grayGrad
          .bottomCircle.mb-5
            figure
              img.img80.m-auto(src="@/assets/curso/temas/t3/img27.svg", alt="Boquilla de abanico plano")
          h4.text-center Abanico plano
          p.text-center.mb-0 Se utiliza con frecuencia en barras de pulverización. El patrón de cada boquilla se combina con el de las vecinas para cubrir el ancho de trabajo. La separación y la altura se ajustan según las indicaciones del fabricante.

      .col-xl-4.col-lg-8.mb-4.mb-xl-5
        .crd.crd--grayGrad
          .bottomCircle.mb-5
            figure
              img.img80.m-auto(src="@/assets/curso/temas/t3/img28.svg", alt="Boquilla de abanico con inducción de aire")
          h4.text-center Abanico con inducción de aire
          p.text-center.mb-0 Puede producir gotas más gruesas dentro de su rango de operación. Se considera cuando ese tamaño de gota es compatible con el objetivo de cobertura y con las instrucciones del producto.

      .col-xl-4.col-lg-8.mb-4.mb-xl-5
        .crd.crd--grayGrad
          .bottomCircle.mb-5
            figure
              img.img80.m-auto(src="@/assets/curso/temas/t3/img29.svg", alt="Boquilla de cono hueco")
          h4.text-center Cono hueco
          p.text-center.mb-0 Puede utilizarse en aplicaciones dirigidas al follaje, según el cultivo, el equipo y el patrón requerido. Su selección exige revisar la cobertura esperada y el potencial de deriva en las condiciones de trabajo.

    p.mb-0 Para conservar la uniformidad, se limpian los filtros y las boquillas según el procedimiento del fabricante. Si una boquilla mantiene un caudal irregular después de la limpieza, se comprueba su estado y se evalúa si requiere reemplazo. La medición posterior permite confirmar que la descarga volvió al valor esperado.

    Separador
    #t_3_8.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 3.8 Calibración de boquillas y regulación del equipo

    p.mb-4 La calibración comprueba, con agua limpia, cuánto líquido entrega la pulverizadora por hectárea. La medición por boquilla permite identificar salidas con caudales diferentes. La prueba sobre una superficie conocida permite comprobar el volumen entregado por el equipo en conjunto. Ambos métodos responden a preguntas distintas: cuánto aplica la máquina y cómo distribuye ese volumen entre las salidas.

    .titulo-pastilla.tema3-pastilla.mb-4
      .tema3-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para comprobar el volumen de aplicación

    p.mb-4 Para calcular el volumen se necesitan el caudal por boquilla, la velocidad real de avance y el espaciamiento entre boquillas. El siguiente procedimiento aplica cuando las boquillas de la barra tienen una separación uniforme:

    LineaTiempoE.tema3-linea-calibracion.mb-5
      .row.align-items-center(titulo="1")
        .col-lg-2.mb-3.mb-lg-0.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img30.svg', alt='Indicador de velocidad para medir el avance del equipo')
        .col-lg-10
          h4 Medir la velocidad de avance
          p.mb-0 Se recorre una distancia conocida en condiciones representativas del terreno y se determina la velocidad real. Para el ejercicio se utiliza 6 km/h.

      .row.align-items-center(titulo="2")
        .col-lg-2.mb-3.mb-lg-0.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img31.svg', alt='Boquilla descargando líquido para medir el caudal individual')
        .col-lg-10
          h4 Medir el caudal individual
          p.mb-0 Con agua limpia y a la presión de trabajo, se recoge por separado el volumen descargado por cada boquilla durante un tiempo conocido. El caudal promedio del ejercicio es de 1,20 L/min por boquilla.

      .row.align-items-center(titulo="3")
        .col-lg-2.mb-3.mb-lg-0.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img32.svg', alt='Superficie de cultivo utilizada para calcular el volumen aplicado por hectárea')
        .col-lg-10
          h4 Calcular el volumen por hectárea
          p.mb-0 Con boquillas separadas 0,50 m, se multiplica el caudal por 600 y se divide entre el producto de la velocidad y la separación. El resultado es 600 × 1,20 ÷ (6 × 0,50) = 240 L/ha.

      .row.align-items-center(titulo="4")
        .col-lg-2.mb-3.mb-lg-0.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img33.svg', alt='Boquilla utilizada para comprobar la entrega entre las salidas')
        .col-lg-10
          h4 Comprobar la entrega entre salidas
          p.mb-0 Se comparan los caudales individuales con el valor esperado y con el criterio del fabricante. Si una boquilla entrega 1,00 L/min mientras las demás se aproximan al valor previsto, se revisan esa boquilla y su filtro antes de cambiar la presión general.

      .row.align-items-center(titulo="5")
        .col-lg-2.mb-3.mb-lg-0.d-none.d-lg-block
          img(src='@/assets/curso/temas/t3/img34.svg', alt='Medidor de volumen utilizado para confirmar el ajuste de la pulverizadora')
        .col-lg-10
          h4 Confirmar el ajuste
          p.mb-0 Se repite la medición después de la intervención. Para verificar el equipo en conjunto, también se puede medir cuánta agua se consume al recorrer un área conocida y convertir ese dato a litros por hectárea.

    .row.g-0.tema2-reflexion.mb-4
      .col-lg-1.tema2-reflexion__icono.p-3
        img(src='@/assets/curso/temas/t2/img23.svg', alt='')
      .col.tema2-reflexion__contenido.p-4
        h5 Para reflexionar
        p.mb-0 En la prueba de campo, los cuatro cuerpos de la sembradora depositan cerca de 60 semillas en 10 m. Sin embargo, uno deja varias semillas superficiales y parte del surco abierto. ¿Qué componentes revisaría primero? ¿Qué observaría y mediría en una segunda prueba para comprobar si el ajuste resolvió la falla?
</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    datosSlyder: [
      {
        titulo: 'Bastidor, enganche y conexiones',
        texto:
          'El bastidor sostiene los componentes y el enganche une la sembradora al tractor. Se comprueban el tipo de acople, la capacidad de levante o tiro del tractor y la compatibilidad de las conexiones hidráulicas y eléctricas, según el modelo.',
        imagen: '@/assets/curso/temas/t3/img5.png',
      },
      {
        titulo: 'Sistema de accionamiento',
        texto:
          'Transmite el movimiento a los dosificadores. Según el modelo, se revisa el estado de la rueda motriz, las cadenas y los piñones, o se comprueba el funcionamiento de los motores y sus conexiones.',
        imagen: '@/assets/curso/temas/t3/img6.png',
      },
      {
        titulo: 'Tolvas, dosificadores y tubos',
        texto:
          'Las tolvas almacenan los insumos, los dosificadores regulan la cantidad entregada y los tubos conducen el material hacia el suelo. Se verifica que los mecanismos de dosificación sean adecuados para la semilla o el fertilizante y que los conductos estén libres de obstrucciones.',
        imagen: '@/assets/curso/temas/t3/img7.png',
      },
      {
        titulo: 'Tren de siembra',
        texto:
          'Reúne los componentes que abren el surco, controlan la profundidad, guían la semilla y cierran la ranura. Se revisa si su configuración se ajusta a la firmeza y la humedad del suelo, así como a la presencia de residuos vegetales en la superficie.',
        imagen: '@/assets/curso/temas/t3/img8.png',
      },
    ],
  }),
}
</script>
