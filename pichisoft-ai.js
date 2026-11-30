/* =====================================================================
   PICHISOFT AI · La rAI. (chatbot limitado, 100% local, sin servidor)
   <script src="pichisoft-ai.js"></script> al final del <body>

   Se editan solo las cajas de texto: APPS, ACCIONES_RAPIDAS, REGLAS, NO_ENTENDIDO y FORMULARIO.
   No hay IDs numéricos, ni comas, ni comillas. Todo lo demás (el motor) no se toca.

   ─────────────────────────  GUÍA RÁPIDA  ─────────────────────────

   1) ACCIONES_RAPIDAS  → los botones que aparecen arriba del input
        boton: HOLA
        dice: hola!!
        responde: Hola, ¿todo bien? ¿Quieres saber [acerca de Pichisoft]?

   2) REGLAS  → lo que el usuario puede escribir en el input
        dice: hola | holi | buenas | buen dia
        responde: Hola, ¿todo bien?
      Separás las variantes con |. No importan mayúsculas, tildes ni signos.
      ENTIENDE ERRORES DE TIPEO ("pichonsnak" = "PichonSnake") y frases parecidas:
      puntúa cada regla según cuántas palabras importantes coinciden. Las palabras
      raras (que están en pocas reglas) pesan más que las comunes. Gana la mejor puntuación.
      IMPORTANTE: "dice:" siempre va PRIMERO en una regla; las demás claves van después.

   3) NO_ENTENDIDO  → lo que responde si no entiende (además sugiere la regla más parecida)

   CLAVES EXTRA (van después de "dice:")
        id: nombre          → le pone nombre a un bloque o atajo para reutilizarlo
        ir: nombre          → "responde lo mismo que el bloque con ese id" (evita copiar y pegar)
        tras: nombre | otro → la regla SOLO funciona si la última respuesta de la IA tuvo ese id
                              (sirve para "sí" / "no" que dependen de la pregunta anterior)
        peso: 0.5           → qué tan fuerte es la regla (saludos y gracias usan 0.5 para no ganarle a otras)
        otra: texto         → respuesta alternativa; la IA elige una al azar entre responde: y las otra:
        accion: repetir     → repite la última respuesta  (accion: borrar → limpia el chat)

   PLANTILLA DE APPS
      Si "dice:" contiene {app}, el bloque se copia automáticamente para cada app de la lista APPS,
      reemplazando {app} también en responde: y paso:. Agregás una app en APPS y listo.

   ATAJOS (botones dentro de una respuesta)
      En la respuesta escribís [texto del atajo] y justo debajo agregás:
        atajo: texto del atajo
        dice: lo que "dice" el usuario al apretarlo (si lo omitís, dice el texto del atajo)
        responde: lo que responde la IA      (o  ir: id  para reutilizar otra respuesta)
      Un atajo puede tener sus propios atajos: se escriben con MÁS sangría.

   PENSANDO (opcional, en cualquier bloque o atajo)
        pensando: 6                         → segundos que "piensa"
        paso: Buscando información...       → un "paso" por línea (botón desplegable)

   FORMATO DENTRO DE "responde:"
        # Título          ## Subtítulo        - item de lista
        **negrita**   *cursiva*   ~monoespaciado~
        [Texto](https://url)       link          [Escríbenos](gmail)   abre Gmail a CFG.email
        {panel:faq}                botón que abre un panel (texto automático)
        {panel:faq|Texto propio}   botón de panel con texto propio
        {copiar:texto}             monoespaciado con botón "Copiar"
        {apps}                     botones con todas las apps (al tocar uno, pregunta por esa app)
        | A | B |                  tabla (1ª fila = encabezado; la fila |---|---| es opcional)
      Datos dinámicos (se reemplazan al responder):
        {usuario} nombre del usuario   {nombre} igual, pero con un aviso si no hay nombre
        {hora}  {fecha}  {listaapps}
      Paneles: config, traducir, mensajeria, compartir, coins, sobre, faq, info,
               reglas, privacidad, cookies, ayuda, consola

   FORMULARIO (preguntas encadenadas, 4b)
        En un atajo agregá la línea  formulario: iniciar  y, al responder ese atajo, la IA empieza a preguntar.
        Las preguntas se escriben en la caja FORMULARIO (pregunta: / opcion: / dice: / rechazo:).
        El link [texto](formulario) abre Gmail con nombre de usuario, UID y las respuestas.

   COMENTARIOS: una línea que empieza con // se ignora.
   IMPORTANTE: dentro de las cajas NO uses el carácter ` (tilde invertida), ni \ ni la
               secuencia  $ {  ; para monoespaciado usá ~texto~.
   ===================================================================== */
