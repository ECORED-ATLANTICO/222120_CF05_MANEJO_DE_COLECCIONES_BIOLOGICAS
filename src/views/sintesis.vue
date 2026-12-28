<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/sintesis.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") El componente formativo Técnicas para el alistamiento de recursos y la recolección de especímenes de audio integra los fundamentos del registro acústico, la bioacústica y la ecoacústica con el reconocimiento de los grupos biológicos y sus señales sonoras. Estos conocimientos permiten definir los objetivos del estudio y seleccionar los equipos, las configuraciones y las técnicas de captura según las especies de interés y las condiciones del hábitat. 

    p.mb-4 La planeación del muestreo articula la selección de sitios, las unidades de registro y el esfuerzo de muestreo con las modalidades de grabación activa y pasiva. Su ejecución requiere verificar el funcionamiento de los equipos, controlar el ruido y reducir los sesgos de detección. La georreferenciación y el registro de metadatos permiten documentar la ubicación y las condiciones de cada evento, y conservar el contexto necesario para interpretar las grabaciones. 

    .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-4
      .row.justify-content-center.align-items-center
        .col-lg-1
          figure
            img(src='@/assets/curso/sinte-2.png', alt='')
        .col-lg-11
          p.mb-0 La gestión de la información comprende la conservación de los archivos originales, el procesamiento documentado del audio y la vinculación de las anotaciones y los metadatos. El uso de #[em software] especializado, del estándar Darwin Core y de los formatos de la colección facilita la revisión y preparación de los registros para su depósito. La aplicación de los requisitos ambientales y de las medidas de seguridad, salud en el trabajo y bioseguridad acompaña todo el proceso y contribuye a obtener información de calidad para el estudio y la conservación de la biodiversidad. 

    .row.justify-content-center
      .col-lg-12.mb-5
        figure
          img(src="@/assets/curso/sintesis.svg", alt="El componente formativo Técnicas para el alistamiento de recursos y la recolección de especímenes de audio integra el alistamiento y la recolección de especímenes de audio integran la planeación del muestreo, la selección de equipos, la captura, la georreferenciación y gestión de datos, con criterios de calidad, seguridad y cumplimiento de requisitos ambientales.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
