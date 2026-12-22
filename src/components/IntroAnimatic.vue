<template>
  <div ref="root" class="animatic" :class="{ 'is-fullscreen': fullscreen }">
    <div
      ref="stage"
      class="animatic__stage"
      :class="{ 'is-paused': !playing, 'is-full': scene.layout === 'full' }"
      tabindex="0"
      role="region"
      aria-label="Video de introducción: Siembra mecanizada y de precisión de cultivos. Barra espaciadora para reproducir o pausar, flechas para cambiar de escena."
      @keydown="onKey"
    >
      <!-- Imágenes con movimiento lento (Ken Burns) -->
      <div class="animatic__media">
        <img
          v-for="(im, k) in imageList"
          :key="im.ref"
          :src="im.src"
          alt=""
          class="animatic__img"
          :class="['kb-' + (k % 3), { 'is-active': im.ref === cue.img }]"
        />
      </div>
      <div class="animatic__shade"></div>

      <span class="animatic__marca"
        >Prototipo para aprobación · voz sintética</span
      >

      <transition name="panel" mode="out-in">
        <!-- Portada -->
        <div
          v-if="scene.grafico === 'titulo'"
          :key="scene.id"
          class="animatic__portada"
        >
          <span class="animatic__etiqueta">{{ scene.etiqueta }}</span>
          <div class="animatic__portada-titulo">{{ scene.titulo }}</div>
          <span class="animatic__portada-linea"></span>
        </div>

        <!-- Panel de escena -->
        <div v-else :key="scene.id" class="animatic__panel">
          <span class="animatic__etiqueta">{{ scene.etiqueta }}</span>
          <div class="animatic__titulo">{{ scene.titulo }}</div>

          <!-- 1. Surco: conteo frente a distribución -->
          <div v-if="scene.grafico === 'surco'" class="g-surco">
            <div class="g-surco__contador">
              <span
                >Semillas depositadas: <strong>{{ seedCount }}</strong></span
              >
              <span>Meta: <strong>20</strong></span>
            </div>
            <div class="g-ok" :class="{ on: on(1, 'coincidir') }">
              <i class="fas fa-check" aria-hidden="true"></i> El conteo coincide
              con la meta
            </div>
            <svg viewBox="0 0 400 160" class="g-svg" aria-hidden="true">
              <defs>
                <linearGradient id="animatic-suelo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#8a5a35" />
                  <stop offset="1" stop-color="#5b3a1f" />
                </linearGradient>
              </defs>
              <text x="8" y="20" class="g-svg__label">Surco sembrado</text>
              <rect
                x="4"
                y="28"
                width="392"
                height="40"
                rx="8"
                fill="url(#animatic-suelo)"
              />
              <line x1="12" y1="48" x2="388" y2="48" class="g-svg__linea" />
              <rect
                v-for="g in gaps"
                :key="'g' + g"
                :x="g - 8"
                y="31"
                width="16"
                height="34"
                rx="4"
                class="g-gap"
                :class="{ on: on(1, 'ninguna') }"
              />
              <circle
                v-for="d in doubles"
                :key="'d' + d"
                :cx="d"
                cy="48"
                r="12"
                class="g-double"
                :class="{ on: on(1, 'dos semillas') }"
              />
              <ellipse
                v-for="(s, i) in seeds"
                :key="'s' + i"
                :cx="s"
                cy="48"
                rx="3.6"
                ry="5"
                class="g-seed"
                :class="{ on: i < seedCount }"
              />
              <g class="g-reveal" :class="{ on: on(2, 'comprobar') }">
                <text x="8" y="100" class="g-svg__label">
                  Distribución esperada
                </text>
                <rect
                  x="4"
                  y="108"
                  width="392"
                  height="40"
                  rx="8"
                  fill="url(#animatic-suelo)"
                />
                <line x1="12" y1="128" x2="388" y2="128" class="g-svg__linea" />
                <ellipse
                  v-for="x in slots"
                  :key="'u' + x"
                  :cx="x"
                  cy="128"
                  rx="3.6"
                  ry="5"
                  class="g-seed on"
                />
              </g>
            </svg>
            <div class="g-leyenda" :class="{ on: on(1, 'dos semillas') }">
              <span
                ><i class="g-leyenda__punto g-leyenda__punto--doble"></i>Dos
                semillas</span
              >
              <span
                ><i class="g-leyenda__punto g-leyenda__punto--vacio"></i>Espacio
                vacío</span
              >
            </div>
          </div>

          <!-- 2. Lista de verificación -->
          <ul v-else-if="scene.grafico === 'lista'" class="g-lista">
            <li
              v-for="it in scene.items"
              :key="it.label"
              class="g-item"
              :class="{ on: on(it.cue, it.kw) }"
            >
              <span class="g-item__icono"
                ><i :class="['fas', it.icon]" aria-hidden="true"></i
              ></span>
              <span>{{ it.label }}</span>
              <i class="fas fa-check g-item__check" aria-hidden="true"></i>
            </li>
          </ul>

          <!-- 3. Cálculo de semilla (ejemplo del Tema 2) -->
          <div v-else-if="scene.grafico === 'formula'" class="g-formula">
            <div class="g-fila" :class="{ on: on(0, 'germinación') }">
              <i class="fas fa-seedling" aria-hidden="true"></i>
              <span>Germinación (prueba)</span>
              <strong>90 %</strong>
            </div>
            <div class="g-fila" :class="{ on: on(0, 'pérdidas') }">
              <i class="fas fa-triangle-exclamation" aria-hidden="true"></i>
              <span>Pérdida en campo</span>
              <strong>4 %</strong>
            </div>
            <div
              class="g-fila g-fila--factor"
              :class="{ on: on(0, 'pérdidas', 1.2) }"
            >
              <span>0,90 × 0,96 =</span>
              <strong>0,864</strong>
            </div>
            <div class="g-fila" :class="{ on: on(0, 'población') }">
              <i class="fas fa-bullseye" aria-hidden="true"></i>
              <span>Población objetivo</span>
              <strong>64.800 plantas/ha</strong>
            </div>
            <div class="g-resultado" :class="{ on: on(0, 'objetivo', 0.2) }">
              <span>64.800 ÷ 0,864 =</span>
              <strong>75.000 semillas/ha</strong>
            </div>
            <div class="g-nota">Ejemplo del Tema 2: lote de maíz</div>
          </div>

          <!-- 4. Tarjetas de verificación (calibración / aplicación líquida) -->
          <div v-else-if="scene.grafico === 'chips'" class="g-chips-wrap">
            <div
              v-if="scene.intro"
              class="g-intro"
              :class="{ on: on(scene.intro.cue, scene.intro.kw) }"
            >
              <i :class="['fas', scene.intro.icon]" aria-hidden="true"></i>
              {{ scene.intro.label }}
            </div>
            <div class="g-chips">
              <div
                v-for="it in scene.items"
                :key="it.label"
                class="g-chip"
                :class="{ on: on(it.cue, it.kw) }"
              >
                <i
                  :class="['fas', it.icon, 'g-chip__icono']"
                  aria-hidden="true"
                ></i>
                <span>{{ it.label }}</span>
                <i class="fas fa-check g-chip__check" aria-hidden="true"></i>
              </div>
            </div>
          </div>

          <!-- 5. Media montaña: curvas de nivel y recorrido -->
          <div v-else-if="scene.grafico === 'ladera'" class="g-ladera">
            <div class="g-ladera__mapa">
              <svg viewBox="0 0 320 150" class="g-svg" aria-hidden="true">
                <rect width="320" height="150" rx="10" fill="#e3f3d6" />
                <path
                  v-for="y in [22, 48, 74, 100, 126]"
                  :key="'c' + y"
                  :d="`M0 ${y} C80 ${y - 16} 170 ${y + 16} 320 ${y - 6}`"
                  class="g-curva"
                />
                <g class="g-reveal" :class="{ on: on(0, 'pendiente') }">
                  <line x1="290" y1="18" x2="290" y2="132" class="g-flecha" />
                  <polygon points="284,124 296,124 290,136" fill="#982C03" />
                  <text x="246" y="14" class="g-svg__label g-svg__label--sm">
                    Pendiente
                  </text>
                </g>
                <path
                  d="M0 74 C80 58 170 90 320 68"
                  class="g-ruta"
                  :class="{ on: on(0, 'recorrido') }"
                />
              </svg>
              <i
                class="fas fa-tractor g-ladera__tractor"
                :class="{ on: on(0, 'recorrido') }"
                aria-hidden="true"
              ></i>
            </div>
            <div class="g-chips g-chips--3">
              <div
                v-for="it in scene.items"
                :key="it.label"
                class="g-chip"
                :class="{ on: on(it.cue, it.kw) }"
              >
                <i
                  :class="['fas', it.icon, 'g-chip__icono']"
                  aria-hidden="true"
                ></i>
                <span>{{ it.label }}</span>
              </div>
            </div>
          </div>

          <!-- 6. Tasa variable: mapa de zonas -->
          <div v-else-if="scene.grafico === 'zonas'" class="g-zonas">
            <div
              class="g-zonas__mapa"
              :class="{
                'is-suelo': on(0, 'condiciones'),
                'is-dosis': on(0, 'tasa variable'),
              }"
            >
              <span
                v-for="(z, i) in zonas"
                :key="'z' + i"
                class="g-zonas__celda"
                :class="'z' + z.v"
                :style="{ transitionDelay: z.c * 60 + 'ms' }"
              ></span>
            </div>
            <div class="g-leyenda on">
              <template v-if="on(0, 'tasa variable')">
                <span><i class="g-leyenda__punto z0"></i>Dosis baja</span>
                <span><i class="g-leyenda__punto z1"></i>Dosis media</span>
                <span><i class="g-leyenda__punto z2"></i>Dosis alta</span>
              </template>
              <template v-else>
                <span><i class="g-leyenda__punto s0"></i>Zona A</span>
                <span><i class="g-leyenda__punto s1"></i>Zona B</span>
                <span><i class="g-leyenda__punto s2"></i>Zona C</span>
              </template>
            </div>
            <div class="g-nota">
              {{
                on(0, 'tasa variable')
                  ? 'Entrega de semillas y agroinsumos adaptada a cada zona'
                  : 'Condiciones que cambian dentro del lote'
              }}
            </div>
          </div>

          <!-- 7. Registros e informe / ciclo de mejora -->
          <div v-else-if="scene.grafico === 'mejora'" class="g-mejora">
            <transition name="panel" mode="out-in">
              <div v-if="cueInScene === 0" key="docs" class="g-docs">
                <div
                  v-for="d in scene.docs"
                  :key="d.label"
                  class="g-doc"
                  :class="{ on: on(0, d.kw) }"
                >
                  <i
                    :class="['fas', d.icon, 'g-doc__icono']"
                    aria-hidden="true"
                  ></i>
                  <strong>{{ d.label }}</strong>
                  <span
                    class="g-doc__linea"
                    :class="{ on: on(0, 'mediciones') }"
                  >
                    <i class="fas fa-check" aria-hidden="true"></i> Mediciones
                  </span>
                  <span class="g-doc__linea" :class="{ on: on(0, 'ajustes') }">
                    <i class="fas fa-check" aria-hidden="true"></i> Ajustes
                    realizados
                  </span>
                </div>
              </div>
              <div v-else key="ciclo" class="g-ciclo">
                <i
                  v-for="(a, k) in [
                    'fa-arrow-right',
                    'fa-arrow-down',
                    'fa-arrow-left',
                    'fa-arrow-up',
                  ]"
                  :key="a"
                  :class="['fas', a, 'g-ciclo__flecha', 'a-' + k]"
                  aria-hidden="true"
                ></i>
                <span
                  class="g-ciclo__centro"
                  :class="{ on: on(1, 'resultado') }"
                  ><i class="fas fa-rotate" aria-hidden="true"></i
                ></span>
                <div
                  v-for="(it, k) in scene.items"
                  :key="it.label"
                  class="g-ciclo__nodo"
                  :class="['pos-' + k, { on: on(it.cue, it.kw) }]"
                >
                  <i :class="['fas', it.icon]" aria-hidden="true"></i>
                  <span>{{ it.label }}</span>
                </div>
              </div>
            </transition>
          </div>

          <!-- 8. Cierre: surco uniforme -->
          <div v-else-if="scene.grafico === 'cierre'" class="g-surco">
            <svg viewBox="0 0 400 110" class="g-svg" aria-hidden="true">
              <rect
                x="4"
                y="58"
                width="392"
                height="40"
                rx="8"
                fill="url(#animatic-suelo-2)"
              />
              <defs>
                <linearGradient
                  id="animatic-suelo-2"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0" stop-color="#8a5a35" />
                  <stop offset="1" stop-color="#5b3a1f" />
                </linearGradient>
              </defs>
              <g
                v-for="(x, i) in slots"
                :key="'p' + x"
                class="g-planta"
                :class="{ on: sceneTime > 0.4 + i * 0.07 }"
              >
                <path :d="`M${x} 70 L${x} 44`" class="g-planta__tallo" />
                <path
                  :d="`M${x} 52 C${x - 10} 46 ${x - 12} 38 ${x - 12} 36 C${x - 4} 40 ${x} 46 ${x} 52`"
                  class="g-planta__hoja"
                />
                <path
                  :d="`M${x} 48 C${x + 10} 42 ${x + 12} 34 ${x + 12} 32 C${x + 4} 36 ${x} 42 ${x} 48`"
                  class="g-planta__hoja"
                />
              </g>
            </svg>
            <div class="g-cierre">
              <i class="fas fa-seedling" aria-hidden="true"></i>
              Distribución uniforme en el surco
            </div>
          </div>
        </div>
      </transition>

      <!-- Subtítulos -->
      <div
        v-if="subs && cue.text"
        class="animatic__subtitulo"
        aria-hidden="true"
      >
        {{ cue.text }}
      </div>

      <!-- Inicio / final -->
      <button
        v-if="!started || ended"
        type="button"
        class="animatic__inicio"
        @click="play"
      >
        <span class="animatic__inicio-boton">
          <i
            :class="['fas', ended ? 'fa-rotate-left' : 'fa-play']"
            aria-hidden="true"
          ></i>
        </span>
        <span class="animatic__inicio-texto">
          {{ ended ? 'Volver a ver' : 'Reproducir introducción' }} ·
          {{ fmt(total) }}
        </span>
      </button>
    </div>

    <!-- Controles -->
    <div class="animatic__controles">
      <button
        type="button"
        class="animatic__btn"
        :aria-label="playing ? 'Pausar' : 'Reproducir'"
        :title="playing ? 'Pausar' : 'Reproducir'"
        @click="toggle"
      >
        <i
          :class="['fas', playing ? 'fa-pause' : 'fa-play']"
          aria-hidden="true"
        ></i>
      </button>
      <button
        type="button"
        class="animatic__btn"
        aria-label="Escena anterior"
        title="Escena anterior"
        @click="goScene(sceneIndex - 1)"
      >
        <i class="fas fa-backward-step" aria-hidden="true"></i>
      </button>
      <button
        type="button"
        class="animatic__btn"
        aria-label="Escena siguiente"
        title="Escena siguiente"
        @click="goScene(sceneIndex + 1)"
      >
        <i class="fas fa-forward-step" aria-hidden="true"></i>
      </button>

      <div
        ref="progress"
        class="animatic__progreso"
        role="slider"
        aria-label="Progreso del video"
        :aria-valuenow="Math.round(t)"
        aria-valuemin="0"
        :aria-valuemax="Math.round(total)"
        :aria-valuetext="fmt(t)"
        @click="seekClick"
      >
        <div
          v-for="(s, i) in scenes"
          :key="s.id"
          class="animatic__seg"
          :class="{ 'is-current': i === sceneIndex }"
          :style="{ flexGrow: s.dur }"
          :title="s.etiqueta + ': ' + s.titulo"
        >
          <div class="animatic__seg-fill" :style="{ width: segFill(s) }"></div>
        </div>
      </div>

      <span class="animatic__tiempo">{{ fmt(t) }} / {{ fmt(total) }}</span>

      <button
        v-if="voiceSupported"
        type="button"
        class="animatic__btn"
        :class="{ 'is-off': !voiceOn }"
        :aria-label="voiceOn ? 'Silenciar voz' : 'Activar voz'"
        :title="voiceOn ? 'Silenciar voz' : 'Activar voz'"
        @click="toggleVoice"
      >
        <i
          :class="['fas', voiceOn ? 'fa-volume-high' : 'fa-volume-xmark']"
          aria-hidden="true"
        ></i>
      </button>
      <button
        type="button"
        class="animatic__btn"
        :class="{ 'is-off': !subs }"
        :aria-label="subs ? 'Ocultar subtítulos' : 'Mostrar subtítulos'"
        :title="subs ? 'Ocultar subtítulos' : 'Mostrar subtítulos'"
        @click="subs = !subs"
      >
        <i class="fas fa-closed-captioning" aria-hidden="true"></i>
      </button>
      <button
        type="button"
        class="animatic__btn"
        :aria-label="
          fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'
        "
        :title="fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'"
        @click="toggleFullscreen"
      >
        <i
          :class="['fas', fullscreen ? 'fa-compress' : 'fa-expand']"
          aria-hidden="true"
        ></i>
      </button>
    </div>

    <!-- Navegación por escenas -->
    <div class="animatic__escenas">
      <button
        v-for="(s, i) in scenes"
        :key="s.id"
        type="button"
        class="animatic__escena"
        :class="{ 'is-current': i === sceneIndex }"
        @click="goScene(i)"
      >
        <span class="animatic__escena-num">{{ i + 1 }}</span>
        <span>{{ s.titulo }}</span>
      </button>
    </div>

    <div v-if="!voiceSupported" class="animatic__aviso">
      Este navegador no ofrece voz sintética; el prototipo se reproduce con
      subtítulos.
    </div>

    <button
      type="button"
      class="animatic__board-btn"
      @click="showBoard = !showBoard"
    >
      <i class="fas fa-table-list" aria-hidden="true"></i>
      {{
        showBoard ? 'Ocultar guion técnico' : 'Ver guion técnico (storyboard)'
      }}
    </button>

    <!-- Storyboard para el equipo de producción -->
    <div
      v-if="showBoard"
      class="tabla-a color-acento-contenido animatic__board"
    >
      <table>
        <caption>
          Guion técnico del prototipo: escenas, imágenes, locución y gráficos en
          pantalla
        </caption>
        <thead>
          <tr>
            <th>Escena</th>
            <th>Imágenes</th>
            <th>Locución</th>
            <th>Texto y gráfico en pantalla</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(s, i) in scenes" :key="s.id">
            <td>
              <strong>{{ i + 1 }}. {{ s.titulo }}</strong
              ><br />
              <span class="animatic__board-meta">{{ s.etiqueta }}</span
              ><br />
              <span class="animatic__board-meta"
                >{{ fmt(s.start) }} – {{ fmt(s.start + s.dur) }}</span
              >
            </td>
            <td>
              <figure
                v-for="c in s.cues"
                :key="c.id"
                class="animatic__board-img"
              >
                <img :src="images[c.img]" alt="" />
                <figcaption>{{ c.img }}.png</figcaption>
              </figure>
            </td>
            <td>
              <p
                v-for="c in s.cues.filter((c) => c.text)"
                :key="c.id"
                class="animatic__board-text"
              >
                {{ c.text }}
              </p>
              <em v-if="!s.cues.some((c) => c.text)">Sin locución (música)</em>
            </td>
            <td>
              <ul class="animatic__board-list">
                <li v-for="p in s.pantalla" :key="p">{{ p }}</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import t1img15 from '@/assets/curso/temas/t1/img15.png'
