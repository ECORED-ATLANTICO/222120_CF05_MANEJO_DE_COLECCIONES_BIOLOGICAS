<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Bioacústica y ecoacústica

    img(data-aos="fade-up", src="@/assets/curso/tema2/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 La bioacústica y la ecoacústica permiten estudiar los sonidos de los organismos y sus relaciones con el ambiente. Este capítulo presenta los tipos de señales y los criterios para identificarlas y analizarlas, como base para interpretar los registros acústicos de la biodiversidad. 

    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Tipos de señales

    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 La bioacústica estudia la producción, recepción y función de los sonidos de los organismos. La ecoacústica examina los paisajes sonoros y sus relaciones con los procesos ecológicos a escala de comunidad y ecosistema. Ambas disciplinas aportan herramientas para analizar las señales sonoras de la naturaleza. 

    p.mb-5 El paisaje sonoro comprende tres componentes principales: 

    .tarjeta--container.row.mb-5
      .col-md.tarjeta.bg-contenido-a5.p-4.py-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema2/3.png')          
        p.mb-0.text-center #[strong Biofonía:] sonidos producidos por los organismos de un hábitat, como cantos de aves, coros de anuros, estridulaciones de insectos y vocalizaciones de mamíferos. Estos sonidos permiten identificar especies, reconocer patrones de comportamiento, reproducción, comunicación e interacciones ecológicas. 
      .col-md.tarjeta.bg-terciario-t5.p-4.py-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema2/4.png')          
        p.mb-0.text-center #[strong Geofonía:] sonidos de origen natural no biológico, como la lluvia, las corrientes de agua, el viento y los truenos. Estos aportan información sobre las condiciones ambientales, los fenómenos climáticos y las características físicas del ecosistema. 
      
      .col-md.tarjeta.bg-primario-p5.p-4.py-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema2/5.png')          
        p.mb-0.text-center #[strong Antropofonía:] sonidos derivados de actividades humanas, como el tráfico vehicular, la maquinaria, la aviación y los motores de embarcaciones. Su análisis permite reconocer fuentes de contaminación acústica, evaluar la presión humana sobre los ecosistemas y determinar posibles alteraciones en los paisajes sonoros naturales. 

    p.mb-5 Según su función comportamental, las señales biológicas incluyen: 

    .bg-slider.p-4.rounded-4.mb-5
      SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Cantos de anuncio 
            p.mb-4.mb-lg-0 señales emitidas principalmente por machos para delimitar territorios o atraer parejas, frecuentes en anuros y aves. Suelen presentar patrones repetitivos que facilitan la identificación de individuos y especies. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema2/8.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Llamadas territoriales y de alarma 
            p.mb-4.mb-lg-0 señales que advierten de la presencia de rivales o depredadores. Cumplen funciones de defensa del territorio, advertencia y protección del grupo. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema2/9.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Señales de socorro y cortejo 
            p.mb-4.mb-lg-0 emisiones asociadas a situaciones de vulnerabilidad o interacciones reproductivas. Permiten expresar estados de alerta, atraer posibles parejas y facilitar el reconocimiento entre individuos. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema2/10.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Pulsos de ecolocalización 
            p.mb-4.mb-lg-0 señales utilizadas por quirópteros y mamíferos marinos para orientarse, reconocer el entorno y localizar presas. El análisis de sus ecos permite identificar distancias, obstáculos y movimientos. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema2/11.png')          

    p Según su frecuencia, las señales pueden ubicarse en el rango audible para el ser humano o en el ultrasónico. Muchas aves, peces, anuros y mamíferos emiten sonidos audibles. Los murciélagos, algunos insectos del orden Orthoptera y, excepcionalmente, algunas ranas producen señales ultrasónicas, superiores a 20 kHz, que pueden alcanzar 192 kHz o más. 

    p.mb-0 La clasificación de las señales orienta la selección de herramientas para identificarlas y medir sus características. 

    .fullwidth-bg.fullwidth-bg--1
    separador

    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Técnicas y parámetros de identificación

    .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El estudio bioacústico ha pasado de las descripciones onomatopéyicas de las guías de campo al análisis cuantitativo de las señales. Programas como Raven Pro permiten examinar sus características temporales y espectrales mediante oscilogramas, espectrogramas y espectros de potencia. 
        p.mb-0 Los principales parámetros utilizados para la caracterización taxonómica y ecológica incluyen: 

    .row.justify-content-center.z-2.mb-4.mb-lg-5
      .col-xl-10
        TabsA.bg-primario-p20.mb-4.z-2
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Frecuencia mínima (f<sub>mínima</sub>)")
            div.p-4
              p.mb-0 límite inferior de frecuencia en el que se detecta energía de la señal de interés. Permite identificar el inicio del rango frecuencial ocupado por la emisión acústica. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Frecuencia máxima (f<sub>máxima</sub>)")
            div.p-4
              p.mb-0 límite superior de frecuencia de la señal de interés. Ayuda a determinar la extensión del rango frecuencial y sus componentes más agudos. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Frecuencia pico (f<sub>pico</sub>)")
            div.p-4
              p.mb-0 frecuencia en la que se concentra la mayor energía de la señal. En el espectro de potencia promedio de Raven Pro, el máximo puede representarse de forma normalizada con referencia a 0 dB. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Frecuencias del 5 % (f<sub>5 %</sub>) y del 95 % (f<sub>95 %</sub>)")
            div.p-4
              p.mb-0 cuantiles que delimitan el intervalo en el que se concentra el 90 % de la energía de la señal analizada. Permiten describir su distribución energética y amplitud frecuencial. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Duración del pulso e intervalo interpulso")
            div.p-4 
              p.mb-0 tiempo entre el inicio (\(t_0\)) y el final (\(t_f\)) de un pulso, y tiempo transcurrido entre pulsos consecutivos, respectivamente. Estas medidas permiten caracterizar el ritmo, la repetición y la estructura temporal de las emisiones acústicas. 

    p.z-2 Para analizar grandes volúmenes de datos del monitoreo acústico pasivo (MAP), se utilizan plataformas como ARBIMON. Estas herramientas facilitan la identificación de patrones de actividad diurna y nocturna y la caracterización de los paisajes sonoros. 
    p.mb-5.z-2 El análisis de una grabación en Raven Pro sigue esta secuencia: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        LineaTiempoE.color-primario
          div(titulo="Paso 1")
            h5.mb-0 Examinar el oscilograma 
            p.mb-0 Observe la amplitud de la onda a lo largo del tiempo. Localice el evento sonoro y revise su duración y posibles señales de saturación. 
          div(titulo="Paso 2")
            h5.mb-0 Delimitar el evento en el espectrograma 
            p.mb-0 Identifique la señal y cree una selección que abarque su intervalo de tiempo y frecuencia. Revise que la selección corresponda al evento de interés y registre los criterios utilizados. 
          div(titulo="Paso 3")
            h5.mb-0 Revisar el espectro de potencia 
            p.mb-0 Examine cómo se distribuye la energía entre las frecuencias y determine la frecuencia pico. Interprete los valores de decibelios según la escala y la referencia empleadas por el programa. 
          div(titulo="Paso 4")
            h5.mb-0 Guardar las anotaciones 
            p.mb-0 Exporte la tabla de selección como texto delimitado por tabulaciones (.TXT). Conserve su vínculo con el archivo de audio y documente las mediciones y anotaciones incluidas. Verifique que los archivos puedan abrirse y consultarse. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/7.png", alt="")
    
    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Las características acústicas de cada grupo taxonómico se relacionan con su morfología y sus mecanismos de emisión sonora. 

          
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
