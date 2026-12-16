<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Equipos y tecnologías de grabación bioacústica 

    img(data-aos="fade-up", src="@/assets/curso/tema4/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 La obtención de registros acústicos de calidad requiere equipos adecuados para las señales de interés y las condiciones del entorno. Este capítulo presenta las características de los dispositivos de grabación, los criterios para seleccionarlos y los protocolos básicos para su configuración y uso en campo. 
    separador
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Características técnicas

    p.mb-5 La captura acústica requiere compatibilidad entre el transductor (micrófono o hidrófono), el preamplificador y el sistema de almacenamiento digital. Según su patrón de captación y su uso, se distinguen los siguientes equipos: 

    .row.justify-content-center.align-items-center.z-2
      .col-sm-6.col-lg-4.d-none.d-xl-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/2.png", alt="" data-aos="zoom-in-down")
      .col-xl-8
        SlyderF(columnas="col-lg-6")
          .tarjeta.bg-botones-a5.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema4/3.png' alt='')
            p.mb-0.text-center #[strong Micrófonos unidireccionales (cardioides e hipercardioides):] captan principalmente el sonido frontal y atenúan el procedente de otras direcciones. Se utilizan en grabaciones focales de anuros, insectos y mamíferos a nivel del suelo y en el sotobosque. 
          .tarjeta.bg-botones-a5.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema4/4.png' alt='')
            p.mb-0.text-center #[strong Micrófonos omnidireccionales acoplados a parábolas:] aunque el micrófono capta sonido en todas las direcciones, el plato parabólico concentra las ondas sobre su cápsula y aumenta la direccionalidad del conjunto. Se emplean para registrar vocalizaciones distantes de aves y primates en el dosel. 
          .tarjeta.bg-botones-a5.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema4/5.png' alt='')
            p.mb-0.text-center #[strong Hidrófonos:] transductores sumergibles que convierten las variaciones de presión acústica del agua en señales eléctricas. 
          .tarjeta.bg-botones-a5.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema4/6.png' alt='')
            p.mb-0.text-center #[strong Grabadoras autónomas, como AudioMoth:] dispositivos programables de tamaño reducido que permiten realizar monitoreo pasivo de forma continua o por ciclos, en rangos audibles o ultrasónicos según su configuración. 

    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Criterios de selección

    p La selección del equipo debe considerar la señal de interés, las condiciones de trabajo de campo y el presupuesto disponible. 
    p.mb-5 La siguiente tabla presenta criterios para seleccionar equipos y accesorios por grupo biológico: 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 4.
      span Equipos y accesorios por grupo biológico
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Grupo 
            th Señal 
            th Equipo de registro 
            th Accesorios y condiciones 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Insectos]
            td Audible o ultrasónica
            td Grabadora y micrófono adecuados al rango de interés; cable compatible.
            td Termómetro ambiental, higrómetro, audífonos y tarjeta SD.
          tr(style="background-color: #FFFFFF")
            td #[strong Peces]
            td Acústica subacuática
            td Grabadora e hidrófono; conexiones compatibles.
            td Recipientes de aclimatación y artes de captura únicamente cuando el procedimiento esté autorizado.
          tr(style="background-color: #FFFFFF")
            td #[strong Anuros]
            td Principalmente audible
            td Grabadora y micrófono unidireccional con soporte antivibración; cable compatible.
            td Termómetro ambiental, higrómetro, audífonos y tarjeta SD.
          tr(style="background-color: #FFFFFF")
            td #[strong Murciélagos]
            td Frecuentemente ultrasónica
            td Grabadora de espectro completo y micrófono ultrasónico; tasa compatible con la frecuencia máxima.
            td Tarjeta SD con capacidad y velocidad suficientes para el equipo y la configuración.
          tr(style="background-color: #FFFFFF")
            td #[strong Aves]
            td Principalmente audible
            td Grabadora y micrófono; parábola cuando sea adecuada para la distancia y la señal.
            td Binoculares, audífonos y tarjeta SD.
          tr(style="background-color: #FFFFFF")
            td #[strong Mamíferos no voladores]
            td Según la especie
            td Grabadora y micrófono unidireccional o parábola, según la señal.
            td Binoculares, audífonos y tarjeta SD.
          tr(style="background-color: #FFFFFF")
            td #[strong Murciélagos]
            td Frecuentemente ultrasónica
            td Grabadora de espectro completo y micrófono ultrasónico; tasa compatible con la frecuencia máxima.
            td Tarjeta SD con capacidad y velocidad suficientes para el equipo y la configuración.

    p.mb-4 #[strong Verificación previa al trabajo de campo:] antes de instalar o utilizar los equipos, realice las siguientes comprobaciones: 
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        .bg-primario-p5.p-4.rounded-4
          ul.checklist.ms-3.mb-0
            li Verifique la continuidad de los cables XLR y el funcionamiento de los audífonos. 
            li Inspeccione el estado de los interruptores de encendido y apagado de las grabadoras autónomas. 
            li Formatee y pruebe las tarjetas SD; para la grabación de quirópteros, utilice tarjetas de alta velocidad, clase 10/U3, según los requerimientos del equipo. 
            li Compruebe la disponibilidad de baterías primarias y cargue las baterías recargables y externas. 
            li.mb-0 Sincronice la fecha y la hora de los equipos con la zona horaria de Colombia (UTC−5). 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/7.png", alt="")
    
    p Antes de iniciar una grabación, verifique que el alistamiento de sus recursos esté completo.  
    p.mb-5 Consulte el podcast «Antes de pulsar grabar», que presenta una situación práctica sobre la preparación de equipos para el trabajo de campo. Después revisar su contenido, escriba tres comprobaciones que realizaría antes de una salida y explique qué problema permite prevenir cada una. 
    .row.justify-content-center.align-items-center.z-2
      .col-lg-8
        .bg-audio.rounded-4.p-4.py-xl-0
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8
              TarjetaAudio.mb-3(
                texto="Misión Médica: cuidar la vida también exige protección"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.imgw-250.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")

    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Protocolos para grabación

    p La aplicación de procedimientos de grabación estandarizados contribuye a reducir el sesgo del operador en campo. 

    .bg-slider.p-4.rounded-4.mb-5
      SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
        .row.justify-content-center.align-items-center
          .col-lg-7
            h4 Grabación focal directa con presencia del operador
            p.mb-2 Registra de forma directa las vocalizaciones de un individuo o especie, documentando hora, duración, distancia y condiciones de grabación. 
            ul.checklist.ms-3
              li #[strong Posicionamiento:] mantenga una postura firme y oriente el micrófono hacia el organismo. 
              li #[strong Ajuste de ganancia:] evite la saturación (clipping) y conserve el nivel durante toda la grabación. 
              li #[strong Registro de metadatos:] al finalizar la secuencia, dicte los datos fijos y variables mediante una marca de voz. 
          .col-lg-4
            figure
              img(src='@/assets/curso/tema4/8.png')   
        .row.justify-content-center.align-items-center
          .col-lg-7
            h4 Grabación pasiva autónoma con AudioMoth Caso de la Reserva Natural Los Yátaros 
            p.mb-2 Utiliza grabadoras automáticas para registrar sonidos mediante ciclos programados, sin intervención permanente del operador. 
            ul.checklist.ms-3
              li #[strong Programación:] sincronice el reloj con #[em AudioMothTime] (UTC-5) y configure los ciclos en #[em AudioMothConfig]. 
              li #[strong Espectro audible:] 32 kHz, ganancia alta, registros de 1 minuto cada 30 minutos durante las 24 horas. Instalación a 1,5 m del suelo. 
              li #[strong Ultrasonido:] 384 kHz, ganancia alta, registros de 1 minuto cada 30 minutos entre las 16:30 y las 06:00. Instalación a 2,5 m del suelo. 
          .col-lg-4
            figure
              img(src='@/assets/curso/tema4/9.png')   

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p Consulte las dos modalidades de grabación acústica y compare sus procedimientos. Identifique las diferencias entre la grabación focal y el monitoreo acústico autónomo, tomando como referencia el ejemplo de programación utilizado en Los Yátaros. 
          p.mb-0 En ambos casos, registre y documente la ubicación geográfica del punto de grabación, incluyendo coordenadas, altitud y características del entorno, para garantizar la trazabilidad y contextualización de los registros acústicos. 



















</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
