<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-clipboard-check
      h1 Validación de fidelidad del contenido

    .validacion-intro.p-4.mb-5
      h4.mb-3 Alcance de la revisión
      p Se comparó el contenido de los temas 1 a 6 con el documento fuente #[strong 722105_CF14_DI.docx]. La validación comprende títulos, párrafos, tablas, fórmulas, ejemplos, componentes interactivos y textos de cierre.
      p.mb-0 Las diferencias exclusivamente visuales, como dividir el título de una tabla entre dos etiquetas Pug, se consideran conformes cuando el texto completo permanece disponible. Los ocho hallazgos identificados inicialmente en los temas 5 y 6 fueron corregidos con la redacción literal del Word.

    .row.justify-content-center.mb-5
      .col-md-4.mb-3.mb-md-0
        .validacion-resumen.validacion-resumen--total.p-4.h-100
          .validacion-resumen__numero 37
          h5.mb-0 Apartados revisados
      .col-md-4.mb-3.mb-md-0
        .validacion-resumen.validacion-resumen--ok.p-4.h-100
          .validacion-resumen__numero 37
          h5.mb-0 Apartados conformes
      .col-md-4
        .validacion-resumen.validacion-resumen--alerta.p-4.h-100
          .validacion-resumen__numero 0
          h5.mb-0 Apartados pendientes

    .titulo-segundo.color-acento-contenido
      h2 Resultado general por tema

    .tabla-a.color-acento-contenido.mb-5
      table.validacion-tabla
        thead
          tr
            th Tema
            th Resultado
            th Apartados conformes
            th Apartados que requieren ajuste
            th Observación
        tbody
          tr(v-for='tema in temas', :key='tema.numero')
            td.text-center
              strong {{ tema.numero }}
            td
              span.validacion-estado(:class='`validacion-estado--${tema.tipo}`') {{ tema.estado }}
            td {{ tema.conformes }}
            td {{ tema.ajustes }}
            td {{ tema.observacion }}

    .titulo-segundo.color-acento-contenido
      h2 Correcciones aplicadas

    p.mb-4 Los siguientes componentes fueron ajustados con el contenido literal del documento fuente. Se conservaron las cifras, los ejemplos, las unidades y las condiciones técnicas indicadas en el Word.

    .validacion-hallazgo.mb-4(v-for='hallazgo in hallazgos', :key='hallazgo.seccion')
      .validacion-hallazgo__encabezado.p-3
        .row.align-items-center
          .col
            h4.mb-0 {{ hallazgo.seccion }} — {{ hallazgo.titulo }}
          .col-auto
            span.validacion-estado.validacion-estado--ok Corregido
      .validacion-hallazgo__contenido.p-4
        .row
          .col-lg-4.mb-3.mb-lg-0
            h5 Componente afectado
            p.mb-0 {{ hallazgo.componente }}
          .col-lg-8
            h5 Hallazgo original
            p {{ hallazgo.diferencia }}
            h5 Corrección aplicada
            p.mb-0 {{ hallazgo.accion }}

    .titulo-segundo.color-acento-contenido.mt-5
      h2 Observaciones sin pérdida de contenido

    .validacion-observacion.p-4.mb-3(v-for='item in observaciones', :key='item.seccion')
      .row.align-items-start
        .col-auto
          i.fas.fa-info-circle
        .col
          h5.mb-2 {{ item.seccion }} — {{ item.titulo }}
          p.mb-0 {{ item.detalle }}

    .titulo-segundo.color-acento-contenido.mt-5
      h2 Criterios de cierre verificados

    .row.justify-content-center
      .col-lg-10
        .validacion-cierre.p-4
          ul.lista-ul--color.mb-0
            li
              i.fas.fa-check
              | Se sustituyeron las paráfrasis identificadas por la redacción completa del Word.
            li
              i.fas.fa-check
              | Se mantuvieron sin cambios las cifras, unidades, fórmulas, nombres de zonas y ejemplos del lote de maíz.
            li
              i.fas.fa-check
              | Se revisó el contenido de todos los estados de acordeones, deslizadores y líneas de tiempo.
            li
              i.fas.fa-check
              | Se compararon nuevamente los ocho apartados después de aplicar las correcciones.
            li.mb-0
              i.fas.fa-check
              | Se ejecutó la compilación para comprobar que los ajustes no alteraran la estructura ni la navegación.
