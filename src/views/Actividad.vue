<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Decisiones para el registro acústico científico',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> seleccionar equipos, parámetros de captura y procedimientos de muestreo, georreferenciación y gestión de información, mediante el análisis de conceptos y situaciones de campo, para obtener registros acústicos de calidad y trazables, según los requisitos ambientales y de seguridad aplicables.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            'Para registrar señales de hasta 20 kHz, ¿cuál configuración combina una tasa superior al doble de esa frecuencia y almacenamiento sin compresión?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '22 kHz, 24 bits y formato WAV PCM.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '48 kHz, 24 bits y formato WAV PCM.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '44,1 kHz, 16 bits y formato MP3.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '16 kHz, 24 bits y formato WAV PCM.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que 48 kHz supera el doble de 20 kHz y que WAV PCM conserva el audio sin compresión. Esta configuración no es una exigencia universal para todos los grupos.',
          mensaje_incorrecto:
            'Revise la relación entre la frecuencia objetivo y la tasa de muestreo. Para este caso, 48 kHz y WAV PCM cumplen ambas condiciones; también debe verificar la respuesta del micrófono.',
        },
        {
          id: 2,
          texto:
            'Un proyecto busca registrar sonidos audibles y ultrasonidos con equipos autónomos. ¿Qué debe comprobar antes del despliegue?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Que todos los modelos prioricen el canal audible si coinciden los horarios.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que la capacidad de la tarjeta defina el rango de frecuencias del micrófono.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Que los dos modos utilicen siempre una misma tasa de muestreo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que el modelo, el micrófono y la programación sean compatibles con ambos registros.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Identifica la necesidad de revisar las capacidades del modelo y probar su programación. El funcionamiento de un equipo no debe generalizarse a todos los registradores.',
          mensaje_incorrecto:
            'Revise la compatibilidad del equipo y el micrófono con las señales previstas. Consulte el manual del modelo y realice una prueba; no suponga que todos los equipos funcionan igual.',
        },
        {
          id: 3,
          texto:
            '¿Qué componente del paisaje sonoro reúne los sonidos del viento, la lluvia, los ríos y los truenos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Biofonía.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Antropofonía.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Geofonía.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Repertorio vocal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue la geofonía, formada por sonidos de origen natural no biológico, de los sonidos producidos por organismos o actividades humanas.',
          mensaje_incorrecto:
            'Revise los componentes del paisaje sonoro: la geofonía corresponde a fuentes naturales no biológicas; la biofonía, a organismos; y la antropofonía, a actividades humanas.',
        },
        {
          id: 4,
          texto:
            '¿Cómo debe incorporar una marca de voz para documentar un evento de grabación sin interferir con la señal de interés?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Dictar los metadatos al terminar la secuencia biológica, sin superponer la voz.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Dictar los metadatos mientras el organismo emite la señal focal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir la señal biológica por la descripción verbal del sonidista.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Eliminar la identificación del evento para conservar únicamente el sonido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que la marca de voz debe documentar el evento sin cubrir la señal biológica. Para preparar el corte, siga además los requisitos de la colección de destino.',
          mensaje_incorrecto:
            'Revise el momento de documentar los metadatos: dicte la marca de voz después de la secuencia biológica. Evite superponer la voz al sonido que necesita analizar.',
        },
        {
          id: 5,
          texto:
            'Al configurar un espectrograma, ¿qué criterio debe orientar la selección de los parámetros de análisis?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aplicar la misma ventana a cualquier señal para asegurar su identificación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Considerar las características de la señal y la resolución temporal y de frecuencia requerida.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Cambiar los parámetros al azar hasta obtener una imagen de mayor contraste.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Usar la apariencia del gráfico como único criterio de calidad del registro.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona la configuración del análisis con la señal y el objetivo de medición. Documente los ajustes para facilitar la comparación de resultados.',
          mensaje_incorrecto:
            'Revise el objetivo del análisis y las características de la señal. Los parámetros deben responder a la resolución necesaria y quedar documentados; no existe un ajuste óptimo universal.',
        },
        {
          id: 6,
          texto:
            'Un aprendiz propone sustituir los archivos originales por copias MP3. ¿Qué decisión conserva mejor la información para análisis posteriores?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Conservar solo los MP3 porque el tamaño menor garantiza mayor fidelidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Convertir los MP3 nuevamente a WAV y eliminar los originales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Conservar los originales sin compresión y trabajar sobre copias documentadas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Cambiar la extensión MP3 por WAV sin convertir el contenido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Prioriza la conservación del original y el procesamiento sobre copias. La compresión con pérdida puede descartar información que una conversión posterior no recupera.',
          mensaje_incorrecto:
            'Revise la conservación de los archivos: mantenga el original sin compresión. Convertir un MP3 a WAV o cambiar su extensión no restituye la información descartada.',
        },
        {
          id: 7,
          texto:
            'Para estimar en un SIG la posición de un animal a partir del observador, el rumbo y una distancia en metros, ¿qué debe verificar?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Que la distancia se utilice como si fuera un valor de latitud.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que las coordenadas del observador se asignen directamente al animal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Que los cálculos en grados se interpreten siempre como desplazamientos en metros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que el sistema de referencia sea adecuado para calcular en metros y quede documentado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que el sistema de referencia y las unidades deben ser coherentes con el cálculo. Documente la posición del observador, el rumbo y la distancia utilizados.',
          mensaje_incorrecto:
            'Revise las unidades y el sistema de referencia. Para aplicar desplazamientos en metros, utilice un sistema proyectado adecuado y documente sus parámetros; no confunda al observador con el animal.',
        },
        {
          id: 8,
          texto:
            '¿Qué distribución de grabadoras reduce el sesgo asociado con la accesibilidad de los sitios?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Distribuir los puntos según la variabilidad del área, el diseño del estudio y las condiciones de seguridad.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Concentrar los puntos cerca del campamento para registrar únicamente sitios de fácil acceso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Ubicar los equipos solo junto a senderos, aunque existan otras coberturas en el área.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Escoger los puntos por comodidad y describirlos después como representativos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona la distribución de los puntos con el diseño y la diversidad de ambientes. La accesibilidad debe considerarse sin sustituir los objetivos del muestreo.',
          mensaje_incorrecto:
            'Revise el diseño del muestreo. Concentrar equipos por comodidad puede dejar hábitats sin representar; distribuya los puntos según la variabilidad del área y las condiciones de seguridad.',
        },
        {
          id: 9,
          texto:
            'Una señal presenta recorte severo por exceso de ganancia. ¿Cómo debe proceder antes de usarla en mediciones espectrales?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reducir el volumen de reproducción y asumir que la señal recuperó su forma original.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Medirla sin advertencias porque el espectrograma corrige la distorsión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Evaluar su aptitud, excluirla de mediciones afectadas y conservar el original con sus observaciones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Modificar los valores de frecuencia para aproximarlos a los de otra grabación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue la conservación del registro de su aptitud para una medición. La saturación puede alterar los parámetros; documente la limitación y no invente valores.',
          mensaje_incorrecto:
            'Revise el control de calidad: bajar el volumen no recupera la señal recortada. Evalúe qué análisis admite, documente sus limitaciones y exclúyala de las mediciones afectadas.',
        },
        {
          id: 10,
          texto:
            'Antes de una salida para obtener registros acústicos, ¿qué actuación permite establecer los requisitos ambientales aplicables?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Suponer que toda grabación requiere el mismo permiso que la captura de organismos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Verificar el alcance de las actividades, el acceso al área y las autorizaciones correspondientes.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Usar la aceptación de una colección como autorización para ingresar a cualquier predio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Considerar que una actividad no invasiva elimina cualquier requisito de acceso.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que debe diferenciar el registro acústico de la captura o manipulación y revisar las condiciones del lugar. Verifique los requisitos con la institución y la autoridad competente.',
          mensaje_incorrecto:
            'Revise el alcance del proyecto y las reglas del área. La grabación, la captura y el acceso al sitio pueden tener requisitos distintos; no los deduzca solo del término espécimen de audio.',
        },
        {
          id: 11,
          texto:
            '¿Qué describe la frecuencia pico de una señal en el análisis acústico?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La frecuencia con mayor energía en el análisis realizado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El instante en que comienza el archivo de audio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La duración total de la grabación expresada en segundos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La amplitud de fondo antes de la emisión del organismo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Identifica la frecuencia pico como la frecuencia de mayor energía según el análisis. Distíngala de la duración y de los límites de frecuencia de la señal.',
          mensaje_incorrecto:
            'Revise los parámetros acústicos: la frecuencia pico corresponde a la mayor energía, mientras que la duración y los límites de frecuencia describen otras propiedades.',
        },
        {
          id: 12,
          texto:
            '¿Qué dispositivo permite captar señales acústicas de peces en un medio acuático?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Un micrófono aéreo protegido únicamente por una pantalla antiviento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una parábola colocada sobre la superficie sin un transductor sumergible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Un sensor de temperatura conectado a una tarjeta de memoria.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un hidrófono compatible con el sistema de grabación.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Selecciona el hidrófono como transductor para el medio acuático. Compruebe su compatibilidad con la grabadora y las condiciones de instalación.',
          mensaje_incorrecto:
            'Revise el medio de propagación: las señales subacuáticas requieren un hidrófono y un sistema de grabación compatible. Los micrófonos aéreos no sustituyen esa función.',
        },
        {
          id: 13,
          texto:
            '¿Cuál afirmación describe correctamente el estándar Darwin Core?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Es una extensión obligatoria denominada .DwC para guardar cualquier sonido.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Proporciona términos para organizar y compartir datos de biodiversidad.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Es un formato de audio que reemplaza al archivo WAV original.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Es un programa que identifica automáticamente todas las especies grabadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce Darwin Core como un estándar de datos. La colección establece el formato de entrega y los campos requeridos; DwC no es una extensión de archivo sonoro.',
          mensaje_incorrecto:
            'Revise la función de Darwin Core: ofrece términos para estructurar datos de biodiversidad. No es una extensión de audio ni un programa de identificación automática.',
        },
        {
          id: 14,
          texto: '¿Qué enfoque caracteriza a la ecoacústica?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La edición del volumen de un archivo sin considerar su contexto ambiental.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La descripción de la anatomía del aparato auditivo de un individuo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El estudio de las relaciones entre los sonidos del paisaje y los procesos ecológicos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La conversión de coordenadas geográficas en códigos de identificación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona la ecoacústica con el paisaje sonoro y los procesos ecológicos. Este enfoque complementa el estudio de las señales de organismos y especies.',
          mensaje_incorrecto:
            'Revise la escala de análisis: la ecoacústica estudia las relaciones ecológicas del paisaje sonoro, mientras la bioacústica aborda las señales de los organismos.',
        },
        {
          id: 15,
          texto:
            'Al comparar vocalizaciones de una especie entre sitios, ¿qué información ayuda a interpretar su variabilidad?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El nombre comercial de la tarjeta de memoria, sin otros datos del evento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El tamaño del archivo, sin registrar el hábitat ni las condiciones ambientales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La fotografía del equipo, sin información sobre el organismo y la localidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El hábitat, la ubicación, las condiciones ambientales y el comportamiento observado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que el contexto ambiental y biológico ayuda a interpretar diferencias entre señales. Registre esos datos y distinga lo observado de lo estimado.',
          mensaje_incorrecto:
            'Revise los factores que pueden influir en las señales. Necesita documentar el hábitat, la ubicación, las condiciones ambientales y el comportamiento para interpretar su variabilidad.',
        },
        {
          id: 16,
          texto:
            'Una grabadora tiene la fecha desajustada y los archivos no incluyen coordenadas. ¿Cuál es la primera actuación curatorial pertinente?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Contrastar bitácoras y registros del despliegue, documentar las correcciones verificables y señalar lo no recuperado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Asignar una fecha aproximada y coordenadas de un sitio cercano sin registrar la suposición.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Eliminar todos los archivos sin revisar si existen registros complementarios del evento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Publicar las grabaciones con datos inventados para completar los campos requeridos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Prioriza la revisión de evidencia antes de decidir sobre el uso de los registros. Corrija solo datos comprobables y evalúe las limitaciones de lo que no pueda recuperar.',
          mensaje_incorrecto:
            'Revise las fuentes del evento antes de aceptar o descartar los registros. No invente metadatos: contraste evidencias, documente las correcciones y señale los datos no recuperados.',
        },
        {
          id: 17,
          texto:
            'Durante una grabación nocturna de anuros, el equipo se acerca y dirige una luz intensa hacia el individuo. ¿Qué ajuste favorece un registro con menor perturbación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Acercarse más para obtener mayor amplitud sin revisar la reacción del animal.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mantener una distancia prudente y ajustar la iluminación según el protocolo y la respuesta del organismo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Aumentar la intensidad de la luz durante toda la vocalización para inmovilizar al individuo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Cambiar el formato del archivo para compensar cualquier alteración del comportamiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que la distancia y la iluminación pueden influir en el comportamiento. Aplique el protocolo y observe la respuesta del organismo, sin asumir una regla idéntica para todas las especies.',
          mensaje_incorrecto:
            'Revise las condiciones de captura: reduzca la perturbación mediante una distancia prudente y una iluminación acorde con el protocolo. Cambiar el formato no corrige la alteración del comportamiento.',
        },
        {
          id: 18,
          texto:
            'En un diseño se instalan grabadoras en puntos fijos y se analizan segmentos de un minuto. ¿Cuál relación entre unidades es correcta?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El punto fijo es la unidad de análisis y cada minuto es la unidad de muestreo en campo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La tarjeta de memoria es la unidad de muestreo y el modelo del equipo es la unidad de análisis.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La jornada de viaje es la unidad de análisis y la batería es la unidad de muestreo en campo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El punto fijo es la unidad de muestreo en campo y el segmento de un minuto es la unidad de análisis.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue la unidad de muestreo en campo de la unidad de análisis. Esta definición ayuda a organizar el esfuerzo y comparar los registros según el diseño.',
          mensaje_incorrecto:
            'Revise las unidades del diseño: el punto fijo define dónde se muestrea; el segmento de un minuto define qué porción del audio se analiza. No deben confundirse.',
        },
        {
          id: 19,
          texto:
            'Después de manipular muestras autorizadas, ¿qué criterio debe orientar el tratamiento de las herramientas de corte?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aplicar el procedimiento validado para el instrumento y el objetivo, sin equiparar alcohol al 70 % con esterilización.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aplicar alcohol al 70 % y considerar que cualquier instrumento quedó esterilizado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Retirar la suciedad visible y reutilizar la herramienta sin revisar el protocolo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Guardar el material usado con el limpio hasta terminar toda la jornada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue limpieza, desinfección y esterilización. Aplique el procedimiento validado para reducir la contaminación cruzada sin deteriorar los instrumentos.',
          mensaje_incorrecto:
            'Revise el procedimiento de bioseguridad: el alcohol al 70 % no sustituye por sí solo la esterilización. El tratamiento debe corresponder al instrumento y al objetivo del protocolo.',
        },
        {
          id: 20,
          texto:
            'Un registro tiene archivo original, cortes, anotaciones y ficha de campo. ¿Qué práctica permite mantener su trazabilidad?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Asignar nombres independientes y confiar en la memoria del sonidista para relacionarlos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cambiar los nombres de los archivos después del análisis sin actualizar la ficha.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Usar identificadores vinculados y documentar la relación entre el original, los cortes, las anotaciones y los metadatos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Suprimir la ficha cuando el nombre científico ya aparece en el archivo sonoro.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona los componentes del registro mediante identificadores y documentación. Un código de anotación específico no sustituye los metadatos ni constituye una regla universal de Darwin Core.',
          mensaje_incorrecto:
            'Revise la vinculación de los archivos: utilice identificadores y documente su relación. El nombre de una especie o un código aislado no permite reconstruir por sí solo el registro.',
        },
      ],
      mensaje_final_aprobado:
        '¡Muy bien! Ha alcanzado al menos el 70 % de respuestas correctas. Ha fortalecido sus criterios para alistar recursos, obtener registros acústicos y gestionar su información. Revise la retroalimentación y los temas que aún necesite afianzar.',
      mensaje_final_reprobado:
        'Continúe fortaleciendo sus conocimientos. Revise la retroalimentación, retome los apartados relacionados con sus respuestas incorrectas y vuelva a realizar la actividad para afianzar sus decisiones.',
    },
  }),
}
</script>