import t1img16 from '@/assets/curso/temas/t1/img16.png'
import t2img3 from '@/assets/curso/temas/t2/img3.png'
import t2img19 from '@/assets/curso/temas/t2/img19.png'
import t3img6 from '@/assets/curso/temas/t3/img6.png'
import t3img13 from '@/assets/curso/temas/t3/img13.png'
import t3img26 from '@/assets/curso/temas/t3/img26.png'
import t4img17 from '@/assets/curso/temas/t4/img17.png'
import t4img20 from '@/assets/curso/temas/t4/img20.png'
import t5img7 from '@/assets/curso/temas/t5/img7.png'
import t6img3 from '@/assets/curso/temas/t6/img3.png'
import t6img5 from '@/assets/curso/temas/t6/img5.png'
import t6img9 from '@/assets/curso/temas/t6/img9.png'
import t6img10 from '@/assets/curso/temas/t6/img10.png'
import t6img11 from '@/assets/curso/temas/t6/img11.png'

const IMAGES = {
  't1/img15': t1img15,
  't1/img16': t1img16,
  't2/img3': t2img3,
  't2/img19': t2img19,
  't3/img6': t3img6,
  't3/img13': t3img13,
  't3/img26': t3img26,
  't4/img17': t4img17,
  't4/img20': t4img20,
  't5/img7': t5img7,
  't6/img3': t6img3,
  't6/img5': t6img5,
  't6/img9': t6img9,
  't6/img10': t6img10,
  't6/img11': t6img11,
}

