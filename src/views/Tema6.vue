<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Muestreo acústico

    img(data-aos="fade-up", src="@/assets/curso/tema6/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 El muestreo acústico permite obtener información sobre las especies y los paisajes sonoros mediante procedimientos planificados de registro. Este capítulo aborda los enfoques de muestreo activo y pasivo, la definición de las unidades y el esfuerzo de muestreo, así como las medidas para reducir los sesgos que afectan la detección y la comparación de los registros. 

    separador
    #t_6_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.1 Protocolos de diseño

    p.mb-4 El diseño del muestreo busca obtener información representativa de la población o comunidad de interés. En el registro acústico se distinguen dos enfoques principales: 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-6.mb-4.mb-lg-0
        .bg-contenido-a5.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-3
              figure
                img.imgw-125.mb-4.mb-lg-0(src="@/assets/curso/tema6/2.png", alt="alt")
            .col-lg-9
              p.mb-0 #[strong Muestreo activo:] el sonidista recorre el área para localizar individuos que emiten sonidos y realizar grabaciones focales. Este enfoque permite documentar el comportamiento del individuo, aunque su cobertura temporal depende de la presencia del operador. 
      .col-lg-6
        .bg-primario-p5.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-3
              figure
                img.imgw-125.mb-4.mb-lg-0(src="@/assets/curso/tema6/3.png", alt="alt")
            .col-lg-9
              p.mb-0 #[strong Muestreo pasivo (MAP):] se instalan grabadoras autónomas, como AudioMoth, en puntos fijos y se programan registros durante días o semanas. Este enfoque amplía la cobertura temporal y reduce la interferencia asociada con la presencia del observador. 
    .row.justify-content-center.mb-5
      .col-lg-10
        .bg-secundario-s5.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-9
              p El diseño debe definir los siguientes elementos: 
              ul.lista-ul.mb-0.ms-3
                li.mb-1 #[strong Universo de estudio:] comunidad o población objetivo. 
                li.mb-1 #[strong Unidad de muestreo en campo:] transecto o punto fijo de escucha y grabación. 
                li.mb-1 #[strong Unidad de análisis:] segmento de audio de duración definida, por ejemplo, 1 minuto. 
                li.mb-1 #[strong Esfuerzo de muestreo:] total de horas de grabación o número de archivos obtenidos por sitio. 
            .col-lg-3
              figure
                img.imgw-125.mb-4.mb-lg-0(src="@/assets/curso/tema6/4.png", alt="alt")

    h4.titulo-cuarto.mb-4
      span Etapas de planeación del muestreo acústico

    .row.justify-content-center.align-items-center
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema6/5.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        LineaTiempoE.color-primario
          div(titulo="Paso 1")
            h5.mb-0 Definir el objetivo científico
            p.mb-0 Precisar si se busca un inventario, monitoreo poblacional, estudio de conducta o análisis del paisaje sonoro. 
          div(titulo="Paso 2")
            h5.mb-0 Delimitar el área y seleccionar sitios
            p.mb-0 Reconocer las coberturas vegetales y los estratos del hábitat; distribuir los puntos según el diseño. 
          div(titulo="Paso 3")
            h5.mb-0 Definir unidades y esfuerzo
            p.mb-0 Determinar número de grabadoras, duración del despliegue y ciclos de registro. 
          div(titulo="Paso 4")
            h5.mb-0 Alistar e inspeccionar los equipos
            p.mb-0 Configurar los programas; comprobar baterías, tarjetas SD y fecha y hora, incluida la zona horaria. 
          div(titulo="Paso 5")
            h5.mb-0 Instalar y documentar en campo
            p.mb-0 Aplicar la altura y orientación definidas por el protocolo y registrar la ubicación y los metadatos. 

    separador
    #t_6_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.2 Control de sesgos

    p.mb-4 El control de los sesgos de detección permite reducir errores en la interpretación de la abundancia y la riqueza de especies: 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Pseudorreplicación espacial")
            div
              p.mb-0 La separación entre grabadoras busca reducir el registro simultáneo de un mismo evento sonoro en varios dispositivos. En el caso de la Reserva Natural Los Yátaros se utilizó una separación de más de 150 metros entre puntos de muestreo. La separación debe definirse según las características del estudio, las señales de interés y las condiciones de propagación del sonido. 
          div(titulo="Sesgo de detectabilidad")
            div
              p.mb-0 La lluvia intensa y el viento pueden enmascarar las señales biológicas al aumentar la geofonía. Estas condiciones deben documentarse y considerarse al analizar las tasas de emisión y detección. 
          div(titulo="Sesgo de accesibilidad")
            div
              p.mb-0 La instalación de grabadoras únicamente cerca de senderos o campamentos puede limitar la representación del área. Los puntos deben distribuirse de manera que incluyan su variabilidad ambiental y estructural. 

      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema6/6.png", alt="")

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Una vez revisados los registros y documentadas sus condiciones de captura, se organiza la información para su gestión y posible ingreso a una colección científica. 

</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
