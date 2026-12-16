<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Sistema de información geográfica y georreferenciación 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema5/1.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La información sobre la procedencia espacial permite interpretar un registro acústico y relacionarlo con su entorno. En las colecciones científicas y el Sistema de Información en Biodiversidad de Colombia (SiB Colombia), la georreferenciación vincula el archivo sonoro con el lugar de registro. 

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        .bg-primario-p5.p-4.rounded-4
          p Un sistema de información geográfica (SIG) integra dos tipos principales de información:
          ul.checklist.ms-3
            li #[strong Información espacial:] ubicación de puntos, líneas y polígonos mediante coordenadas asociadas a un sistema de referencia, como WGS 84, o a una proyección cartográfica. 
            li #[strong Información alfanumérica:] datos taxonómicos, fecha, hora, nombre del sonidista, grupo biológico y código único del espécimen. 
      .col-lg-4
        p.mb-0 En campo, las coordenadas de los sitios de muestreo y de las grabadoras autónomas se registran mediante dispositivos GPS o aplicaciones SIG móviles, como #[em Avenza Maps], #[em QField] y #[em Mergin Maps]. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 5.
      span Sistema de referencia para cálculos de posición
    .tabla-a.color-acento-botones.tabla-a--text-left
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Aspecto
            th(colspan="3") Referencia para hacer el cálculo 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Cálculo plano]
            td(colspan="3") Para sumar desplazamientos en metros a las coordenadas del observador, utilice un sistema proyectado apropiado para la zona, como UTM. 
          tr(style="background-color: #FFFFFF")
            td #[strong Coherencia de unidades]
            td(colspan="3") Las coordenadas de latitud y longitud están expresadas en ángulos. No deben combinarse directamente con distancias en metros en las ecuaciones planas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Distinción importante]
            td(colspan="3") La selección del sistema depende del método de cálculo. Un programa SIG también puede realizar cálculos geodésicos sobre coordenadas geográficas; UTM no es una exigencia universal para cualquier operación. 

    separador

    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.1 Cálculo de la posición de fauna a distancia

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Cuando se observa o escucha un organismo a cierta distancia, acercarse puede alterar su comportamiento o resultar imposible por las condiciones del terreno. En estos casos, se registra la posición del observador y se estima la ubicación del organismo (Xobjetivo, Yobjetivo) mediante trigonometría. El cálculo puede realizarse con la calculadora de campos de QGIS. 

    separador
    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.2 Fundamento trigonométrico del azimut

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/3.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p En la convención matemática, el ángulo θ = 0° se sitúa en el eje horizontal positivo (X, este) y aumenta en sentido antihorario. Así, las componentes de un desplazamiento de longitud d se expresan como X = d x cos(θ) y Y = d x sen(θ). En navegación, el azimut se mide desde el norte (eje Y positivo) en sentido horario. Por esta diferencia, el desplazamiento hacia el este se calcula con d x sen(θ), mientras que el desplazamiento hacia el norte se calcula con d x cos(θ). 

    p.mb-4 Datos que se deben registrar en campo: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/4.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        LineaTiempoE.color-primario
          div(titulo="Paso 1")
            h5.mb-0 Registrar la posición del observador
            p.mb-0 Obtenga las coordenadas Xobservador y Yobservador. Para el cálculo plano, utilice un sistema de coordenadas proyectadas apropiado para el área, como UTM, y verifique que las unidades sean metros. 
          div(titulo="Paso 2")
            h5.mb-0 Medir azimut y distancia 
            p.mb-0 Registre el azimut θ desde el norte, en sentido horario, entre 0° y 360°. Mida o estime la distancia horizontal d en metros. Documente el método de medición y la referencia de norte utilizada; una lectura de brújula debe ser coherente con la referencia del cálculo. 
          div(titulo="Paso 3")
            h5.mb-0 Calcular las coordenadas 
            p.mb-0 Calcule Xobjetivo = Xobservador + d x sen(θ) y Yobjetivo = Yobservador + d x cos(θ). Si la herramienta utiliza radianes, convierta el ángulo antes del cálculo. En la calculadora de campos de QGIS pueden utilizarse sin(radians(θ)) y cos(radians(θ)). 
          div(titulo="Paso 4")
            h5.mb-0 Verificar y documentar 
            p.mb-0 Revise que el desplazamiento corresponda con la dirección observada. Con un azimut de 90° y una distancia de 20 metros, X aumenta 20 metros y Y se mantiene. Conserve las mediciones originales y documente la incertidumbre; el resultado es una estimación de la posición. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 6.
      span Expresiones de desplazamiento por azimut en QGIS
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Coordenada 
            th(colspan="2") Expresión editable
            th(colspan="2") Condición
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Xobjetivo]
            td(colspan="2") x($geometry) + "Distancia" * sin(radians("Azimut")) 
            td(colspan="2") Coordenadas proyectadas y distancia en metros; azimut en grados. 
          tr(style="background-color: #FFFFFF")
            td #[strong Yobjetivo]
            td(colspan="2") y($geometry) + "Distancia" * cos(radians("Azimut")) 
            td(colspan="2") Azimut medido desde el norte en sentido horario, coherente con el norte del sistema utilizado. 
          tr(style="background-color: #FFFFFF")
            td #[strong Correspondencia de campos]
            td(colspan="2") Distancia: desplazamiento horizontal; Azimut: dirección de 0° a 360°. 
            td(colspan="2") Los nombres entre comillas deben coincidir con los campos de la capa. 

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p Las ecuaciones permiten desplazar el punto del observador según el azimut y la distancia registrados para estimar las coordenadas del organismo. 
          p.mb-0 La documentación de la ubicación de los registros también contribuye a planear y evaluar la distribución espacial del muestreo. 

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