// Velocidad estimada de locución (palabras por segundo) y pausa al final de cada frase.
const WPS = 2.35
const PAD = 0.8

// Texto literal del guion (722105_CF14_Guion_LIT_Introduccion_Video_1).
const SCENES = [
  {
    id: 'titulo',
    layout: 'full',
    grafico: 'titulo',
    etiqueta: 'Componente formativo 14 · Introducción',
    titulo: 'Siembra mecanizada y de precisión de cultivos',
    pantalla: ['Título del componente sobre imagen de siembra al atardecer'],
    cues: [{ text: '', img: 't4/img17', dur: 5 }],
  },
  {
    id: 'reto',
    grafico: 'surco',
    etiqueta: 'El reto',
    titulo: '¿Conteo o distribución?',
    pantalla: [
      'Surco animado: caen 20 semillas y el contador llega a la meta (20)',
      'Se resaltan los puntos con dos semillas (ámbar) y los espacios vacíos (rojo)',
      'Aparece debajo el surco con distribución esperada',
    ],
    cues: [
      {
        text: '¿Por qué una sembradora puede depositar la cantidad prevista de semillas y, aun así, dejar espacios vacíos en el surco?',
        img: 't6/img9',
      },
      {
        text: 'Si en algunos puntos caen dos semillas y en otros no cae ninguna, el conteo total puede coincidir con la meta.',
        img: 't6/img3',
      },
      {
        text: 'Para reconocer esa diferencia, es necesario comprobar cómo quedó distribuida la semilla.',
        img: 't6/img10',
      },
    ],
  },
  {
    id: 'planeacion',
    grafico: 'lista',
    etiqueta: 'Tema 1',
    titulo: 'Planeación de la jornada',
    items: [
      {
        icon: 'fa-clipboard-list',
        label: 'Planeación de la jornada',
        cue: 0,
        kw: 'planeación',
      },
      {
        icon: 'fa-map-location-dot',
        label: 'Condiciones del lote',
        cue: 1,
        kw: 'condiciones',
      },
      {
        icon: 'fa-calendar-check',
        label: 'Momento de trabajo',
        cue: 1,
        kw: 'momento',
      },
      {
        icon: 'fa-calculator',
        label: 'Recursos estimados',
        cue: 1,
        kw: 'recursos',
      },
    ],
    pantalla: [
      'Lista de verificación que se marca al ritmo de la locución:',
      'Planeación de la jornada · Condiciones del lote · Momento de trabajo · Recursos estimados',
    ],
    cues: [
      {
        text: 'La siembra comienza con la planeación de la jornada.',
        img: 't1/img15',
      },
      {
        text: 'Se revisan las condiciones del lote, se elige el momento de trabajo y se estiman los recursos.',
        img: 't1/img16',
      },
    ],
  },
  {
    id: 'semilla',
    grafico: 'formula',
    etiqueta: 'Tema 2',
    titulo: '¿Cuánta semilla se necesita?',
    pantalla: [
      'Cálculo animado con el ejemplo del Tema 2:',
      'Germinación 90 % · Pérdida en campo 4 % · Factor 0,90 × 0,96 = 0,864',
      'Población objetivo 64.800 plantas/ha → 75.000 semillas/ha',
    ],
    cues: [
      {
        text: 'La prueba de germinación y las pérdidas previstas en campo ayudan a calcular cuánta semilla se necesita para alcanzar la población objetivo.',
        img: 't2/img3',
      },
    ],
  },
  {
    id: 'calibracion',
    grafico: 'chips',
    etiqueta: 'Tema 3',
    titulo: 'Calibración y prueba en campo',
    intro: {
      icon: 'fa-sliders',
      label: 'Calibrar y ajustar la sembradora abonadora',
      cue: 0,
      kw: 'calibra',
    },
    items: [
      {
        icon: 'fa-ruler-vertical',
        label: 'Profundidad',
        cue: 1,
        kw: 'profundidad',
      },
      {
        icon: 'fa-arrows-left-right',
        label: 'Espaciamiento',
        cue: 1,
        kw: 'espaciamiento',
      },
      {
        icon: 'fa-grip-lines',
        label: 'Cierre del surco',
        cue: 1,
        kw: 'cierre',
      },
      {
        icon: 'fa-gauge-high',
        label: 'Velocidad uniforme',
        cue: 1,
        kw: 'velocidad',
      },
    ],
    pantalla: [
      'Rótulo: Calibrar y ajustar la sembradora abonadora',
      'Tarjetas que se verifican: Profundidad · Espaciamiento · Cierre del surco · Velocidad uniforme',
    ],
    cues: [
      {
        text: 'Con esos datos se calibra y ajusta la sembradora abonadora.',
        img: 't3/img6',
      },
      {
        text: 'Una prueba en campo permite comprobar la profundidad, el espaciamiento y el cierre del surco, y elegir una velocidad que mantenga la uniformidad.',
        img: 't3/img13',
      },
    ],
  },
  {
    id: 'montana',
    grafico: 'ladera',
    etiqueta: 'Tema 4',
    titulo: 'Siembra en media montaña',
    items: [
      { icon: 'fa-mountain', label: 'Pendiente', cue: 0, kw: 'pendiente' },
      {
        icon: 'fa-layer-group',
        label: 'Estado del suelo',
        cue: 0,
        kw: 'estado',
      },
      { icon: 'fa-route', label: 'Equipo y recorrido', cue: 0, kw: 'equipo' },
    ],
    pantalla: [
      'Mapa de curvas de nivel con flecha de pendiente',
      'Se traza el recorrido del tractor siguiendo una curva de nivel',
      'Tarjetas: Pendiente · Estado del suelo · Equipo y recorrido',
    ],
    cues: [
      {
        text: 'En media montaña, la pendiente y el estado del suelo orientan la elección del equipo y del recorrido.',
        img: 't4/img20',
      },
    ],
  },
  {
    id: 'tasa',
    grafico: 'zonas',
    etiqueta: 'Tema 5',
    titulo: 'Dosificación a tasa variable',
    pantalla: [
      'Mapa del lote por zonas: primero en tonos de suelo (condiciones que cambian)',
      'Luego cambia a tonos de verde por dosis (baja, media, alta)',
    ],
    cues: [
      {
        text: 'Cuando las condiciones cambian dentro del lote, la dosificación a tasa variable permite adaptar la entrega de semillas y agroinsumos a cada zona.',
        img: 't5/img7',
      },
    ],
  },
  {
    id: 'liquida',
    grafico: 'chips',
    etiqueta: 'Temas 3 y 5',
    titulo: 'Aplicación líquida de agroinsumos',
    items: [
      { icon: 'fa-cloud-sun', label: 'Clima', cue: 0, kw: 'clima' },
      { icon: 'fa-droplet', label: 'Calidad del agua', cue: 0, kw: 'agua' },
      {
        icon: 'fa-spray-can',
        label: 'Boquillas calibradas',
        cue: 0,
        kw: 'boquillas',
      },
      {
        icon: 'fa-border-all',
        label: 'Cobertura verificada',
        cue: 0,
        kw: 'cobertura',
      },
    ],
    pantalla: [
      'Tarjetas que se verifican: Clima · Calidad del agua · Boquillas calibradas · Cobertura verificada',
    ],
    cues: [
      {
        text: 'En la aplicación líquida de agroinsumos, se revisan el clima y la calidad del agua, se calibran las boquillas y se verifica la cobertura.',
        img: 't3/img26',
      },
    ],
  },
  {
    id: 'mejora',
    grafico: 'mejora',
    etiqueta: 'Tema 6',
    titulo: 'Registros, informe y mejora',
    docs: [
      {
        icon: 'fa-clipboard-list',
        label: 'Registros de campo',
        kw: 'registros',
      },
      { icon: 'fa-file-lines', label: 'Informe técnico', kw: 'informe' },
    ],
    items: [
      {
        icon: 'fa-triangle-exclamation',
        label: 'Detectar la falla',
        cue: 1,
        kw: 'falla',
      },
      {
        icon: 'fa-magnifying-glass',
        label: 'Identificar la causa',
        cue: 1,
        kw: 'causa',
      },
      { icon: 'fa-wrench', label: 'Ajustar', cue: 1, kw: 'ajuste' },
      {
        icon: 'fa-ruler',
        label: 'Nueva medición',
        cue: 1,
        kw: 'nueva medición',
      },
    ],
    pantalla: [
      'Documentos: Registros de campo e Informe técnico (Mediciones · Ajustes realizados)',
      'Ciclo de mejora: Detectar la falla → Identificar la causa → Ajustar → Nueva medición',
    ],
    cues: [
      {
        text: 'Los registros de campo y el informe técnico reúnen las mediciones y los ajustes realizados.',
        img: 't6/img5',
      },
      {
        text: 'Si se detecta una falla, esos datos permiten identificar su causa y comprobar, con una nueva medición, si el ajuste mejoró el resultado.',
        img: 't6/img11',
      },
    ],
  },
  {
    id: 'cierre',
    grafico: 'cierre',
    etiqueta: 'Componente formativo 14',
    titulo: 'Siembra mecanizada y de precisión de cultivos',
    pantalla: [
      'Cierre: el surco del inicio ahora uniforme, con plántulas que emergen',
      'Título del componente',
    ],
    cues: [{ text: '', img: 't2/img19', dur: 6 }],
  },
]

