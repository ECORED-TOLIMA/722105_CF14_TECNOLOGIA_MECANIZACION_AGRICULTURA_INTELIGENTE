<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Operación de la sembradora abonadora y siembra en media montaña

    p.mb-4 Durante la siembra, la velocidad de avance, la trayectoria del equipo y las condiciones del terreno influyen en la colocación de la semilla. Una sembradora calibrada puede dejar semillas superficiales si los cuerpos de siembra rebotan, o producir surcos demasiado juntos si el operador pierde la referencia entre pasadas. Comprobar el resultado en los primeros metros permite corregir estas fallas antes de que se repitan en todo el lote.

    .bloque-texto-g.tema4-bloque-apertura.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 En media montaña, la forma del terreno también condiciona la elección del equipo y el recorrido. La pendiente, la firmeza del suelo, los accesos y el espacio disponible para girar pueden variar dentro de una misma finca. Por eso, el método de siembra se elige para cada sector, teniendo en cuenta la seguridad de la operación, la calidad de la labor y la conservación del suelo.

    Separador
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 4.1 Alistamiento, métodos de operación y cierre de la labor

    p El alistamiento confirma que el conjunto tractor-sembradora puede iniciar la labor con la configuración prevista. Durante el recorrido se mantiene la separación entre pasadas y se observa si el equipo distribuye los insumos de manera uniforme. Al finalizar, se registra el trabajo realizado y se deja la máquina en condiciones adecuadas para la próxima jornada.
    p.mb-4 Los siguientes ítems organizan la operación desde la revisión inicial del equipo hasta el cierre de la jornada:

    SlyderB.tema4-slyder.mb-4(:datos='datosSlyder')

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-6.col-8.mb-4.mb-lg-0
        img(src='@/assets/curso/temas/t4/img5.png', alt='')
      .col-lg-6.tema4-recorrido.p-4
        p.mb-0 En un lote rectangular, las pasadas paralelas de ida y vuelta permiten seguir una referencia común y mantener la separación entre surcos. Cuando el lote es irregular o hay poco espacio para girar en algunos extremos, se puede dividir el área en franjas o melgas y organizar el recorrido según el espacio disponible. En ambos casos, conviene comprobar la distancia entre el último surco de una pasada y el primero de la siguiente, porque ese límite puede quedar demasiado estrecho o demasiado ancho, aunque la separación entre los cuerpos de la máquina sea correcta.

    p.mb-4 La siguiente figura muestra un recorrido de ida y vuelta en un lote rectangular. Las flechas indican el sentido de las pasadas y las cabeceras señalan el espacio previsto para las maniobras:

    .row.justify-content-center.mb-4
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 6.
          span Recorrido de siembra en un lote rectangular
        figure.d-none.d-lg-block
          img.w-100(src='@/assets/curso/temas/t4/img6.svg', alt='Figura 6 que muestra un lote rectangular en una toma desde arriba, con pasadas paralelas, flechas en sentidos opuestos y una cabecera en cada extremo para las maniobras.')
        figure.d-block.d-lg-none
          img.w-100(src='@/assets/curso/temas/t4/img6_1.svg', alt='Figura 6 que muestra un lote rectangular en una toma desde arriba, con pasadas paralelas, flechas en sentidos opuestos y una cabecera en cada extremo para las maniobras.')

    .titulo-pastilla.tema4-pastilla.mb-4
      .tema4-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Operación de un equipo de aplicación en el lote

    p.mb-4 Antes de iniciar, se comprueba que el equipo conserve la configuración validada durante la calibración y se identifican las áreas que deben quedar excluidas. En la primera pasada se observa si la barra se mantiene a la altura prevista, si el caudal y la presión permanecen dentro de los valores establecidos y si las secciones se activan donde corresponde.

    .tema4-operacion-aplicacion
      img.tema4-operacion-aplicacion__imagen(src='@/assets/curso/temas/t4/img7.png', alt='')
      .tema4-operacion-aplicacion__texto.p-4
        p.mb-0 Durante el recorrido se vigilan los cambios en la velocidad, la estabilidad de la barra y las condiciones climáticas. Si se presenta una alerta o un cambio que impide mantener los parámetros definidos, se interrumpe la labor para comprobar la causa. Al cierre se registra el área atendida, el volumen utilizado y las novedades. La limpieza del equipo y el manejo del líquido de lavado se realizan según las instrucciones aplicables al producto y al equipo.

    Separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 4.2 Selección de la velocidad y su efecto en la calidad de la siembra

    p.mb-4 La velocidad de trabajo se selecciona a partir del rango indicado en el manual y se confirma en el lote. Dos tramos sembrados con el mismo ajuste pueden presentar resultados distintos si uno tiene un suelo firme y regular y el otro tiene terrones o residuos que hacen rebotar los cuerpos de siembra. Ese movimiento puede variar la profundidad, alterar la separación entre semillas o dejar parte del surco abierto.

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-7.mb-4.mb-lg-0.order-2.order-lg-1
        .cajon.color-secundario.p-4.mb-4
          p.mb-0 Para elegir la velocidad, se pueden comparar dos tramos de prueba dentro del rango admitido por el equipo, manteniendo el mismo lote de semillas y la misma configuración. En cada tramo se cuentan las semillas sobre una longitud conocida, se miden las distancias entre semillas consecutivas y se comprueba la profundidad en varios puntos. También se observa si el surco queda cubierto de manera uniforme.
        p.mb-0 Si, por ejemplo, en el lote de maíz la referencia es de 6 semillas por metro de surco, con una separación promedio cercana a 16,7 cm, y los dos tramos tienen un conteo similar, pero en el de mayor velocidad aparecen más dobles, espacios vacíos o semillas superficiales, se elige la velocidad que mantuvo la colocación más uniforme. Si las condiciones del terreno cambian durante la jornada, se repite la comprobación antes de continuar en el nuevo sector.
      .col-lg-5.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        img(src='@/assets/curso/temas/t4/img8.png', alt='')

    .titulo-pastilla.tema4-pastilla.mb-4
      .tema4-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ejemplo aplicado al lote de maíz

    .tema4-ejemplo.tema4-ejemplo--verde.p-4.mb-4
      .row.align-items-stretch
        .col-lg-5.mb-4.mb-lg-0
          img.tema4-ejemplo__imagen(src='@/assets/curso/temas/t4/img9.png', alt='')
        .col-lg-7
          p La finca necesita definir la velocidad de trabajo para sembrar 75.000 semillas por hectárea en surcos separados 0,80 m. Con esta configuración, la meta es depositar 60 semillas en 10 m de surco, con una separación promedio de 16,7 cm. Para comparar el desempeño de la sembradora, se realizan dos pasadas en tramos con condiciones similares, una a 5 km/h y otra a 6 km/h. En el ejercicio, ambas velocidades están dentro del rango admitido por el equipo y se utiliza la misma semilla y la misma configuración.
          .tema4-nota.p-4
            p.mb-0 En cada pasada se revisan 10 m de surco. En ambos tramos se cuentan 60 semillas. A 5 km/h, las distancias entre semillas son más uniformes y la profundidad se mantiene cerca de la prevista. A 6 km/h, se encuentran sitios con dos semillas, espacios vacíos y algunas semillas más superficiales.

    p.mb-4 Con estos resultados, la finca selecciona 5 km/h para ese sector. Aunque el conteo fue igual en los dos tramos, a esa velocidad las semillas quedaron mejor distribuidas y a una profundidad más uniforme.

    .row.justify-content-center.mb-4
      .col-lg-8
        .tema4-consulta-titulo.p-3
          p.mb-0 Para comparar las pasadas y justificar la velocidad elegida, se revisan los siguientes aspectos:

    .tema4-criterios.p-4
      .row.align-items-center
        .col-lg-8.mb-4.mb-lg-0
          .tema4-criterios__lista.p-4
            ul.lista-ul.tema4-lista.mb-0
              li
                i.fas.fa-seedling
                span La cantidad de semillas depositadas en la misma longitud de surco.
              li
                i.fas.fa-seedling
                span Las distancias entre semillas consecutivas y la presencia de dobles o espacios vacíos.
              li
                i.fas.fa-seedling
                span La profundidad de las semillas en varios puntos de cada tramo.
              li
                i.fas.fa-seedling
                span El cierre del surco y la presencia de semillas expuestas.
              li.mb-0
                i.fas.fa-seedling
                span El rebote de los cuerpos de siembra al pasar sobre terrones, residuos o irregularidades del terreno.
        .col-lg-4
          img.tema4-criterios__imagen(src='@/assets/curso/temas/t4/img10.svg', alt='')

    Separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 4.3 Sistemas de guiado, monitores de siembra y sensores

    p.mb-4 El guiado ayuda a mantener la trayectoria del conjunto tractor-sembradora y la separación entre pasadas. El monitor de siembra informa sobre la dosificación, y los sensores registran señales del equipo, como el paso de las semillas por los tubos de caída. Estos elementos pueden trabajar juntos y cada uno aporta información distinta al operador.

    .row.justify-content-center.mb-4
      .col-lg-8
        .tema4-consulta-titulo.p-3
          p.mb-0 Los siguientes ítems describen qué hace cada sistema y cómo se utiliza su información durante la siembra:

    .row.align-items-stretch.mb-4
      .col-lg-4.mb-4.mb-lg-0.d-none.d-lg-block
        img.tema4-panel__imagen(src='@/assets/curso/temas/t4/img11.png', alt='')
      .col-lg-8
        AcordionA.tema4-acordeon(tipo='b', clase-tarjeta='tarjeta tema4-acordeon__tarjeta')
          .row(titulo='Sistemas de guiado')
            .col-12
              p.mb-0 Un marcador mecánico deja una huella que sirve como referencia para la siguiente pasada. Los sistemas satelitales GNSS muestran la posición del equipo respecto de una línea guía. Una barra de luces indica en qué dirección corregir el recorrido, mientras que un sistema de dirección asistida puede realizar parte de esa corrección. En ambos casos, se confirma en el terreno que la distancia entre pasadas corresponda al ancho de trabajo configurado.
          .row(titulo='Monitores de siembra')
            .col-12
              p.mb-0 Presentan información como la densidad estimada, la velocidad o las alertas por línea, según el modelo. Para interpretar el dato de densidad, se comprueba que el monitor tenga configurados el número de líneas activas, la distancia entre surcos y la fuente de velocidad que utiliza el equipo.
          .row(titulo='Sensores de semilla')
            .col-12
              p.mb-0 Los sensores instalados en los tubos de caída detectan el paso de las semillas y envían la señal al monitor. Una lectura baja puede deberse a una disminución real de la entrega o a un problema de detección. Por ejemplo, el polvo acumulado en un sensor óptico puede afectar la lectura. El conteo directo en el surco ayuda a distinguir entre estas causas.

    p.mb-4 Ejemplificando lo anterior, la siguiente figura presenta una alerta en la línea 3. Las demás líneas se mantienen cerca de la meta, por lo que la revisión se concentra inicialmente en el cuerpo que generó la alerta:

    .row.justify-content-center.mb-4
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 7.
          span Alerta en un monitor de siembra por línea
        figure.d-none.d-lg-block
          img.w-100(src='@/assets/curso/temas/t4/img12.svg', alt='Figura 7 que muestra un monitor de siembra con cuatro líneas. Tres se indican cerca de la meta y la línea 3 se destaca con la alerta Revisar flujo')
        figure.d-block.d-lg-none
          img.w-100(src='@/assets/curso/temas/t4/img12_1.svg', alt='Figura 7 que muestra un monitor de siembra con cuatro líneas. Tres se indican cerca de la meta y la línea 3 se destaca con la alerta Revisar flujo')

    p.mb-0 Ante esa alerta, se detiene e inmoviliza el conjunto para revisar el dosificador, el tubo de caída y el sensor de la línea indicada. Si el conteo en el surco confirma que faltan semillas, se corrige la causa y se vuelve a medir. Si el conteo coincide con la meta, se revisa la detección antes de modificar la dosis.

    Separador
    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 4.4 Capacidad de trabajo y eficiencia de campo

    p La capacidad de trabajo indica cuántas hectáreas puede sembrar un equipo en una hora. Este dato ayuda a programar la jornada y a comprobar si la labor avanza al ritmo previsto.
    p.mb-4 Para evaluar el rendimiento de la sembradora, se utilizan tres indicadores. A continuación, se explica qué mide cada uno y cómo la comparación entre la capacidad teórica y la capacidad efectiva permite determinar la eficiencia de campo:

    .row.g-0.tema4-conectadas.mb-4
      .col-md-4
        .tema4-conectadas__tarjeta.tema4-conectadas__tarjeta--verde.p-4
          img.tema4-conectadas__imagen.mb-4(src='@/assets/curso/temas/t4/img13.svg', alt='')
          h5.text-center Capacidad teórica
          p.text-center.mb-5 Es el área que podría sembrarse en una hora utilizando todo el ancho de trabajo, a una velocidad constante y sin interrupciones.
      .col-md-4
        .tema4-conectadas__tarjeta.tema4-conectadas__tarjeta--beige.p-4
          img.tema4-conectadas__imagen.mb-4(src='@/assets/curso/temas/t4/img14.svg', alt='')
          h5.text-center Capacidad efectiva
          p.text-center.mb-5 Es el área realmente sembrada por hora de trabajo en el lote, contando el tiempo dedicado a los giros, las recargas y las paradas breves.
      .col-md-4
        .tema4-conectadas__tarjeta.tema4-conectadas__tarjeta--naranja.p-4
          img.tema4-conectadas__imagen.mb-4(src='@/assets/curso/temas/t4/img15.svg', alt='')
          h5.text-center Eficiencia de campo
          p.text-center.mb-5 Es el porcentaje de la capacidad teórica que se alcanza durante la siembra. Se obtiene al comparar la capacidad efectiva con la teórica.

    .titulo-pastilla.tema4-pastilla.mb-4
      .tema4-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para calcular la capacidad de trabajo y la eficiencia de campo

    p.mb-4 Antes de iniciar el cálculo, se identifica el ancho de trabajo de la sembradora y se reúnen los datos de velocidad de avance, área sembrada y tiempo empleado en el lote. A continuación, se explica cómo utilizar estos datos para obtener los tres indicadores. Cada paso incluye el cálculo general y su aplicación con los datos del lote de maíz:

    .row.align-items-start.justify-content-center.mb-4
      .col-lg-6.col-8.mb-4.mb-lg-0
        img(src='@/assets/curso/temas/t4/img16.png', alt='')
      .col-lg-6
        LineaTiempoD.color-acento-botones.tema4-linea-tiempo
          .row(numero='1', titulo='Determinar el ancho de trabajo')
            .col-12
              p.mb-0 Cuando todos los cuerpos de siembra están activos y tienen la misma separación, se multiplica el número de cuerpos por la distancia entre surcos. En el lote de maíz, 4 × 0,80 m = 3,20 m.
          .row(numero='2', titulo='Calcular la capacidad teórica')
            .col-12
              p.mb-0 Se multiplica el ancho de trabajo en metros por la velocidad de avance en kilómetros por hora y se divide el resultado entre 10. Con la velocidad de 5 km/h seleccionada en la prueba de campo, el cálculo es 3,20 × 5 ÷ 10 = 1,60 ha/h.
          .row(numero='3', titulo='Calcular la capacidad efectiva')
            .col-12
              p.mb-0 Se divide el área sembrada entre las horas de trabajo en el lote, incluidos los giros, las recargas y las paradas breves. En este caso, 24 ha ÷ 30 h = 0,80 ha/h.
          .row(numero='4', titulo='Determinar la eficiencia de campo')
            .col-12
              p.mb-0 Se divide la capacidad efectiva entre la teórica y se multiplica el resultado por 100. Para esta jornada, 0,80 ÷ 1,60 × 100 = 50 %.

    p.mb-4 En el lote de maíz, la sembradora alcanzó la mitad de su capacidad teórica durante el periodo evaluado. Para identificar qué limitó el rendimiento, se revisa cuánto tiempo se destinó a los giros, las recargas y las paradas. Si las recargas fueron la principal demora, reorganizar el abastecimiento puede recuperar tiempo sin aumentar la velocidad de siembra.

    .titulo-pastilla.tema4-pastilla.mb-4
      .tema4-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Eficiencia, eficacia y efectividad de la aplicación

    p.mb-4 Una jornada de aplicación se evalúa tanto por el uso del tiempo y los recursos como por la calidad de la cobertura y la respuesta del cultivo. Por lo anterior, se presentan tres comprobaciones en el mismo lote de maíz: el registro del tiempo de operación, la revisión de la cobertura con tarjetas y la observación de las plantas después de la aplicación. A continuación, se explica qué permite valorar cada una:

    .row.justify-content-center.mb-4
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover.crd_hover_txt(tabindex='0', role='group', aria-label='Eficiencia')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t4/img17.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Eficiencia
            h5.t2.mb-3 Eficiencia
            p.mb-0 Relaciona el área atendida con el tiempo y los recursos empleados. El registro de giros, recargas y paradas permite identificar dónde se puede recuperar tiempo durante la operación.
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover.crd_hover_txt(tabindex='0', role='group', aria-label='Eficacia')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t4/img18.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Eficacia
            h5.t2.mb-3 Eficacia
            p.mb-0 Indica en qué medida se cumplió el objetivo técnico definido para la labor, como el volumen previsto y la cobertura requerida en el área objetivo.
      .col-md-6.col-lg-4
        .crd_hover.crd_hover_txt(tabindex='0', role='group', aria-label='Efectividad')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t4/img19.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Efectividad
            h5.t2.mb-3 Efectividad
            p.mb-0 Se evalúa a partir del resultado observado en las condiciones reales del lote. Por ejemplo, en una aplicación fitosanitaria se realiza el seguimiento del problema que motivó la intervención en el momento adecuado para valorar su respuesta.

    p.mb-0 Si una velocidad permite atender más hectáreas por hora, pero en la prueba deja franjas con menor cobertura, se comparan ambos resultados antes de seleccionarla. El criterio técnico consiste en elegir una configuración que cumpla los parámetros de aplicación y luego revisar cómo mejorar el tiempo de trabajo.

    Separador
    #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 4.5 Siembra en media montaña: características del terreno, métodos y criterios de selección del equipo

    p.mb-4 En los lotes de media montaña pueden coincidir tramos inclinados, cambios de pendiente, accesos estrechos y pequeñas áreas disponibles para maniobrar. La lluvia puede reducir la firmeza del suelo y aumentar el riesgo de deslizamiento o pérdida de tracción. Antes de decidir cómo sembrar, se reconocen las condiciones del lote y se identifican los sectores que permiten el tránsito del equipo, los que requieren otro método y los que deben aplazarse por el estado del terreno.

    .bloque-texto-g.tema4-bloque-media-montana.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 La siembra en contorno orienta los surcos siguiendo las curvas de nivel para reducir la velocidad de la escorrentía y el arrastre de suelo. Puede combinarse con prácticas como mantener la cobertura vegetal, conservar los residuos del cultivo anterior o establecer barreras vivas. La orientación del surco responde a una necesidad de conservación. El tránsito de la maquinaria por esa trayectoria requiere una evaluación independiente de la estabilidad, la tracción y el espacio para maniobrar.

    p.mb-4 La tabla 7 relaciona condiciones frecuentes en media montaña con las comprobaciones que orientan la elección del método y del equipo:

    .titulo-sexto.color-acento-contenido
      h5 Tabla 7.
      span Criterios para seleccionar el método y el equipo de siembra en media montaña

    .tabla-a.color-acento-contenido.tema4-tabla.mb-4
      table
        thead
          tr
            th Condición del terreno
            th Qué se comprueba
            th Decisión sobre el método o el equipo
        tbody
          tr
            td Pendiente variable y cambios bruscos de inclinación.
            td Pendiente en los sectores de trabajo y de giro, firmeza del suelo y condiciones de operación admitidas para el conjunto tractor-sembradora.
            td Utilizar maquinaria únicamente en los sectores donde se pueda operar dentro de las condiciones especificadas. En otros sectores, evaluar un método manual si el acceso a pie y la labor son seguros.
          tr
            td Lote pequeño o con acceso estrecho.
            td Ancho del acceso, espacio de giro y facilidad para abastecer el equipo.
            td Considerar una sembradora manual de impacto, como la matraca, o un equipo compacto si es compatible con el terreno y dispone de espacio para maniobrar.
          tr
            td Suelo húmedo o con baja capacidad de soporte.
            td Presencia de huellas profundas, pérdida de tracción y zonas blandas o encharcadas.
            td Aplazar la entrada del equipo hasta que se recuperen las condiciones de tránsito.
          tr
            td Cobertura de residuos o señales de erosión.
            td Distribución de los residuos, dirección de la escorrentía y capacidad del equipo para colocar la semilla sin remover suelo en exceso.
            td Considerar la siembra directa con un equipo adecuado o la siembra manual sobre la cobertura. Definir la orientación de los surcos según las necesidades de conservación del lote.

    p.mb-4 La siembra manual con espeque permite abrir un sitio de siembra y depositar la semilla. La matraca integra la apertura y la dosificación en una herramienta manual. En sectores donde el terreno admite mecanización, se puede valorar una sembradora compacta acoplada a un equipo compatible. La decisión se toma con base en las indicaciones del fabricante, la pendiente, la tracción disponible y el espacio de giro. Cuando se trabaja con tractor, también se comprueba que la estructura de protección contra vuelcos y el cinturón estén en condiciones de uso.

    .titulo-pastilla.tema4-pastilla.mb-4
      .tema4-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Selección del método por sectores del lote

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-6.mb-4.mb-lg-0.order-2.order-lg-1
        .cajon.color-secundario.p-4.mb-4
          p.mb-0 Un lote de maíz en media montaña tiene dos sectores. El primero cuenta con suelo firme, acceso amplio y espacio para maniobrar. El segundo presenta un cambio de pendiente cerca de la cabecera y conserva humedad después de una lluvia. Para elegir el método, se revisa cada sector por separado, pues las condiciones de acceso y trabajo cambian dentro del mismo lote.
        p.mb-0 En el primer sector, se puede considerar la siembra mecanizada después de comprobar que el conjunto tractor-sembradora puede operar dentro de las condiciones indicadas por el fabricante. En el segundo, se aplaza el ingreso de la máquina mientras el suelo esté blando. Cuando mejoren las condiciones, se evalúa si es viable usar una matraca o un espeque, siempre que el acceso a pie y la ejecución de la labor sean seguros. Una vez seleccionado el método, se comprueba en un tramo inicial la separación y la profundidad de las semillas.
      .col-lg-6.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        img(src='@/assets/curso/temas/t4/img21.png', alt='')

    .row.g-0.tema2-reflexion.mb-4
      .col-lg-1.tema2-reflexion__icono.p-3
        img(src='@/assets/curso/temas/t4/img22.svg', alt='')
      .col.tema2-reflexion__contenido.p-4
        h5 Para reflexionar
        p.mb-0 La finca debe sembrar un lote de maíz en media montaña. El sector bajo tiene acceso amplio y suelo firme. En el sector alto, la pendiente cambia cerca de la cabecera y una lluvia reciente dejó el suelo blando. ¿Qué verificaría antes de llevar la sembradora a cada sector? ¿En cuál consideraría otro método o aplazaría la labor? ¿Cómo comprobaría que el método elegido mantiene la profundidad y la distribución previstas?
