<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.align-items-stretch.mb-4
      .col-lg-8.mb-4.mb-lg-0.order-2.order-lg-1
        p Antes de sembrar un lote de maíz, es necesario determinar cuánta semilla se requiere, qué equipo puede depositarla a la profundidad y distancia previstas y cómo se comprobará la calidad de la labor. Una estimación incorrecta de la germinación o un ajuste inadecuado de la sembradora pueden dejar espacios vacíos en los surcos y reducir la población de plantas.

        .cajon.color-secundario.p-4.mb-4
          p.mb-0 En este componente formativo se estudiará cómo planear las actividades y los recursos para la siembra, teniendo en cuenta la seguridad y salud en el trabajo y la normativa ambiental. También se abordarán la selección y el manejo de la semilla, las pruebas de germinación y su uso para calcular la densidad de siembra y la cantidad de semilla necesaria.

        p.mb-0 Para ejecutar la labor, se revisarán los criterios de selección y mantenimiento de los equipos, así como la calibración, los ajustes y la operación de la sembradora abonadora. Se estudiarán los métodos de siembra en media montaña y la configuración de los sistemas de dosificación a tasa variable, que permiten ajustar la cantidad de semilla según las condiciones de cada zona del lote.

      .col-lg-4.col-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(
            src="@/assets/curso/temas/intro/img1.png"
            alt=""
          )

    .row.align-items-center.mb-4
      .col-md-2.col-lg-1.mb-4.mb-md-0.d-none.d-lg-block
        figure.mb-0
          img(src="@/assets/curso/temas/intro/img2.svg" alt="")
      .col-md-10.col-lg-11
        .tema2-fondosly.p-3
          p.mb-0 Finalmente, se verificará la calidad de la siembra durante la labor y después de la emergencia del cultivo. Los resultados se documentarán en registros e informes técnicos que servirán para identificar fallas, plantear acciones de mejora y comprobar el efecto de los ajustes realizados.

    p Para complementar la comprensión de los temas abordados, se recomienda consultar el video que acompaña este componente:

    .row.justify-content-center
      .col-lg-12
        figure.mb-0
          .video
            iframe(
              width="560"
              height="315"
              src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_"
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            )
</template>

<script>
export default {
  name: 'Introduccion',
}
</script>