function buildTimeline() {
  let t = 0
  let n = 0
  return SCENES.map((s) => {
    const start = t
    const cues = s.cues.map((c) => {
      const words = c.text ? c.text.split(/\s+/).length : 0
      const dur = c.dur || Math.max(3, words / WPS + PAD)
      const cue = { ...c, id: n++, start: t, dur, end: t + dur }
      t += dur
      return cue
    })
    return { ...s, cues, start, dur: t - start }
  })
}

// Distribución del surco: 20 semillas en 20 puntos, con 4 dobles y 4 vacíos.
const COUNTS = [1, 1, 2, 0, 1, 1, 1, 2, 0, 1, 1, 0, 2, 1, 1, 1, 0, 2, 1, 1]
const SLOTS = COUNTS.map((_, i) => Math.round((20 + (i * 360) / 19) * 10) / 10)

function buildZonas() {
  const cols = 10
  const rows = 6
  const vals = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      vals.push({
        c,
        r,
        raw: Math.sin(c * 0.6 + 0.5) + Math.cos(r * 0.8 - c * 0.25),
      })
    }
  }
  const sorted = vals.map((v) => v.raw).sort((a, b) => a - b)
  const q1 = sorted[Math.floor(sorted.length / 3)]
  const q2 = sorted[Math.floor((sorted.length * 2) / 3)]
  return vals.map((v) => ({ c: v.c, v: v.raw < q1 ? 0 : v.raw < q2 ? 1 : 2 }))
}