</template>

<script>
export default {
  name: 'ValidacionContenido',
  data: () => ({
    temas: [
      {
        numero: '1',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '1.1 a 1.6',
        ajustes: 'Ninguno',
        observacion:
          'El contenido textual coincide con el Word en los seis apartados.',
      },
      {
        numero: '2',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '2.1 a 2.6',
        ajustes: 'Ninguno',
        observacion:
          'Las aparentes diferencias de 2.4 y 2.6 corresponden a títulos separados de sus párrafos; las fórmulas y cifras están completas.',
      },
      {
        numero: '3',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '3.1 a 3.8',
        ajustes: 'Ninguno',
        observacion:
          'La única diferencia automática corresponde al nombre técnico del archivo del video de 3.6, no al contenido pedagógico.',
      },
      {
        numero: '4',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '4.1 a 4.5',
        ajustes: 'Ninguno',
        observacion:
          'Se conserva el contenido; hay diferencias menores de puntuación y segmentación de la leyenda de la Tabla 7.',
      },
      {
        numero: '5',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '5.1 a 5.6',
        ajustes: 'Ninguno',
        observacion:
          'Los textos de 5.3, 5.5 y 5.6 fueron restituidos con la redacción literal del DI.',
      },
      {
        numero: '6',
        estado: 'Conforme',
        tipo: 'ok',
        conformes: '6.1 a 6.6',
        ajustes: 'Ninguno',
        observacion:
          'Los textos interactivos de 6.1, 6.2 y 6.4 a 6.6 fueron ajustados con el contenido literal del DI.',
      },
    ],
    hallazgos: [
      {
        seccion: '5.3',
        titulo: 'Sistemas de dosificación a tasa variable',
        componente: 'PasosB: elementos 2, 3 y 4.',
        diferencia:
          'Las funciones de la terminal, el controlador, los accionamientos y los sensores están resumidas. El Word distingue expresamente la visualización de la prescripción, el tipo de motor y las variables que registran los sensores.',
        accion:
          'Se reemplazaron los tres textos por la redacción íntegra del DI y se conservó la distinción entre motor eléctrico, motor hidráulico, giro del dosificador y paso de semillas.',
      },
      {
        seccion: '5.5',
        titulo: 'Comprobación de la tasa aplicada',
        componente: 'AcordionA: después de la emergencia y después de la cosecha.',
        diferencia:
          'Los textos maquetados sintetizan los criterios. El Word incluye la estimación de población por hectárea, la revisión de profundidad y humedad y la comparación de rendimiento y costo con franjas de referencia.',
        accion:
          'Se restituyeron los párrafos completos y el ejemplo de comparación entre 80.000 y 75.000 semillas por hectárea.',
      },
      {
        seccion: '5.6',
        titulo: 'Aplicación de agroinsumos a tasa variable',
        componente: 'LineaTiempoD: pasos 2 a 5.',
        diferencia:
          'Los pasos conservan la intención general, pero modifican la redacción y omiten detalles sobre caudalímetro, compatibilidad, rango de trabajo, alarmas y vigilancia de condiciones climáticas.',
        accion:
          'Se restituyeron literalmente los cinco pasos del Word, incluidas las comprobaciones específicas del equipo y la respuesta ante interrupciones.',
      },
      {
        seccion: '6.1',
        titulo: 'Momentos de control de la siembra',
        componente: 'Tarjetas crd_hover.',
        diferencia:
          'Los textos de antes de iniciar, durante la labor y después de la emergencia fueron condensados. El DI define comprobaciones concretas para configuración, dosificadores, profundidad, cierre, separación entre pasadas y población establecida.',
        accion:
          'Se sustituyó cada resumen por el párrafo completo asignado a su momento de control.',
      },
      {
        seccion: '6.2',
        titulo: 'Muestreo e identificación de fallas',
        componente: 'AcordionA, Tabla 9 y SlyderB.',
        diferencia:
          'Los procedimientos y varios hallazgos fueron reconstruidos con redacción equivalente, pero no idéntica. La Tabla 9 requiere conservar literalmente cada hallazgo, posible causa y comprobación del DI.',
        accion:
          'Se reemplazaron los pasos, las filas de la tabla y los estados del deslizador con los textos completos del Word, sin modificar fórmulas ni unidades.',
      },
      {
        seccion: '6.4',
        titulo: 'Acciones de mejora',
        componente: 'Tarjetas conectadas y cajón de comprobación.',
        diferencia:
          'Las tarjetas reducen parte de la explicación sobre la revisión de varios cuerpos, el modo de dosis fija y la comprobación posterior en condiciones comparables.',
        accion:
          'Se incorporó la redacción completa de los cuatro pasos y se conservó la secuencia hallazgo, causa, ajuste y nueva medición.',
      },
      {
        seccion: '6.5',
        titulo: 'Informe técnico de siembra',
        componente: 'LineaTiempoC: apartados b, c y d.',
        diferencia:
          'Los apartados método, análisis y seguimiento fueron redactados como síntesis. Deben conservar los campos y criterios de redacción definidos en el documento instruccional.',
        accion:
          'Se trasladaron los textos exactos del DI para reconstruir la toma de datos, el análisis de la causa y la comprobación del ajuste.',
      },
      {
        seccion: '6.6',
        titulo: 'Evaluación de la uniformidad de aplicación',
        componente: 'LineaTiempoD: pasos de comprobación con papel hidrosensible.',
        diferencia:
          'Los pasos maquetados mantienen la secuencia, pero incorporan explicaciones propias y no reproducen por completo las condiciones y criterios del Word.',
        accion:
          'Se sustituyeron los cuatro pasos por el contenido fuente, respetando ubicación de tarjetas, pasada de prueba, comparación de marcas y relación del hallazgo con el equipo.',
      },
    ],
    observaciones: [
      {
        seccion: '2.4 y 2.6',
        titulo: 'Títulos y fórmulas segmentados',
        detalle:
          'Las leyendas de tabla y los nombres de los cálculos están separados en etiquetas de título y párrafo. Al leer el componente completo, el texto y las cifras coinciden con el Word.',
      },
      {
        seccion: '3.6',
        titulo: 'Referencia del video',
        detalle:
          'El DI registra el nombre del archivo del guion como referencia interna, mientras la maquetación utiliza el enlace del video. Esta diferencia no modifica el contenido pedagógico, pero conviene confirmar que el recurso publicado sea el aprobado.',
      },
      {
        seccion: '4.2 y 4.5',
        titulo: 'Puntuación y leyendas',
        detalle:
          'La redacción conserva el significado y las cifras. Las diferencias automáticas provienen de una coma y de la separación visual entre el número y el nombre de la Tabla 7.',
      },
    ],
  }),
}
</script>

