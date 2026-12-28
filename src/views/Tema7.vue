<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 7
      h1 Gestión de información bioacústica y ecoacústica

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema7/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La utilidad científica de una grabación depende de la organización y conservación del archivo sonoro y de la información que describe su origen y sus condiciones de captura. Este capítulo presenta los tipos de datos y metadatos acústicos, el uso del estándar Darwin Core y las herramientas informáticas que facilitan su análisis, trazabilidad e incorporación a colecciones especializadas. 

    separador

    #t_7_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 7.1 Tipos de datos acústicos y metadatos

    p.mb-4 Para que una grabación pueda interpretarse y utilizarse con fines científicos, debe acompañarse de metadatos estandarizados. En el trabajo de campo, estos se organizan en dos grupos: 

    .row.justify-content-center
      .col-xl-6.col-sm-10.col-12.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema7/2.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Metadatos fijos 
            p.mb-0 Datos que se mantienen durante una jornada o mientras no cambien las condiciones del registro. Incluyen el nombre del sonidista, la localidad general (país, departamento y municipio), el modelo de grabadora, el tipo de micrófono y la configuración técnica (tasa de muestreo, profundidad de bits y formato). Se recomienda registrarlos en un archivo de voz al inicio de la jornada y actualizarlo si se producen cambios. 

      .col-xl-6.col-sm-10.col-12.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema7/3.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Metadatos variables
            p.mb-0 Datos propios de cada evento de grabación, como la identificación taxonómica preliminar, el número de individuos, el sexo, el comportamiento, el sustrato, la altura de percha, la distancia al micrófono, las coordenadas UTM, la fecha y la hora. También incluyen las condiciones ambientales, como la temperatura y la humedad, y la temperatura corporal del organismo cuando corresponda. 

    p.mb-4 Una vez identificados los metadatos fijos y variables, es necesario documentarlos de manera clara y vincularlos con la grabación correspondiente. La siguiente tabla, presenta métodos de registro y pautas de vinculación que facilitan la captura de esta información en campo y su revisión posterior. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 7.
      span Métodos de documentación de metadatos
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Método
            th(colspan="3") Texto editable 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Marca de voz en el audio]
            td(colspan="3") Al finalizar la secuencia biológica, dicte los metadatos del evento sin superponer la voz a la señal de interés. 
          tr(style="background-color: #FFFFFF")
            td #[strong Ficha impresa de campo]
            td(colspan="3") Diligencie la ficha durante la salida para evitar omisiones y facilitar la revisión posterior. 
          tr(style="background-color: #FFFFFF")
            td #[strong Vinculación]
            td(colspan="3") Utilice un identificador que relacione la grabación, la ficha y los demás archivos del mismo evento. 

    .row.justify-content-center
      .col-lg-10
        .bg-grad-sec-cont.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block
              figure
                img.imgw-36(src='@/assets/curso/tema7/4.png', alt='')
            .col-lg-11
              p.mb-0 El registro oportuno de los metadatos y su vinculación mediante identificadores permiten conservar el contexto de cada grabación y mantener la trazabilidad de la información. Esta organización facilita la revisión de los registros y su posterior estructuración conforme a estándares de datos de biodiversidad, como Darwin Core.

    separador

    #t_7_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 7.2 Estándar Darwin Core (DwC) y formato de migración IAvH-CSA

    p.mb-4 Para depositar especímenes de audio en la Colección de Sonidos Ambientales del Instituto Humboldt, se diligencia el formato de migración en Excel (.XLS), que organiza la información según el estándar Darwin Core. El formato descrito distingue tres grupos de campos mediante colores: 

    TabsA.bg-primario-p20.mb-4.z-2
      .tarjeta.bg-primario-p10.p-4(titulo="Campos obligatorios (verde)")
        div.p-4
          p.mb-0 Información requerida para documentar el registro, como nombre del archivo, sujeto o especie, fecha, hora, país, departamento, municipio, localidad, latitud, longitud, nombre y apellido del colector o sonidista, metodología y descripción del lugar.  
      .tarjeta.bg-primario-p10.p-4(titulo="Campos sugeridos (amarillo)")
        div.p-4
          p.mb-0 Información que amplía las posibilidades de análisis, como tipo de sonido, comportamiento, modo de identificación, determinador, hábitat, clima, estrato, temperatura, tipo de preparación del espécimen de referencia (#[em voucher]) y cantidad. 
      .tarjeta.bg-primario-p10.p-4(titulo="Campos opcionales (naranja)")
        div.p-4
          p.mb-0 Calidad de la grabación, estructura social, sexo, estadio, información taxonómica detallada (filo, clase, orden, familia, género y epíteto específico), elevación y marca del micrófono. 
    
    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema7/5.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La aplicación del estándar Darwin Core y el diligenciamiento del formato de migración de la colección permiten organizar los metadatos de manera consistente y facilitar su intercambio y consulta. Antes de entregar la información, es necesario verificar que los campos requeridos estén completos y que los identificadores correspondan con los archivos sonoros y sus anotaciones. Esta revisión fortalece la trazabilidad de los registros y facilita su incorporación a la colección. 

    p Una grabación adquiere valor científico cuando conserva la información que permite comprender su origen y sus condiciones de captura.  
    p.mb-5 Consulte el pódcast «Una grabación con historia», que invita a reconocer la relación entre los archivos sonoros, las anotaciones y los metadatos. Al finalizar, identifique un dato que deba verificar en un registro y señale dónde podría comprobarlo sin recurrir a suposiciones. 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-8
        .bg-audio.rounded-4.p-4.py-xl-0
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8
              TarjetaAudio.mb-3(
                texto="Una grabación con historia"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.imgw-250.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")

    separador

    #t_7_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 7.3 Tipos y técnicas de #[em software]

    p.mb-4 El flujo de trabajo integra herramientas especializadas para las diferentes etapas de gestión de los registros: 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 8.
      span Tecnologías para el monitoreo acústico de la biodiversidad
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Tecnología 
            th Sensor o equipo 
            th Ventajas 
            th Limitaciones y condiciones 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Grabadoras pasivas]
            td Micrófono de banda apropiada y unidad autónoma, como AudioMoth o Song Meter. 
            td Permiten registros programados durante periodos prolongados y el estudio de la actividad acústica. 
            td Generan muchos datos; requieren almacenamiento, energía y revisión de ruido y detectabilidad. 
          tr(style="background-color: #FFFFFF")
            td #[strong Registro con estímulos acústicos]
            td Grabadora y micrófono, junto con un sistema independiente de reproducción de estímulos cuando proceda. 
            td Puede apoyar estudios específicos de respuesta o detección, según el diseño. 
            td La reproducción de sonidos puede alterar la conducta. Requiere justificación metodológica y revisión de las autorizaciones aplicables. Una grabadora autónoma programada no equivale por sí misma a un sistema de estimulación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Sensores con transmisión remota]
            td Micrófono y sistema de comunicación mediante red celular o enlace satelital, según la instalación. 
            td Facilitan acceso remoto a datos y alertas cuando existe infraestructura suficiente. 
            td Dependen de cobertura, energía, costos de comunicación y protección del equipo. 
          tr(style="background-color: #FFFFFF")
            td #[strong Aplicaciones móviles]
            td Micrófono del dispositivo o uno externo; aplicaciones de registro o identificación, según sus funciones. 
            td Facilitan registros exploratorios y participación ciudadana. 
            td La calidad depende del dispositivo y la aplicación. Las identificaciones automáticas requieren revisión; no todas las aplicaciones ofrecen reconocimiento de cantos en tiempo real. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 La recolección y gestión de los registros deben considerar los requisitos ambientales aplicables y las medidas de seguridad y salud en el trabajo. 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema7/6.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La selección y el uso de #[em software] deben responder a los objetivos del estudio, las características de las señales y los requisitos de la colección de destino. Conservar los archivos originales, documentar los ajustes realizados y revisar los resultados del procesamiento y de la identificación automática contribuye a mantener la integridad y la trazabilidad de la información acústica, y facilita su análisis y uso posterior. 

</template>

<script>
export default {
  name: 'Tema7',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