export default {
  name: 'IntroAnimatic',
  data() {
    const scenes = buildTimeline()
    const cues = scenes.flatMap((s, si) =>
      s.cues.map((c, ci) => ({ ...c, sceneIndex: si, cueInScene: ci })),
    )
    const seen = new Set()
    const imageList = cues
      .filter((c) => !seen.has(c.img) && seen.add(c.img))
      .map((c) => ({ ref: c.img, src: IMAGES[c.img] }))
    const seeds = []
    COUNTS.forEach((n, i) => {
      if (n === 1) seeds.push(SLOTS[i])
      if (n === 2) seeds.push(SLOTS[i] - 4.5, SLOTS[i] + 4.5)
    })
    return {
      scenes,
      cues,
      images: IMAGES,
      imageList,
      total: cues[cues.length - 1].end,
      seeds,
      slots: SLOTS,
      doubles: SLOTS.filter((_, i) => COUNTS[i] === 2),
      gaps: SLOTS.filter((_, i) => COUNTS[i] === 0),
      zonas: buildZonas(),
      t: 0,
      playing: false,
      started: false,
      ended: false,
      subs: true,
      voiceOn: true,
      voiceSupported:
        typeof window !== 'undefined' && 'speechSynthesis' in window,
      speaking: false,
      spokenIdx: -1,
      fullscreen: false,
      showBoard: false,
    }
  },
  computed: {
    cueIndex() {
      const i = this.cues.findIndex((c) => this.t < c.end)
      return i === -1 ? this.cues.length - 1 : i
    },
    cue() {
      return this.cues[this.cueIndex]
    },
    sceneIndex() {
      return this.cue.sceneIndex
    },
    scene() {
      return this.scenes[this.sceneIndex]
    },
    cueInScene() {
      return this.cue.cueInScene
    },
    sceneTime() {
      return this.t - this.scene.start
    },
    seedCount() {
      if (this.scene.id !== 'reto') return 20
      if (this.cueInScene > 0) return 20
      const f = (this.t - this.cue.start) / (this.cue.dur - PAD)
      return Math.floor(Math.min(1, Math.max(0, f / 0.85)) * 20)
    },
  },
  mounted() {
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.tick)
    if (this.voiceSupported) {
      this.pickVoice()
      window.speechSynthesis.addEventListener('voiceschanged', this.pickVoice)
    }
    document.addEventListener('fullscreenchange', this.onFullscreen)
    document.addEventListener('visibilitychange', this.onVisibility)
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf)
    if (this.voiceSupported) {
      window.speechSynthesis.removeEventListener(
        'voiceschanged',
        this.pickVoice,
      )
      window.speechSynthesis.cancel()
    }
    document.removeEventListener('fullscreenchange', this.onFullscreen)
    document.removeEventListener('visibilitychange', this.onVisibility)
  },
  methods: {
    // ¿Ya se pronunció la palabra clave `kw` de la frase `cueOffset` de la escena actual?
    on(cueOffset, kw, delay = 0) {
      if (this.cueInScene > cueOffset) return true
      if (this.cueInScene < cueOffset) return false
      const c = this.cue
      const pos = c.text.toLowerCase().indexOf(kw.toLowerCase())
      const frac = pos < 0 ? 0 : pos / c.text.length
      return this.t >= c.start + frac * (c.dur - PAD) + delay
    },
    tick(now) {
      const dt = Math.min(0.25, (now - this.last) / 1000)
      this.last = now
      if (this.playing) {
        let nt = this.t + dt
        const c = this.cue
        // Si la voz va más lenta que la estimación, se sostiene la escena hasta que termine.
        // Máximo 6 s de espera, por si el navegador nunca notifica el final de la voz.
        if (this.voiceOn && this.speaking && nt >= c.end - 0.05) {
          this.held = (this.held || 0) + dt
          if (this.held < 6) nt = c.end - 0.05
        } else {
          this.held = 0
        }
        if (nt >= this.total) {
          this.t = this.total - 0.001
          this.playing = false
          this.ended = true
        } else {
          this.t = nt
          if (this.cueIndex !== this.spokenIdx) {
            this.spokenIdx = this.cueIndex
            this.speak(this.cue)
          }
        }
      }
      this.raf = requestAnimationFrame(this.tick)
    },
    pickVoice() {
      const voices = window.speechSynthesis
        .getVoices()
        .filter((v) => /^es/i.test(v.lang))
      const pref = [/es[-_]CO/i, /es[-_](419|US|MX)/i, /es[-_]ES/i, /^es/i]
      for (const re of pref) {
        const v = voices.find((x) => re.test(x.lang))
        if (v) {
          this.voice = v
          return
        }
      }
    },
    speak(c) {
      if (!this.voiceSupported) return
      const synth = window.speechSynthesis
      synth.cancel()
      this.speaking = false
      if (!this.voiceOn || !c.text) return
      const u = new SpeechSynthesisUtterance(c.text)
      u.lang = this.voice ? this.voice.lang : 'es-CO'
      if (this.voice) u.voice = this.voice
      u.rate = 1
      const done = () => {
        if (this.utt === u) this.speaking = false
      }
      u.onend = done
      u.onerror = done
      this.utt = u
      this.speaking = true
      synth.speak(u)
    },
    stopVoice() {
      this.utt = null
      this.speaking = false
      if (this.voiceSupported) window.speechSynthesis.cancel()
    },
    // Lleva el tiempo al inicio de la frase para que voz y subtítulo arranquen juntos.
    seek(time) {
      const i = this.cues.findIndex((c) => time < c.end)
      const c = this.cues[i === -1 ? this.cues.length - 1 : i]
      this.stopVoice()
      this.t = c.start
      this.spokenIdx = -1
      this.ended = false
    },
    play() {
      if (this.ended) this.t = 0
      this.seek(this.t)
      this.started = true
      this.playing = true
      this.$refs.stage.focus({ preventScroll: true })
    },
    pause() {
      this.playing = false
      this.stopVoice()
    },
    toggle() {
      if (this.playing) this.pause()
      else this.play()
    },
    toggleVoice() {
      this.voiceOn = !this.voiceOn
      if (this.playing) this.seek(this.t)
      else this.stopVoice()
    },
    goScene(i) {
      if (i < 0 || i >= this.scenes.length) return
      this.seek(this.scenes[i].start)
      this.started = true
    },
    seekClick(e) {
      const r = this.$refs.progress.getBoundingClientRect()
      const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      this.seek(f * this.total)
      this.started = true
    },
    segFill(s) {
      const f = (this.t - s.start) / s.dur
      return Math.min(100, Math.max(0, f * 100)) + '%'
    },
    onKey(e) {
      if (e.key === ' ' || e.key === 'k') {
        e.preventDefault()
        this.toggle()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        this.goScene(this.sceneIndex + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        this.goScene(this.sceneIndex - 1)
      }
    },
    toggleFullscreen() {
      if (document.fullscreenElement) document.exitFullscreen()
      else if (this.$refs.root.requestFullscreen)
        this.$refs.root.requestFullscreen()
    },
    onFullscreen() {
      this.fullscreen = document.fullscreenElement === this.$refs.root
    },
    onVisibility() {
      if (document.hidden && this.playing) this.pause()
    },
    fmt(s) {
      const v = Math.max(0, Math.round(s))
      return Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0')
    },
  },
}
</script>