<style lang="sass" scoped>
@use '@/styles/_variables.sass' as *

.validacion-intro
  border-left: .5rem solid $color-acento-contenido
  background-color: #F8EDD3

.validacion-resumen
  border-radius: 1rem
  text-align: center

  &--total
    background-color: #E8D6D6

  &--ok
    background-color: #C2F6A0

  &--alerta
    background-color: #FFC96D

  &__numero
    margin-bottom: .5rem
    font-size: 2.75rem
    font-weight: 800
    line-height: 1

.validacion-tabla
  min-width: 900px

  thead
    background-color: #FFE8CE

  tbody tr:nth-child(odd)
    background-color: #F6F6F6

.validacion-estado
  display: inline-block
  padding: .35rem .75rem
  border-radius: 2rem
  font-size: .85rem
  font-weight: 700
  white-space: nowrap

  &--ok
    background-color: #C2F6A0
    color: #174B09

  &--ajuste
    background-color: #FFA698
    color: #661C0D

.validacion-hallazgo
  overflow: hidden
  border: 1px solid #E4E4E4
  border-radius: .75rem

  &__encabezado
    background-color: #FFE8CE

  &__contenido
    background-color: #FFF

.validacion-observacion
  border-radius: .75rem
  background-color: #EEFFDB

  i
    color: $color-adicional-2
    font-size: 1.5rem

.validacion-cierre
  border-radius: 1rem
  background-color: #F8EDD3

@media (max-width: $bp-max-sm)
  .validacion-hallazgo__encabezado .validacion-estado
    margin-top: .75rem
    white-space: normal
</style>
