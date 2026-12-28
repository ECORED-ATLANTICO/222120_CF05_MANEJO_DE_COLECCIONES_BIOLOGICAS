<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Grupos biológicos de interés bioacústico

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los grupos biológicos producen señales sonoras que varían según sus características, su comportamiento y el hábitat. Reconocer estas diferencias permite orientar la selección de equipos y técnicas para registrar e interpretar los sonidos de la fauna. 

    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Características de emisión sonora

    p.mb-5 La fauna colombiana presenta diversas estructuras anatómicas especializadas en la producción de sonidos: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-xl-9
        TabsA.bg-primario-p20.mb-4.z-2.tabs-wide
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Insectos (Orthoptera, Diptera y Hemiptera)")
            div.p-4
              p.mb-0 En los ortópteros, el sonido se produce principalmente por estridulación, mediante el frotamiento de estructuras especializadas, como el fémur posterior contra las tegminas o los bordes de las alas entre sí. Estas emisiones cumplen funciones de comunicación, cortejo y territorialidad. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Peces")
            div.p-4
              p.mb-0 Los teleósteos soníferos, como #[em Prochilodus magdalenae] y especies de la familia Sciaenidae, producen sonidos mediante músculos asociados a la vejiga natatoria o por estridulación faríngea. Se registran con hidrófonos piezoeléctricos. Los Gymnotiformes generan descargas eléctricas de baja intensidad para electrolocalización y comunicación, registradas mediante sondas bioeléctricas. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Anuros")
            div.p-4
              p.mb-0 Producen sonidos mediante el paso del aire desde los pulmones a través de la laringe. Estas emisiones se amplifican mediante el saco vocal, que puede ser subgular o par. Sus vocalizaciones cumplen funciones de reproducción, comunicación y defensa territorial. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Aves")
            div.p-4
              p.mb-0 Producen sonidos mediante la siringe, ubicada en la bifurcación de la tráquea. En los oscines, su musculatura permite producir cantos aprendidos, mientras que en los suboscines los cantos son principalmente innatos y la estructura suele ser más sencilla. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Mamíferos no voladores")
            div.p-4
              p.mb-0 Producen vocalizaciones mediante el aparato laríngeo y el flujo de aire pulmonar. En los primates, estas estructuras permiten generar repertorios acústicos complejos relacionados con la cohesión social, la comunicación y la defensa territorial. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Quirópteros (Chiroptera)")
            div.p-4
              p.mb-0 Producen vocalizaciones laríngeas especializadas, generalmente en pulsos de alta frecuencia, emitidos por la boca o las fosas nasales. En algunas especies, la hoja nasal interviene en la orientación y dirección de estas señales utilizadas para la ecolocalización. 
      .col-sm-6.col-lg-3.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/2.png", alt="")

          
    .row.justify-content-center.mb-5
      .col-lg-10
        .bg-grad-sec-cont.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-3.d-none.d-lg-block
              figure
                img.imgw-245(src='@/assets/curso/tema3/3.png', alt='')
            .col-lg-8
              .py-4
                h5.mb-2 Ejemplo de aplicación
                p.mb-0 En especies de la familia Dendrobatidae (por ejemplo,  #[em Nymphargus pijao] o especies del género #[em Dendrobates]), la caracterización de la tasa de emisión de cantos de anuncio, sumada a la frecuencia pico y a la duración de los pulsos, se utiliza como un carácter taxonómico diagnóstico fundamental para diferenciar especies crípticas que no presentan variaciones morfológicas o decoloración evidentes en campo. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 2.
      span Aplicación de parámetros acústicos en la diferenciación de anuros
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Aspecto
            th(colspan="3") Parámetros
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Aplicación]
            td(colspan="3") Los parámetros del canto de anuncio pueden aportar evidencia para diferenciar especies de anuros cuando se interpretan junto con otros caracteres y el contexto biológico. 
          tr(style="background-color: #FFFFFF")
            td #[strong Parámetros considerados]
            td(colspan="3") Tasa de emisión de cantos, frecuencia pico y duración de los pulsos. 
          tr(style="background-color: #FFFFFF")
            td #[strong Precisión taxonómica]
            td(colspan="3") #[em Nymphargus pijao] pertenece a Centrolenidae. El género #[em Dendrobates] pertenece a Dendrobatidae; ambos ejemplos no deben presentarse como integrantes de una misma familia. 
          tr(style="background-color: #FFFFFF")
            td #[strong Interpretación]
            td(colspan="3") La utilidad diagnóstica de cada parámetro debe establecerse para las especies comparadas. Considere la temperatura y la variación individual o geográfica. 

    p.mb-0 Los mecanismos de emisión y las características del hábitat influyen en la forma en que se transmiten y registran las señales. 

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Tipos de hábitat
    
    p.mb-5.z-2 La propagación del sonido depende de las condiciones del medio, como la densidad del aire, la humedad, la temperatura y la vegetación, así como de las propiedades del agua en los ambientes acuáticos.

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/4.png", alt="")
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Dosel y vegetación densa (aves y primates)")
            div
              p.mb-0 Las hojas y las ramas dispersan las señales y generan reverberación. Para registrar vocalizaciones distantes, se utilizan micrófonos omnidireccionales acoplados a parábolas, que concentran las ondas sonoras en el micrófono. 
          div(titulo="Cuerpos de agua (peces y mamíferos acuáticos)")
            div
              p.mb-0 El sonido se propaga en el agua a una velocidad aproximadamente cuatro veces mayor que en el aire. Para registrarlo se utilizan hidrófonos conectados al equipo de grabación. En el caso de peces capturados vivos, pueden emplearse recipientes de aclimatación de materiales aislantes, como poliestireno o plástico, de acuerdo con el protocolo de registro. 
          div(titulo="Estrato arbustivo y suelo (insectos y anuros)")
            div
              p.mb-0 Estos microhábitats del sotobosque presentan condiciones que influyen en la emisión y propagación del sonido. En organismos ectotermos, la temperatura afecta la tasa de pulsos; por ello, el protocolo contempla registrar la temperatura corporal con un termómetro láser y la humedad relativa con un higrómetro durante la grabación. 

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Las condiciones del hábitat y el aislamiento geográfico también se relacionan con la variabilidad de las señales dentro de una especie. 

    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Variabilidad de señales por especie

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p Las señales sonoras pueden variar dentro de una especie o entre taxones emparentados por factores como el aislamiento geográfico, la elevación, la selección sexual y la adaptación al ruido ambiental. En anfibios e insectos, la temperatura modifica los parámetros temporales de la señal y puede incrementar la tasa de pulsos. En aves urbanas, el ruido antropogénico puede favorecer cantos de frecuencias más altas, menos expuestos al enmascaramiento acústico. 
        p.mb-4.mb-lg-0 Las revisiones sobre la investigación bioacústica en Colombia describen un marcado sesgo geográfico y taxonómico (Martínez-Medina et al., 2021; Tovar-García & Acevedo-Charry, 2021): 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/5.png", alt="")
    

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 3.
      span Distribución geográfica y taxonómica de los estudios citados
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Dimensión
            th Categoría
            th Porcentaje indicado
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Geográfica]
            td Región Andina
            td 63,0 % 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td Aves
            td 36,6 % 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td Anfibios
            td 35,0 % 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td Mamíferos
            td 17,0 % 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td Insectos
            td 10,0 % 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td Reptiles y peces
            td &lt; 2,0 % 

    img(data-aos="fade-up", src="@/assets/curso/tema3/6.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 Según las revisiones citadas, el 63,0 % de las investigaciones se concentra en la región Andina, donde se ubican los principales centros universitarios e institutos de investigación. En contraste, se identifican vacíos de información en la Amazonia, la Orinoquia, el Pacífico y el Caribe. Las aves reúnen el 36,6 % de los estudios y los anfibios, el 35,0 %, seguidos por los mamíferos (17,0 %) y los insectos (10,0 %). Los reptiles y los peces continentales y marinos cuentan con una representación inferior al 2,0 %, mientras que no se reportan investigaciones sobre macroinvertebrados dulceacuícolas en el conjunto revisado. 

    p.mb-0 La diversidad de señales y condiciones ambientales orienta la selección de los equipos necesarios para su captura. 

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