<style lang="scss" scoped>
$primario: #a0e57e;
$acento: #feb241;
$boton: #982c03;
$verde-oscuro: #1a5307;
$fondo: #0f2d06;
$texto: #12263f;
$crema: #fbf7ee;
$rojo: #d9452b;

.animatic {
  width: 100%;

  &.is-fullscreen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: #000;
    padding: 1rem;

    .animatic__stage {
      width: min(100%, calc((100vh - 7rem) * 16 / 9));
      margin: 0 auto;
    }

    .animatic__controles {
      width: min(100%, calc((100vh - 7rem) * 16 / 9));
      margin: 0 auto;
      color: #fff;
    }

    .animatic__escenas,
    .animatic__board-btn,
    .animatic__board,
    .animatic__aviso {
      display: none;
    }
  }
}

// ---------------- Escenario 16:9 ----------------
.animatic__stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 14px;
  background: $fondo;
  container-type: inline-size;
  color: $texto;
  font-size: 1.5cqw;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 3px $acento;
  }
}

.animatic__media {
  position: absolute;
  inset: 0 36% 0 0;
  overflow: hidden;

  .is-full & {
    inset: 0;
  }
}

.animatic__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 1.1s ease;
  animation: 18s ease-in-out infinite alternate;

  &.is-active {
    opacity: 1;
  }

  &.kb-0 {
    animation-name: kb-0;
  }

  &.kb-1 {
    animation-name: kb-1;
  }

  &.kb-2 {
    animation-name: kb-2;
  }

  .is-paused & {
    animation-play-state: paused;
  }
}

@keyframes kb-0 {
  from {
    transform: scale(1.04) translate(0, 0);
  }

  to {
    transform: scale(1.16) translate(-2%, -1.5%);
  }
}

@keyframes kb-1 {
  from {
    transform: scale(1.15) translate(2%, 1%);
  }

  to {
    transform: scale(1.04) translate(0, 0);
  }
}

@keyframes kb-2 {
  from {
    transform: scale(1.05) translate(1.5%, -1%);
  }

  to {
    transform: scale(1.17) translate(-1%, 1.5%);
  }
}

.animatic__shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, transparent 52%, rgba($fondo, 0.85) 64%, $fondo 70%),
    linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, transparent 30%);

  .is-full & {
    background:
      radial-gradient(
        ellipse at center,
        rgba($fondo, 0.35) 0%,
        rgba($fondo, 0.85) 75%
      ),
      linear-gradient(0deg, rgba(0, 0, 0, 0.5) 0%, transparent 40%);
  }
}

.animatic__marca {
  position: absolute;
  top: 2.4%;
  left: 1.6%;
  padding: 0.3em 0.8em;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.45);
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.72em;
  letter-spacing: 0.02em;
}

// ---------------- Portada ----------------
.animatic__portada {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 12% 14%;
  color: #fff;
}

.animatic__portada-titulo {
  margin-top: 0.6em;
  font-size: 3.2em;
  font-weight: 900;
  line-height: 1.1;
  text-shadow: 0 0.08em 0.4em rgba(0, 0, 0, 0.5);
}

.animatic__portada-linea {
  display: block;
  width: 18%;
  height: 0.35em;
  margin-top: 1em;
  border-radius: 99px;
  background: $primario;
}

