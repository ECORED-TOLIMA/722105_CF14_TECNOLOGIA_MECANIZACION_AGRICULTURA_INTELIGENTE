<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Verificación, registros, informes y mejora de la siembra

    .tema6-apertura.mb-4
      img.tema6-apertura__imagen(src='@/assets/curso/temas/t6/img1.png', alt='')
      .tema6-apertura__texto.p-4
        p.mb-0 La calidad de la siembra se comprueba al comparar lo que se planificó con lo que quedó en el terreno. El conteo de semillas, la medición de la profundidad y la observación de la emergencia permiten identificar si la labor cumplió los parámetros establecidos. Cuando aparece una diferencia, registrar dónde ocurrió y en qué condiciones ayuda a determinar su causa y a decidir qué se puede corregir.

    p.mb-0 Un registro también permite comprobar si un ajuste funcionó. Si se conserva la medición inicial y se repite la prueba después del cambio, es posible comparar los resultados y documentar la decisión en un informe técnico. Así, la información de una jornada sirve para orientar el trabajo en el resto del lote y para preparar siembras posteriores.

    Separador
    #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.1 Verificación de la siembra: concepto, importancia, tipos y momentos de control

    .bloque-texto-g.tema6-bloque-verificacion.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 La verificación de la siembra consiste en comprobar que la labor cumple los parámetros definidos para el cultivo y el lote. Combina mediciones, como el número de semillas por metro de surco o la profundidad de depósito, con observaciones, como el cierre del surco, la presencia de semillas expuestas y la uniformidad de las pasadas. Los resultados se comparan con la meta correspondiente a cada sector y con el margen de variación establecido para la labor, cuando se haya definido.

    p.mb-4 Una diferencia en la población de plantas puede originarse en la configuración de la sembradora, en la forma como se depositó la semilla o en las condiciones de emergencia. Para reconocer en qué momento surgió, se realizan controles en tres etapas. A continuación, se indica qué se comprueba en cada una:

    .row.justify-content-center.mb-4
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Antes de iniciar')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t6/img3.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Antes de iniciar
            h5.t2.mb-3 Antes de iniciar
            p.mb-0 Se confirma que la sembradora esté configurada para el cultivo, que los dosificadores correspondan a la semilla y que la calibración coincida con la dosis prevista. Si se utiliza tasa variable, se verifica que esté activa la prescripción del lote.
      .col-md-6.col-lg-4.mb-4.mb-lg-0
        .crd_hover_txt(tabindex='0', role='group', aria-label='Durante la labor')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t6/img4.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Durante la labor
            h5.t2.mb-3 Durante la labor
            p.mb-0 Se revisan el conteo de semillas, el espaciamiento, la profundidad y el cierre del surco. También se comprueba la separación entre pasadas. El control se repite después de un ajuste o cuando cambian de forma apreciable las condiciones del terreno.
      .col-md-6.col-lg-4
        .crd_hover_txt(tabindex='0', role='group', aria-label='Después de la emergencia')
          .crd_hover_txt--img
            figure
              img(src='@/assets/curso/temas/t6/img5.png', alt='')
          .crd_hover_txt--body
            h5.t1.mb-3 Después de la emergencia
            h5.t2.mb-3 Después de la emergencia
            p.mb-0 Se estima la población de plantas y se observa su distribución. Al comparar estos datos con los registros de siembra, se puede investigar si un tramo con pocas plantas se originó en una baja entrega de semilla o en dificultades de germinación y emergencia.

    p.mb-4 Los controles antes, durante y después de la siembra permiten relacionar el estado del equipo, la colocación de las semillas y el establecimiento de las plantas. Por ejemplo, si después de la emergencia aparecen espacios vacíos en un surco, las observaciones de la jornada ayudan a determinar si faltaron semillas en esos puntos o si las semillas depositadas tuvieron dificultades para emerger.

    .row.align-items-center.p-4
      .col-auto.d-none.d-sm-block
        img.tema6-nota__icono(src='@/assets/curso/temas/t6/img6.svg', alt='')
      .col.tema6-nota.p-3
        p.mb-0 Para que esa comparación sea posible, se registra qué se comprobó, en qué sector del lote y cuál fue el resultado. Estos datos orientan el muestreo en campo y ayudan a decidir qué medir para confirmar la causa de una diferencia antes de ajustar la sembradora.

    Separador
    #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.2 Métodos de muestreo, procedimientos de verificación e identificación de fallas

    p.mb-4 El muestreo permite estimar la calidad de la labor a partir de mediciones en distintos puntos. Cuando el lote tiene zonas con dosis o condiciones diferentes, se toman muestras dentro de cada una y se analizan por separado. Si aparece una alerta en una línea o se observa una falla en el límite entre zonas, se añaden mediciones dirigidas a ese lugar y se identifican como parte del diagnóstico.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para verificar la densidad de siembra

    p.mb-4 Antes de iniciar, se identifica la dosis prevista y la separación entre surcos. Los siguientes pasos muestran cómo seleccionar los tramos, convertir los conteos en una estimación por hectárea y comparar el resultado con la meta de la zona:

    .row.align-items-stretch.justify-content-center.mb-4
      .col-lg-4.col-8.mb-4.mb-lg-0
        img.tema6-muestreo-imagen(src='@/assets/curso/temas/t6/img7.png', alt='')
      .col-lg-8
        AcordionA.tema6-acordeon(tipo='b', clase-tarjeta='tarjeta tema6-acordeon__tarjeta')
          .row(titulo='1. Seleccionar los puntos de muestreo')
            .col-12
              p.mb-0 Se distribuyen los puntos en varios sectores y cuerpos de siembra. Para estimar la densidad de una zona, se eligen puntos dentro de sus límites. Las transiciones y los sectores con alertas se revisan por separado.
          .row(titulo='2. Medir el tramo y contar las semillas')
            .col-12
              p.mb-0 Con el equipo detenido e inmovilizado, se mide una longitud de surco y se descubren con cuidado las semillas depositadas. Se registra el conteo de cada punto, junto con la longitud medida y la distancia entre surcos.
          .row(titulo='3. Estimar la densidad por hectárea')
            .col-12
              p.mb-0 Se multiplica la longitud del tramo por la distancia entre surcos para calcular el área representada. Luego se divide el número de semillas entre esa área y se multiplica por 10.000. Si los tramos tienen la misma longitud y separación entre surcos, se puede utilizar el promedio de los conteos.
          .row(titulo='4. Comparar con la meta e identificar diferencias')
            .col-12
              p.mb-0 Se contrasta el resultado con la dosis prevista. También se revisan los conteos por punto, porque el promedio puede ocultar una diferencia localizada en un cuerpo de siembra o en un sector.

    .tema6-ejemplo.p-4.mb-4
      .tema6-ejemplo__datos.p-4
        h5 Ejemplo aplicado al lote de maíz
        p.mb-0 En la zona C se prescribieron 80.000 semillas por hectárea. Con surcos separados 0,80 m, cada tramo de 10 m representa 8 m². En tres tramos se cuentan 60, 59 y 61 semillas, para un promedio de 60 semillas por tramo. La densidad estimada es 60 ÷ 8 × 10.000 = 75.000 semillas por hectárea, es decir, 5.000 semillas por hectárea por debajo de la prescripción en los puntos evaluados.

    p.mb-4 La tabla 9 relaciona algunos hallazgos con las comprobaciones que ayudan a identificar su causa. Un mismo síntoma puede tener varios orígenes, por lo que cada hipótesis debe confirmarse en campo antes de ajustar el equipo:

    .titulo-sexto.color-acento-contenido
      h5 Tabla 9.
      span Hallazgos de verificación y comprobaciones en campo

    .tabla-a.color-acento-contenido.tema6-tabla.mb-4
      table
        thead
          tr
            th Hallazgo
            th Posible causa
            th Qué se comprueba
        tbody
          tr
            td Varios surcos de una zona presentan una densidad inferior a la prevista.
            td La dosis activa puede ser distinta de la prescrita o puede haber una diferencia en la entrega general del equipo.
            td Se revisan la zona seleccionada, la tasa que muestra la terminal y los conteos en varios cuerpos.
          tr
            td Un solo surco presenta espacios vacíos frecuentes.
            td Puede haber una anomalía en el dosificador o en el tubo de caída de ese cuerpo.
            td Se inspeccionan los componentes de la línea y se repite el conteo en el surco correspondiente.
          tr
            td El conteo coincide con la meta, pero hay semillas dobles y espacios vacíos.
            td La máquina entrega la cantidad prevista, pero la separación entre semillas es irregular.
            td Se miden las distancias consecutivas y se revisan el dosificador y las condiciones de avance.
          tr
            td La cantidad de semilla depositada coincide con la meta, pero la población de plantas es baja.
            td El establecimiento pudo verse afectado por la profundidad, la humedad o una costra superficial.
            td Se revisa el estado del suelo y se inspeccionan puntos con plantas y puntos sin emergencia.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Verificación de la profundidad y el cierre del surco

    p.mb-4 El conteo permite comprobar la cantidad de semillas depositadas. Para evaluar cómo quedaron en el suelo, también se mide la profundidad y se observa el cierre del surco. Los siguientes pasos muestran cómo comparar estas condiciones entre distintos cuerpos de siembra:

    SlyderB.tema6-slyder.mb-4(:datos='datosProfundidad')

    .cajon.color-primario.p-4.mb-4
      p.mb-0 El muestreo permite reconocer si una diferencia se repite en varios surcos o se concentra en un punto. En la zona C del lote de maíz, los tres conteos fueron similares y la densidad estimada quedó por debajo de la dosis prevista. Este resultado orienta la revisión hacia un posible problema común a los tramos evaluados. Para confirmar su causa, se comparan los conteos con la tasa activa en la terminal y se comprueba la entrega de los cuerpos de siembra.

    p.mb-0 Al finalizar la verificación, se registra la ubicación de cada muestra, la longitud del tramo, el conteo y la diferencia frente a la meta. Si se modifica la configuración de la sembradora, se repite el muestreo en tramos comparables. Conservar ambas mediciones permite comprobar si el ajuste acercó la densidad a la prevista y deja evidencia para el informe técnico.

    Separador
    #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.3 Registros de siembra: finalidad, tipos, formatos, diligenciamiento y uso para la trazabilidad

    .bloque-texto-g.tema6-bloque-registros.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img
      .bloque-texto-g__texto.p-4
        p.mb-0 El registro de siembra reúne los datos necesarios para saber qué se sembró, dónde, cuándo, con qué equipo y en qué condiciones. La trazabilidad se logra al relacionar el lote de terreno, el lote de semillas y los resultados de la labor. Por ejemplo, si se detecta una baja emergencia en un sector, los registros permiten consultar qué semilla se utilizó, qué dosis se programó y qué observaciones se hicieron durante la siembra.

    p.mb-4 Los siguientes registros acompañan distintas actividades de la jornada. Pueden llevarse en papel, en una hoja de cálculo o en una aplicación de campo, siempre que permitan identificar el lote y conservar los datos originales:

    .row.justify-content-center(data-aos='flip-down')
      .col-xl-4.col-lg-8.mb-4
        .crd.crd--grayGrad.h-100
          .bottomCircle.mb-4
            figure
              img.img80.m-auto(src='@/assets/curso/temas/t6/img12.svg', alt='')
          h4.text-center Registro de alistamiento y calibración
          p.text-center.mb-0 Incluye la identificación del equipo y de los insumos, la configuración utilizada, la dosis prevista y el resultado de la prueba antes de iniciar la labor.
      .col-xl-4.col-lg-8.mb-4
        .crd.crd--grayGrad.h-100
          .bottomCircle.mb-4
            figure
              img.img80.m-auto(src='@/assets/curso/temas/t6/img13.svg', alt='')
          h4.text-center Registro de operación
          p.text-center.mb-0 Consigna la fecha, el responsable, el lote o sector, el área sembrada, la velocidad de trabajo, los insumos utilizados y las novedades de la jornada. Cuando hay un mapa de aplicación, se relaciona el archivo con el lote correspondiente.
      .col-xl-4.col-lg-8.mb-4
        .crd.crd--grayGrad.h-100
          .bottomCircle.mb-4
            figure
              img.img80.m-auto(src='@/assets/curso/temas/t6/img14.svg', alt='')
          h4.text-center Registro de verificación y ajustes
          p.text-center.mb-0 Documenta el punto de muestreo, la longitud evaluada, el resultado obtenido, la meta de comparación y los ajustes realizados. También conserva la medición posterior para comprobar el efecto del cambio.

    p.mb-4 La figura 9 muestra cómo se registró uno de los conteos de la zona C. La identificación del punto permite volver al sector y reconocer a qué muestra corresponden los datos.

    .row.justify-content-center.mb-4
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 9.
          span Registro de verificación en la zona C
        figure
          img.w-100(src='@/assets/curso/temas/t6/img15.svg', alt='Figura 9 que muestra un registro de campo del punto C-01, donde se contaron 60 semillas en 10 metros de surco y se estimaron 75.000 semillas por hectárea frente a una meta de 80.000.')

    p.mb-0 Al diligenciar el formato, se anotan las mediciones en el momento de realizarlas y se indican sus unidades. Si se modifica un ajuste, se conserva el dato inicial y se registra el resultado posterior en una nueva entrada. Así se puede reconstruir qué se observó, qué se hizo y cómo cambió la siembra después de la intervención.

    Separador
    #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.4 Acciones de mejora: concepto, importancia, análisis de causas, ajustes y comprobación de su efecto

    p.mb-4 Una acción de mejora es una intervención que busca corregir una diferencia comprobada o evitar que vuelva a presentarse. Parte de un hallazgo concreto. Cambiar el ajuste general de la sembradora puede afectar todas las líneas, por lo que primero se determina si la diferencia está extendida o si se concentra en un cuerpo, un sector o una transición entre zonas.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Paso a paso para aplicar y comprobar una acción de mejora

    p.mb-4 El proceso comienza al describir el hallazgo y termina al comparar la medición inicial con la obtenida después del ajuste. El caso de la zona C muestra cómo documentar cada decisión:

    .row.g-0.tema6-conectadas.mb-4
      .col-md-6.col-xl-3
        .tema6-conectadas__tarjeta.tema6-conectadas__tarjeta--verde.p-5
          img.tema6-conectadas__imagen.mb-4(src='@/assets/curso/temas/t6/img16.svg', alt='')
          h5 1. Precisar la diferencia
          p.mb-5 Se registra dónde se encontró, qué se midió y cuál era la meta. En la zona C se estimaron 75.000 semillas por hectárea frente a una prescripción de 80.000.
      .col-md-6.col-xl-3
        .tema6-conectadas__tarjeta.tema6-conectadas__tarjeta--beige.p-5
          img.tema6-conectadas__imagen.mb-4(src='@/assets/curso/temas/t6/img17.svg', alt='')
          h5 2. Comprobar la causa
          p.mb-0 Se revisa si la diferencia aparece en varios cuerpos y se contrasta el conteo con la tasa activa. Para continuar el ejercicio, se supone que la revisión confirma que la terminal permanecía en modo de dosis fija, con 75.000 semillas por hectárea, aunque el mapa ya estaba cargado.
      .col-md-6.col-xl-3
        .tema6-conectadas__tarjeta.tema6-conectadas__tarjeta--naranja.p-5
          img.tema6-conectadas__imagen.mb-4(src='@/assets/curso/temas/t6/img18.svg', alt='')
          h5 3. Aplicar el ajuste
          p.mb-0 Se activa el modo de prescripción y se comprueba que la terminal reconozca la ubicación y la dosis de la zona C. Se registra el cambio y se siembra un nuevo tramo de prueba en condiciones comparables.
      .col-md-6.col-xl-3
        .tema6-conectadas__tarjeta.tema6-conectadas__tarjeta--salmon.p-5
          img.tema6-conectadas__imagen.mb-4(src='@/assets/curso/temas/t6/img19.svg', alt='')
          h5 4. Medir de nuevo y comparare
          p.mb-0 n tres tramos nuevos de 10 m se cuentan 63, 64 y 65 semillas. El promedio de 64 semillas por tramo equivale a 80.000 semillas por hectárea. Se registran el resultado y la configuración comprobada.

    p.mb-4 En los tramos de prueba, la estimación pasó de 75.000 a 80.000 semillas por hectárea después del ajuste. Para evitar que la diferencia vuelva a presentarse, la finca incorpora al alistamiento la comprobación del modo activo y de la tasa que muestra la terminal al entrar al lote.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Ciclo de mejora ante una falla de cobertura

    .row.align-items-stretch.justify-content-center.mb-0
      .col-lg-6.mb-4.mb-lg-0.order-2.order-lg-1
        p En una prueba con agua, la pulverizadora alcanza el volumen total previsto, pero aparece una franja con menor cobertura. Para planear la corrección se compara el caudal de las boquillas de la sección afectada con el de las demás y se revisan la altura de la barra y el traslape. Estas comprobaciones ayudan a distinguir una falla de entrega de un problema de distribución.
        .cajon.color-primario.p-4
          p.mb-0 Una vez identificada la causa, se aplica el ajuste y se repite la pasada en condiciones comparables. Se conservan los resultados iniciales y posteriores para comprobar si la franja alcanzó una cobertura similar a la del resto del ancho de trabajo. Si el cambio corrige la diferencia, el criterio de revisión se incorpora al alistamiento de las jornadas siguientes.
      .col-lg-6.col-9.mb-4.mb-lg-0.order-1.order-lg-2
        img.tema6-mejora-imagen(src='@/assets/curso/temas/t6/img20.png', alt='')

    Separador
    #t_6_5.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.5 Informe técnico de siembra: finalidad, estructura y redacción

    .row.align-items-center.p-4.mb-4
      .col-auto.d-none.d-sm-block
        img.tema6-nota__icono(src='@/assets/curso/temas/t6/img21.svg', alt='')
      .col.tema6-nota.p-2.px-4
        p.mb-0 El informe técnico de siembra comunica qué se hizo, qué se comprobó en campo y qué decisiones se tomaron a partir de los resultados. Se elabora con los registros de operación y verificación. Su redacción debe permitir que otra persona identifique el lote, comprenda cómo se obtuvieron los datos y pueda dar seguimiento a los ajustes realizados.

    p.mb-4 Para que el informe permita reconstruir la labor, conviene organizar la información en el mismo orden en que se examinó el problema. A continuación, se describe qué información incluir en cada apartado, desde la identificación del lote hasta la comprobación de los ajustes en campo:

    .tarjeta.BGF02.p-4.mb-4
      LineaTiempoC.color-acento-botones.p-4(text-small)
        .row(titulo='a.')
          .col-lg-6.mb-4.mb-lg-0
            img.w-100(src='@/assets/curso/temas/t6/img22.png', alt='')
          .col-lg-6
            h4 Identificación y propósito
            p.mb-0 Se indican el lote, el sector evaluado, el cultivo, la fecha, la sembradora utilizada y la persona responsable de la verificación. También se explica qué se quería comprobar y con qué valor se compararon las mediciones. En el caso del maíz, el propósito fue determinar si la sembradora entregaba las 80.000 semillas por hectárea prescritas para la zona C.
        .row(titulo='b.')
          .col-lg-6.mb-4.mb-lg-0
            img.w-100(src='@/assets/curso/temas/t6/img23.png', alt='')
          .col-lg-6
            h4 Método de verificación
            p.mb-0 Se explica dónde se tomaron las muestras, cuántos tramos se revisaron, cuánto medía cada uno y cómo se obtuvo la densidad estimada. En la zona C se evaluaron tres tramos de 10 m, con surcos separados 0,80 m. A partir del promedio de semillas contadas y del área representada por cada tramo, se calculó la cantidad de semillas por hectárea.
        .row(titulo='c.')
          .col-lg-6.mb-4.mb-lg-0
            img.w-100(src='@/assets/curso/temas/t6/img24.png', alt='')
          .col-lg-6
            h4 Resultados y análisis
            p.mb-0 Se presentan los conteos, la densidad estimada y la diferencia frente a la meta. En el ejercicio, el promedio fue de 60 semillas por tramo, equivalente a 75.000 semillas por hectárea, es decir, 5.000 semillas por hectárea por debajo de la prescripción. Como resultado de la revisión de la terminal, se confirmó que la sembradora estaba operando con esa dosis fija.
        .row(titulo='d.')
          .col-lg-6.mb-4.mb-lg-0
            img.w-100(src='@/assets/curso/temas/t6/img25.png', alt='')
          .col-lg-6
            h4 Acciones y seguimiento
            p.mb-0 Se documenta el ajuste realizado, el resultado de la medición posterior y las comprobaciones que quedan previstas. En este caso, se activó el modo de prescripción y el nuevo conteo promedió 64 semillas por tramo, equivalente a 80.000 semillas por hectárea. Para el seguimiento, se dejó prevista una nueva comprobación al entrar en otra zona. Los registros de conteo y el mapa de prescripción pueden incluirse como anexos.

    .tema6-ejemplo.p-4.mb-4
      .tema6-ejemplo__datos.p-4
        h5 Ejemplo de redacción para el informe
        p.mb-0 En tres tramos de 10 m de la zona C se obtuvo un promedio de 60 semillas por tramo, equivalente a 75.000 semillas por hectárea. La meta era de 80.000 semillas por hectárea. Al revisar la terminal se confirmó que el equipo operaba con una dosis fija de 75.000 semillas por hectárea. Después de activar el modo de prescripción, se evaluaron tres tramos nuevos y se obtuvo un promedio de 64 semillas por tramo, equivalente a la dosis prevista. La configuración se incorporó al registro de alistamiento y se programó una nueva comprobación al pasar a otra zona.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Tipos de informe y usos en la aplicación de agroinsumos

    p.mb-4 El contenido del informe depende de la decisión que debe respaldar. En una misma finca pueden utilizarse los siguientes tipos de informe en momentos distintos de la labor:

    .row.justify-content-center.mb-4
      .col-lg-9.position-relative
        .avatar
          figure
            img.img250(src='@/assets/curso/temas/t6/img29.svg', alt='')
        .crd.crd--avatarHorizontal.crd--first.py-4
          .row.align-items-center
            .col-auto
              figure
                img.img100(src='@/assets/curso/temas/t6/img26.svg', alt='')
            .col
              h5 Informe de calibración
              p.mb-0 Documenta la velocidad, la presión, el espaciamiento, los caudales por boquilla y el volumen calculado por hectárea. Sirve para verificar la configuración antes de la jornada o después de reemplazar componentes.
        .crd.crd--avatarHorizontal.py-4
          .row.align-items-center
            .col-auto
              figure
                img.img100(src='@/assets/curso/temas/t6/img27.svg', alt='')
            .col
              h5 Informe de aplicación
              p.mb-0 Registra el lote, el área atendida, el equipo, el producto utilizado, las condiciones climáticas, los parámetros de trabajo y las novedades. Cuando se utiliza tasa variable, puede incorporar el mapa de prescripción y el registro de aplicación.
        .crd.crd--avatarHorizontal.crd--last.py-4
          .row.align-items-center
            .col-auto
              figure
                img.img100(src='@/assets/curso/temas/t6/img28.svg', alt='')
            .col
              h5 Informe de seguimiento
              p.mb-0 Compara los resultados con el objetivo definido. Incluye la evidencia de cobertura o de respuesta del cultivo, los ajustes realizados y las comprobaciones pendientes. Permite decidir si la configuración puede mantenerse en la siguiente jornada.

    Separador
    #t_6_6.titulo-segundo.color-acento-contenido(data-aos="fade-left")
      h2 6.6 Evaluación de la uniformidad de aplicación

    p.mb-4 La uniformidad indica qué tan regular es la distribución del líquido en el área objetivo. En una barra, depende del patrón de las boquillas, la distancia entre ellas, la altura de trabajo y el traslape de los abanicos. También influyen el tamaño de las gotas, el movimiento de la barra y las condiciones del viento. Por eso, un volumen total cercano a la meta puede coexistir con diferencias de cobertura entre franjas.

    .titulo-pastilla.tema6-pastilla.mb-4
      .tema6-pastilla__icono
        i.fas.fa-tractor(aria-hidden='true')
      span Comprobación de la cobertura con papel hidrosensible

    p.mb-4 El papel hidrosensible presenta marcas al recibir gotas de agua. Se puede utilizar en una pasada de prueba para comparar la cobertura en distintas posiciones del ancho de trabajo. Los siguientes pasos permiten ubicar las tarjetas e interpretar lo que muestran:

    .row.align-items-start.justify-content-center.mb-4
      .col-lg-5.col-8.mb-4.mb-lg-0
        img.tema6-instructor(src='@/assets/curso/temas/t6/img30.png', alt='')
      .col-lg-7
        LineaTiempoD.color-acento-botones.tema6-linea-tiempo
          .row(numero='1', titulo='Ubicar e identificar las tarjetas')
            .col-12
              p.mb-0 Se distribuyen en el centro, en los extremos y en puntos intermedios de la barra. Si interesa comprobar la penetración en el follaje, se colocan tarjetas a distintas alturas del cultivo. Cada tarjeta se identifica con su posición.
          .row(numero='2', titulo='Realizar la pasada de prueba')
            .col-12
              p.mb-0 Se registran la velocidad, la presión, la altura de la barra y las condiciones del viento. Se mantiene la configuración prevista para que los resultados correspondan a los parámetros que se quieren evaluar.
          .row(numero='3', titulo='Comparar las marcas')
            .col-12
              p.mb-0 Se observa si las tarjetas muestran diferencias en la cantidad y distribución de los impactos. El tamaño de la mancha depende de la expansión del líquido sobre el papel. Para estimar el tamaño de gota a partir de la mancha, se requiere un método de análisis apropiado.
          .row(numero='4', titulo='Relacionar el hallazgo con el equipo')
            .col-12
              p.mb-0 Si varias tarjetas contiguas muestran menor cobertura, se revisa la sección correspondiente. Se comparan los caudales y se comprueban la altura, el patrón y el traslape antes de decidir qué ajuste realizar.

    .row.g-0.tema6-reflexion.mb-0
      .col-lg-1.tema6-reflexion__icono.p-3
        img(src='@/assets/curso/temas/t6/img31.svg', alt='')
      .col.tema2-reflexion__contenido.p-4
        h5 Para reflexionar
        p.mb-0 La finca comprobó que la sembradora alcanzó la dosis prevista en la zona C después del ajuste. Días más tarde, el conteo de plantas mostró una emergencia irregular en algunos surcos. ¿Qué registros consultaría para determinar dónde comenzó la diferencia? ¿Qué mediciones haría en campo antes de proponer un nuevo ajuste?
</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    datosProfundidad: [
      {
        titulo: 'Observar el surco antes de abrirlo',
        texto:
          'En varios puntos de cada línea, se revisa si la ranura quedó cerrada y si hay semillas expuestas, aberturas o residuos que dificulten el contacto con el suelo.',
        imagen: '@/assets/curso/temas/t6/img8.png',
        leyendaImagen: '',
      },
      {
        titulo: 'Descubrir la semilla y medir la profundidad',
        texto:
          'Se retira con cuidado una parte del suelo, procurando conservar la superficie original como referencia. Se mide la distancia vertical desde esa superficie hasta la semilla y se registra el valor junto con el número de línea.',
        imagen: '@/assets/curso/temas/t6/img9.png',
        leyendaImagen: '',
      },
      {
        titulo: 'Comparar los resultados y repetir la medición',
        texto:
          'Si varias líneas presentan la profundidad prevista y una deja semillas más superficiales, la revisión se concentra en su regulador de profundidad, la rueda limitadora y el disco abresurcos. Después de corregir la causa, se vuelve a medir en puntos comparables del nuevo tramo.',
        imagen: '@/assets/curso/temas/t6/img10.png',
        leyendaImagen: '',
      },
    ],
  }),
}
</script>