(function () {
    'use strict';
    if (window.PichisoftAI) return;

    /* ============ 1) CONFIGURACIÓN GENERAL ============ */
    const CFG = {
        // ← NUEVO: URL de tu Worker de Cloudflare
        workerUrl: "https://rai-pichisoft.rainierodaniele.workers.dev/",
        nombre: 'rAI',
        descripcion: '¿Necesitas ayuda con algo que tenga que ver con Pichisoft? Habla con la rAI.',
        tooltip: 'Chat con la RAI',
        placeholder: 'Escribe tu mensaje…',
        bienvenida: [
            '¡Hola, {usuario}! Soy la **rAI**, la IA limitada de Pichisoft.',
            'Toca un botón de abajo o escríbeme tu consulta. Si no sabes por dónde empezar, escribe "ayuda".'
        ],
        pensandoMs: 3000,            // tiempo de "Pensando..." si el bloque no define "pensando:"
        caracteresPorSegundo: 140,   // velocidad de escritura de la IA
        email: 'contacto@pichisoft.cc'
    };

    /* Apps de PichonApps (se usan en la plantilla {app}, en {apps} y en {listaapps}) */
    const APPS = [
        'PichonAlarm', 'PichonBirthday', 'PichonCalc', 'PichonCalendar', 'PichonChess', 'PichonCode',
        'PichonDestiny', 'PichonDocs', 'PichonFood', 'PichonList', 'PichMan', 'PichonMorse',
        'PichonOpinion', 'PichonPaint', 'PichonPass', 'PichonPush', 'PichonRandom', 'PichonSnake',
        'PichonTraffic', 'PichonWatch', 'PichonWeather'
    ];

    /* =====================================================================
       2) ACCIONES RÁPIDAS · botones arriba del input
          Cada bloque:  boton: / id: / dice: / responde:   (+ atajos y pensando si querés)
       ===================================================================== */
    const ACCIONES_RAPIDAS = `

boton: Sobre la rAI
id: rai
dice: Quiero saber acerca de la rAI.
pensando: 5
paso: Buscando información sobre la rAI
paso: Formulando respuesta...
responde: ¡Hola! Por supuesto, aquí tienes información sobre la rAI.
---
# La rAI
---
La rAI es la IA limitada de Pichisoft: entiende mensajes sobre Pichisoft, sus apps y cómo contactar al equipo, y tolera errores de tipeo. Si no entiende algo, te lo dirá y te sugerirá opciones. Si quieres ver todo lo que puedo hacer, escribe "ayuda".
¿Quieres [saber acerca de Pichisoft]?

atajo: saber acerca de Pichisoft
dice: Quiero saber acerca de Pichisoft.
ir: pichisoft


boton: Trabaja con nosotros
id: postular
dice: Quiero trabajar con Pichisoft.
pensando: 5
paso: El usuario quiere postularse en el equipo Pichisoft, tendría que prepararme para hacerle un formulario.
paso: Formulando respuesta...
responde: ¡Hola! Perfecto.
Dime si quieres que te [cree un formulario] para que te postules al Equipo Pichisoft.

atajo: cree un formulario
dice: Haceme un formulario por favor.
pensando: 12
paso: Permitir acceso a ser Admin
paso: Interpretando nombre de usuario
paso: Interpretando UID
paso: Preparando preguntas
paso: Creando un formulario
paso: Compartiendo formulario...
formulario: iniciar
responde: Perfecto. Te haré unas preguntas para sumarte al Equipo Pichisoft.


boton: Comunícate con nosotros
id: contacto
dice: Quiero comunicarme con el Equipo Pichisoft.
pensando: 5
paso: El usuario quiere comunicarse con nosotros. Necesito averiguar el email de Pichisoft.
paso: Compartiendo email
paso: Formulando respuesta...
responde: ¡Hola! Por supuesto, comunícate aquí: **[contacto@pichisoft.cc](gmail)**.
¿Quieres que te ayude a redactar el mensaje? Escribe "sí" o toca [Sí, ayúdame].

atajo: Sí, ayúdame
dice: Sí, quiero que me ayudes a redactar el mensaje.
ir: menu-mail


boton: Sobre Pichisoft
id: pichisoft
dice: Quiero saber acerca de Pichisoft.
pensando: 6
paso: El usuario quiere saber más acerca de Pichisoft. Debería ofrecerme para más ayuda, quizás ofreciéndole que lea nuestros paneles aquí mismo.
paso: Buscando información sobre Pichisoft
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes información sobre Pichisoft:
---
# Pichisoft
---
Pichisoft es la página independiente que administra **todo** PichonApps y sus aplicaciones y juegos. Fue creada el 10 de mayo de 2026.
¿Quieres que [te pase los links a sus paneles]?

atajo: te pase los links a sus paneles
id: paneles
dice: Sí, por favor. Quiero que me pases los links para ver sus paneles.
pensando: 6
paso: Recopilando información sobre cada panel
paso: Creando links para los paneles
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes los links a los paneles de Pichisoft.
---
**Sobre nosotros:** {panel:sobre}

**Preguntas frecuentes:** {panel:faq}

**Información general:** {panel:info}

**Nuestras reglas:** {panel:reglas}

**Política de Privacidad:** {panel:privacidad}

**Política de Cookies:** {panel:cookies}

**Ayuda:** {panel:ayuda}

**Consola:** {panel:consola}

**PichiCoins:** {panel:coins}

**Configuración:** {panel:config}

**Traducir:** {panel:traducir}

**Mensajería:** {panel:mensajeria}

**Compartir:** {panel:compartir}

`;

    /* =====================================================================
       3) REGLAS · lo que el usuario puede escribir  →  lo que responde la IA
          Cada bloque:  dice: frase1 | frase2   /   responde: ...   (dice va SIEMPRE primero)
       ===================================================================== */
    const REGLAS = `

// ---------- Conversación básica ----------
dice: hola | holaa | holi | ola | hey | buenas | buen dia | buenos dias | buenas tardes | buenas noches
peso: 0.5
pensando: 2
paso: Respondiendo...
responde: ¡Hola, {usuario}! ¿En qué puedo ayudarte?
otra: ¡Hola! ¿Todo bien? Dime en qué te ayudo.
otra: ¡Buenas! Estoy lista para ayudarte con lo que necesites de Pichisoft.

dice: como estas | que tal | como andas | como te va | todo bien
pensando: 2
paso: Respondiendo...
responde: ¡Muy bien, gracias por preguntar! ¿En qué puedo ayudarte?
otra: ¡Todo en orden por acá! ¿Qué necesitas?

dice: Gracias | muchas gracias | mil gracias | te agradezco | genial gracias | gracias!
peso: 0.5
pensando: 2
paso: Formulando respuesta...
responde: ¡No hay de qué! ¡No dudes en consultarme ante cualquier cosa!
otra: ¡Un placer ayudarte!
otra: ¡De nada! Aquí estaré para lo que necesites.

dice: chau | adios | hasta luego | nos vemos | hasta pronto
peso: 0.5
pensando: 2
paso: Formulando respuesta...
responde: ¡Hasta luego, {usuario}! Cuando me necesites, aquí estaré.

dice: repetilo | repite | repetir | otra vez | de nuevo | no entendi | no entiendo
accion: repetir

dice: borrar chat | limpiar chat | empezar de nuevo | reiniciar chat | reiniciar
accion: borrar

// ---------- Información ----------
dice: Quiero saber acerca de la rAI. | que es la rai | quien eres | que eres | quien sos | sobre la rai | rai
ir: rai

dice: Quiero saber acerca de Pichisoft. | que es pichisoft | sobre pichisoft | info de pichisoft | informacion de pichisoft | pichisoft | quienes son | quienes son ustedes
ir: pichisoft

dice: paneles | ver paneles | links | links de los paneles | quiero ver los paneles | donde estan los paneles
ir: paneles

dice: cuando se creo pichisoft | cuando fue creada | fecha de creacion | cuando nacio pichisoft | cuando empezo pichisoft
pensando: 3
paso: Buscando información sobre Pichisoft
paso: Formulando respuesta...
responde: Pichisoft fue creada el **10 de mayo de 2026**.

dice: que apps tienen | lista de apps | cuales son las apps | apps | aplicaciones | juegos | pichonapps
pensando: 3
paso: Recopilando las apps de PichonApps
paso: Formulando respuesta...
responde: PichonApps tiene estas apps: {listaapps}.
Si tienes una duda sobre alguna, dime su nombre y te armo el email para el equipo.

dice: ayuda | menu | opciones | que puedes hacer | que sabes hacer | para que sirves | comandos | no se que preguntar
id: menu
pensando: 3
paso: Recopilando mis funciones
paso: Formulando respuesta...
responde: Esto es lo que puedo hacer por ti:
- [Información de Pichisoft]
- [Contactar al equipo]
- [Postularme al equipo]
- [Ver los paneles]
- [Sobre la rAI]
También entiendo cosas simples como "¿qué hora es?" o "sobre PichonSnake", y no pasa nada si te equivocas al escribir.

atajo: Información de Pichisoft
dice: Quiero saber acerca de Pichisoft.
ir: pichisoft
atajo: Contactar al equipo
dice: Quiero comunicarme con el Equipo Pichisoft.
ir: contacto
atajo: Postularme al equipo
dice: Quiero trabajar con Pichisoft.
ir: postular
atajo: Ver los paneles
dice: Quiero ver los paneles.
ir: paneles
atajo: Sobre la rAI
dice: Quiero saber acerca de la rAI.
ir: rai

// ---------- Datos dinámicos ----------
dice: que hora es | decime la hora | dime la hora | hora
pensando: 2
paso: Consultando el reloj
responde: Son las **{hora}**.

dice: que dia es hoy | que fecha es hoy | fecha | dia de hoy | en que fecha estamos
pensando: 2
paso: Consultando el calendario
responde: Hoy es **{fecha}**.

dice: como me llamo | cual es mi nombre | mi nombre | quien soy
pensando: 2
paso: Interpretando nombre de usuario
responde: Tu nombre de usuario es **{usuario}**.

// ---------- Contacto y emails (los "sí" y "no" dependen de la pregunta anterior) ----------
dice: Si | Sí, por favor | Dale | Ok | Okey | Claro | Por favor | Bueno | Ayudame | Sí, ayúdame
tras: contacto
ir: menu-mail

dice: No | No gracias | Ahora no | Nada | Nop
tras: contacto
pensando: 2
paso: Formulando respuesta...
responde: ¡Sin problema! Si más adelante necesitas algo, aquí estaré.

dice: Quiero que me ayudes a redactar el mensaje. | redactar | redactar mail | redactar email | redactame el mail | ayudame a escribir el mensaje | escribir mensaje
id: menu-mail
pensando: 4
paso: Espera, todavía no sé qué tipo de mensaje quiere darle al Equipo Pichisoft.
paso: Formulando respuesta...
responde: ¡Entendido! Dime de qué trataría el mensaje (puedes escribirlo o tocar una opción):
- [Duda sobre una app]
- [Duda general]
- [Sugerir una app]
- [Postularme al equipo]
- [Ayuda con mi cuenta]

atajo: Duda sobre una app
dice: Es sobre una duda de una app.
ir: duda-app
atajo: Duda general
dice: Tengo una duda general.
ir: duda-general
atajo: Sugerir una app
dice: Quiero sugerir una app.
ir: sugerir-app
atajo: Postularme al equipo
dice: Quiero postularme para trabajar en Pichisoft.
ir: postular
atajo: Ayuda con mi cuenta
dice: Necesito ayuda sobre mi cuenta.
ir: ayuda-cuenta

dice: Es sobre una duda de una app. | tengo una duda de una app | duda sobre una app | problema con una app | una app no funciona
id: duda-app
pensando: 3
paso: Necesito saber qué app específica.
paso: Formulando respuesta...
responde: ¡Entendido! ¿Sobre qué app tienes una duda? Toca una o escribe su nombre (por ejemplo: "Sobre PichonSnake").
{apps}

// Plantilla: se copia sola para cada app de la lista APPS
dice: {app} | sobre {app} | duda sobre {app} | tengo una duda de {app} | problema con {app} | ayuda con {app}
pensando: 5
paso: El usuario tiene una duda sobre {app}
paso: Preparando email
paso: Formulando respuesta...
responde: ¡Perfecto! Aquí tienes tu email ya preparado. Solo tienes que completar lo que está entre paréntesis.
---
# Email para Pichisoft
Hola, Equipo Pichisoft. Espero que se encuentren muy bien.
Quiero comunicarles que tengo una duda sobre {app}: (TU DUDA).
Este email fue redactado por la rAI.
Saludos cordiales,
{nombre}.
---
Cuando lo tengas listo, [envíalo aquí](gmail).

dice: Tengo una duda general. | tengo una duda | duda | consulta | tengo una consulta | tengo una pregunta
id: duda-general
pensando: 5
paso: El usuario tiene una duda general.
paso: Redactando email.
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes el email ya redactado para que se lo mandes a Pichisoft. Solo tienes que aclarar tu duda general.
---
# Email para Pichisoft
Hola, Equipo Pichisoft. Espero que se encuentren muy bien.
Quiero comunicarles que tengo una duda sobre (TU DUDA).
Este email fue redactado por la rAI.
Saludos cordiales,
{nombre}.
---
Cuando lo tengas listo, [envíalo aquí](gmail).

dice: Quiero sugerir una app. | sugerir una app | sugerencia | quiero proponer una app | proponer una app | tengo una idea para una app
id: sugerir-app
pensando: 5
paso: El usuario quiere sugerir una app.
paso: Redactando email...
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes el email ya redactado para que se lo mandes a Pichisoft. Tienes que aclarar el nombre de la app y de qué tratará.
---
# Email para Pichisoft
Hola, Equipo Pichisoft. Espero que se encuentren muy bien.
Quiero comunicarles que deseo sugerir una app nueva para PichonApps.
Nombre de la app: (EL-NOMBRE-DE-TU-APP).
La app trataría sobre (ACLARA-DE-QUÉ-TRATARÍA-TU-APP).
¡Muchas gracias!
Este email fue redactado por la rAI.
Saludos cordiales,
{nombre}.
---
Cuando lo tengas listo, [envíalo aquí](gmail).

dice: Necesito ayuda sobre mi cuenta. | ayuda con mi cuenta | problema con mi cuenta | no puedo entrar | no puedo iniciar sesion | olvide mi contrasena | cuenta
id: ayuda-cuenta
pensando: 5
paso: El usuario necesita ayuda sobre su cuenta.
paso: Redactando email.
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes el email ya redactado para que se lo mandes a Pichisoft. Solo tienes que aclarar qué te pasa con tu cuenta.
---
# Email para Pichisoft
Hola, Equipo Pichisoft. Espero que se encuentren muy bien.
Quiero comunicarles que necesito ayuda sobre mi cuenta: (TU-DUDA).
Este email fue redactado por la rAI.
Saludos cordiales,
{nombre}.
---
Cuando lo tengas listo, [envíalo aquí](gmail).

dice: Quiero postularme para trabajar en Pichisoft. | trabajar con ustedes | trabajar en pichisoft | quiero ser admin | ser admin | unirme al equipo | postularme | postulacion | formulario
ir: postular

`;

    /* =====================================================================
       4) NO ENTENDIDO · respuesta cuando el mensaje no coincide con ninguna regla
          (si hay una regla parecida, el motor agrega solo un "¿Quisiste decir ...?")
       ===================================================================== */
    const NO_ENTENDIDO = `

responde: Soy una IA limitada y solo puedo entender determinados mensajes. Prueba con otras palabras o elige una opción:
- [Ver qué puedo hacer]
- [Contactar al equipo]
pensando: 2

atajo: Ver qué puedo hacer
dice: ¿Qué puedes hacer?
ir: menu
atajo: Contactar al equipo
dice: Quiero comunicarme con el Equipo Pichisoft.
ir: contacto

`;

    /* =====================================================================
       4b) FORMULARIO · preguntas que hace la IA una tras otra (se inicia desde un atajo con "formulario: iniciar")
          pensando: segundos que "piensa" antes de cada pregunta
          asunto:   asunto del email · final: mensaje al terminar (el link  [texto](formulario)  abre Gmail ya armado)
          pregunta: / opcion: / dice: (opcional) / rechazo: (opcional: si elige esa opción, el test termina con ese mensaje)
       ===================================================================== */
    const FORMULARIO = `

pensando: 1.5
asunto: Postulación al Equipo Pichisoft
final: ¡Has pasado nuestro test! Ya puedes [enviar el formulario al Equipo Pichisoft](formulario). ¡Suerte y felicidades!

pregunta: ¿Te caracterizas por...?
opcion: Atención al cliente
dice: Me caracterizo por la atención al cliente.
opcion: Administración de cuentas
dice: Me caracterizo por la administración de cuentas.
opcion: Solución de problemas
dice: Me caracterizo por la solución de problemas.
opcion: Una mezcla de todo eso
dice: Me caracterizo por una mezcla de todo eso.

pregunta: Aproximadamente, ¿desde hace cuánto tiempo usas Pichisoft?
opcion: Menos de 1 mes
dice: Desde hace menos de 1 mes.
rechazo: Lo siento, no puedes ser admin de Pichisoft con una experiencia de menos de 1 mes.
opcion: Entre 1 y 3 meses
dice: Desde hace entre 1 y 3 meses.
opcion: Entre 3 y 6 meses
dice: Desde hace entre 3 y 6 meses.
opcion: Hace más de 6 meses
dice: Desde hace más de 6 meses.

pregunta: ¿Con qué frecuencia usas Pichisoft?
opcion: Todos los días
dice: Uso Pichisoft todos los días.
opcion: Varias veces por semana
dice: Uso Pichisoft varias veces por semana.
opcion: Una vez por semana
dice: Uso Pichisoft una vez por semana.
opcion: Casi nunca
dice: No suelo usar Pichisoft.
rechazo: Lo siento, tienes que usar frecuentemente Pichisoft (o al menos una vez por semana) para que puedas postularte a nuestro Equipo.

pregunta: ¿Cuánto tiempo a la semana podrías dedicar al Equipo Pichisoft?
opcion: Menos de 2 horas
dice: Podría dedicarle menos de 2 horas a la semana.
opcion: Entre 2 y 5 horas
dice: Podría dedicarle entre 2 y 5 horas.
opcion: Entre 5 y 10 horas
dice: Podría dedicarle entre 5 y 10 horas.
opcion: Más de 10 horas
dice: Podría dedicarle más de 10 horas a la semana.

pregunta: ¿Qué parte de Pichisoft conoces mejor?
opcion: PichonApps y sus apps
dice: Conozco mejor PichonApps y sus apps.
opcion: PichiCoins y temas
dice: Conozco mejor los PichiCoins y sus temas.
opcion: Mensajería y comunidad
dice: Conozco mejor la Mensajería y comunidad.
opcion: Cuentas y configuración
dice: Conozco mejor las cuentas y configuración.
opcion: Una mezcla de todo.
dice: Conozco todo.

pregunta: ¿Has ayudado antes a otros usuarios con algún problema?
opcion: Sí, muchas veces
dice: He ayudado muchas veces a otros usuarios con algún problema.
opcion: Sí, alguna vez
dice: He ayudado algunas veces a otros usuarios con algún problema.
opcion: Nunca, pero quiero hacerlo
dice: ¡Deseo ayudar a otros usuarios de Pichisoft!

pregunta: Si un usuario se queja con enojo, ¿qué harías?
opcion: Escucharlo con calma y buscar una solución
dice: Escucharlo con calma y buscar una solución.
opcion: Derivarlo a otro miembro del equipo
dice: Lo derivaría a otro miembro del equipo.
opcion: Pedirle que escriba su reclamo por email
dice: Le pediría que escriba su reclamo formalmente por email.
opcion: Ignorarlo hasta que se calme
dice: Lo ignoraría hasta que se calme.
rechazo: Esa no es la actitud que buscamos en el Equipo Pichisoft.

pregunta: ¿Aceptas mantener un lenguaje profesional, adecuado, respetuoso y formal ante cualquier usuario/admin de Pichisoft?
opcion: Sí, acepto.
dice: Sí, acepto.
opcion: No acepto.
dice: No acepto.
rechazo: Para formar parte del Equipo Pichisoft es obligatorio ser respetuoso ante los representantes de Pichisoft.

pregunta: ¿Aceptas cumplir Nuestras reglas y mantener la confidencialidad de los datos de los usuarios?
opcion: Sí, acepto
dice: Sí, acepto.
opcion: No acepto
dice: No acepto.
rechazo: Para formar parte del equipo es obligatorio aceptar las reglas y la confidencialidad.
`;

    /* ============ 5) PANELES (lo que abren los botones {panel:...}) ============ */
    const q = s => () => { const e = document.querySelector(s); if (e) e.click(); };
    const PANELES = {
        config: { n: 'Configuración', run: q('#pGear') },
        traducir: { n: 'Traducir', run: () => window.PichisoftIdiomas ? window.PichisoftIdiomas.abrir() : q('#psi-btn')() },
        mensajeria: { n: 'Mensajería', run: () => window.PichisoftMensajeria && window.PichisoftMensajeria.abrir('chat') },
        compartir: { n: 'Compartir', run: q('#pf-share-btn') },
        coins: { n: 'PichiCoins', run: () => window.PichiCoins && window.PichiCoins.abrir() },
        sobre: { n: 'Sobre nosotros', run: q('.pf-btn[data-pf="sobre"]') },
        faq: { n: 'Preguntas frecuentes', run: q('.pf-btn[data-pf="faq"]') },
        info: { n: 'Información general', run: q('.pf-btn[data-pf="info"]') },
        reglas: { n: 'Nuestras reglas', run: q('.pf-btn[data-pf="reglas"]') },
        privacidad: { n: 'Política de Privacidad', run: q('.pf-btn[data-pf="privacidad"]') },
        cookies: { n: 'Política de Cookies', run: q('.pf-btn[data-pf="cookies"]') },
        ayuda: { n: 'Ayuda', run: q('.pf-btn[data-pf="ayuda"]') },
        consola: { n: 'Consola', run: () => window.PichisoftAtajos && window.PichisoftAtajos.consola() }
    };

    /* ============ 6) ÍCONOS (CSS mask, toman el color del tema) ============ */
    const ICON_AI = '<path d="M2 19 7.5 5 13 19"/><path d="M4 14.5h7"/><path d="M17 5v14"/><path d="M14.5 5h5"/><path d="M14.5 19h5"/>';
    const ICON_COPY = '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
    const ICON_SEND = '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>';
    const ICON_TRASH = '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>';

    /* =====================================================================
       MOTOR (no hace falta tocar de acá para abajo)
       ===================================================================== */
    const GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + CFG.email;
    const mask = inner => 'url("data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>') + '")';
    const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    /* saca los caracteres con significado especial (para que un nombre de usuario no pueda crear botones ni links) */
    const limpio = s => String(s == null ? '' : s).replace(/[\[\]{}*~`|\\]/g, '').trim();

    /* ---------- Lector de bloques ---------- */
    const KEY_RX = /^(\s*)(bot[oó]n|dice|responde|otra|atajo|pensando|paso|formulario|id|ir|tras|peso|acci[oó]n):[ \t]?(.*)$/i;
    function nodoNuevo(ind) {
        return {
            indent: ind, nombre: '', dice: null, resp: false, texto: [], alts: [], pensandoMs: 0, pasos: [], atajos: [],
            frases: [], iniciaForm: false, fn: null, ok: null, id: '', ir: '', tras: [], peso: 1, accion: '', titulo: '', noent: false
        };
    }

    function parsear(src, modo) {            // modo: 'boton' (acciones rápidas) | 'regla'
        const raices = [], pila = [];
        let cur = null;                       // arreglo donde se acumulan las líneas de "responde:" / "otra:"
        const top = () => pila[pila.length - 1];
        const nueva = ind => { const n = nodoNuevo(ind); raices.push(n); pila.length = 0; pila.push(n); return n; };
        String(src).split(/\r?\n/).forEach(raw => {
            if (/^\s*\/\//.test(raw)) return;
            const m = raw.match(KEY_RX);
            if (!m) { if (raw.trim() && cur) cur.push(raw.trim()); return; }
            const ind = m[1].replace(/\t/g, '    ').length, key = m[2].toLowerCase().replace('ó', 'o'), val = m[3].trim();
            let t;
            if (key === 'boton') {
                if (modo !== 'boton') { console.warn('[PichisoftAI] "boton:" solo va en ACCIONES_RAPIDAS'); return; }
                nueva(ind).nombre = val; cur = null; return;
            }
            if (key === 'atajo') {
                if (!pila.length) { console.warn('[PichisoftAI] "atajo:" sin bloque previo: ' + val); return; }
                while (pila.length > 1 && top().indent >= ind) pila.pop();
                const n = nodoNuevo(ind); n.nombre = val; top().atajos.push(n); pila.push(n); cur = null; return;
            }
            if (key === 'dice') {
                t = top();
                if (modo === 'regla' && (!t || ((t.dice !== null || t.resp) && ind <= pila[0].indent))) t = nueva(ind);
                if (!t) { console.warn('[PichisoftAI] "dice:" sin "boton:" previo: ' + val); return; }
                t.dice = val; cur = null; return;
            }
            t = top();
            if (!t && modo === 'regla' && key === 'responde') t = nueva(ind);
            if (!t) { console.warn('[PichisoftAI] "' + key + ':" sin bloque previo (¿falta "dice:" antes?)'); return; }
            cur = null;
            if (key === 'responde') { t.resp = true; t.texto = []; if (val) t.texto.push(val); cur = t.texto; }
            else if (key === 'otra') { const a = []; if (val) a.push(val); t.alts.push(a); cur = a; }
            else if (key === 'pensando') { const s = parseFloat(val.replace(',', '.')); t.pensandoMs = s > 0 ? s * 1000 : 0; }
            else if (key === 'paso') { if (val) t.pasos.push(val); }
            else if (key === 'formulario') { t.iniciaForm = true; }
            else if (key === 'id') { t.id = val.toLowerCase(); }
            else if (key === 'ir') { t.ir = val.toLowerCase(); }
            else if (key === 'tras') { t.tras = val.split('|').map(s => s.trim().toLowerCase()).filter(Boolean); }
            else if (key === 'peso') { const x = parseFloat(val.replace(',', '.')); if (x > 0) t.peso = x; }
            else if (key === 'accion') { t.accion = norm(val); }
        });
        return raices;
    }

    /* ---------- Registro de ids (para "ir:") ---------- */
    const REG = {};
    function registrar(lista) { lista.forEach(n => { if (n.id) REG[n.id] = n; registrar(n.atajos); }); }
    function validar(lista) {
        lista.forEach(n => {
            if (n.ir && !REG[n.ir]) console.warn('[PichisoftAI] "ir: ' + n.ir + '" no existe (falta un "id: ' + n.ir + '")');
            n.tras.forEach(i => { if (!REG[i]) console.warn('[PichisoftAI] "tras: ' + i + '" no existe'); });
            validar(n.atajos);
        });
    }

    const ACCIONES = parsear(ACCIONES_RAPIDAS, 'boton').filter(n => n.nombre);
    const REGLAS_RAW = parsear(REGLAS, 'regla').filter(n => n.dice);
    const NOENT = parsear(NO_ENTENDIDO, 'regla')[0] || null;
    registrar(ACCIONES); registrar(REGLAS_RAW); if (NOENT) registrar([NOENT]);
    validar(ACCIONES); validar(REGLAS_RAW); if (NOENT) validar([NOENT]);
    const SIN_CONFIGURAR = { texto: ['(Esta respuesta todavía no está configurada.)'], alts: [], pensandoMs: 0, pasos: [], atajos: [] };

    /* ---------- Inteligencia barata: puntaje por palabras clave + tolerancia a typos ---------- */
    const STOP = new Set(('de la el los las un una unos unas que y o a en por para con me te se mi tu su lo al del es ' +
        'quiero quisiera queria necesito saber acerca sobre tengo').split(' '));
    function frase(s) {
        const t = norm(s).split(' ').filter(Boolean);
        let sig = t.filter(x => !STOP.has(x));
        if (!sig.length) sig = t;
        return { txt: t.join(' '), toks: sig, w: [], total: 0 };
    }
    /* cuántas reglas usan cada palabra: las palabras raras pesan más que las comunes */
    const DF = {};
    REGLAS_RAW.forEach(n => {
        const vistas = {};
        n.dice.split('|').forEach(s => frase(s).toks.forEach(t => { vistas[t] = 1; }));
        Object.keys(vistas).forEach(t => { DF[t] = (DF[t] || 0) + 1; });
    });
    const pesoPalabra = t => 1 / Math.sqrt(DF[t] || 1);

    function expandir(lista) {                // copia los bloques con {app} una vez por cada app
        const out = [];
        lista.forEach(n => {
            if (n.dice.indexOf('{app}') === -1) { out.push(n); return; }
            APPS.forEach(app => {
                const rep = s => s.split('{app}').join(app), c = Object.assign({}, n);
                c.dice = rep(n.dice); c.texto = n.texto.map(rep); c.pasos = n.pasos.map(rep);
                c.alts = n.alts.map(a => a.map(rep)); c.id = '';
                out.push(c);
            });
        });
        return out;
    }
    const REGLAS_L = expandir(REGLAS_RAW);
    REGLAS_L.forEach(n => {
        n.titulo = n.dice.split('|')[0].trim();
        n.frases = n.dice.split('|').map(frase).filter(f => f.txt).map(f => {
            f.w = f.toks.map(pesoPalabra); f.total = f.w.reduce((a, b) => a + b, 0); return f;
        });
    });

    function lev(a, b) {                      // distancia de Levenshtein (cuántas letras cambian entre dos palabras)
        if (a === b) return 0;
        if (Math.abs(a.length - b.length) > 2) return 9;
        let prev = []; for (let j = 0; j <= b.length; j++) prev[j] = j;
        for (let i = 1; i <= a.length; i++) {
            const c = [i];
            for (let j = 1; j <= b.length; j++) c[j] = Math.min(prev[j] + 1, c[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = c;
        }
        return prev[b.length];
    }
    function afinidad(pt, toks) {             // 1 = igual · 0.8 / 0.6 = con 1 o 2 errores de tipeo · 0 = no está
        let best = 0;
        for (let i = 0; i < toks.length; i++) {
            const t = toks[i];
            if (t === pt) return 1;
            if (pt.length >= 5 && t.length >= 5) {
                const d = lev(pt, t), max = pt.length >= 9 ? 2 : 1;
                if (d <= max) best = Math.max(best, 1 - 0.2 * d);
            }
        }
        return best;
    }

    let ultimoId = null, ultimoNodo = null;   // memoria corta: qué respondió la IA la última vez
    function buscar(txt) {
        const toks = norm(txt).split(' ').filter(Boolean), T = ' ' + toks.join(' ') + ' ';
        let mejor = null, ms = 0, mr = 0, sug = null, ss = 0;
        REGLAS_L.forEach(r => {
            if (r.tras.length && r.tras.indexOf(ultimoId) === -1) return;
            let bs = 0, br = 0;
            r.frases.forEach(f => {
                let m, ratio;
                if (T.indexOf(' ' + f.txt + ' ') !== -1) { m = f.total * 1.25; ratio = 1; }       // la frase aparece completa
                else { m = 0; f.toks.forEach((t, i) => { m += f.w[i] * afinidad(t, toks); }); ratio = m / f.total; }
                const s = m * r.peso;
                if (s > bs) { bs = s; br = ratio; }
            });
            if (br >= 0.5 && bs >= 0.45) {
                if (bs > ms + 1e-9 || (Math.abs(bs - ms) < 1e-9 && br > mr)) { mejor = r; ms = bs; mr = br; }
            } else if (bs > ss && bs >= 0.25 && r.peso >= 1 && !r.tras.length && !r.accion) { sug = r; ss = bs; }
        });
        return { nodo: mejor, sug: mejor ? null : sug };
    }
    function noEntendido(sug) {
        const b = NOENT || { texto: ['No entendí eso.'], alts: [], pensandoMs: 0, pasos: [], atajos: [] };
        const n = Object.assign(nodoNuevo(0), { texto: b.texto.slice(), alts: b.alts || [], pensandoMs: b.pensandoMs, pasos: b.pasos, atajos: b.atajos.slice(), noent: true });
        const t = sug ? limpio(sug.titulo) : '';
        if (t) {
            n.texto.splice(1, 0, '¿Quisiste decir [' + t + ']?');
            const a = nodoNuevo(0); a.nombre = t; a.dice = sug.titulo; a.fn = () => responder(sug); n.atajos.push(a);
        }
        return n;
    }

    /* ---------- Datos dinámicos ---------- */
    function dinamico(s) {
        return s.replace(/\{(usuario|nombre|hora|fecha|listaapps)\}/g, (m, k) => {
            const d = new Date(), P = window.Pichisoft, nom = limpio(P && P.user && P.user.name);
            if (k === 'hora') return d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
            if (k === 'fecha') return d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            if (k === 'listaapps') return APPS.join(', ');
            return k === 'usuario' ? (nom || 'usuario') : (nom || '(TU-NOMBRE-DE-USUARIO-EXACTO)');
        });
    }

    /* ---------- Formulario ---------- */
    const FKEY = /^\s*(pregunta|opci[oó]n|dice|rechazo|final|asunto|pensando):[ \t]?(.*)$/i;
    function parsearForm(src) {
        const F = { preguntas: [], final: [], asunto: 'Postulación al Equipo Pichisoft', pensandoMs: 1500 };
        let qq = null, o = null, cur = null;
        String(src).split(/\r?\n/).forEach(raw => {
            if (/^\s*\/\//.test(raw)) return;
            const m = raw.match(FKEY);
            if (!m) { if (raw.trim() && cur) cur.push(raw.trim()); return; }
            const k = m[1].toLowerCase().replace('ó', 'o'), v = m[2].trim(); cur = null;
            if (k === 'asunto') F.asunto = v;
            else if (k === 'pensando') { const x = parseFloat(v.replace(',', '.')); if (x > 0) F.pensandoMs = x * 1000; }
            else if (k === 'final') { F.final = v ? [v] : []; cur = F.final; }
            else if (k === 'pregunta') { qq = { texto: v, opciones: [] }; o = null; F.preguntas.push(qq); }
            else if (k === 'opcion') { if (!qq) return; o = { nombre: v, dice: '', rechazo: [] }; qq.opciones.push(o); }
            else if (k === 'dice') { if (o) o.dice = v; }
            else if (k === 'rechazo') { if (o) { o.rechazo = v ? [v] : []; cur = o.rechazo; } }
        });
        F.preguntas = F.preguntas.filter(x => x.opciones.length);
        return F;
    }
    const FORM_DEF = parsearForm(FORMULARIO);
    let FORM = null;                          // { resp: [ {p, r}, ... ], activo: bool }
    const nodoTexto = texto => Object.assign(nodoNuevo(0), { texto: texto, pensandoMs: FORM_DEF.pensandoMs });

    function urlFormulario() {
        const P = window.Pichisoft, u = (P && P.user) || {}, nombre = u.name || 'Usuario', uid = (P && P.uid) || 'No disponible';
        const L = ['Hola, Equipo Pichisoft. Dejo este formulario mío hecho por la rAI.', '', 'Nombre de usuario: ' + nombre, 'UID: ' + uid, ''];
        ((FORM && FORM.resp) || []).forEach((x, i) => { if (x) L.push('Pregunta ' + (i + 1) + ': ' + x.p, 'Respuesta: ' + x.r, ''); });
        L.push('Saludos cordiales,', nombre);
        return GMAIL + '&su=' + encodeURIComponent(FORM_DEF.asunto) + '&body=' + encodeURIComponent(L.join('\n'));
    }
    function iniciarForm() {
        if (!FORM_DEF.preguntas.length) { responder(nodoTexto(['(El formulario todavía no está configurado.)'])); return; }
        FORM = { resp: [], activo: true }; preguntar(0);
    }
    function preguntar(i) {
        const P = FORM_DEF.preguntas, qq = P[i];
        const n = nodoTexto(['## Pregunta ' + (i + 1) + ' de ' + P.length, qq.texto].concat(qq.opciones.map(o => '- [' + o.nombre + ']')));
        n.atajos = qq.opciones.map(o => {
            const a = nodoNuevo(0); a.nombre = o.nombre; a.dice = o.dice || o.nombre;
            a.ok = () => !!FORM && FORM.activo && FORM.resp.length === i;          // ignora botones de preguntas viejas
            a.fn = () => elegir(i, o);
            return a;
        });
        responder(n);
    }
    function elegir(i, o) {
        FORM.resp[i] = { p: FORM_DEF.preguntas[i].texto, r: o.nombre };
        if (o.rechazo.length) { FORM = null; responder(nodoTexto(o.rechazo)); }
        else if (i + 1 < FORM_DEF.preguntas.length) preguntar(i + 1);
        else { FORM.activo = false; responder(nodoTexto(FORM_DEF.final)); }
    }

    /* ---------- Render de texto enriquecido (seguro: todo con textContent) ---------- */
    const RX = /\{(panel|copiar):([^}]*)\}|\{apps\}|\[([^\]]+)\]\(([^)\s]+)\)|\[([^\]]+)\]|\*\*(.+?)\*\*|[`~]([^`~]+)[`~]|\*([^*]+)\*/;

    function copiar(txt, span) {
        const ok = () => { span.textContent = '¡Copiado!'; setTimeout(() => { span.textContent = 'Copiar'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok);
        else { const t = el('textarea'); t.value = txt; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (e) { } t.remove(); ok(); }
    }

    function inline(txt, dest, full, ctx) {
        const rx = new RegExp(RX.source, 'g');
        let last = 0, m;
        while ((m = rx.exec(txt))) {
            if (m.index > last) dest.append(txt.slice(last, m.index));
            last = rx.lastIndex;
            if ((m[1] || m[3] || m[5] || m[0] === '{apps}') && !full) { dest.append(m[0]); continue; }   // el usuario no puede poner botones ni links
            if (m[0] === '{apps}') {
                APPS.forEach(a => {
                    const b = el('button', 'pai-chipb', a); b.type = 'button';
                    b.onclick = () => enviarTexto('Sobre ' + a + '.'); dest.append(b);
                });
            } else if (m[1] === 'panel') {
                const p = m[2].split('|'), k = p[0].trim(), info = PANELES[k];
                const b = el('button', 'pai-chipb pai-panelb', ((p[1] || '').trim() || (info && info.n) || k));
                b.type = 'button'; b.onclick = () => abrirPanel(k); dest.append(b);
            } else if (m[1] === 'copiar') {
                const w = el('span', 'pai-copy'), c = el('code', null, m[2].trim()), b = el('button', 'pai-copyb'), i = el('i', 'pai-ico'), s = el('span', null, 'Copiar');
                b.type = 'button'; i.style.setProperty('--ic', mask(ICON_COPY)); b.append(i, s);
                b.onclick = () => copiar(m[2].trim(), s);
                w.append(c, b); dest.append(w);
            } else if (m[3]) {
                const href = m[4] === 'gmail' ? GMAIL : m[4] === 'formulario' ? urlFormulario() : m[4];
                if (/^https?:\/\//i.test(href)) {
                    const a = el('a', null, m[3]); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; dest.append(a);
                } else dest.append(m[0]);
            } else if (m[5]) {
                const at = ctx && ctx.atajos.find(a => norm(a.nombre) === norm(m[5]));
                if (at) { const b = el('button', 'pai-chipb', m[5]); b.type = 'button'; b.onclick = () => enviarNodo(at); dest.append(b); }
                else { console.warn('[PichisoftAI] Falta definir el atajo: ' + m[5]); dest.append(m[0]); }
            } else if (m[6] != null) { const s = el('strong'); inline(m[6], s, full, ctx); dest.append(s); }
            else if (m[7] != null) dest.append(el('code', 'pai-mono', m[7]));
            else if (m[8] != null) { const s = el('em'); inline(m[8], s, full, ctx); dest.append(s); }
        }
        if (last < txt.length) dest.append(txt.slice(last));
    }

    function bloques(L, dest, ctx) {
        let i = 0;
        while (i < L.length) {
            const l = L[i];
            if (/^\s*\|/.test(l)) {
                const filas = [];
                while (i < L.length && /^\s*\|/.test(L[i])) { filas.push(L[i]); i++; }
                const t = el('table', 'pai-tbl'); let primera = true;
                filas.forEach(f => {
                    if (/^[\s|:-]+$/.test(f) && f.indexOf('-') !== -1) return;
                    const tr = el('tr');
                    f.trim().replace(/^\||\|$/g, '').split('|').forEach(c => { const td = el(primera ? 'th' : 'td'); inline(c.trim(), td, true, ctx); tr.append(td); });
                    primera = false; t.append(tr);
                });
                dest.append(t); continue;
            }
            if (/^\s*-\s+/.test(l)) {
                const ul = el('ul', 'pai-ul');
                while (i < L.length && /^\s*-\s+/.test(L[i])) { const li = el('li'); inline(L[i].replace(/^\s*-\s+/, ''), li, true, ctx); ul.append(li); i++; }
                dest.append(ul); continue;
            }
            i++;
            if (!l.trim()) continue;
            if (/^---+$/.test(l.trim())) { dest.append(el('div', 'pai-gap', '\u00a0')); continue; }
            let d;
            if (/^##\s+/.test(l)) { d = el('div', 'pai-t2'); inline(l.replace(/^##\s+/, ''), d, true, ctx); }
            else if (/^#\s+/.test(l)) { d = el('div', 'pai-t1'); inline(l.replace(/^#\s+/, ''), d, true, ctx); }
            else { d = el('div', 'pai-p'); inline(l, d, true, ctx); }
            dest.append(d);
        }
    }

    /* ---------- Escritura progresiva (rAF, sin timers pesados) ---------- */
    function revelar(root) {
        return new Promise(res => {
            const nodos = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            while (w.nextNode()) { const n = w.currentNode, a = Array.from(n.data); nodos.push({ n, a, k: 0 }); }
            root.querySelectorAll('*').forEach(e => e.classList.add('pai-x'));
            nodos.forEach(o => { o.n.data = ''; });
            let i = 0, acc = 0, prev = performance.now();
            const mostrar = n => { for (let p = n.parentNode; p && p !== root; p = p.parentNode) if (p.classList) p.classList.remove('pai-x'); };
            function frame(now) {
                acc += (now - prev) / 1000 * CFG.caracteresPorSegundo; prev = now;
                let k = Math.floor(acc); acc -= k;
                while (k > 0 && i < nodos.length) {
                    const o = nodos[i];
                    if (o.k === 0) mostrar(o.n);
                    const take = Math.min(o.a.length - o.k, k);
                    o.n.data += o.a.slice(o.k, o.k + take).join(''); o.k += take; k -= take;
                    if (o.k >= o.a.length) i++;
                }
                log.scrollTop = log.scrollHeight;
                if (i < nodos.length) requestAnimationFrame(frame); else res();
            }
            requestAnimationFrame(frame);
        });
    }

    /* ---------- "Pensando..." ---------- */
    function pensar(holder, n) {
        const ms = n.pensandoMs || CFG.pensandoMs, pasos = n.pasos;
        const wrap = el('div', 'pai-think'); holder.append(wrap);
        log.scrollTop = log.scrollHeight;
        if (!pasos.length) {
            wrap.append(el('span', 'pai-live', 'Pensando...'));
            return new Promise(r => setTimeout(() => { wrap.remove(); r(); }, ms));
        }
        const b = el('button', 'pai-think-b'), t = el('span', 'pai-live', 'Pensando...'), lista = el('div', 'pai-steps');
        b.type = 'button'; b.append(t); wrap.append(b, lista);
        b.onclick = () => { lista.classList.toggle('open'); b.classList.toggle('open'); log.scrollTop = log.scrollHeight; };
        const tms = [];
        pasos.forEach((s, i) => tms.push(setTimeout(() => { lista.append(el('div', null, s)); }, Math.floor(ms * i / pasos.length))));
        return new Promise(r => setTimeout(() => {
            tms.forEach(clearTimeout);
            if (lista.children.length < pasos.length) { lista.textContent = ''; pasos.forEach(s => lista.append(el('div', null, s))); }
            t.className = ''; t.textContent = 'Pensó durante ' + Math.round(ms / 1000) + ' s';
            r();
        }, ms));
    }

    /* ---------- Chat ---------- */
    let modal = null, log = null, inp = null, card = null, busy = false;

    function mostrarUsuario(txt) {
        const d = el('div', 'pai-msg pai-user'); inline(txt, d, false, null); log.append(d); log.scrollTop = log.scrollHeight;
    }
    function bienvenida() {
        const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div'), n = nodoNuevo(0);
        bloques(CFG.bienvenida.map(dinamico), cuerpo, n); msg.append(cuerpo); log.append(msg);
    }
    const HIST = [];

    function limpiarChat() {
        if (busy || !log) return;
        HIST.length = 0;
        log.textContent = ''; FORM = null; ultimoId = null; ultimoNodo = null; bienvenida();
    }

    /* ---------- Llamada a la IA real (Gemini a través del Worker) ---------- */
    async function getIdToken() {
        const vias = [
            () => {
                const a = window.PichisoftFirebase && window.PichisoftFirebase.auth;
                return a && a.currentUser && a.currentUser.getIdToken();
            },
            () => {
                const P = window.Pichisoft;
                return P && typeof P.getIdToken === 'function' && P.getIdToken();
            }
        ];
        for (const v of vias) {
            try { const t = await v(); if (t) return t; } catch (e) { }
        }
        return '';
    }

    async function preguntarIA(texto) {
        const nombre = (window.Pichisoft && window.Pichisoft.user && window.Pichisoft.user.name) || 'usuario';
        try {
            const idToken = await getIdToken();
            const res = await fetch(CFG.workerUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: texto, history: HIST.slice(-8), userName: nombre, idToken })
            });
            const data = await res.json();
            const reply = data.reply || data.error || 'No pude obtener respuesta de la IA.';
            if (data.reply) HIST.push({ role: 'user', content: texto }, { role: 'assistant', content: data.reply });
            return reply;
        } catch (e) {
            console.error(e);
            return 'No tengo conexión con la IA en este momento. Puedes intentar de nuevo o escribir "ayuda".';
        }
    }

    function enviarTexto(txt) {
        txt = (txt || '').trim(); if (!txt || busy) return;
        if (FORM && FORM.activo) {            // formulario en curso: acepta escribir la opción o "cancelar"
            const i = FORM.resp.length, P = FORM_DEF.preguntas[i], nt = norm(txt);
            const o = P && P.opciones.find(x => norm(x.nombre) === nt || (x.dice && norm(x.dice) === nt));
            mostrarUsuario(txt);
            if (o) elegir(i, o);
            else if (/^(cancelar|cancela|salir)$/.test(nt)) { FORM = null; responder(nodoTexto(['Formulario cancelado. Si quieres retomarlo, toca "Trabaja con nosotros".'])); }
            else responder(nodoTexto(['Elige una de las opciones de la pregunta, o escribe "cancelar" para salir del formulario.']));
            return;
        }
        const r = buscar(txt);
        if (r.nodo && r.nodo.accion === 'borrar') { limpiarChat(); return; }
        mostrarUsuario(txt);

        // Si el motor local encontró una buena respuesta → usamos esa
        if (r.nodo && !r.nodo.noent && norm(txt).split(' ').length <= 6) {
            responder(r.nodo);
            return;
        }

        // Si no entendió → preguntamos a la IA real
        responderConIA(txt);
    }
    function enviarNodo(n) {                  // botón rápido o atajo
        if (busy || (n.ok && !n.ok())) return;
        mostrarUsuario(n.dice || n.nombre);
        if (n.fn) n.fn(); else responder(n);
    }
    async function responder(n) {
        busy = true; card.classList.add('busy');
        let inicia = false;
        try {
            for (let h = 0; n && n.ir && REG[n.ir] && h < 5; h++) n = REG[n.ir];                  // "ir:" reutiliza otra respuesta
            if (n && n.accion === 'repetir') n = ultimoNodo || nodoTexto(['Todavía no te dije nada para repetir.']);
            inicia = !!(n && n.iniciaForm);
            if (!n || !n.texto.length) n = SIN_CONFIGURAR;
            else { ultimoId = n.id || null; if (!n.noent) ultimoNodo = n; }
            const vars = [n.texto].concat(n.alts || []).filter(a => a.length);
            const lineas = vars[Math.floor(Math.random() * vars.length)].map(dinamico);
            const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div');
            log.append(msg);
            await pensar(msg, n);
            msg.append(cuerpo); bloques(lineas, cuerpo, n);
            await revelar(cuerpo);
        } catch (e) { console.error(e); }
        busy = false; card.classList.remove('busy');
        if (inicia) iniciarForm();
    }
    async function responderConIA(textoUsuario) {
        busy = true;
        card.classList.add('busy');

        const msg = el('div', 'pai-msg pai-ai');
        const cuerpo = el('div');
        log.append(msg);

        // Mostramos "Pensando..."
        const think = el('div', 'pai-think');
        think.append(el('span', 'pai-live', 'Pensando con la IA...'));
        msg.append(think);
        log.scrollTop = log.scrollHeight;

        try {
            const respuesta = await preguntarIA(textoUsuario);
            think.remove();

            // Convertimos la respuesta de Gemini a líneas para el motor de formato
            const lineas = respuesta.split('\n');
            msg.append(cuerpo);
            bloques(lineas, cuerpo, nodoNuevo(0));
            await revelar(cuerpo);
        } catch (e) {
            think.remove();
            cuerpo.textContent = 'Ocurrió un error al consultar la IA.';
            msg.append(cuerpo);
            console.error(e);
        }

        busy = false;
        card.classList.remove('busy');
    }
    function abrirPanel(k) {
        const p = PANELES[k]; if (!p) return;
        cerrar(); setTimeout(() => { try { p.run(); } catch (e) { console.error(e); } }, 80);
    }
    function envolver(m) {
        const s = inp.selectionStart, e = inp.selectionEnd, v = inp.value;
        inp.value = v.slice(0, s) + m + v.slice(s, e) + m + v.slice(e);
        const pos = s === e ? s + m.length : e + m.length * 2;
        inp.focus(); inp.setSelectionRange(pos, pos);
    }

    const CSS = `
#pai-modal .pai-card{display:flex;flex-direction:column;width:min(680px,94vw);height:min(82vh,740px);max-height:92vh;padding:0;overflow:hidden;background:#0d0d0d;border:1px solid var(--gold,#d4af37);border-radius:16px}
#pai-modal .pf-header{flex:none}
.pai-desc{flex:none;padding:10px 18px;font-size:.85rem;color:#bdbdbd;border-bottom:1px solid #262626}
.pai-log{flex:1;min-height:0;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}
.pai-msg{max-width:90%;padding:10px 13px;border-radius:14px;font-size:.92rem;line-height:1.5;word-break:break-word;user-select:text;-webkit-user-select:text}
.pai-user{align-self:flex-end;background:#2a2412;border:1px solid var(--gold,#d4af37);color:#fff;border-bottom-right-radius:4px}
.pai-ai{align-self:flex-start;background:#171717;border:1px solid #2c2c2c;color:#e8e8e8;border-bottom-left-radius:4px}
.pai-x{display:none!important}
.pai-t1{font-size:1.15rem;font-weight:bold;color:var(--gold2,#f1d98a);margin:2px 0 6px}
.pai-t2{font-size:.98rem;font-weight:bold;color:var(--gold,#d4af37);margin:8px 0 4px}
.pai-p{margin:0 0 6px}
.pai-gap{line-height:.9}
.pai-ul{margin:4px 0 6px;padding-left:20px}
.pai-ai a{color:var(--gold2,#f1d98a);text-decoration:underline}
.pai-msg code,.pai-copy code{font-family:ui-monospace,Consolas,"Courier New",monospace}
.pai-mono{background:#0a0a0a;border:1px solid #333;border-radius:5px;padding:1px 5px;font-size:.86em}
.pai-copy{display:inline-flex;align-items:center;gap:8px;max-width:100%;background:#0a0a0a;border:1px solid #333;border-radius:8px;padding:3px 4px 3px 10px;margin:2px 0}
.pai-copy code{font-size:.85rem;color:#fff;word-break:break-all}
.pai-copyb,.pai-chipb,.pai-q,.pai-f,.pai-send,.pai-think-b{font-family:inherit;cursor:pointer}
.pai-copyb{display:inline-flex;align-items:center;gap:5px;background:#1d1d1d;border:1px solid var(--gold,#d4af37);color:var(--gold2,#f1d98a);border-radius:6px;padding:3px 8px;font-size:.74rem;font-weight:bold}
.pai-copyb:hover{background:var(--gold,#d4af37);color:#111}
.pai-ico{width:14px;height:14px;display:block;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat}
.pai-chipb{display:inline-block;margin:2px 3px 2px 0;padding:2px 11px;border-radius:999px;border:1px solid var(--gold,#d4af37);background:#1d1a10;color:var(--gold2,#f1d98a);font-size:.88em;font-weight:bold}
.pai-chipb:hover{background:var(--gold,#d4af37);color:#111}
.pai-panelb::after{content:" ↗"}
.pai-tbl{display:block;overflow-x:auto;max-width:100%;border-collapse:collapse;margin:6px 0;font-size:.85rem}
.pai-tbl th,.pai-tbl td{border:1px solid #333;padding:5px 10px;text-align:left}
.pai-tbl th{background:#222;color:var(--gold2,#f1d98a)}
.pai-think{font-size:.82rem;color:#8a8a8a;margin-bottom:4px}
.pai-think-b{background:none;border:0;color:#9a9a9a;padding:0;font-size:inherit;display:inline-flex;align-items:center;gap:6px}
.pai-think-b::after{content:"▾";font-size:.8em;transition:transform .15s}
.pai-think-b.open::after{transform:rotate(180deg)}
.pai-live{animation:pai-pulse 1.2s ease-in-out infinite}
@keyframes pai-pulse{50%{opacity:.35}}
.pai-steps{display:none;margin:6px 0 4px;padding-left:10px;border-left:2px solid #333;color:#777;font-size:.8rem;line-height:1.6}
.pai-steps.open{display:block}
.pai-quick{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px 0;max-height:96px;overflow-y:auto}
.pai-q{padding:5px 12px;border-radius:999px;border:1px solid #3a3a3a;background:#161616;color:#ddd;font-size:.8rem}
.pai-q:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-row{flex:none;display:flex;align-items:center;gap:6px;padding:10px 14px 14px}
.pai-f{width:30px;height:36px;border-radius:8px;border:1px solid #333;background:#161616;color:#ddd;font-size:.9rem;padding:0;display:flex;align-items:center;justify-content:center}
.pai-f:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-row input{flex:1;min-width:0;background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:9px 12px;font:16px Verdana,sans-serif;outline:0}
.pai-row input:focus{border-color:var(--gold,#d4af37)}
.pai-send{width:38px;height:38px;border:0;border-radius:10px;background:linear-gradient(135deg,var(--gold2,#f1d98a),var(--gold,#d4af37));color:#1a1405;display:flex;align-items:center;justify-content:center;padding:0}
.pai-send .pai-ico{width:17px;height:17px}
.pai-card.busy .pai-q,.pai-card.busy .pai-send,.pai-card.busy .pai-clear{opacity:.5;pointer-events:none}
`;

    function crear() {
        if (modal) return;
        const st = el('style'); st.textContent = CSS; document.head.append(st);
        modal = el('div', 'pf-modal'); modal.id = 'pai-modal'; modal.setAttribute('translate', 'no');
        modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = '<div class="pf-card pai-card"><div class="pf-header"><h2></h2>' +
            '<button class="pf-close" type="button" aria-label="Cerrar ventana">✕</button></div>' +
            '<div class="pai-desc"></div><div class="pai-log"></div><div class="pai-quick"></div>' +
            '<div class="pai-row"><button class="pai-f pai-clear" type="button" aria-label="Borrar chat" title="Borrar chat"><i class="pai-ico"></i></button>' +
            '<button class="pai-f" type="button" data-m="**" aria-label="Negrita"><b>B</b></button>' +
            '<button class="pai-f" type="button" data-m="*" aria-label="Cursiva"><i>I</i></button>' +
            '<button class="pai-f" type="button" data-m="~" aria-label="Monoespaciado"><span style="font-family:monospace">&lt;/&gt;</span></button>' +
            '<input type="text" autocomplete="off" spellcheck="false"><button class="pai-send" type="button" aria-label="Enviar"><i class="pai-ico"></i></button></div></div>';
        document.body.append(modal);
        card = modal.querySelector('.pai-card'); log = modal.querySelector('.pai-log'); inp = modal.querySelector('input');
        modal.querySelector('h2').textContent = CFG.nombre;
        modal.querySelector('.pai-desc').textContent = CFG.descripcion;
        inp.placeholder = CFG.placeholder;
        modal.querySelector('.pai-send .pai-ico').style.setProperty('--ic', mask(ICON_SEND));
        modal.querySelector('.pai-clear .pai-ico').style.setProperty('--ic', mask(ICON_TRASH));
        const quick = modal.querySelector('.pai-quick');
        if (!ACCIONES.length) quick.style.display = 'none';
        ACCIONES.forEach(n => {
            const b = el('button', 'pai-q', n.nombre); b.type = 'button';
            b.onclick = () => enviarNodo(n); quick.append(b);
        });
        modal.querySelector('.pf-close').onclick = cerrar;
        modal.addEventListener('click', e => { if (e.target === modal) cerrar(); });
        modal.querySelectorAll('.pai-f[data-m]').forEach(b => b.onclick = () => envolver(b.dataset.m));
        modal.querySelector('.pai-clear').onclick = limpiarChat;
        const enviar = () => { if (busy) return; const v = inp.value; inp.value = ''; enviarTexto(v); inp.focus(); };
        modal.querySelector('.pai-send').onclick = enviar;
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); enviar(); } });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && abierto()) cerrar(); });
    }
    const abierto = () => !!(modal && modal.classList.contains('open'));
    function abrir() {
        crear();
        modal.classList.add('open');
        document.documentElement.style.overflow = 'hidden';
        if (!log.children.length) bienvenida();
        setTimeout(() => inp.focus(), 50);
    }
    function cerrar() {
        if (!modal) return;
        modal.classList.remove('open');
        document.documentElement.style.overflow = '';
    }

    /* ---------- Botones (solo con cuenta): barra de íconos (Interfaz optimizada) y panel de abajo (otras interfaces) ---------- */
    let usuario = false;
    function quitarBotones() {
        document.querySelectorAll('.pai-btn,.pai-sep,#pf-ai').forEach(e => e.remove());
    }
    function sincronizar() {
        if (!usuario) { quitarBotones(); cerrar(); return true; }
        const bar = document.getElementById('ps-obar'), pie = document.getElementById('pf-consola');
        if (bar && !bar.querySelector('.pai-btn')) {
            const s = el('span', 'ps-ob-s pai-sep'), b = el('button', 'ps-ob-b pai-btn'), i = el('i');
            b.type = 'button'; b.setAttribute('aria-label', CFG.tooltip); b.dataset.tip = CFG.tooltip;
            i.setAttribute('aria-hidden', 'true'); i.style.setProperty('--ic', mask(ICON_AI));
            b.append(i); b.onclick = abrir; bar.append(s, b);
        }
        if (pie && !document.getElementById('pf-ai')) {
            const b = el('button', 'pf-btn', CFG.nombre); b.id = 'pf-ai'; b.type = 'button'; b.title = CFG.tooltip;
            b.onclick = abrir; pie.after(b);
        }
        return !!(bar && pie);
    }
    function iniciar() {
        const P = window.Pichisoft;
        if (P && typeof P.onAuth === 'function') P.onAuth(u => { usuario = !!u; sincronizar(); });
        else usuario = !!(P && P.user);

        // En lugar de detenerse, revisa cada 1 segundo para siempre.
        // Es una operación súper liviana y asegura que el botón vuelva si se recarga la barra.
        setInterval(sincronizar, 1000);
    }
    iniciar();

    window.PichisoftAI = { abrir, cerrar, acciones: ACCIONES.map(n => n.nombre) };
})();