// ---------------- Panel de escena ----------------
.animatic__panel {
  position: absolute;
  top: 5%;
  right: 2.4%;
  bottom: 5%;
  width: 36%;
  display: flex;
  flex-direction: column;
  padding: 2.2% 2.4%;
  border-radius: 1.2cqw;
  background: $crema;
  box-shadow: 0 1.2cqw 3cqw rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.animatic__etiqueta {
  align-self: flex-start;
  padding: 0.25em 0.9em;
  border-radius: 99px;
  background: $acento;
  color: $texto;
  font-size: 0.85em;
  font-weight: 700;

  .animatic__portada & {
    align-self: center;
    font-size: 1.1em;
  }
}

.animatic__titulo {
  margin: 0.4em 0 0.7em;
  font-size: 1.75em;
  font-weight: 900;
  line-height: 1.15;
  color: $verde-oscuro;
}

.panel-enter-active,
.panel-leave-active {
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;
}

.panel-enter-from {
  opacity: 0;
  transform: translateX(4%);
}

.panel-leave-to {
  opacity: 0;
  transform: translateX(-3%);
}

// ---------------- Subtítulos ----------------
.animatic__subtitulo {
  position: absolute;
  left: 3%;
  right: 41%;
  bottom: 5%;
  padding: 0.45em 0.9em;
  border-radius: 0.5em;
  background: rgba(0, 0, 0, 0.72);
  color: #fff;
  font-size: 1.35em;

  // En la portada y el cierre (sin panel) puede ocupar todo el ancho.
  .is-full & {
    right: 3%;
  }
  line-height: 1.35;
  text-align: center;
}

// ---------------- Inicio / final ----------------
.animatic__inicio {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 0.8em;
  padding: 0 0 6%;
  border: 0;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.5), transparent 45%);
  color: #fff;
  cursor: pointer;
  font-size: inherit;

  &:hover .animatic__inicio-boton,
  &:focus-visible .animatic__inicio-boton {
    transform: scale(1.08);
  }
}

.animatic__inicio-boton {
  display: grid;
  place-items: center;
  width: 3.4em;
  height: 3.4em;
  border-radius: 50%;
  background: $primario;
  color: $verde-oscuro;
  font-size: 1.6em;
  box-shadow: 0 0 0 0.5em rgba($primario, 0.3);
  transition: transform 0.2s ease;
}

.animatic__inicio-texto {
  padding: 0.3em 1em;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.55);
  font-size: 1.2em;
  font-weight: 700;
}

// ---------------- Controles ----------------
.animatic__controles {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.75rem;
  color: $texto;
}

.animatic__btn {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.4rem;
  height: 2.4rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: $verde-oscuro;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover,
  &:focus-visible {
    background: $boton;
  }

  &.is-off {
    background: #8a8f99;
  }
}

.animatic__progreso {
  display: flex;
  flex: 1;
  gap: 3px;
  height: 0.7rem;
  margin: 0 0.4rem;
  cursor: pointer;
}

.animatic__seg {
  flex-basis: 0;
  position: relative;
  overflow: hidden;
  border-radius: 99px;
  background: #dfe5d8;

  &.is-current {
    background: #cfdcc4;
  }
}

.animatic__seg-fill {
  height: 100%;
  background: $verde-oscuro;
}

.animatic__tiempo {
  flex: none;
  min-width: 5.5rem;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.animatic__escenas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.75rem;
}

.animatic__escena {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem 0.3rem 0.3rem;
  border: 1px solid #d4dccd;
  border-radius: 99px;
  background: #fff;
  color: $texto;
  font-size: 0.82rem;
  cursor: pointer;

  &.is-current {
    border-color: $verde-oscuro;
    background: #eef8e7;
  }
}

.animatic__escena-num {
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: $primario;
  color: $verde-oscuro;
  font-weight: 700;
}

.animatic__aviso {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #6b7280;
}

.animatic__board-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.55rem 1.1rem;
  border: 0;
  border-radius: 99px;
  background: $acento;
  color: $texto;
  font-weight: 700;
  cursor: pointer;
}

.animatic__board {
  margin-top: 1rem;

  td {
    vertical-align: top;
  }
}

.animatic__board-meta {
  font-size: 0.85em;
  color: #5b6470;
}

.animatic__board-img {
  width: 9rem;
  margin: 0 0 0.5rem;

  img {
    width: 100%;
    border-radius: 6px;
  }

  figcaption {
    font-size: 0.75em;
    color: #5b6470;
  }
}

.animatic__board-text {
  margin-bottom: 0.5rem;
}

.animatic__board-list {
  margin: 0;
  padding-left: 1rem;
}

// ======================================================
// Gráficos (todas las medidas relativas al escenario)
// ======================================================
.g-svg {
  display: block;
  width: 100%;
  height: auto;
}

.g-svg__label {
  font-size: 13px;
  font-weight: 700;
  fill: $texto;

  &--sm {
    font-size: 11px;
    fill: $boton;
  }
}

.g-svg__linea {
  stroke: #3d2614;
  stroke-width: 2;
  stroke-dasharray: 4 4;
}

.g-reveal {
  opacity: 0;
  transition: opacity 0.6s ease;

  &.on {
    opacity: 1;
  }
}

// Surco
.g-surco__contador {
  display: flex;
  justify-content: space-between;
  font-size: 1.05em;

  strong {
    font-size: 1.3em;
    color: $verde-oscuro;
  }
}

.g-ok {
  margin: 0.2em 0 0.4em;
  color: #2e7d1a;
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.on {
    opacity: 1;
  }
}

.g-seed {
  fill: #f2c14e;
  stroke: #a8740f;
  stroke-width: 1;
  opacity: 0;
  transform: translateY(-22px);
  transform-box: fill-box;
  transition:
    transform 0.35s cubic-bezier(0.3, 1.4, 0.6, 1),
    opacity 0.2s ease;

  &.on {
    opacity: 1;
    transform: none;
  }
}

.g-double {
  fill: none;
  stroke: $acento;
  stroke-width: 3;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.on {
    opacity: 1;
  }
}

.g-gap {
  fill: rgba($rojo, 0.25);
  stroke: $rojo;
  stroke-width: 2;
  stroke-dasharray: 4 3;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.on {
    opacity: 1;
  }
}

.g-leyenda {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4em 1.2em;
  margin-top: 0.6em;
  font-size: 0.9em;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.on {
    opacity: 1;
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
  }
}

.g-leyenda__punto {
  display: inline-block;
  width: 0.9em;
  height: 0.9em;
  border-radius: 50%;

  &--doble {
    border: 0.18em solid $acento;
  }

  &--vacio {
    border: 0.15em dashed $rojo;
    border-radius: 0.2em;
    background: rgba($rojo, 0.25);
  }
}

// Lista
.g-lista {
  margin: 0;
  padding: 0;
  list-style: none;
}

.g-item {
  display: flex;
  align-items: center;
  gap: 0.7em;
  margin-bottom: 0.55em;
  padding: 0.55em 0.8em;
  border-radius: 0.6em;
  background: #fff;
  box-shadow: 0 0.15em 0.5em rgba(0, 0, 0, 0.08);
  font-size: 1.1em;
  font-weight: 700;
  opacity: 0;
  transform: translateX(8%);
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;

  &.on {
    opacity: 1;
    transform: none;
  }
}

.g-item__icono {
  display: grid;
  place-items: center;
  flex: none;
  width: 2em;
  height: 2em;
  border-radius: 50%;
  background: $primario;
  color: $verde-oscuro;
}

.g-item__check {
  margin-left: auto;
  color: #2e7d1a;
}

// Fórmula
.g-formula {
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}

.g-fila,
.g-resultado {
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding: 0.5em 0.8em;
  border-radius: 0.6em;
  background: #fff;
  box-shadow: 0 0.15em 0.5em rgba(0, 0, 0, 0.08);
  opacity: 0;
  transform: translateY(15%);
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;

  &.on {
    opacity: 1;
    transform: none;
  }

  i {
    color: $verde-oscuro;
  }

  strong {
    margin-left: auto;
    white-space: nowrap;
    color: $verde-oscuro;
  }
}

