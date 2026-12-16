<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 8
      h1 Normativa ambiental y de seguridad y salud en el trabajo

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema8/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las actividades de registro acústico requieren reconocer los requisitos ambientales aplicables y las condiciones de seguridad del trabajo de campo. Este capítulo orienta la identificación de las autorizaciones y obligaciones según el alcance de la actividad, así como de los peligros y las medidas preventivas necesarias para proteger al personal y reducir los impactos sobre la biodiversidad.

    separador
    #t_8_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 8.1 Normativa ambiental

    p.mb-4 El Decreto 1376 de 2013, expedido por el Ministerio de Ambiente y Desarrollo Sostenible (MADS), reglamentó en Colombia el permiso de recolección de especímenes de especies silvestres de la diversidad biológica con fines de investigación científica no comercial. 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Definición de espécimen silvestre")
            div
              p Organismo silvestre vivo o muerto, o cualquiera de sus productos, partes o derivados. 
              p.mb-0 #[strong Tipos de permisos]
              ul.lista-ul
                li 
                  i.lista-ul__vineta
                  | #[strong Permiso marco de recolección:] se otorga a instituciones de investigación científica o universidades para amparar múltiples proyectos y actividades docentes.
                li 
                  i.lista-ul__vineta
                  | #[strong Permiso individual de recolección:] se otorga a personas naturales o jurídicas para desarrollar proyectos de investigación específicos. 
          div(titulo="Autoridades competentes")
            div
              p Autoridad Nacional de Licencias Ambientales (ANLA), corporaciones autónomas regionales (CAR) y Parques Nacionales Naturales de Colombia (PNN), según el tipo de permiso y el ámbito territorial de la actividad.
              p.mb-0 #[strong Obligaciones del investigador]
              ul.lista-ul
                li 
                  i.lista-ul__vineta
                  | Reportar y suministrar al SiB Colombia la información asociada a los especímenes recolectados.
                li 
                  i.lista-ul__vineta
                  | Depositar los especímenes o cortes de audio en colecciones biológicas inscritas en el Registro Nacional de Colecciones Biológicas (RNC), como la Colección de Sonidos Ambientales (IAvH-CSA), según los requisitos aplicables.
                li 
                  i.lista-ul__vineta
                  | Respetar el carácter no comercial de las actividades amparadas por el permiso.
                li 
                  i.lista-ul__vineta
                  | Gestionar los permisos y las autorizaciones que correspondan cuando se trabaje con especies amenazadas o sujetas a veda.
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema8/2.png", alt="")

    img(data-aos="fade-up", src="@/assets/curso/tema8/3.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El cumplimiento de los requisitos ambientales parte de reconocer el alcance de las actividades previstas y verificar las autorizaciones y obligaciones aplicables a cada proyecto. Diferenciar el registro acústico de los procedimientos que implican captura o manipulación de organismos permite planificar el trabajo de campo de manera responsable, atender las condiciones de acceso al área de estudio y contribuir a la protección de la biodiversidad. 
    
    separador
    #t_8_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 8.2 Normativa de seguridad y salud en el trabajo

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema8/4.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p El trabajo de campo para obtener registros bioacústicos expone al personal a peligros que deben identificarse y evaluarse mediante la matriz de riesgos de seguridad y salud en el trabajo (SST).
        p.mb-0 Consulte los peligros y las medidas preventivas. Su aplicación depende de la evaluación de riesgos y del protocolo institucional de la salida. 

    TabsA.bg-primario-p20.mb-4.z-2
      .tarjeta.bg-primario-p10.p-4(titulo="Riesgos biológicos")
        div.p-4
          p.mb-0 Peligro: exposición a agentes zoonóticos, picaduras de insectos vectores, mordeduras de serpientes y contacto con fauna. Medidas: utilice botas, ropa de cobertura y los elementos de protección definidos para cada tarea. La manipulación de fauna debe estar autorizada y a cargo de personal capacitado. La valoración de salud ocupacional determina las necesidades de vacunación, incluidas rabia, fiebre amarilla o tétanos, según la exposición. Aplique los procedimientos de limpieza y desinfección. 
      .tarjeta.bg-primario-p10.p-4(titulo="Riesgos físicos y ambientales")
        div.p-4
          p.mb-0 Peligro: pendientes, lluvia, exposición solar, caídas y desplazamientos nocturnos. Medidas: planifique la ruta y los horarios, disponga de iluminación apropiada, mantenga comunicación por radio o satélite cuando corresponda y revise las alertas meteorológicas. Aplique los protocolos institucionales de desplazamiento en parejas y respuesta ante emergencias. 
      .tarjeta.bg-primario-p10.p-4(titulo="Riesgos ergonómicos")
        div.p-4
          p.mb-0 Peligro: fatiga y posturas prolongadas al sostener micrófonos o parábolas. Medidas: ajuste la carga y utilice arneses, monopiés o soportes compatibles. Organice pausas y cambios de postura según la tarea. Los soportes de suspensión antivibración contribuyen además a reducir el ruido de manipulación.  

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema8/5.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La prevención de la contaminación cruzada requiere medidas de bioseguridad acordes con cada procedimiento y con los materiales utilizados en campo. La tabla a continuación, presenta las principales acciones preventivas para la manipulación autorizada de muestras o especímenes de referencia y el manejo de instrumentos, elementos de captura y equipos de registro acústico, junto con el propósito de su aplicación. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 9.
      span Prevención de la contaminación cruzada y bioseguridad
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Procedimiento 
            th Medida preventiva 
            th Propósito 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Manipulación autorizada de muestras o especímenes de referencia]
            td Utilizar guantes y material adecuados y cambiarlos entre individuos según el protocolo. 
            td Reducir la transferencia de material biológico y agentes patógenos. 
          tr(style="background-color: #FFFFFF")
            td #[strong Herramientas de corte o medición]
            td Aplicar el procedimiento de limpieza, desinfección o esterilización validado para cada instrumento y objetivo. El alcohol al 70 % no sustituye por sí solo un proceso de esterilización. 
            td Evitar contaminación cruzada y conservar la calidad de las muestras. 
          tr(style="background-color: #FFFFFF")
            td #[strong Bolsas de captura y trampas]
            td Limpiar, desinfectar y secar de acuerdo con el material y el protocolo, con recambio entre usos cuando corresponda. 
            td Reducir la transferencia de ectoparásitos y agentes infecciosos. 
          tr(style="background-color: #FFFFFF")
            td #[strong Equipos de registro acústico]
            td Aplicar limpieza compatible con micrófonos, cables y grabadoras; evitar líquidos o productos que los deterioren. 
            td Mantener la funcionalidad y reducir la transferencia de suciedad entre sitios. 

    p La aplicación de los requisitos ambientales y de las medidas de bioseguridad contribuye a un monitoreo responsable de la biodiversidad y fortalece el desempeño del aprendiz del SENA en el trabajo de campo. 

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema8/6.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión de la seguridad y salud en el trabajo requiere integrar la identificación de peligros, la evaluación de riesgos y la aplicación de medidas preventivas en todas las etapas del trabajo de campo. Seguir los protocolos institucionales, utilizar los elementos de protección definidos para cada tarea y reportar oportunamente incidentes y condiciones inseguras contribuye a proteger al personal y a desarrollar las actividades de monitoreo acústico de manera segura y organizada. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema8/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p La aplicación de los requisitos ambientales y de las medidas de bioseguridad contribuye a un monitoreo responsable de la biodiversidad y fortalece el desempeño del aprendiz del SENA en el trabajo de campo. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-60(src='@/assets/curso/tema8/8.png', alt='')
            .col-lg-11
              p.mb-0 El alistamiento de recursos y la recolección de especímenes de audio integran la planeación del muestreo, la selección y configuración de equipos, la captura de señales, la georreferenciación y la gestión de archivos y metadatos. La aplicación de estos procedimientos, junto con los requisitos ambientales y las medidas de seguridad y salud en el trabajo, permite al aprendiz obtener registros de calidad, documentados y trazables. Estas capacidades contribuyen a la preservación de la información acústica en colecciones biológicas y a su uso en la investigación, el monitoreo y la conservación de la biodiversidad. 

</template>

<script>
export default {
  name: 'Tema8',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
