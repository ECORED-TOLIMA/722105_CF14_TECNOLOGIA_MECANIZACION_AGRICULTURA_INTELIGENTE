<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo parte de la planeación de la siembra mecanizada y de precisión para definir la ventana de trabajo, estimar los recursos y seleccionar los equipos según las condiciones del lote y los criterios de seguridad y manejo ambiental. La evaluación de la calidad y la germinación de la semilla, junto con las pérdidas previstas en campo, permite calcular la cantidad requerida y definir la profundidad, el espaciamiento y la densidad de siembra. Con estos parámetros se calibra y ajusta la sembradora abonadora, se seleccionan la velocidad y el recorrido, y se adapta la operación a terrenos de media montaña. La dosificación a tasa variable permite ajustar la entrega de semillas y agroinsumos según las características de cada zona. Para la aplicación líquida se revisan la calidad del agua y las condiciones climáticas, se calibran las boquillas y se comprueba la uniformidad de la cobertura. Los registros y el informe técnico documentan las verificaciones, los ajustes realizados y sus efectos, y orientan las acciones de mejora para las siguientes jornadas.

    .row.justify-content-center
      .col-lg-10.mb-5
        figure
          img(
            src="@/assets/curso/sintesis.svg"
            alt="Mapa conceptual que organiza la siembra mecanizada y de precisión de cultivos en seis temas: «Planeación de la siembra y gestión de riesgos», «Calidad de la semilla, germinación y parámetros de siembra», «Selección, calibración y ajustes de la sembradora abonadora», «Operación de la sembradora abonadora y siembra en media montaña», «Siembra a tasa variable y configuración de la dosificación» y «Verificación, registros, informes y mejora de la siembra». Los temas siguen el recorrido de la labor, desde la planificación y la evaluación de la semilla hasta la operación del equipo y la comprobación de los resultados. También abarcan la dosificación de agroinsumos según las condiciones del lote y el uso de los registros de campo para documentar los ajustes y orientar las acciones de mejora."
          )
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg" alt="")
          .anexo__texto
            p Anexo. Síntesis
</template>

<script>
export default {
  name: 'Sintesis',
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>
