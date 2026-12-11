<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    #Actividad
      ActividadController(:cuestionario="cuestionario")
</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

const mensajeCorrecto =
  '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten tomar decisiones en campo, verificar la calidad de la siembra mecanizada y de la aplicación de agroinsumos, y orientar acciones de mejora.'
const mensajeIncorrecto =
  'Revise nuevamente el contenido del componente formativo.'
const idsOpciones = ['a', 'b', 'c', 'd']

const crearPregunta = (id, texto, respuestas, correcta) => ({
  id,
  texto,
  imagen: `@/assets/actividad/imagen${((id - 1) % 10) + 1}.png`,
  barajarRespuestas: true,
  opciones: respuestas.map((respuesta, indice) => ({
    id: idsOpciones[indice],
    texto: respuesta,
    esCorrecta: indice === correcta,
  })),
  mensaje_correcto: mensajeCorrecto,
  mensaje_incorrecto: mensajeIncorrecto,
})

const preguntas = [
  crearPregunta(
    1,
    'Durante la ventana de siembra del maíz, una lluvia deja el primer lote demasiado húmedo para la sembradora. El segundo está apto para sembrar. ¿Qué decisión corresponde?',
    [
      'Mantener el orden previsto y reducir la velocidad en el primer lote.',
      'Esperar a que ambos lotes alcancen las mismas condiciones de humedad.',
      'Iniciar en el segundo lote y reprogramar el primero.',
      'Sembrar primero las cabeceras del lote húmedo y dejar pendiente el resto.',
    ],
    2,
  ),
  crearPregunta(
    2,
    'La finca debe sembrar 24 ha. La capacidad efectiva de la sembradora es de 0,80 ha/h y ya incluye los giros y las recargas. ¿Cuánto tiempo debe programarse para completar la labor en el lote?',
    [
      '30 horas de trabajo, al dividir las 24 hectáreas entre la capacidad efectiva de 0,80 hectáreas por hora.',
      '24 horas, tomando una hora por hectárea.',
      '19,2 horas, al multiplicar el área por la capacidad efectiva.',
      '36 horas, al sumar de nuevo el tiempo de giros y recargas.',
    ],
    0,
  ),
  crearPregunta(
    3,
    'Antes de preparar una aplicación foliar, el viento cambia de dirección hacia un área sensible. Además, se pronostica lluvia dentro del periodo sin precipitación indicado en la etiqueta. ¿Qué debe hacer el responsable?',
    [
      'Preparar la mezcla y empezar por el extremo más alejado del área sensible.',
      'Reducir la altura de la barra y realizar la aplicación antes de que llueva.',
      'Aplicar solo en los sectores con mayor necesidad y completar el resto otro día.',
      'Aplazar la aplicación y reevaluar las condiciones.',
    ],
    3,
  ),
  crearPregunta(
    4,
    'En una prueba se evaluaron 400 semillas. Se obtuvieron 360 plántulas normales y 22 anormales. Las otras 18 semillas no germinaron. ¿Cuál es el porcentaje de germinación?',
    [
      '95,5 %, al sumar las plántulas normales y anormales.',
      '90 %, al contar las plántulas normales.',
      '94,2 %, al calcular la proporción de normales entre las plántulas obtenidas.',
      '85,5 %, al restar las semillas sin germinar del número de plántulas normales.',
    ],
    1,
  ),
  crearPregunta(
    5,
    'La finca espera establecer 64.800 plantas por hectárea y estima un factor de establecimiento de 0,864. ¿Qué densidad debe programar en la sembradora?',
    [
      '64.800 semillas/ha, usando directamente la población objetivo.',
      '75.000 semillas/ha, al dividir 64.800 entre 0,864.',
      '55.987 semillas/ha, al multiplicar la población objetivo por 0,864.',
      '72.000 semillas/ha, al dividir la población objetivo solo entre el porcentaje de germinación del 90 %.',
    ],
    1,
  ),
  crearPregunta(
    6,
    'Se reciben dos lotes del mismo híbrido de maíz y solo uno está tratado. Ambos se sembrarán en sectores diferentes. ¿Qué registro permite comprobar después cuál se utilizó en cada sector?',
    [
      'La cantidad total de bolsas utilizadas y el nombre comercial del híbrido.',
      'El tratamiento anotado y la cantidad de semilla que quedó en el almacén.',
      'El área sembrada y el consumo total de semilla durante cada jornada.',
      'El número de lote de semillas, anotado junto con el sector específico donde se sembró y la fecha de la labor.',
    ],
    3,
  ),
  crearPregunta(
    7,
    'En una prueba estática se recoge la semilla por separado en cada salida. Una de ellas entrega menos que las demás. ¿Qué se debe revisar primero?',
    [
      'El dosificador y el conducto de esa salida.',
      'La calibración general, aumentando la entrega de todos los cuerpos.',
      'La velocidad de avance prevista y el ancho total de la sembradora.',
      'La densidad programada, usando el promedio de todas las salidas como referencia.',
    ],
    0,
  ),
  crearPregunta(
    8,
    'La dosis total medida coincide con la meta, pero una salida entrega 65 g y otra 95 g. La cantidad esperada es de 80 g por salida. ¿Cómo se interpreta el resultado?',
    [
      'Las diferencias indican que debe aumentarse la dosis general de la máquina.',
      'Los caudales pueden aceptarse porque ambos valores se compensan en el total.',
      'La dosis total es adecuada, pero la entrega entre salidas es desigual.',
      'La salida de menor entrega se debe compensar aumentando la apertura de todas las demás.',
    ],
    2,
  ),
  crearPregunta(
    9,
    'Una sembradora tiene un plato de 24 celdas que gira media vuelta por cada vuelta de la rueda motriz. Si cada celda deposita una semilla, ¿cuántas semillas se entregan por vuelta de la rueda?',
    [
      '24 semillas, al contar todas las celdas del plato.',
      '48 semillas, al dividir las celdas entre la relación de transmisión.',
      '6 semillas, al tomar la mitad de las celdas y dividir de nuevo entre dos.',
      '12 semillas, correspondientes a media vuelta del plato.',
    ],
    3,
  ),
  crearPregunta(
    10,
    'En dos tramos de 10 m se cuentan 60 semillas. A 5 km/h, el espaciamiento y la profundidad son más uniformes. A 6 km/h, se observan dobles, espacios vacíos y semillas superficiales. ¿Qué decisión corresponde para ese sector?',
    [
      'Elegir 6 km/h para aumentar el área cubierta, dado que el conteo total coincide.',
      'Elegir 5 km/h para ese sector, porque con el mismo número de semillas se obtuvo un espaciamiento y una profundidad más uniformes.',
      'Trabajar a una velocidad intermedia, tomando el promedio de las dos velocidades ensayadas.',
      'Mantener 6 km/h y aumentar la densidad para compensar los espacios vacíos observados.',
    ],
    1,
  ),
  crearPregunta(
    11,
    'El monitor indica baja entrega en la línea 3, pero el conteo en el surco coincide con la meta. ¿Qué comprobación permite aclarar la diferencia?',
    [
      'Aumentar la dosis programada para la línea 3 hasta que desaparezca la alerta.',
      'Cambiar el plato dosificador y usar el monitor para verificar la nueva entrega.',
      'Revisar el sensor de esa línea y contrastar su lectura con otro conteo.',
      'Modificar la fuente de velocidad para toda la máquina y comparar el consumo al final de la jornada.',
    ],
    2,
  ),
  crearPregunta(
    12,
    'La capacidad teórica de la sembradora es de 1,60 ha/h y su capacidad efectiva es de 0,80 ha/h. ¿Cuál es la eficiencia de campo?',
    [
      '50 %, al dividir la capacidad efectiva entre la teórica y multiplicar por 100.',
      '80 %, al convertir la capacidad efectiva directamente en un porcentaje.',
      '100 %, porque la sembradora completó toda el área programada para la labor.',
      '200 %, al dividir la capacidad teórica entre la efectiva y multiplicar por 100.',
    ],
    0,
  ),
  crearPregunta(
    13,
    'Un sector tiene suelo firme y acceso amplio. En otro, la pendiente cambia cerca de la cabecera y la lluvia ha dejado el terreno blando. ¿Cómo debe organizarse la siembra?',
    [
      'Mantener el mismo método en ambos sectores y reducir la velocidad en el más húmedo.',
      'Evaluar la mecanización en el sector firme y aplazar el ingreso al sector blando.',
      'Empezar por el sector blando para aprovechar la humedad y dejar para después el sector firme.',
      'Usar una sembradora más estrecha en el sector blando y conservar el orden programado de las pasadas.',
    ],
    1,
  ),
  crearPregunta(
    14,
    'La finca asignó tres densidades de siembra a las zonas A, B y C. ¿Qué información debe consultar el controlador para saber qué densidad aplicar al ingresar a cada zona?',
    [
      'El mapa de prescripción que asigna la densidad a cada zona.',
      'El mapa de aplicación que guarda los datos registrados durante la jornada anterior.',
      'El mapa histórico de rendimiento que se utilizó para delimitar las zonas de manejo.',
      'El registro de abastecimiento que relaciona la cantidad disponible con el área pendiente.',
    ],
    0,
  ),
  crearPregunta(
    15,
    'En la zona C se programaron 80.000 semillas por hectárea y los surcos están separados 0,80 m. Al revisar 10 m de un surco, ¿cuántas semillas se espera encontrar?',
    [
      '60 semillas, equivalentes a la dosis de referencia de 75.000 semillas por hectárea.',
      '80 semillas, al aplicar directamente la tasa de 80.000 a una milésima de hectárea.',
      '100 semillas, al dividir 80 entre 0,80 sin calcular el área del tramo.',
      '64 semillas, porque el tramo representa 8 m².',
    ],
    3,
  ),
  crearPregunta(
    16,
    'Una pulverizadora utiliza una mezcla de concentración uniforme en el tanque. Al ingresar a otra zona, el controlador aumenta el volumen aplicado en L/ha. ¿Qué ocurre con la cantidad de producto aplicada por hectárea?',
    [
      'Se mantiene igual porque la concentración de la mezcla permanece constante.',
      'Disminuye porque el mayor volumen diluye el producto sobre una superficie equivalente.',
      'Aumenta porque, al mantenerse la concentración, cada hectárea recibe más mezcla y, por tanto, una mayor cantidad de producto.',
      'Solo cambia si se modifica la concentración del producto dentro del tanque.',
    ],
    2,
  ),
  crearPregunta(
    17,
    'En una pasada de prueba con agua, el volumen total coincide con la meta. Sin embargo, varias tarjetas hidrosensibles contiguas muestran menos impactos en una franja. ¿Qué se debe hacer primero?',
    [
      'Revisar el caudal, la altura y el traslape en la sección afectada.',
      'Aumentar el volumen en toda la barra y repetir la prueba para compensar la franja.',
      'Interpretar la cobertura como uniforme, ya que el volumen total cumple la meta establecida.',
      'Sustituir todas las boquillas por otras de mayor caudal antes de comprobar la sección.',
    ],
    0,
  ),
  crearPregunta(
    18,
    'En una prueba con agua, la pulverizadora avanza a 6 km/h. El caudal promedio es de 1,20 L/min por boquilla y la separación entre boquillas es de 0,50 m. Se usa la fórmula 600 × caudal ÷ (velocidad × separación). ¿Cuál es el volumen de aplicación?',
    [
      '120 L/ha, tomando como referencia una separación de 1 m.',
      '60 L/ha, al multiplicar por la separación en lugar de incluirla en el divisor.',
      '360 L/ha, al calcular con una velocidad de 4 km/h en lugar de la medida.',
      '240 L/ha.',
    ],
    3,
  ),
  crearPregunta(
    19,
    'Los registros indican que la sembradora depositó la cantidad prevista de semillas. Después de la emergencia aparecen tramos con pocas plantas. ¿Qué comprobación es más pertinente antes de cambiar la densidad?',
    [
      'Aumentar la densidad para compensar la diferencia observada en el conteo de plantas.',
      'Comparar el área sembrada por hora con la capacidad teórica del equipo.',
      'Revisar la profundidad, la humedad y el estado superficial del suelo.',
      'Cambiar la relación de transmisión usando como referencia solo la población final.',
    ],
    2,
  ),
  crearPregunta(
    20,
    'La zona C tenía una meta de 80.000 semillas por hectárea, pero la medición inicial indicó 75.000. Después de ajustar la terminal, un nuevo muestreo indicó 80.000 semillas por hectárea. ¿Qué información debe quedar en el informe?',
    [
      'La medición final y el área sembrada, usando el valor corregido como único resultado.',
      'La meta de siembra, las mediciones antes y después del ajuste, el cambio realizado en la terminal y la comprobación prevista para continuar la labor.',
      'La dosis programada y una captura de la terminal, junto con el nombre del operador.',
      'El promedio de las dos mediciones, acompañado del tiempo total empleado en la jornada.',
    ],
    1,
  ),
]

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Siembra mecanizada y de precisión de cultivos',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> analizar situaciones de campo para seleccionar decisiones de planeación, operación y verificación de la siembra mecanizada y la aplicación de agroinsumos, teniendo en cuenta los parámetros técnicos, las condiciones de seguridad y el manejo ambiental, como base para definir ajustes y acciones de mejora.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas,
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