.g-fila--factor {
  background: #eef8e7;
  box-shadow: none;
}

.g-resultado {
  margin-top: 0.2em;
  background: $verde-oscuro;
  color: #fff;
  font-size: 1.1em;

  strong {
    color: $primario;
  }
}

.g-nota {
  margin-top: 0.5em;
  font-size: 0.85em;
  font-style: italic;
  color: #5b6470;
}

// Tarjetas
.g-intro {
  display: flex;
  align-items: center;
  gap: 0.6em;
  margin-bottom: 0.7em;
  padding: 0.55em 0.8em;
  border-radius: 0.6em;
  background: $verde-oscuro;
  color: #fff;
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.45s ease;

  &.on {
    opacity: 1;
  }
}

.g-chips {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6em;

  &--3 {
    grid-template-columns: repeat(3, 1fr);
    margin-top: 0.6em;

    .g-chip {
      padding: 0.5em 0.3em;
      font-size: 0.85em;
    }
  }
}

.g-chip {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35em;
  padding: 0.8em 0.5em;
  border: 0.12em solid transparent;
  border-radius: 0.7em;
  background: #fff;
  box-shadow: 0 0.15em 0.5em rgba(0, 0, 0, 0.08);
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
  opacity: 0.25;
  transform: scale(0.94);
  transition:
    opacity 0.4s ease,
    transform 0.4s ease,
    border-color 0.4s ease;

  &.on {
    opacity: 1;
    transform: none;
    border-color: $primario;
  }
}

.g-chip__icono {
  font-size: 1.8em;
  color: $verde-oscuro;
}

.g-chip__check {
  position: absolute;
  top: 0.4em;
  right: 0.5em;
  color: #2e7d1a;
  opacity: 0;
  transition: opacity 0.3s ease 0.2s;

  .on & {
    opacity: 1;
  }
}

// Ladera
.g-ladera__mapa {
  position: relative;
}

.g-curva {
  fill: none;
  stroke: #6b9d4a;
  stroke-width: 1.6;
}

.g-flecha {
  stroke: $boton;
  stroke-width: 2.5;
}

.g-ruta {
  fill: none;
  stroke: $acento;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 340;
  stroke-dashoffset: 340;
  transition: stroke-dashoffset 1.6s ease;

  &.on {
    stroke-dashoffset: 0;
  }
}

.g-ladera__tractor {
  position: absolute;
  top: 37%;
  left: 2%;
  font-size: 1.7em;
  color: $verde-oscuro;
  opacity: 0;
  transition:
    left 1.6s ease,
    top 1.6s ease,
    opacity 0.3s ease;

  &.on {
    left: 86%;
    top: 34%;
    opacity: 1;
  }
}

// Zonas
.g-zonas__mapa {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 2px;
  padding: 2px;
  border-radius: 0.6em;
  background: #fff;
  overflow: hidden;
}

.g-zonas__celda {
  aspect-ratio: 1;
  background: #d8d3c8;
  transition: background-color 0.5s ease;

  .is-suelo &.z0 {
    background: #d9b994;
  }

  .is-suelo &.z1 {
    background: #a9784b;
  }

  .is-suelo &.z2 {
    background: #6b4529;
  }

  .is-dosis &.z0 {
    background: #d7f2c6;
  }

  .is-dosis &.z1 {
    background: $primario;
  }

  .is-dosis &.z2 {
    background: #3e8e1f;
  }
}

.g-leyenda__punto {
  &.s0 {
    background: #d9b994;
  }

  &.s1 {
    background: #a9784b;
  }

  &.s2 {
    background: #6b4529;
  }

  &.z0 {
    background: #d7f2c6;
  }

  &.z1 {
    background: $primario;
  }

  &.z2 {
    background: #3e8e1f;
  }
}

// Registros
.g-docs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8em;
}

.g-doc {
  display: flex;
  flex-direction: column;
  gap: 0.45em;
  padding: 0.9em;
  border-radius: 0.7em;
  background: #fff;
  box-shadow: 0 0.15em 0.5em rgba(0, 0, 0, 0.08);
  opacity: 0;
  transform: translateY(8%);
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;

  &.on {
    opacity: 1;
    transform: none;
  }

  strong {
    color: $verde-oscuro;
    line-height: 1.2;
  }
}

.g-doc__icono {
  font-size: 2em;
  color: $boton;
}

.g-doc__linea {
  font-size: 0.9em;
  opacity: 0.25;
  transition: opacity 0.4s ease;

  &.on {
    opacity: 1;
  }

  i {
    color: #2e7d1a;
  }
}

// Ciclo de mejora
// Cuatro nodos en sentido horario (2 × 2) con flechas entre ellos.
.g-ciclo {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.6em;
  margin-top: 0.4em;
}

.g-ciclo__centro {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 2.6em;
  height: 2.6em;
  margin: -1.3em 0 0 -1.3em;
  border-radius: 50%;
  background: $verde-oscuro;
  color: #fff;

  &.on i {
    animation: girar 2.4s linear infinite;
  }

  .is-paused & i {
    animation-play-state: paused;
  }
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

.g-ciclo__flecha {
  position: absolute;
  color: $primario;
  font-size: 1.3em;
  transform: translate(-50%, -50%);

  &.a-0 {
    top: 25%;
    left: 50%;
  }

  &.a-1 {
    top: 50%;
    left: 75%;
  }

  &.a-2 {
    top: 75%;
    left: 50%;
  }

  &.a-3 {
    top: 50%;
    left: 25%;
  }
}

.g-ciclo__nodo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35em;
  padding: 0.8em 0.5em;
  border-radius: 0.7em;
  background: #fff;
  box-shadow: 0 0.15em 0.5em rgba(0, 0, 0, 0.12);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  opacity: 0.2;
  transition: opacity 0.45s ease;

  &.on {
    opacity: 1;
  }

  i {
    font-size: 1.6em;
    color: $boton;
  }

  &.pos-0 {
    grid-area: 1 / 1;
  }

  &.pos-1 {
    grid-area: 1 / 2;
  }

  &.pos-2 {
    grid-area: 2 / 2;
  }

  &.pos-3 {
    grid-area: 2 / 1;
  }
}

// Cierre
.g-planta {
  opacity: 0;
  transform: scaleY(0);
  transform-origin: bottom;
  transform-box: fill-box;
  transition:
    transform 0.6s ease,
    opacity 0.3s ease;

  &.on {
    opacity: 1;
    transform: none;
  }
}

.g-planta__tallo {
  stroke: #3e8e1f;
  stroke-width: 2.5;
  stroke-linecap: round;
}

.g-planta__hoja {
  fill: #5fb83a;
}

.g-cierre {
  margin-top: 0.8em;
  padding: 0.6em 0.9em;
  border-radius: 0.6em;
  background: $verde-oscuro;
  color: #fff;
  font-size: 1.15em;
  font-weight: 700;

  i {
    margin-right: 0.4em;
    color: $primario;
  }
}

@media (prefers-reduced-motion: reduce) {
  .animatic__img,
  .g-ciclo__anillo {
    animation: none !important;
  }
}
</style>