</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    datosSlyder: [
      {
        titulo: 'Alistamiento',
        texto:
          'Se comprueban el enganche, las conexiones, las protecciones y la configuración obtenida durante la calibración. También se confirma la disponibilidad de semilla y fertilizante, se identifican las zonas de abastecimiento y se revisa que las entradas al lote y las cabeceras permitan el paso y las maniobras del equipo.',
        imagen: '@/assets/curso/temas/t4/img2.png',
        leyendaImagen: '',
      },
      {
        titulo: 'Inicio y seguimiento de la siembra',
        texto:
          'Se establece la primera trayectoria y se siembra un tramo corto para comprobar la profundidad, la distribución y el cierre del surco. Durante las pasadas se mantiene la velocidad seleccionada y se observa el funcionamiento de los cuerpos de siembra. En las cabeceras se realizan las maniobras según el manual del equipo, con espacio suficiente para alinear la sembradora antes de reiniciar la labor.',
        imagen: '@/assets/curso/temas/t4/img3.png',
        leyendaImagen: '',
      },
      {
        titulo: 'Cierre de la labor',
        texto:
          'Se registra el área sembrada, el tiempo de trabajo, el consumo de insumos y las novedades observadas. Con el equipo detenido e inmovilizado, se retiran los residuos de las tolvas y los dosificadores siguiendo las instrucciones de limpieza del fabricante. Las fallas detectadas se anotan para atenderlas antes de la siguiente jornada.',
        imagen: '@/assets/curso/temas/t4/img4.png',
        leyendaImagen: '',
      },
    ],
  }),
}
</script>
