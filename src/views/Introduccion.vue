<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    img(data-aos="fade-up", src="@/assets/curso/introduccion/1.png", alt="")
    
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 La documentación de la biodiversidad se ha basado históricamente en la recolección y preservación de especímenes físicos en museos e instituciones de historia natural. La morfología externa y otros rasgos del fenotipo han sido fundamentales para la taxonomía tradicional. Sin embargo, la crisis climática y la pérdida acelerada de hábitats requieren complementar estos métodos con alternativas de monitoreo biológico no invasivas, eficientes y de amplio alcance espacial y temporal. En este contexto, la bioacústica y la ecoacústica permiten utilizar las señales sonoras de la fauna para documentar la presencia, el comportamiento y la dinámica de los organismos en su entorno natural. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/introduccion/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El alistamiento de recursos y la recolección de especímenes de audio requieren procedimientos técnicos estandarizados. Estos especímenes integran el archivo de sonido digitalizado, sus metadatos y sus anotaciones de frecuencia y tiempo. La calidad y la utilidad científica de un registro dependen de la documentación de sus condiciones de captura y del control de las variables que afectan la señal. Por ello, el personal de campo debe comprender la propagación del sonido en medios aéreos y acuáticos, configurar la tasa de muestreo y la profundidad de bits, y aplicar medidas para reducir el ruido ambiental y los sesgos de detección. 
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-60(src='@/assets/curso/introduccion/3.png', alt='')
            .col-lg-11
              p.mb-0 El componente orienta al aprendiz desde los fundamentos de la captura de audio digital y la selección de equipos según el grupo biológico de interés hasta los procedimientos de edición, georreferenciación y depósito en colecciones científicas. La incorporación de estos registros a repositorios como la Colección de Sonidos Ambientales Mauricio Álvarez Rebolledo del Instituto Humboldt permite conservar información documentada e interoperable. Esta información apoya el estudio de nichos ecológicos, la formulación de planes de conservación y la toma de decisiones sobre el territorio en Colombia.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
