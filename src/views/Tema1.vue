<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Registro acústico

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El registro acústico es un proceso de obtención y documentación de señales sonoras con fines científicos. Permite registrar la presencia y el comportamiento de las especies en lugares y momentos determinados, y ampliar las escalas de análisis espacial y temporal de la biodiversidad. Su utilidad depende tanto de la calidad de la grabación como de la información asociada a ella.

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Características y alcances
  
    p.mb-5 Según los lineamientos de la Colección de Sonidos Ambientales Mauricio Álvarez Rebolledo del Instituto de Investigación de Recursos Biológicos Alexander von Humboldt (IAvH-CSA), un espécimen de audio integra un archivo sonoro y la información necesaria para su interpretación y depósito en un repositorio especializado. Se organiza en tres componentes principales: 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Corte de audio procesado (.WAV):")
            div
              p.mb-0 Archivo digital de sonido sin compresión, estandarizado en su estructura temporal y sus niveles de amplitud. 
          div(titulo="Anotaciones de tiempo y frecuencia en formato Raven (.TXT):")
            div
              p.mb-0 Archivo generado mediante un programa especializado, en el que se delimitan las frecuencias mínima y máxima y el intervalo temporal de la señal biológica de interés. 
          div(titulo="Metadatos curados según el estándar Darwin Core (DwC):")
            div
              p.mb-0 Información alfanumérica asociada al evento de grabación, que describe sus características taxonómicas, geográficas, ambientales y metodológicas. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/2.png", alt="")

    .row.justify-content-center.mb-4
      .col-lg-10
        .bg-img-contenido.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-6.col-lg-3
              figure
                img.mb-4.mb-lg-0(data-aos="fade-down-right", src="@/assets/curso/tema1/3.png", alt="")
            .col-lg-9
              h5 CONCEPTO CLAVE
              p.mb-0 #[strong Archivo casual vs. espécimen del audio científico]
              p.mb-0 Un achivo casual de audio es una grabación fortuita o descontextualizada, sin parámetros técnicos controlados ni registros verificables de su origen.

    .row.justify-content-center.mb-4
      .col-lg-10
        .bg-img-primario.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-9
              h5 ¿SABÍAS QUÉ?
              p.mb-4.mb-lg-0 Un espécimen de audio científico integra una señal sonora digitalizada en alta fidelidad y sin comprensión, su delimitación analitica mediante anotaciones espectrales y metadatos fijos y variables organizados bajo estándares como Darwin Core. Esto facilita su trazabilidad y reproductibilidad analítica.
            .col-sm-6.col-lg-3
              figure
                img(data-aos="fade-down-right", src="@/assets/curso/tema1/4.png", alt="")

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 La conservación de estos componentes requiere controlar las variables que afectan la captura y la conversión de la señal analógica a digital en campo.

    separador
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Parámetros y condiciones de captura

    .fullwidth-bg.fullwidth-bg--1
    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema1/5.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La digitalización de una onda sonora requiere configurar los equipos de manera adecuada para conservar la información de la señal. Los ajustes de captura influyen en la fidelidad del registro y en la posibilidad de realizar análisis espectrográficos cuantitativos. Los principales parámetros son los siguientes:

    TabsA.bg-primario-p20.mb-4.z-2
      .tarjeta.bg-primario-p10.p-4.py-5(titulo="Frecuencia o tasa de muestreo (<em>sampling rate</em>)")
        div.p-4
          p.mb-0 Número de muestras de la señal analógica tomadas por segundo para convertirla en una señal digital. Según el teorema de Nyquist-Shannon, la tasa debe ser, como mínimo, el doble de la frecuencia máxima de interés. Por ejemplo, una configuración de 48 kHz toma 48.000 muestras por segundo y tiene un límite teórico de 24 kHz, que abarca las señales de muchas aves, anuros y primates. Para registrar señales ultrasónicas, como las de ecolocalización de los quirópteros, se emplean tasas de 250 kHz, 384 kHz o superiores, con límites teóricos de 125 kHz, 192 kHz o más, respectivamente. 
      .tarjeta.bg-primario-p10.p-4.py-5(titulo="Resolución o profundidad de bits")
        div.p-4
          p.mb-0 Precisión con la que se representa la amplitud de la onda sonora. Una resolución de 16 bits ofrece 65.536 niveles de amplitud, mientras que una de 24 bits proporciona 16.777.216 niveles. Una mayor profundidad de bits permite representar un rango dinámico más amplio y reducir el efecto del ruido de cuantificación. 
      .tarjeta.bg-primario-p10.p-4.py-5(titulo="Formato de archivo")
        div.p-4
          p.mb-0 Para conservar los registros se deben utilizar formatos de audio sin compresión, como .WAV. Los formatos con compresión con pérdida pueden descartar información relevante para el análisis de las señales biológicas y afectar la integridad del registro. 

    p.mb-5.z-2 La siguiente tabla presenta las configuraciones técnicas sugeridas por grupo biológico, con base en los protocolos del Instituto Humboldt: 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 1.
      span Parámetros sugeridos de grabación por grupo biológico
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Grupo biológico 
            th Tasa citada en kHz 
            th Resolución citada en bits 
            th Formato 
        tbody
          tr(style="background-color: #FFFFFF")
            td Insectos 
            td > 96 
            td 16 - 32 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Peces 
            td < 10 
            td > 16 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Anuros 
            td 24 - 48 
            td 16 - 32 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Aves 
            td 24 - 48 
            td 16 - 32 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Mamíferos no voladores 
            td 24 - 48 
            td 16 - 32 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Murciélagos 
            td > 192; por ejemplo, 250 - 384 
            td 16 
            td WAV 
          tr(style="background-color: #FFFFFF")
            td Mamíferos acuáticos 
            td 24 - 96 
            td 16 - 32 
            td WAV 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Valores orientativos del documento base. La configuración debe definirse según las frecuencias de interés, la respuesta del equipo y el protocolo de la colección. Una profundidad de 32 bits requiere especificar su codificación; no equivale automáticamente a 32 bits de resolución efectiva del equipo. 
 
    separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Protocolos de calidad de audio y técnicas de control de ruido

    p El control de las fuentes de ruido, tanto ambientales como instrumentales, mejora la claridad de las señales y facilita su análisis mediante espectrogramas en programas como Raven Pro. 
    p.mb-4 Para mejorar la calidad del registro en campo, se deben aplicar los siguientes procedimientos antes y durante la grabación: 

    .row.justify-content-center.align-items-stretch.mb-4
      .col-lg-3
        .tarjetas-up__content.p-3.h-100(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/7.png')
          div
            h5.mb-2 Ajuste de ganancia
            p.mb-0 Establezca el nivel de entrada antes del registro y compruebe que la señal no se sature. Mantenga la ganancia durante el evento para conservar una escala de amplitud comparable. Documente cualquier modificación necesaria. 
      .col-lg-3
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/8.png')
          div
            h5.mb-2 Postura del operador
            p.mb-0 Adopte una posición cómoda, mantenga los brazos firmes y acerque los codos al cuerpo. Organice la grabadora y el micrófono de modo que pueda manipularlos sin movimientos bruscos. Esta postura reduce la fatiga y las vibraciones transmitidas al equipo. 
      .col-lg-3
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/9.png')
          div
            h5.mb-2 Soportes antivibración
            p.mb-0 Monte el micrófono en un soporte de suspensión compatible. Evite el roce de los cables con las manos, la ropa o la vegetación. Los soportes tipo Telinga y otros sistemas equivalentes ayudan a reducir los ruidos de manipulación. 
      .col-lg-3
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/10.png')
          div
            h5.mb-2 Interferencias ambientales
            p.mb-0 Si aparecen ruidos transitorios, conserve el archivo y documente la interferencia. Cuando las condiciones sean seguras, complete la secuencia y añada una marca de voz o una grabación aclaratoria. El control del ruido nunca debe anteponerse a la seguridad del personal. 
    
    .row.justify-content-center.mb-4
      .col-lg-10
        .bg-img-contenido.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-6.col-lg-3
              figure
                img.mb-4.mb-lg-0(data-aos="fade-down-right", src="@/assets/curso/tema1/3.png", alt="")
            .col-lg-9
              h5 CONCEPTO CLAVE
              p.mb-0 #[strong Luz roja en el registro nocturno de anfibios]
              p.mb-0 La luz roja en campo se utiliza durante el registro nocturno de anfibios para disminuir la perturbación visual y el estrés del individuo, permitiendo mantener su comportamiento natural.

    .row.justify-content-center.mb-4
      .col-lg-10
        .bg-img-primario.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-9
              h5 ¿SABÍAS QUÉ?
              p.mb-4.mb-lg-0 El uso nocturno de iluminación de luz roja en lugar de luz blanca durante el registro nocturno de anos minimiza la perturbación visual y el estrés del individuo, permitiendo que mantenga su tasa de emisión de cantos sin alterar su comportamiento natural.
            .col-sm-6.col-lg-3
              figure
                img(data-aos="fade-down-right", src="@/assets/curso/tema1/4.png", alt="")

    p.mb-0 Estas medidas permiten obtener registros de mejor calidad para su estudio bioacústico y ecoacústico. 
    














      

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
