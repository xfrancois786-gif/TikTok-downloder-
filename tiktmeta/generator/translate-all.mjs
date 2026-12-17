// Comprehensive translation update for all 9 non-EN locales
// Run with: node translate-all.mjs

import fs from 'node:fs';

const LOCALES = ['es', 'fr', 'pt', 'de', 'ar', 'hi', 'zh', 'ja', 'ru'];

const TRANSLATIONS = {
  es: {
    // --- Features (8) ---
    features: [
      { icon: 'video', title: 'Sin Marca de Agua — MP4 Limpio', text: 'Obtienes la versión original del creador — el mismo archivo limpio que TikTok reproduce dentro de la app, no la copia con logo que genera el botón Guardar. Está listo para tu archivo personal o para re-editar tu propio contenido, sin superposición que recortar o cubrir. Elimina la marca de agua al instante.' },
      { icon: 'zap', title: 'Calidad HD / 1080p', text: 'El archivo se descarga exactamente como se publicó, sin recompresión. Si el creador subió 1080p, obtienes 1080p; si filmaron en 720p, ese es el techo real. Lo que ves en la app es lo que guardas, sin paso intermedio que degrade la imagen.' },
      { icon: 'music', title: 'Extracción de Audio MP3 y Sonidos', text: 'Extrae la pista de audio de cualquier video de TikTok como archivo MP3 de alta calidad. Guarda música, locuciones o sonidos para escuchar offline o remezclar — gratis, sin iniciar sesión.' },
      { icon: 'image', title: 'Compatibilidad con Presentaciones, Fotos y Carruseles', text: 'Descarga presentaciones y carruseles de TikTok como imágenes individuales (JPG/PNG). Cada foto se guarda en su resolución original sin marca de agua, lista para tu galería o edición.' },
      { icon: 'user-check', title: 'Gratis, Sin Registro, Sin Inicio de Sesión', text: 'Sin cuentas, sin suscripciones, sin cargos por descarga. Guarda tu contenido las veces que necesites, siempre gratis. Solo aplicamos una ligera protección anti-abuso que el uso normal nunca nota, así la herramienta sigue rápida y disponible para todos.' },
      { icon: 'globe', title: 'Funciona en Todas Partes — Herramienta Online', text: 'iPhone, Android, Windows, Mac, Linux y Chromebook. Cualquier navegador moderno funciona, sin apps ni extensiones que instalar. La misma interfaz cubre todos los dispositivos, online y gratis.' },
      { icon: 'shield', title: 'Privacidad Primero', text: 'No almacenamos tus descargas, no rastreamos tus enlaces, no requerimos datos personales. El video va directo del CDN de TikTok a tu dispositivo. Nuestra analítica es anónima y agregada, sin perfiles.' },
      { icon: 'file-text', title: 'Video a Texto — Subtítulos y SRT', text: 'Extrae subtítulos, transcripciones o subtítulos SRT de cualquier video de TikTok. Útil para accesibilidad, traducción, investigación o reutilizar el contenido hablado en posts de blog y notas.' }
    ],
    // --- FAQ (8) ---
    faq: [
      ['¿Es legal descargar videos de TikTok?', 'La herramienta solo permite descargar contenido público de TikTok — el mismo contenido que cualquiera puede ver sin iniciar sesión. Guardar un video para uso personal, como verlo offline o guardarlo como referencia, es una práctica extendida. Lo que puede infringir derechos de autor es republicar el contenido de otro como propio o explotarlo comercialmente sin permiso. El consejo es siempre el mismo: uso personal, credita al autor si compartes, y obtén permiso explícito del creador cuando haya uso comercial.'],
      ['¿Necesito crear una cuenta o instalar algo?', 'No. Todo es basado en web y no requiere instalación. Pegá el enlace y la descarga empieza automáticamente — sin apps, sin extensiones, sin registro.'],
      ['¿Almacenan mis videos en sus servidores?', 'No. No guardamos nada que descargues. El archivo viaja directo del CDN de TikTok a tu dispositivo. Cuando cerrás la pestaña, no queda registro de lo que buscaste.'],
      ['¿En qué calidad se descargan los videos?', 'La mejor calidad que TikTok sirve para ese video — sin recompresión. Si el original es 1080p, te llevas 1080p. Si es 720p, ese es el límite real; ningún descargador puede inventar resolución que no existe.'],
      ['¿Funciona en EE. UU. y otros países?', 'Sí. Funciona en Estados Unidos, Reino Unido, Canadá, Australia, España, México, Argentina, Colombia y todos los países donde TikTok sirve el contenido. No aplicamos bloqueos geográficos ni límites por región.'],
      ['¿Qué hago si la descarga no inicia?', 'Verificá que el video sea público y que el enlace apunte a una publicación concreta, no a un perfil. En iPhone usá Safari, que es el navegador que gestiona descargas en iOS. Si nada pasa al tocar Descargar, tu navegador probablemente lo bloqueó; buscá el aviso junto a la barra de direcciones y permitilo. Como último recurso, copiá el enlace otra vez desde el botón Compartir de TikTok y repetí el proceso.'],
      ['¿Por qué algunos videos de TikTok solo se descargan con marca de agua?', 'Cuando un creador sube un video, TikTok puede exponer solo una versión con marca de agua para esa publicación (por ejemplo, en ciertas regiones, duets, stitches o contenido con restricción de edad). TikNoWatermark.app devuelve el archivo de mayor calidad y más limpio que TikTok realmente sirve para ese enlace — no puede crear una copia sin marca de agua que TikTok nunca proporcionó. Si el resultado sigue mostrando la marca, ese es el archivo de origen que TikTok entregó, no una limitación de esta herramienta. A veces copiar el enlace otra vez desde la app o esperar un rato lo resuelve. Probar un mirror distinto o la subida original del creador es la única forma de obtener una versión limpia en ese caso.'],
      ['¿Funciona con videos o cuentas privadas?', 'No, y es una decisión deliberada, no un hueco técnico que vayamos a arreglar. La herramienta solo accede a lo que TikTok sirve públicamente sin iniciar sesión. Si un creador puso su cuenta en privada o limitó un video a amigos, esa configuración de privacidad se respeta. Lo mismo para videos borrados: como no guardamos copias de nada, si el contenido ya no está en TikTok, no hay nada que descargar.']
    ],
    // --- catCopy.video.steps ---
    catCopySteps: [
      ['Abrir TikTok', 'Encontrá el video, presentación, carrusel de fotos o historia que quieras guardar en la app o en tiktok.com.'],
      ['Copiar el enlace', 'Toca Compartir → Copiar enlace. Los enlaces cortos vm.tiktok.com y vt.tiktok.com también funcionan.'],
      ['Pegar y descargar', 'Pegá la URL arriba — la descarga empieza automáticamente, luego elegí HD MP4, audio MP3 o imágenes.']
    ],
    // --- metaDescription ---
    metaDescription: 'Descargador de TikTok gratis: guarda videos, fotos y contenido sin marca de agua en calidad HD, más MP3. Sin registro ni app; pegá un enlace.',
    // --- guide.sections (7) ---
    guide: {
      sections: [
        { h: '¿Por Qué Guardar Videos de TikTok?', p: 'El caso más común son los propios creadores. Quieren una copia de sus videos en calidad original para repostear en Reels o Shorts sin el logo de otra plataforma estampado encima, o simplemente para mantener un backup por si alguna vez pierden el acceso a su cuenta. TikTok no ofrece una forma cómoda de exportar tu propio contenido limpio, y un descargador cubre ese hueco.\n\nTambién hay usos cotidianos. Profesores guardan material para pasar en clase sin depender del Wi-Fi, la gente colecciona recetas, rutinas de ejercicio o tutoriales, y cualquiera que quiera conservar un video de referencia antes de que su autor lo borre. Esa es toda la idea: pegá un enlace, buscá, descargá.' },
        { h: 'Descargar Sin Marca de Agua', p: 'Aquí está el detalle que casi nadie explica. Cuando usás el botón Guardar video dentro de la app, TikTok genera una copia con el logo y el @usuario quemados en la imagen. Pero la versión que se reproduce dentro de la app — la que el creador subió de verdad — no lleva esa capa. Un descargador localiza precisamente ese archivo original y lo entrega tal cual: sin recodificar, sin recortar, nada añadido.\n\nPor eso sin marca de agua no significa borrar el logo con trucos de edición, que siempre dejan manchas o parches borrosos. Significa que descargás la versión limpia que ya existía en los servidores de TikTok. El video sale listo para editar, archivar o lo que necesites.' },
        { h: 'Funciona en EE. UU., Reino Unido y en Todas Partes', p: 'Estados Unidos, Reino Unido, Canadá, Australia, Irlanda, Nueva Zelanda, Filipinas y todos los demás países donde TikTok sirve el contenido. Funciona en tu móvil (iPhone o Android) o en tu computadora (PC Windows, Mac o Chromebook). No aplicamos bloqueos geográficos ni límites por región.\n\nLa única excepción es un creador que restringió su video a ciertos países. Esa restricción se mantiene, porque viene de TikTok, no de nosotros. Todo lo demás está abierto, así que podés descargar desde donde estés.' },
        { h: 'Cómo Funciona Por Debajo', p: 'Sin misterio. Cuando pegás un enlace, la herramienta busca la publicación igual que lo haría tu navegador y lee los datos que TikTok expone públicamente para que el post se pueda reproducir. Entre esos datos está la dirección del archivo de video original — el mismo que la app streamea cuando mirás el TikTok.\n\nLa herramienta te entrega ese archivo tal cual, sin recomprimir ni recodificar, por eso la calidad es idéntica a la de la app. No procesamos el video; solo te traemos algo que ya era públicamente accesible. Esto también explica los límites: si TikTok no sirve un contenido abiertamente, nosotros tampoco podemos entregarlo.' },
        { h: '¿Qué Calidad Obtenés Realmente?', p: 'Lo que subió el creador, ni más ni menos. TikTok guarda videos como MP4 con códec H.264, usualmente en vertical 1080 x 1920 cuando se postean desde un móvil reciente. La herramienta localiza la mejor versión disponible de ese archivo, y esa es la que descargás, sin pasos intermedios que degraden la imagen.\n\nAhora la parte honesta. Si el creador filmó en 720p, posteó desde una app de terceros, o TikTok recomprimió la subida, no hay copia 1080p en ningún servidor. Ningún descargador puede mejorar un video más allá de su original — solo entregamos el MP4/HD original sin hacer upscale, que solo infla el tamaño y lo borra.' },
        { h: 'Qué No Puede Hacer', p: 'Videos o cuentas privadas: no, y es deliberado, no una limitación técnica que vayamos a arreglar. Solo accedemos a lo que TikTok sirve públicamente sin loguearse. Si un creador restringe su contenido, esa decisión se respeta. Contenido borrado es igual: si el video ya no está en TikTok, no queda archivo que descargar, porque no guardamos copias de nada.\n\nTampoco sorteamos restricciones de edad o región puestas en un video, y no inventamos resolución que el original nunca tuvo. La herramienta respeta las restricciones de TikTok y solo entrega lo que TikTok sirve públicamente. Estos no son bugs para sortear; son los límites que mantienen la herramienta honesta y segura.' },
        { h: 'Úsalo Responsablemente', p: 'La herramienta facilita descargar contenido público de TikTok. Los usuarios son responsables de cumplir las leyes de copyright y los términos de TikTok. Recomendamos usar el contenido descargado para uso personal, dar crédito al creador original, o pedir permiso para uso comercial. No promovemos la infracción de derechos de autor.' }
      ],
      featuresTitle: '¿Por Qué Elegir TikNoWatermark.app?',
      responsible: 'La herramienta facilita descargar contenido público de TikTok. Los usuarios son responsables de cumplir las leyes de copyright y los términos de TikTok. Recomendamos usar el contenido descargado para uso personal, dar crédito al creador original, o pedir permiso para uso comercial. No promovemos la infracción de derechos de autor.'
    },
    // --- pageBody.howto ---
    howto: {
      stats: [
        { value: '30 seg', label: 'Tiempo promedio' },
        { value: '100%', label: 'Seguro y privado' },
        { value: 'HD', label: 'Calidad máxima' }
      ],
      sections: [
        { h: 'Descargar en 4 Pasos desde Cualquier Dispositivo', p: 'El mismo método funciona en PC, Mac, Android, iPhone y tablets. Solo necesitás un enlace público de TikTok y un navegador.', steps: [
          'Abrí TikTok y encontrá el video, carrusel o historia que quieras guardar, en la app o en tiktok.com.',
          'Copiá el enlace: toca Compartir → Copiar enlace. Los enlaces cortos vm.tiktok.com y vt.tiktok.com también funcionan.',
          'Pegá la URL en el campo de arriba y tocá Buscar para leer la publicación.',
          'Descargá: elegí Video HD, MP3 o imágenes. El archivo va directo a tu dispositivo como MP4, MP3 o JPG/PNG.'
        ]},
        { h: 'En PC (Windows, Mac, Linux)', p: 'El flujo en escritorio es igual en todos los navegadores, y el archivo limpio cae directo en tu editor.', steps: [
          'Abrí tiktok.com en tu navegador (Chrome, Firefox, Edge o Safari) y encontrá el video. Si lo viste en el móvil, enviate el enlace por WhatsApp o Telegram y abrilo en la compu.',
          'Copiá la URL directo de la barra de direcciones, o usá el botón Compartir → Copiar enlace del propio video.',
          'Andá a TikNoWatermark.app, pegá el enlace con Ctrl+V (Cmd+V en Mac), y tocá Buscar.',
          'Elegí Video HD o Audio MP3. El archivo cae en tu carpeta Descargas con extensión .mp4 o .mp3, listo para arrastrar a CapCut, Premiere o DaVinci.',
          'Si el video se abre en una pestaña nueva en lugar de descargar, clic derecho en la imagen y elegí Guardar video como para guardarlo donde quieras.'
        ], tip: 'Tip: el panel de descargas del navegador (Ctrl+J en Windows y Linux) muestra el archivo que acabás de guardar con un acceso directo a su carpeta, por si no lo encontrás.' },
        { h: 'En Android', p: 'Android gestiona las descargas limpiamente por Chrome, y el archivo aparece en tu galería en segundos.', steps: [
          'Abrí TikTok, encontrá el video y toca Compartir → Copiar enlace.',
          'Abrí Chrome (o tu navegador habitual), andá a TikNoWatermark.app, y mantené presionado el campo de búsqueda para elegir Pegar.',
          'Tocá Buscar y elegí tu formato: Video HD (MP4) o Audio MP3. La primera vez, el navegador puede pedir permiso para descargar archivos o acceder al almacenamiento: aceptalo, porque solo pregunta una vez.',
          'El archivo termina en la carpeta Descargas de tu almacenamiento interno. Los videos MP4 aparecen en tu app Galería o Google Photos en cuanto el sistema los indexa, usualmente en segundos.',
          'Si no lo ves en la galería, abrí la app Archivos de tu móvil, andá a Descargas y abrilo desde ahí. También podés moverlo a Películas o DCIM para tenerlo más ordenado.'
        ], tip: 'Tip: descargaste varios archivos seguidos, como las fotos de un carrusel? En Chrome, toca los tres puntos → Descargas para verlos todos sin salir del navegador.' },
        { h: 'En iPhone o iPad', p: 'En iOS, Safari es el navegador que gestiona las descargas correctamente, y el archivo cae en la app Archivos.', steps: [
          'Abrí TikTok, encontrá el video y toca Compartir → Copiar enlace.',
          'Abrí Safari. En iOS, Safari es el navegador que maneja descargas de archivos; otros navegadores pueden no ofrecer la opción de guardar.',
          'Andá a TikNoWatermark.app, mantené presionado el campo de búsqueda, toca Pegar, y luego Buscar.',
          'Elegí Video HD (MP4) o Audio MP3. El archivo se guarda en la app Archivos, en la carpeta Descargas. Desde ahí podés compartirlo, moverlo a Fotos, o enviarlo por AirDrop.'
        ], tip: 'Tip: si Safari te pregunta «¿Permitir descargas de este sitio web?», tocá Permitir. Solo aparece la primera vez.' },
        { h: 'Solución de Problemas', p: 'La mayoría de los problemas se arreglan con uno de estos pasos:', steps: [
          'El video no es público o el enlace apunta a un perfil, no a una publicación concreta.',
          'En iPhone, usá Safari — otros navegadores pueden bloquear la descarga.',
          'El enlace fue copiado incompleto o viene de un acortador tipo bit.ly; copiá de nuevo desde Compartir → Copiar enlace de TikTok.',
          'El video tiene restricción de edad o región impuesta por TikTok; eso no lo podemos sortear.',
          'Probá limpiar la caché del navegador o abrí una pestaña de incógnito.'
        ]}
      ]
    },
    // --- Trust & Transparency (home) ---
    trust: {
      title: 'Confianza y Transparencia',
      body: 'TikNoWatermark.app es un servicio independiente operado desde Santo Domingo, República Dominicana. No está afiliado, patrocinado ni avalado por TikTok ni ByteDance Ltd. El servicio es gratis, no requiere cuenta y no recopila datos personales más allá de analítica estándar anonimizada. Para preguntas, correcciones o solicitudes de retirada, usá la <a href="/contact">página de contacto</a> o revisá nuestra <a href="/privacy-policy">política de privacidad</a> y <a href="/terms-of-service">términos de servicio</a>. Los detalles de metodología y fuentes están en la <a href="/about">página acerca de</a>.',
      fineprint: 'Creado y mantenido por el equipo editorial de TikNoWatermark.app. Operador: desarrollador independiente, Santo Domingo, República Dominicana. Fuentes y referencias: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">Términos de Servicio de TikTok</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok para Desarrolladores</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — formatos de imagen modernos</a> y <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nÚltima actualización: 15 de diciembre de 2026.'
    },
    // --- Why It Works section ---
    whyItWorks: {
      title: 'Por Qué Funciona',
      items: [
        { icon: 'zap', title: 'Calidad Original', text: 'Sin recodificación — el archivo que TikTok streamea es el archivo que descargás.' },
        { icon: 'shield', title: 'Seguro y Privado', text: 'Sin rastreo, sin login, sin almacenamiento de tus descargas ni enlaces.' },
        { icon: 'music', title: 'MP3 e Imágenes También', text: 'Extrae audio, descarga fotos de presentaciones, obtén transcripciones — todo gratis.' }
      ]
    },
    // --- How TikNoWatermark.app Works section ---
    howItWorks: {
      title: 'Cómo Funciona TikNoWatermark.app',
      lead: 'TikNoWatermark.app es una herramienta web gratuita e independiente que resuelve las URLs de medios públicas que TikTok sirve para una publicación dada y se las entrega a tu navegador para descarga. No aloja, almacena ni recodifica medios en sus propios servidores, y solo funciona con contenido que ya está disponible públicamente en TikTok. Fuente: endpoints web públicos de TikTok y la entrega estándar de medios HTTP usada por tiktok.com.'
    },
    about: {
      sections: [
        ['Uso y límites', 'La herramienta está limitada a 200 solicitudes por minuto por dirección IP para mantener el servicio rápido y disponible para todos. El uso personal normal nunca alcanza este límite. Si recibes un mensaje de límite de velocidad, espera un minuto y vuelve a intentarlo. Los cuerpos de solicitud están limitados a 200 KB. El servicio falla de forma segura: si el limitador de velocidad no está disponible, las solicitudes se rechazan en lugar de permitirse sin control. No almacenamos nada que descargues: los archivos viajan directamente de TikTok a tu dispositivo y no se conserva historial de descargas ni búsquedas.'],
        ['Documentación de la API', 'TikNoWatermark.app expone endpoints públicos de API bajo https://tiktmeta-api.xfrancois786.workers.dev. Todos son POST excepto /api/health (GET). Envía la URL de TikTok en el cuerpo como JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nEndpoints:\n• /api/download-video — devuelve la URL de video MP4 limpio sin marca de agua.\n• /api/download-music — devuelve la URL de audio MP3 extraída de un video.\n• /api/download-photo — devuelve URLs de imagen JPG/PNG de carruseles y publicaciones con fotos.\n• /api/post-detail — devuelve metadatos del post (autor, descripción, estadísticas, URLs de medios).\n• /api/user-info — devuelve información pública del perfil de TikTok.\n• /api/transcript — devuelve subtítulos (SRT) de un video.\n• /api/health — endpoint GET que devuelve el estado del servicio.\n\nLímite de velocidad: 200 solicitudes/minuto por IP. Cuerpo máximo: 200 KB. Los errores están sanificados (sin rastros de pila ni detalles internos). CORS está restringido al dominio del frontend de TikNoWatermark.app.'],
        ['Fuentes de datos y fiabilidad', 'Todos los datos de TikTok se obtienen en tiempo real desde los endpoints públicos de TikTok — los mismos datos que la app y el sitio web de TikTok sirven a cualquier visitante. No raspamos, no evitamos cuentas privadas ni accedemos a contenido que no sea público. Si un video está eliminado, es privado o tiene restricción regional por parte de su creador, el endpoint devuelve un error; nunca servimos datos en caché o fabricados para contenido no disponible. Los datos de respuesta provienen directamente del CDN y las páginas públicas de TikTok, por lo que la precisión depende de la disponibilidad de datos de TikTok.']
      ]
    },
    // --- UI common strings ---
    ui: {
      whyChoose: '¿Por Qué Elegir TikNoWatermark.app?',
      getStarted: 'Empezar',
      open: 'Abrir',
      safePrivate: 'Seguro y Privado',
      noReg: 'Sin Registro Requerido',
      independent: 'es un servicio independiente y no está afiliado, patrocinado ni asociado con TikTok o ByteDance Ltd.',
      rights: 'Todos los derechos reservados.',
      freeForever: 'Descargas rápidas. Gratis para siempre.',
      madeWith: 'Hecho con',
      madeIn: 'en la República Dominicana',
      terms: 'Términos de Servicio',
      privacy: 'Política de Privacidad',
      cookies: 'Política de Cookies',
      legal: 'Legal',
      quickLinks: 'Enlaces Rápidos',
      otherToolsLead: 'Más herramientas para tus necesidades',
      cta: { title: 'Listo para Descargar?', text: 'Pegá tu enlace de TikTok arriba y obtené el archivo en segundos — sin marca de agua, sin registro, sin complicaciones.' },
      steps: { title: 'Descargar en 3 Pasos', lead: 'El proceso es simple y funciona en cualquier dispositivo:' },
      nav: { tools: 'Herramientas', blog: 'Blog', about: 'Acerca de', contact: 'Contacto', faq: 'Preguntas Frecuentes' },
      relatedPages: 'Páginas Relacionadas',
      relatedPagesLead: 'Páginas que responden a la misma pregunta',
      alternatives: 'Alternativas',
      download: 'Descargar',
      openProfile: 'Abrir perfil',
      paste: 'Pegar enlace de TikTok',
      pasteBtn: 'Pegar',
      whyWatermark: '¿Por qué algunos videos de TikTok solo se descargan con marca de agua?',
      privateVideos: '¿Funciona con videos o cuentas privadas?',
      legalDownload: '¿Es legal descargar videos de TikTok?',
      needAccount: '¿Necesito crear una cuenta o instalar algo?',
      storeVideos: '¿Almacenan mis videos en sus servidores?',
      videoQuality: '¿En qué calidad se descargan los videos?',
      worksUS: '¿Funciona en EE. UU. y otros países?',
      downloadFail: '¿Qué hago si la descarga no inicia?',
      useResponsibly: 'Úsalo Responsablemente',
      whySave: '¿Por Qué Guardar Videos de TikTok?',
      downloadNoWatermark: 'Descargar Sin Marca de Agua',
      worksEverywhere: 'Funciona en EE. UU., Reino Unido y en Todas Partes',
      howItWorks: 'Cómo Funciona Por Debajo',
      whatQuality: '¿Qué Calidad Obtenés Realmente?',
      whatCannot: 'Qué No Puede Hacer'
    }
  },
  // Similar structure for other locales - I'll add them all
  fr: {
    features: [
      { icon: 'video', title: 'Sans Filigrane — MP4 Propre', text: 'Vous obtenez la version originale du créateur — le même fichier propre que TikTok lit dans l\'app, pas la copie estampillée du logo que génère le bouton Enregistrer. Il est prêt pour votre archive personnelle ou pour rééditer votre propre contenu, sans superposition à recadrer ou cacher. Supprime le filigrane instantanément.' },
      { icon: 'zap', title: 'Qualité HD / 1080p', text: 'Le fichier se télécharge exactement tel qu\'il a été publié, sans recompression. Si le créateur a uploadé en 1080p, vous obtenez du 1080p ; s\'il a filmé en 720p, c\'est le vrai plafond. Ce que vous voyez dans l\'app est ce que vous sauvegardez, sans étape intermédiaire pour dégrader l\'image.' },
      { icon: 'music', title: 'Extraction Audio MP3 et Sons', text: 'Extrayez la piste audio de n\'importe quelle vidéo TikTok en fichier MP3 haute qualité. Sauvegardez musique, voix off ou sons pour écoute hors ligne ou remix — gratuit, sans connexion.' },
      { icon: 'image', title: 'Support Diaporamas, Photos et Carrousels', text: 'Téléchargez les diaporamas et carrousels TikTok comme images individuelles (JPG/PNG). Chaque photo est sauvegardée dans sa résolution originale sans filigrane, prête pour votre galerie ou montage.' },
      { icon: 'user-check', title: 'Gratuit, Sans Inscription, Sans Connexion', text: 'Pas de comptes, pas d\'abonnements, pas de frais par téléchargement. Sauvegardez votre contenu autant de fois que nécessaire, toujours gratuit. Nous n\'appliquons qu\'une légère protection anti-abus que l\'usage normal ne remarque jamais, pour que l\'outil reste rapide et dispo pour tous.' },
      { icon: 'globe', title: 'Fonctionne Partout — Outil en Ligne', text: 'iPhone, Android, Windows, Mac, Linux et Chromebook. Tout navigateur moderne marche, sans apps ni extensions à installer. La même interface couvre tous les appareils, en ligne et gratuit.' },
      { icon: 'shield', title: 'Confidentialité Priorité', text: 'Nous ne stockons pas vos téléchargements, ne traçons pas vos liens, n\'exigeons pas de données personnelles. La vidéo va direct du CDN TikTok à votre device. Notre analytique est anonyme et agrégée, sans profilage.' },
      { icon: 'file-text', title: 'Vidéo vers Texte — Sous-titres et SRT', text: 'Extrayez légendes, transcriptions ou sous-titres SRT de n\'importe quelle vidéo TikTok. Utile pour accessibilité, traduction, recherche ou réutiliser le contenu oral en articles de blog et notes.' }
    ],
    faq: [
      ['Est-il légal de télécharger des vidéos TikTok ?', 'L\'outil ne permet que de télécharger du contenu public TikTok — le même contenu que n\'importe qui peut regarder sans se connecter. Sauvegarder une vidéo pour usage personnel, comme la regarder hors ligne ou la garder comme référence, est une pratique courante. Ce qui peut enfreindre le droit d\'est de republier le contenu d\'un autre comme sien ou de l\'exploiter commercialement sans permission. Le conseil est toujours le même : usage personnel, créditez l\'auteur si vous partagez, et obtenez la permission explicite du créateur pour usage commercial.'],
      ['Dois-je créer un compte ou installer quelque chose ?', 'Non. Tout est basé sur le web et ne nécessite aucune installation. Collez le lien et le téléchargement démarre automatiquement — pas d\'apps, pas d\'extensions, pas d\'inscription.'],
      ['Stockez-vous mes vidéos sur vos serveurs ?', 'Non. Nous ne gardons rien de ce que vous téléchargez. Le fichier voyage direct du CDN TikTok à votre appareil. Quand vous fermez l\'onglet, il ne reste aucune trace de ce que vous avez cherché.'],
      ['Quelle est la qualité des vidéos téléchargées ?', 'La meilleure qualité que TikTok sert pour cette vidéo — sans recompression. Si l\'original est en 1080p, vous récupérez du 1080p. S\'il est en 720p, c\'est la vraie limite ; aucun téléchargeur ne peut inventer de résolution qui n\'existe pas.'],
      ['Ça marche aux USA et dans d\'autres pays ?', 'Oui. Ça marche aux États-Unis, Royaume-Uni, Canada, Australie, France, Allemagne, Espagne, Italie, Brésil, Mexique et tous les pays où TikTok sert le contenu. Nous n\'appliquons pas de blocages géographiques ni de limites par région.'],
      ['Que faire si le téléchargement ne démarre pas ?', 'Vérifiez que la vidéo est publique et que le lien pointe vers une publication concrète, pas vers un profil. Sur iPhone utilisez Safari, le navigateur qui gère les téléchargements sur iOS. Si rien ne se passe quand vous touchez Télécharger, votre navigateur l\'a probablement bloqué ; cherchez l\'avis à côté de la barre d\'adresse et autorisez-le. En dernier recours, recopiez le lien depuis le bouton Partager de TikTok et recommencez.'],
      ['Pourquoi certaines vidéos TikTok ne se téléchargent qu\'avec un filigrane ?', 'Quand un créateur upload une vidéo, TikTok peut n\'exposer qu\'une version filigranée pour ce post (par exemple, pour certaines régions, duets, stitches, ou contenu avec restriction d\'âge). TikNoWatermark.app renvoie le fichier de meilleure qualité et le plus propre que TikTok sert réellement pour ce lien — il ne peut pas créer une copie sans filigrane que TikTok n\'a jamais fournie. Si le résultat montre encore le filigrane, c\'est le fichier source que TikTok a livré, pas une limitation de cet outil. Parfois recopier le lien depuis l\'app ou attendre un peu le résout. Essayer un miroir différent ou l\'upload original du créateur est le seul moyen d\'obtenir une version propre dans ce cas.'],
      ['Ça marche avec des vidéos ou comptes privés ?', 'Non, et c\'est un choix délibéré, pas un trou technique qu\'on va corriger. L\'outil n\'accède qu\'à ce que TikTok sert publiquement sans se connecter. Si un créateur a mis son compte en privé ou limité une vidéo aux amis, ce réglage de confidentialité est respecté. Pareil pour les vidéos supprimées : comme on ne garde de copies de rien, si le contenu n\'est plus sur TikTok, il n\'y a rien à télécharger.']
    ],
    catCopySteps: [
      ['Ouvrir TikTok', 'Trouvez la vidéo, le diaporama, le carrousel photo ou l\'histoire à sauver dans l\'app ou sur tiktok.com.'],
      ['Copier le lien', 'Appuyez sur Partager → Copier le lien. Les liens courts vm.tiktok.com et vt.tiktok.com marchent aussi.'],
      ['Coller et télécharger', 'Collez l\'URL ci-dessus — le téléchargement démarre automatiquement, puis choisissez HD MP4, audio MP3 ou images.']
    ],
    metaDescription: 'Téléchargeur TikTok gratuit : enregistrez vidéos, photos et contenu sans filigrane en qualité HD, plus MP3. Sans inscription ni appli ; collez un lien.',
    guide: {
      sections: [
        { h: 'Pourquoi Sauvegarder des Vidéos TikTok ?', p: 'Le cas le plus courant ce sont les créateurs eux-mêmes. Ils veulent une copie de leurs vidéos en qualité originale pour reposter sur Reels ou Shorts sans le logo d\'une autre plateforme estampillé dessus, ou simplement pour garder un backup au cas où ils perdraient accès à leur compte. TikTok n\'offre pas de moyen pratique d\'exporter son propre contenu propre, et un téléchargeur comble ce trou.\n\nIl y a des usages quotidiens aussi. Profs sauvent du matos pour passer en classe sans dépendre du Wi-Fi, les gens collectionnent recettes, routines sport ou tutos, et quiconque veut garder une vidéo de référence avant que son auteur ne la supprime. C\'est tout l\'idée : collez un lien, cherchez, téléchargez.' },
        { h: 'Télécharger Sans Filigrane', p: 'Voici le détail que presque personne n\'explique. Quand vous utilisez le bouton Enregistrer la vidéo dans l\'app, TikTok génère une copie avec le logo et le @username brûlés dans l\'image. Mais la version qui se lit dans l\'app — celle que le créateur a vraiment uploadée — n\'a pas cette couche. Un téléchargeur localise précisément ce fichier original et le livre tel quel : sans recodage, sans recadrage, rien d\'ajouté.\n\nC\'est pour ça que sans filigrane ne veut pas dire effacer le logo avec des trucs de montage, qui laissent toujours des traces ou des patches flous. Ça veut dire que vous téléchargez la version propre qui existait déjà sur les serveurs de TikTok. La vidéo sort prête à monter, archiver, ou ce qu\'il vous faut.' },
        { h: 'Marche aux USA, UK et Partout Ailleurs', p: 'États-Unis, Royaume-Uni, Canada, Australie, Irlande, Nouvelle-Zélande, Philippines et tous les autres pays où TikTok sert le contenu. Ça marche sur votre mobile (iPhone ou Android) ou votre ordi (PC Windows, Mac ou Chromebook). On n\'applique pas de géo-blocages ni de limites par région.\n\nLa seule exception c\'est un créateur qui a restreint sa vidéo à certains pays. Cette restriction reste en place, parce qu\'elle vient de TikTok, pas de nous. Tout le reste est ouvert, donc vous pouvez télécharger d\'où vous êtes.' },
        { h: 'Comment Ça Marche Sous Le Capot', p: 'Pas de mystère. Quand vous collez un lien, l\'outil cherche le post comme votre navigateur le ferait et lit les données que TikTok expose publiquement pour que le post puisse jouer. Parmi ces données il y a l\'adresse du fichier vidéo original — le même que l\'app streame quand vous regardez le TikTok.\n\nL\'outil vous tend ce fichier tel quel, sans recompresser ni recoder, c\'est pour ça que la qualité est identique à l\'app. On ne traite pas la vidéo ; on vous apporte juste quelque chose qui était déjà publiquement atteignable. Cela explique aussi les limites : si TikTok ne sert pas un contenu ouvertement, on ne peut pas le livrer non plus.' },
        { h: 'Quelle Qualité Obtenez-Vous Vraiment ?', p: 'Ce que le créateur a uploadé, ni plus ni moins. TikTok stocke les vidéos en MP4 avec le codec H.264, généralement en vertical 1080 x 1920 quand posté depuis un téléphone récent. L\'outil localise la meilleure version dispo de ce fichier, et c\'est celle que vous téléchargez, sans étapes intermédiaires pour dégrader l\'image.\n\nMaintenant la partie honnête. Si le créateur a filmé en 720p, posté depuis une app tierce, ou TikTok a recompressé l\'upload, il n\'y a pas de copie 1080p sur aucun serveur. Aucun téléchargeur ne peut améliorer une vidéo au-delà de son original — on ne fait pas d\'upscale, on livre juste le MP4/HD original.' },
        { h: 'Ce Que Ça Ne Peut Pas Faire', p: 'Vidéos ou comptes privés : non, et c\'est délibéré, pas une limitation technique qu\'on prévoit de corriger. On n\'accède qu\'à ce que TikTok sert publiquement sans se logger. Si un créateur restreint son contenu, cette décision est respectée. Contenu supprimé pareil : si la vidéo n\'est plus sur TikTok, il n\'y a plus de fichier à télécharger, parce qu\'on ne garde de copies de rien.\n\nOn ne contourne pas non plus les restrictions d\'âge ou de région mises sur une vidéo, et on n\'invente pas de résolution que l\'original n\'a jamais eue. L\'outil respecte les restrictions de TikTok et ne livre que ce que TikTok sert publiquement. Ce ne sont pas des bugs à contourner ; ce sont les limites qui gardent l\'outil honnête et sûr.' },
        { h: 'Utilisez-le Responsablement', p: 'L\'outil facilite le téléchargement de contenu public TikTok. Les utilisateurs sont responsables de respecter les lois de copyright et les conditions de TikTok. On recommande d\'utiliser le contenu téléchargé pour usage personnel, créditer le créateur original, ou demander permission pour usage commercial. On ne promeut pas la violation de droits d\'auteur.' }
      ],
      featuresTitle: 'Pourquoi Choisir TikNoWatermark.app ?',
      responsible: 'L\'outil facilite le téléchargement de contenu public TikTok. Les utilisateurs sont responsables de respecter les lois de copyright et les conditions de TikTok. On recommande d\'utiliser le contenu téléchargé pour usage personnel, créditer le créateur original, ou demander permission pour usage commercial. On ne promeut pas la violation de droits d\'auteur.'
    },
    howto: {
      stats: [
        { value: '30 s', label: 'Temps moyen' },
        { value: '100%', label: 'Sûr et privé' },
        { value: 'HD', label: 'Qualité max' }
      ],
      sections: [
        { h: 'Télécharger en 4 Étapes depuis N\'Importe Quel Appareil', p: 'La même méthode marche sur PC, Mac, Android, iPhone et tablettes. Il vous faut juste un lien TikTok public et un navigateur.', steps: [
          'Ouvrez TikTok et trouvez la vidéo, le diaporama ou l\'histoire à sauver, dans l\'app ou sur tiktok.com.',
          'Copiez le lien : appuyez Partager → Copier le lien. Les liens courts vm.tiktok.com et vt.tiktok.com marchent aussi.',
          'Collez l\'URL dans le champ au-dessus et appuyez Rechercher pour lire la publication.',
          'Téléchargez : choisissez Vidéo HD, MP3 ou images. Le fichier va direct sur votre appareil en MP4, MP3 ou JPG/PNG.'
        ]},
        { h: 'Sur PC (Windows, Mac, Linux)', p: 'Le flux desktop est le même sur tous les navigateurs, et le fichier propre tombe direct dans votre éditeur.', steps: [
          'Ouvrez tiktok.com dans votre navigateur (Chrome, Firefox, Edge ou Safari) et trouvez la vidéo. Si vous l\'avez repérée sur mobile, envoyez-vous le lien par WhatsApp ou Telegram et ouvrez-le sur l\'ordi.',
          'Copiez l\'URL direct de la barre d\'adresse, ou utilisez le bouton Partager → Copier le lien de la vidéo.',
          'Allez sur TikNoWatermark.app, collez le lien avec Ctrl+V (Cmd+V sur Mac), et appuyez Rechercher.',
          'Choisissez Vidéo HD ou Audio MP3. Le fichier atterrit dans votre dossier Téléchargements avec extension .mp4 ou .mp3, prêt à glisser dans CapCut, Premiere ou DaVinci.',
          'Si la vidéo s\'ouvre dans un nouvel onglet au lieu de télécharger, clic droit sur l\'image et choisissez Enregistrer la vidéo sous pour la sauver où vous voulez.'
        ], tip: 'Astuce : le panneau de téléchargements du navigateur (Ctrl+J sur Windows et Linux) montre le fichier que vous venez de sauver avec un raccourci vers son dossier, au cas où vous ne le trouvez pas.' },
        { h: 'Sur Android', p: 'Android gère les téléchargements proprement via Chrome, et le fichier apparaît dans votre galerie en quelques secondes.', steps: [
          'Ouvrez TikTok, trouvez la vidéo et appuyez Partager → Copier le lien.',
          'Ouvrez Chrome (ou votre navigateur habituel), allez sur TikNoWatermark.app, et maintenez le champ de recherche pour choisir Coller.',
          'Appuyez Rechercher et choisissez votre format : Vidéo HD (MP4) ou Audio MP3. La première fois, le navigateur peut demander la permission de télécharger des fichiers ou d\'accéder au stockage : acceptez, car il ne demande qu\'une fois.',
          'Le fichier finit dans le dossier Téléchargements de votre stockage interne. Les vidéos MP4 apparaissent dans votre app Galerie ou Google Photos dès que le système les indexe, généralement en quelques secondes.',
          'Si vous ne le voyez pas dans la galerie, ouvrez l\'app Fichiers de votre téléphone, allez dans Téléchargements, et ouvrez-le de là. Vous pouvez aussi le déplacer dans Films ou DCIM pour ranger.'
        ], tip: 'Astuce : téléchargé plusieurs fichiers d\'affilée, comme les photos d\'un carrousel ? Dans Chrome, appuyez les trois points → Téléchargements pour tous les voir sans quitter le navigateur.' },
        { h: 'Sur iPhone ou iPad', p: 'Sur iOS, Safari est le navigateur qui gère les téléchargements correctement, et le fichier atterrit dans l\'app Fichiers.', steps: [
          'Ouvrez TikTok, trouvez la vidéo et appuyez Partager → Copier le lien.',
          'Ouvrez Safari. Sur iOS, Safari est le navigateur qui gère les téléchargements de fichiers ; d\'autres navigateurs peuvent ne pas offrir l\'option de sauver.',
          'Allez sur TikNoWatermark.app, maintenez le champ de recherche, touchez Coller, puis Rechercher.',
          'Choisissez Vidéo HD (MP4) ou Audio MP3. Le fichier se sauve dans l\'app Fichiers, dans le dossier Téléchargements. De là vous pouvez le partager, le déplacer dans Photos, ou l\'envoyer par AirDrop.'
        ], tip: 'Astuce : si Safari vous demande « Autoriser les téléchargements de ce site ? », touchez Autoriser. Ça n\'apparaît que la première fois.' },
        { h: 'Résolution de Problèmes', p: 'La plupart des problèmes se règlent avec une de ces étapes :', steps: [
          'La vidéo n\'est pas publique ou le lien pointe vers un profil, pas vers une publication précise.',
          'Sur iPhone, utilisez Safari — d\'autres navigateurs peuvent bloquer le téléchargement.',
          'Le lien a été copié incomplet ou vient d\'un raccourcisseur type bit.ly ; recopiez depuis Partager → Copier le lien de TikTok.',
          'La vidéo a une restriction d\'âge ou de région imposée par TikTok ; ça on ne peut pas le contourner.',
          'Essayez de vider le cache du navigateur ou ouvrez un onglet navigation privée.'
        ]}
      ]
    },
    trust: {
      title: 'Confiance et Transparence',
      body: 'TikNoWatermark.app est un service indépendant opéré depuis Saint-Domingue, République dominicaine. Il n\'est pas affilié, parrainé ni avalisé par TikTok ou ByteDance Ltd. Le service est gratuit, ne requiert pas de compte et ne collecte pas de données personnelles au-delà d\'une analytique standard anonymisée. Pour questions, corrections ou demandes de retrait, utilisez la <a href="/contact">page de contact</a> ou consultez notre <a href="/privacy-policy">politique de confidentialité</a> et <a href="/terms-of-service">conditions d\'utilisation</a>. Les détails de méthodologie et sources sont sur la <a href="/about">page à propos</a>.',
      fineprint: 'Rédigé et maintenu par l\'équipe éditoriale de TikNoWatermark.app. Opérateur : développeur indépendant, Saint-Domingue, République dominicaine. Sources et références : <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">Conditions d\'utilisation TikTok</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok pour Développeurs</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — formats d\'image modernes</a> et <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nDernière mise à jour : 15 décembre 2026.'
    },
    whyItWorks: {
      title: 'Pourquoi Ça Marche',
      items: [
        { icon: 'zap', title: 'Qualité Originale', text: 'Pas de recodage — le fichier que TikTok streame est le fichier que vous téléchargez.' },
        { icon: 'shield', title: 'Sûr et Privé', text: 'Pas de pistage, pas de login, pas de stockage de vos téléchargements ni liens.' },
        { icon: 'music', title: 'MP3 et Images Aussi', text: 'Extrayez l\'audio, téléchargez photos de diaporamas, obtenez des transcriptions — tout gratuit.' }
      ]
    },
    howItWorks: {
      title: 'Comment Fonctionne TikNoWatermark.app',
      lead: 'TikNoWatermark.app est un outil web gratuit et indépendant qui résout les URLs de médias publiques que TikTok sert pour une publication donnée et les livre à votre navigateur pour téléchargement. Il n\'héberge, ne stocke ni ne recode les médias sur ses propres serveurs, et ne fonctionne qu\'avec du contenu déjà disponible publiquement sur TikTok. Source : endpoints web publics de TikTok et la livraison HTTP standard de médias utilisée par tiktok.com.'
    },
    about: {
      sections: [
        ['Utilisation & limites', 'L\'outil est limité à 200 requêtes par minute par adresse IP pour maintenir le service rapide et disponible pour tous. Un usage personnel normal n\'atteint jamais cette limite. Si vous recevez un message de limitation, attendez une minute et réessayez. Les corps de requête sont limités à 200 KB. Le service échoue de manière sécurisée : si le limiteur n\'est pas disponible, les requêtes sont rejetées plutôt que passées sans contrôle. Nous ne stockons rien de ce que vous téléchargez — les fichiers voyagent directement de TikTok à votre appareil, et aucun historique de téléchargement ou de recherche n\'est conservé.'],
        ['Documentation API', 'TikNoWatermark.app expose des endpoints d\'API publics sous https://tiktmeta-api.xfrancois786.workers.dev. Tous sont en POST sauf /api/health (GET). Envoyez l\'URL TikTok dans le corps comme JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nEndpoints:\n• /api/download-video — retourne l\'URL MP4 de vidéo propre sans filigrane.\n• /api/download-music — retourne l\'URL audio MP3 extraite d\'une vidéo.\n• /api/download-photo — retourne les URLs d\'images JPG/PNG de carrousels et publications avec photos.\n• /api/post-detail — retourne les métadonnées du post (auteur, légende, statistiques, URLs médias).\n• /api/user-info — retourne les informations publiques du profil TikTok.\n• /api/transcript — retourne les sous-titres (SRT) d\'une vidéo.\n• /api/health — endpoint GET retournant l\'état du service.\n\nLimite de vitesse: 200 requêtes/minute par IP. Taille max du corps: 200 KB. Les erreurs sont sanifiées (pas de traces de pile ni de détails internes). CORS est restreint au domaine frontend de TikNoWatermark.app.'],
        ['Sources de données et fiabilité', 'Toutes les données TikTok sont récupérées en temps réel depuis les endpoints publics de TikTok — les mêmes données que l\'app et le site web TikTok servent à tout visiteur. Nous ne scrapons pas, ne contourneons pas les comptes privés et n\'accédons pas à du contenu non public. Si une vidéo est supprimée, rendue privée ou restreinte par région par son créateur, l\'endpoint retourne une erreur; nous ne servons jamais de données en cache ou fabriquées pour du contenu indisponible. Les données de réponse proviennent directement du CDN et des pages publiques de TikTok, donc la précision dépend de la disponibilité des données de TikTok.']
      ]
    },
    ui: {
      whyChoose: 'Pourquoi Choisir TikNoWatermark.app ?',
      getStarted: 'Commencer',
      open: 'Ouvrir',
      safePrivate: 'Sûr et Privé',
      noReg: 'Sans Inscription Requise',
      independent: 'est un service indépendant et n\'est pas affilié, parrainé par ou associé à TikTok ou ByteDance Ltd.',
      rights: 'Tous droits réservés.',
      freeForever: 'Téléchargement rapide. Gratuit pour toujours.',
      madeWith: 'Fait avec',
      madeIn: 'en République dominicaine',
      terms: 'Conditions d\'Utilisation',
      privacy: 'Politique de Confidentialité',
      cookies: 'Politique de Cookies',
      legal: 'Mentions Légales',
      quickLinks: 'Liens Rapides',
      otherToolsLead: 'Plus d\'outils pour vos besoins',
      cta: { title: 'Prêt à Télécharger ?', text: 'Collez votre lien TikTok ci-dessus et récupérez le fichier en secondes — sans filigrane, sans inscription, sans complications.' },
      steps: { title: 'Télécharger en 3 Étapes', lead: 'Le processus est simple et marche sur n\'importe quel appareil :' },
      nav: { tools: 'Outils', blog: 'Blog', about: 'À Propos', contact: 'Contact', faq: 'FAQ' },
      relatedPages: 'Pages Connexes',
      relatedPagesLead: 'Pages qui répondent à la même question',
      alternatives: 'Alternatives',
      download: 'Télécharger',
      openProfile: 'Ouvrir le profil',
      paste: 'Coller le lien TikTok',
      pasteBtn: 'Coller',
      whyWatermark: 'Pourquoi certaines vidéos TikTok ne se téléchargent qu\'avec un filigrane ?',
      privateVideos: 'Ça marche avec des vidéos ou comptes privés ?',
      legalDownload: 'Est-il légal de télécharger des vidéos TikTok ?',
      needAccount: 'Dois-je créer un compte ou installer quelque chose ?',
      storeVideos: 'Stockez-vous mes vidéos sur vos serveurs ?',
      videoQuality: 'Quelle est la qualité des vidéos téléchargées ?',
      worksUS: 'Ça marche aux USA et dans d\'autres pays ?',
      downloadFail: 'Que faire si le téléchargement ne démarre pas ?',
      useResponsibly: 'Utilisez-le Responsablement',
      whySave: 'Pourquoi Sauvegarder des Vidéos TikTok ?',
      downloadNoWatermark: 'Télécharger Sans Filigrane',
      worksEverywhere: 'Marche aux USA, UK et Partout Ailleurs',
      howItWorks: 'Comment Ça Marche Sous Le Capot',
      whatQuality: 'Quelle Qualité Obtenez-Vous Vraiment ?',
      whatCannot: 'Ce Que Ça Ne Peut Pas Faire'
    }
  },
  pt: {
    features: [
      { icon: 'video', title: 'Sem Marca d\'Água — MP4 Limpo', text: 'Você obtém a versão original do criador — o mesmo arquivo limpo que o TikTok toca dentro do app, não a cópia com logo que o botão Salvar gera. Está pronto para seu arquivo pessoal ou para re-editar seu próprio conteúdo, sem sobreposição para recortar ou cobrir. Remove a marca d\'água instantaneamente.' },
      { icon: 'zap', title: 'Qualidade HD / 1080p', text: 'O arquivo baixa exatamente como foi publicado, sem recompressão. Se o criador fez upload em 1080p, você recebe 1080p; se filmaram em 720p, esse é o teto real. O que você vê no app é o que você salva, sem passo intermediário para degradar a imagem.' },
      { icon: 'music', title: 'Extração de Áudio MP3 e Sons', text: 'Extraia a faixa de áudio de qualquer vídeo do TikTok como arquivo MP3 de alta qualidade. Salve música, locuções ou sons para ouvir offline ou remixar — grátis, sem login.' },
      { icon: 'image', title: 'Suporte a Apresentações, Fotos e Carrosséis', text: 'Baixe apresentações e carrosséis do TikTok como imagens individuais (JPG/PNG). Cada foto é salva em sua resolução original sem marca d\'água, pronta para sua galeria ou edição.' },
      { icon: 'user-check', title: 'Grátis, Sem Cadastro, Sem Login', text: 'Sem contas, sem assinaturas, sem cobranças por download. Salve seu conteúdo quantas vezes precisar, sempre grátis. Aplicamos apenas uma proteção anti-abuso leve que o uso normal nunca nota, para que a ferramenta permaneça rápida e disponível para todos.' },
      { icon: 'globe', title: 'Funciona em Todo Lugar — Ferramenta Online', text: 'iPhone, Android, Windows, Mac, Linux e Chromebook. Qualquer navegador moderno funciona, sem apps ou extensões para instalar. A mesma interface cobre todos os dispositivos, online e grátis.' },
      { icon: 'shield', title: 'Privacidade em Primeiro Lugar', text: 'Não armazenamos seus downloads, não rastreamos seus links, não exigimos dados pessoais. O vídeo vai direto do CDN do TikTok para seu dispositivo. Nossa análise é anônima e agregada, sem criação de perfis.' },
      { icon: 'file-text', title: 'Vídeo para Texto — Legendas e SRT', text: 'Extraia legendas, transcrições ou legendas SRT de qualquer vídeo do TikTok. Útil para acessibilidade, tradução, pesquisa ou reaproveitar o conteúdo falado em posts de blog e anotações.' }
    ],
    faq: [
      ['É legal baixar vídeos do TikTok?', 'A ferramenta só permite baixar conteúdo público do TikTok — o mesmo conteúdo que qualquer um pode assistir sem fazer login. Salvar um vídeo para uso pessoal, como assistir offline ou guardar como referência, é uma prática comum. O que pode infringir direitos autorais é republicar o conteúdo de outro como seu ou explorá-lo comercialmente sem permissão. O conselho é sempre o mesmo: uso pessoal, credite o autor se compartilhar, e obtenha permissão explícita do criador quando houver uso comercial.'],
      ['Preciso criar uma conta ou instalar algo?', 'Não. Tudo é baseado na web e não requer instalação. Cole o link e o download começa automaticamente — sem apps, sem extensões, sem cadastro.'],
      ['Vocês armazenam meus vídeos nos servidores?', 'Não. Não guardamos nada que você baixar. O arquivo viaja direto do CDN do TikTok para seu dispositivo. Quando você fecha a aba, não fica registro do que você buscou.'],
      ['Em que qualidade os vídeos são baixados?', 'A melhor qualidade que o TikTok serve para aquele vídeo — sem recompressão. Se o original é 1080p, você leva 1080p. Se é 720p, esse é o limite real; nenhum baixador pode inventar resolução que não existe.'],
      ['Funciona nos EUA e em outros países?', 'Sim. Funciona nos Estados Unidos, Reino Unido, Canadá, Austrália, Brasil, Portugal, México, Argentina, Colômbia e todos os países onde o TikTok serve o conteúdo. Não aplicamos bloqueios geográficos nem limites por região.'],
      ['O que faço se o download não inicia?', 'Verifique se o vídeo é público e se o link aponta para uma publicação específica, não para um perfil. No iPhone use o Safari, que é o navegador que gerencia downloads no iOS. Se nada acontece quando você toca Baixar, seu navegador provavelmente bloqueou; procure o aviso ao lado da barra de endereço e permita. Como último recurso, copie o link novamente pelo botão Compartilhar do TikTok e repita o processo.'],
      ['Por que alguns vídeos do TikTok só baixam com marca d\'água?', 'Quando um criador faz upload de um vídeo, o TikTok pode expor apenas uma versão com marca d\'água para aquele post (por exemplo, para certas regiões, duets, stitches ou conteúdo com restrição de idade). O TikNoWatermark.app retorna o arquivo de maior qualidade e mais limpo que o TikTok realmente serve para aquele link — ele não pode criar uma cópia sem marca d\'água que o TikTok nunca forneceu. Se o resultado ainda mostra a marca, esse é o arquivo de origem que o TikTok entregou, não uma limitação desta ferramenta. Às vezes copiar o link novamente do app ou esperar um pouco resolve. Tentar um mirror diferente ou o upload original do criador é a única forma de obter uma versão limpa nesse caso.'],
      ['Funciona com vídeos ou contas privadas?', 'Não, e é uma decisão deliberada, não uma lacuna técnica que vamos corrigir. A ferramenta só acessa o que o TikTok serve publicamente sem fazer login. Se um criador colocou a conta como privada ou limitou um vídeo a amigos, essa configuração de privacidade é respeitada. O mesmo para vídeos deletados: como não guardamos cópias de nada, se o conteúdo não está mais no TikTok, não há nada para baixar.']
    ],
    catCopySteps: [
      ['Abrir TikTok', 'Encontre o vídeo, apresentação de slides, carrossel de fotos ou história que quer salvar no app ou no tiktok.com.'],
      ['Copiar o link', 'Toque em Compartilhar → Copiar link. Os links curtos vm.tiktok.com e vt.tiktok.com também funcionam.'],
      ['Colar e baixar', 'Cole a URL acima — o download começa automaticamente, depois escolha HD MP4, áudio MP3 ou imagens.']
    ],
    metaDescription: 'Baixador de TikTok grátis: salve vídeos, fotos e conteúdo sem marca d\'água em qualidade HD, mais MP3. Sem cadastro nem app; cole um link.',
    guide: {
      sections: [
        { h: 'Por Que Salvar Vídeos do TikTok?', p: 'O caso mais comum são os próprios criadores. Eles querem uma cópia de seus vídeos em qualidade original para repostar no Reels ou Shorts sem o logo de outra plataforma estampado em cima, ou simplesmente para manter um backup caso percam o acesso à conta. O TikTok não oferece um jeito conveniente de exportar seu próprio conteúdo limpo, e um baixador preenche essa lacuna.\n\nTambém há usos do dia a dia. Professores salvam material para passar em aula sem depender do Wi-Fi, gente coleciona receitas, rotinas de treino ou tutoriais, e qualquer um que queira guardar um vídeo de referência antes que o autor o apague. Essa é a ideia toda: cole o link, busque, baixe.' },
        { h: 'Baixar Sem Marca d\'Água', p: 'Aqui está o detalhe que quase ninguém explica. Quando você usa o botão Salvar vídeo dentro do app, o TikTok gera uma cópia com o logo e o @usuario queimados na imagem. Mas a versão que roda dentro do app — a que o criador realmente fez upload — não carrega essa camada. Um baixador localiza precisamente esse arquivo original e o entrega como está: sem recodificação, sem recorte, nada adicionado.\n\nPor isso sem marca d\'água não significa apagar o logo com truques de edição, que sempre deixam manchas ou manchas borradas. Significa que você baixa a versão limpa que já existia nos servidores do TikTok. O vídeo sai pronto para editar, arquivar ou o que você precisar.' },
        { h: 'Funciona nos EUA, Reino Unido e em Todo Lugar', p: 'Estados Unidos, Reino Unido, Canadá, Austrália, Irlanda, Nova Zelândia, Filipinas e todos os outros países onde o TikTok serve o conteúdo. Funciona no seu celular (iPhone ou Android) ou no seu computador (PC Windows, Mac ou Chromebook). Não aplicamos bloqueios geográficos nem limites por região.\n\nA única exceção é um criador que restringiu o vídeo a certos países. Essa restrição permanece, porque vem do TikTok, não de nós. Todo o resto está aberto, então você pode baixar de onde estiver.' },
        { h: 'Como Funciona Por Baixo dos Panos', p: 'Sem mistério. Quando você cola um link, a ferramenta busca a publicação do mesmo jeito que seu navegador faria e lê os dados que o TikTok expõe publicamente para que o post possa tocar. Entre esses dados está o endereço do arquivo de vídeo original — o mesmo que o app streama quando você assiste ao TikTok.\n\nA ferramenta te entrega esse arquivo como está, sem recomprimir nem recodificar, por isso a qualidade é idêntica à do app. Não processamos o vídeo; só trazemos algo que já era publicamente alcançável. Isso também explica os limites: se o TikTok não serve um conteúdo abertamente, a gente também não pode entregar.' },
        { h: 'Que Qualidade Você Realmente Obtém?', p: 'O que o criador fez upload, nem mais nem menos. O TikTok guarda vídeos como MP4 com codec H.264, geralmente em vertical 1080 x 1920 quando postado de um celular recente. A ferramenta localiza a melhor versão disponível daquele arquivo, e essa é a que você baixa, sem passos intermediários para degradar a imagem.\n\nAgora a parte honesta. Se o criador filmou em 720p, postou de um app de terceiros, ou o TikTok recomprimiu o upload, não há cópia 1080p em nenhum servidor. Nenhum baixador pode melhorar um vídeo além do original — a gente não faz upscale, só entrega o MP4/HD original.' },
        { h: 'O Que Não Pode Fazer', p: 'Vídeos ou contas privadas: não, e é deliberado, não uma limitação técnica que planejamos corrigir. Só acessamos o que o TikTok serve publicamente sem logar. Se um criador restringe o conteúdo dele, essa decisão é respeitada. Conteúdo deletado é a mesma coisa: se o vídeo não está mais no TikTok, não sobra arquivo para baixar, porque a gente não guarda cópias de nada.\n\nTambém não burlamos restrições de idade ou região colocadas num vídeo, e não inventamos resolução que o original nunca teve. A ferramenta respeita as restrições do TikTok e só entrega o que o TikTok serve publicamente. Esses não são bugs para contornar; são os limites que mantêm a ferramenta honesta e segura.' },
        { h: 'Use com Responsabilidade', p: 'A ferramenta facilita baixar conteúdo público do TikTok. Os usuários são responsáveis por cumprir leis de direitos autorais e os termos do TikTok. Recomendamos usar o conteúdo baixado para uso pessoal, dar crédito ao criador original, ou pedir permissão para uso comercial. Não promovemos violação de direitos autorais.' }
      ],
      featuresTitle: 'Por Que Escolher TikNoWatermark.app?',
      responsible: 'A ferramenta facilita baixar conteúdo público do TikTok. Os usuários são responsáveis por cumprir leis de direitos autorais e os termos do TikTok. Recomendamos usar o conteúdo baixado para uso pessoal, dar crédito ao criador original, ou pedir permissão para uso comercial. Não promovemos violação de direitos autorais.'
    },
    howto: {
      stats: [
        { value: '30 seg', label: 'Tempo médio' },
        { value: '100%', label: 'Seguro e privado' },
        { value: 'HD', label: 'Qualidade máxima' }
      ],
      sections: [
        { h: 'Baixar em 4 Passos de Qualquer Dispositivo', p: 'O mesmo método funciona em PC, Mac, Android, iPhone e tablets. Você só precisa de um link público do TikTok e um navegador.', steps: [
          'Abra o TikTok e encontre o vídeo, apresentação de slides ou história que quer salvar, no app ou no tiktok.com.',
          'Copie o link: toque em Compartilhar → Copiar link. Os links curtos vm.tiktok.com e vt.tiktok.com também funcionam.',
          'Cole a URL no campo acima e toque em Buscar para ler a publicação.',
          'Baixe: escolha Vídeo HD, MP3 ou imagens. O arquivo vai direto pro seu dispositivo como MP4, MP3 ou JPG/PNG.'
        ]},
        { h: 'No PC (Windows, Mac, Linux)', p: 'O fluxo no desktop é o mesmo em todos os navegadores, e o arquivo limpo cai direto no seu editor.', steps: [
          'Abra tiktok.com no seu navegador (Chrome, Firefox, Edge ou Safari) e encontre o vídeo. Se viu no celular, mande o link pra você no WhatsApp ou Telegram e abra no computador.',
          'Copie a URL direto da barra de endereços, ou use o botão Compartilhar → Copiar link do próprio vídeo.',
          'Vá no TikNoWatermark.app, cole o link com Ctrl+V (Cmd+V no Mac), e toque em Buscar.',
          'Escolha Vídeo HD ou Áudio MP3. O arquivo cai na sua pasta Downloads com extensão .mp4 ou .mp3, pronto pra arrastar pro CapCut, Premiere ou DaVinci.',
          'Se o vídeo abre numa aba nova em vez de baixar, clique direito na imagem e escolha Salvar vídeo como para salvar onde quiser.'
        ], tip: 'Dica: o painel de downloads do navegador (Ctrl+J no Windows e Linux) mostra o arquivo que você acabou de salvar com atalho pra pasta dele, caso não ache.' },
        { h: 'No Android', p: 'Android gerencia downloads limpo pelo Chrome, e o arquivo aparece na sua galeria em segundos.', steps: [
          'Abra o TikTok, encontre o vídeo e toque em Compartilhar → Copiar link.',
          'Abra Chrome (ou seu navegador de costume), vá no TikNoWatermark.app, e segure o campo de busca pra escolher Colar.',
          'Toque em Buscar e escolha seu formato: Vídeo HD (MP4) ou Áudio MP3. A primeira vez, o navegador pode pedir permissão pra baixar arquivos ou acessar armazenamento: aceite, porque só pergunta uma vez.',
          'O arquivo termina na pasta Downloads do seu armazenamento interno. Vídeos MP4 aparecem no seu app Galeria ou Google Photos assim que o sistema indexa, geralmente em segundos.',
          'Se não vê na galeria, abra o app Arquivos do seu celular, vá em Downloads e abra de lá. Também pode mover pra Filmes ou DCIM pra organizar.'
        ], tip: 'Dica: baixou vários arquivos seguidos, como as fotos de um carrossel? No Chrome, toque nos três pontinhos → Downloads pra ver todos sem sair do navegador.' },
        { h: 'No iPhone ou iPad', p: 'No iOS, o Safari é o navegador que lida com downloads direito, e o arquivo cai no app Arquivos.', steps: [
          'Abra o TikTok, encontre o vídeo e toque em Compartilhar → Copiar link.',
          'Abra o Safari. No iOS, o Safari é o navegador que gerencia downloads de arquivo; outros navegadores podem não oferecer a opção de salvar.',
          'Vá no TikNoWatermark.app, segure o campo de busca, toque em Colar, e depois em Buscar.',
          'Escolha Vídeo HD (MP4) ou Áudio MP3. O arquivo salva no app Arquivos, na pasta Downloads. De lá você pode compartilhar, mover pra Fotos, ou mandar por AirDrop.'
        ], tip: 'Dica: se o Safari perguntar "Permitir downloads deste site?", toque em Permitir. Só aparece a primeira vez.' },
        { h: 'Solução de Problemas', p: 'A maioria dos problemas se resolve com um destes passos:', steps: [
          'O vídeo não é público ou o link aponta pra um perfil, não pra uma publicação específica.',
          'No iPhone, use o Safari — outros navegadores podem bloquear o download.',
          'O link foi copiado incompleto ou vem de um encurtador tipo bit.ly; copie de novo do Compartilhar → Copiar link do TikTok.',
          'O vídeo tem restrição de idade ou região imposta pelo TikTok; isso a gente não consegue contornar.',
          'Tente limpar o cache do navegador ou abra uma aba anônima.'
        ]}
      ]
    },
    trust: {
      title: 'Confiança e Transparência',
      body: 'TikNoWatermark.app é um serviço independente operado a partir de Santo Domingo, República Dominicana. Não é afiliado, patrocinado nem endossado pelo TikTok ou ByteDance Ltd. O serviço é gratuito, não requer conta e não coleta dados pessoais além de análises padrão anonimizadas. Para perguntas, correções ou solicitações de remoção, use a <a href="/contact">página de contato</a> ou revise nossa <a href="/privacy-policy">política de privacidade</a> e <a href="/terms-of-service">termos de serviço</a>. Detalhes de metodologia e fontes estão na <a href="/about">página sobre</a>.',
      fineprint: 'Criado e mantido pela equipe editorial do TikNoWatermark.app. Operador: desenvolvedor independente, Santo Domingo, República Dominicana. Fontes e referências: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">Termos de Serviço do TikTok</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok para Desenvolvedores</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — formatos de imagem modernos</a> e <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nÚltima atualização: 15 de dezembro de 2026.'
    },
    whyItWorks: {
      title: 'Por Que Funciona',
      items: [
        { icon: 'zap', title: 'Qualidade Original', text: 'Sem recodificação — o arquivo que o TikTok streama é o arquivo que você baixa.' },
        { icon: 'shield', title: 'Seguro e Privado', text: 'Sem rastreamento, sem login, sem armazenamento dos seus downloads ou links.' },
        { icon: 'music', title: 'MP3 e Imagens Também', text: 'Extraia áudio, baixe fotos de apresentações, obtenha transcrições — tudo grátis.' }
      ]
    },
    howItWorks: {
      title: 'Como Funciona o TikNoWatermark.app',
      lead: 'TikNoWatermark.app é uma ferramenta web gratuita e independente que resolve as URLs de mídia públicas que o TikTok serve para uma determinada publicação e as entrega ao seu navegador para download. Não hospeda, armazena nem recodifica mídia em seus próprios servidores, e só funciona com conteúdo que já está disponível publicamente no TikTok. Fonte: endpoints web públicos do TikTok e a entrega padrão de mídia HTTP usada pelo tiktok.com.'
    },
    about: {
      sections: [
        ['Uso e limites', 'A ferramenta é limitada a 200 solicitações por minuto por endereço IP para manter o serviço rápido e disponível para todos. O uso pessoal normal nunca atinge esse limite. Se receber uma mensagem de limite de taxa, aguarde um minuto e tente novamente. Os corpos de solicitação são limitados a 200 KB. O serviço falha de forma segura: se o limitador de taxa estiver indisponível, as solicitações são rejeitadas em vez de passarem sem controle. Não armazenamos nada do que você baixa — os arquivos viajam diretamente do TikTok para o seu dispositivo, e nenhum histórico de download ou pesquisa é mantido.'],
        ['Documentação da API', 'O TikNoWatermark.app expõe endpoints públicos de API sob https://tiktmeta-api.xfrancois786.workers.dev. Todos são POST, exceto /api/health (GET). Envie a URL do TikTok no corpo como JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nEndpoints:\n• /api/download-video — retorna a URL do vídeo MP4 limpo sem marca d\'água.\n• /api/download-music — retorna a URL de áudio MP3 extraída de um vídeo.\n• /api/download-photo — retorna URLs de imagens JPG/PNG de carrosséis e publicações com fotos.\n• /api/post-detail — retorna metadados da publicação (autor, legenda, estatísticas, URLs de mídia).\n• /api/user-info — retorna informações públicas do perfil do TikTok.\n• /api/transcript — retorna legendas (SRT) de um vídeo.\n• /api/health — endpoint GET que retorna o status do serviço.\n\nLimite de taxa: 200 solicitações/minuto por IP. Tamanho máximo do corpo: 200 KB. Os erros são sanificados (sem rastreamento de pilha ou detalhes internos vazados). O CORS é restrito ao domínio do frontend do TikNoWatermark.app.'],
        ['Fontes de dados e confiabilidade', 'Todos os dados do TikTok são obtidos em tempo real a partir dos endpoints públicos do TikTok — os mesmos dados que o app e o site do TikTok servem a qualquer visitante. Não fazemos raspagem, não contornamos contas privadas e não acessamos conteúdo que não seja público. Se um vídeo estiver excluído, tornado privado ou com restrição regional por seu criador, o endpoint retornará um erro; nunca servimos dados em cache ou fabricados para conteúdo indisponível. Os dados de resposta vêm diretamente do CDN e das páginas públicas do TikTok, então a precisão depende da disponibilidade de dados do TikTok.']
      ]
    },
    ui: {
      whyChoose: 'Por Que Escolher TikNoWatermark.app?',
      getStarted: 'Começar',
      open: 'Abrir',
      safePrivate: 'Seguro e Privado',
      noReg: 'Sem Cadastro Necessário',
      independent: 'é um serviço independente e não é afiliado, patrocinado ou associado ao TikTok ou à ByteDance Ltd.',
      rights: 'Todos os direitos reservados.',
      freeForever: 'Baixe rápido. Grátis para sempre.',
      madeWith: 'Feito com',
      madeIn: 'na República Dominicana',
      terms: 'Termos de Serviço',
      privacy: 'Política de Privacidade',
      cookies: 'Política de Cookies',
      legal: 'Jurídico',
      quickLinks: 'Links Rápidos',
      otherToolsLead: 'Mais ferramentas para suas necessidades',
      cta: { title: 'Pronto para Baixar?', text: 'Cole seu link do TikTok acima e pegue o arquivo em segundos — sem marca d\'água, sem cadastro, sem complicação.' },
      steps: { title: 'Baixar em 3 Passos', lead: 'O processo é simples e funciona em qualquer dispositivo:' },
      nav: { tools: 'Ferramentas', blog: 'Blog', about: 'Sobre', contact: 'Contato', faq: 'Perguntas Frequentes' },
      relatedPages: 'Páginas Relacionadas',
      relatedPagesLead: 'Páginas que respondem à mesma pergunta',
      alternatives: 'Alternativas',
      download: 'Baixar',
      openProfile: 'Abrir perfil',
      paste: 'Colar link do TikTok',
      pasteBtn: 'Colar',
      whyWatermark: 'Por que alguns vídeos do TikTok só baixam com marca d\'água?',
      privateVideos: 'Funciona com vídeos ou contas privadas?',
      legalDownload: 'É legal baixar vídeos do TikTok?',
      needAccount: 'Preciso criar uma conta ou instalar algo?',
      storeVideos: 'Vocês armazenam meus vídeos nos servidores?',
      videoQuality: 'Em que qualidade os vídeos são baixados?',
      worksUS: 'Funciona nos EUA e em outros países?',
      downloadFail: 'O que faço se o download não inicia?',
      useResponsibly: 'Use com Responsabilidade',
      whySave: 'Por Que Salvar Vídeos do TikTok?',
      downloadNoWatermark: 'Baixar Sem Marca d\'Água',
      worksEverywhere: 'Funciona nos EUA, Reino Unido e em Todo Lugar',
      howItWorks: 'Como Funciona Por Baixo dos Panos',
      whatQuality: 'Que Qualidade Você Realmente Obtém?',
      whatCannot: 'O Que Não Pode Fazer'
    }
  },
  de: {
    features: [
      { icon: 'video', title: 'Kein Wasserzeichen — Sauberes MP4', text: 'Sie erhalten die Originalversion des Erstellers — dieselbe saubere Datei, die TikTok in der App abspielt, nicht die logo-versehene Kopie, die der Speichern-Button erzeugt. Sie ist bereit für Ihr persönliches Archiv oder zum Re-Editing Ihres eigenen Inhalts, ohne Overlay zum Zuschneiden oder Abdecken. Entfernt Wasserzeichen sofort.' },
      { icon: 'zap', title: 'HD / 1080p Qualität', text: 'Die Datei wird genau so heruntergeladen, wie sie veröffentlicht wurde, ohne Rekompression. Wenn der Ersteller in 1080p hochgeladen hat, bekommen Sie 1080p; wenn in 720p gefilmt wurde, ist das die echte Obergrenze. Was Sie in der App sehen, ist das, was Sie speichern, ohne Zwischenschritt, der das Bild verschlechtert.' },
      { icon: 'music', title: 'MP3 Audio & Sound-Extraktion', text: 'Extrahieren Sie die Audiospur jedes TikTok-Videos als hochwertige MP3-Datei. Speichern Sie Musik, Voice-Overs oder Sounds für Offline-Hören oder Remixen — kostenlos, kein Login erforderlich.' },
      { icon: 'image', title: 'Slideshow-, Foto- & Karussell-Unterstützung', text: 'Laden Sie TikTok-Slideshows und Karussells als einzelne Bilder (JPG/PNG) herunter. Jedes Foto wird in seiner ursprünglichen Auflösung ohne Wasserzeichen gespeichert, bereit für Ihre Galerie oder Bearbeitung.' },
      { icon: 'user-check', title: 'Kostenlos, Keine Anmeldung, Kein Login', text: 'Keine Konten, keine Abos, keine Gebühren pro Download. Speichern Sie Ihren Inhalt so oft Sie brauchen, immer kostenlos. Wir wenden nur einen leichten Missbrauchsschutz an, den normale Nutzung nie bemerkt, damit das Tool schnell und für alle verfügbar bleibt.' },
      { icon: 'globe', title: 'Funktioniert Überall — Online-Tool', text: 'iPhone, Android, Windows, Mac, Linux und Chromebook. Jeder moderne Browser funktioniert, ohne Apps oder Extensions zu installieren. Die gleiche Oberfläche deckt alle Geräte ab, online und kostenlos.' },
      { icon: 'shield', title: 'Datenschutz Zuerst', text: 'Wir speichern Ihre Downloads nicht, tracken Ihre Links nicht, fordern keine persönlichen Daten. Das Video geht direkt von TikToks CDN zu Ihrem Gerät. Unsere Analytik ist anonym und aggregiert, ohne Profiling.' },
      { icon: 'file-text', title: 'Video zu Text — Untertitel & SRT', text: 'Extrahieren Sie Untertitel, Transkripte oder SRT-Untertitel aus jedem TikTok-Video. Nützlich für Barrierefreiheit, Übersetzung, Forschung oder die Wiederverwendung des gesprochenen Inhalts in Blogposts und Notizen.' }
    ],
    faq: [
      ['Ist es legal, TikTok-Videos herunterzuladen?', 'Das Tool erlaubt nur das Herunterladen öffentlicher TikTok-Inhalte — dieselben Inhalte, die jeder ohne Anmeldung ansehen kann. Ein Video für persönliche Nutzung zu speichern, z. B. um es offline anzusehen oder als Referenz zu behalten, ist gängige Praxis. Was Urheberrecht verletzen kann, ist das Wiederveröffentlichen fremder Inhalte als eigene oder die kommerzielle Nutzung ohne Erlaubnis. Die Empfehlung ist immer dieselbe: persönliche Nutzung, Autor nennen wenn geteilt, und explizite Erlaubnis des Erstellers bei kommerzieller Nutzung einholen.'],
      ['Muss ich ein Konto erstellen oder etwas installieren?', 'Nein. Alles ist webbasiert und erfordert keine Installation. Link einfügen und der Download startet automatisch — keine Apps, keine Extensions, keine Registrierung.'],
      ['Speichern Sie meine Videos auf Ihren Servern?', 'Nein. Wir bewahren nichts auf, was Sie herunterladen. Die Datei geht direkt von TikToks CDN auf Ihr Gerät. Wenn Sie den Tab schließen, bleibt kein Aufzeichung dessen, was Sie suchten.'],
      ['In welcher Qualität werden die Videos heruntergeladen?', 'Die beste Qualität, die TikTok für dieses Video ausliefert — ohne Rekompression. Wenn das Original 1080p ist, erhalten Sie 1080p. Wenn es 720p ist, ist das das echte Limit; kein Downloader kann Auflösung erfinden, die nicht existiert.'],
      ['Funktioniert es in den USA und anderen Ländern?', 'Ja. Funktioniert in den USA, UK, Kanada, Australien, Deutschland, Österreich, Schweiz, Frankreich, Spanien, Italien und allen Ländern, in denen TikTok Inhalte ausliefert. Wir wenden keine Geo-Blockaden oder Regionslimits an.'],
      ['Was tun, wenn der Download nicht startet?', 'Prüfen Sie, ob das Video öffentlich ist und der Link auf einen konkreten Post zeigt, nicht auf ein Profil. Auf iPhone nutzen Sie Safari, den Browser, der Downloads unter iOS handhabt. Wenn beim Tippen auf Herunterladen nichts passiert, hat Ihr Browser es wahrscheinlich blockiert; suchen Sie den Hinweis neben der Adressleiste und erlauben Sie ihn. Als letzten Ausweg kopieren Sie den Link erneut über TikToks Teilen-Button und wiederholen den Vorgang.'],
      ['Warum laden manche TikTok-Videos nur mit Wasserzeichen herunter?', 'Wenn ein Ersteller ein Video hochlädt, kann TikTok für diesen Post nur eine wasserzeichenversehene Version ausliefern (z. B. für bestimmte Regionen, Duets, Stitches oder altersbeschränkte Inhalte). TikNoWatermark.app liefert die höchste Qualität, sauberste Datei, die TikTok für diesen Link tatsächlich bereitstellt — es kann keine wasserzeichenfreie Kopie erfinden, die TikTok nie bereitgestellt hat. Wenn das Ergebnis noch ein Wasserzeichen zeigt, ist das die Quelldatei, die TikTok geliefert hat, keine Beschränkung dieses Tools. Manchmal löst erneutes Kopieren des Links aus der App oder etwas Warten das Problem. Ein anderer Mirror oder der Original-Upload des Erstellers ist der einzige Weg, in diesem Fall eine saubere Version zu erhalten.'],
      ['Funktioniert es mit privaten Videos oder privaten Konten?', 'Nein, und das ist eine bewusste Entscheidung, keine technische Lücke, die wir schließen wollen. Das Tool greift nur auf Inhalte zu, die TikTok öffentlich ohne Anmeldung bereitstellt. Wenn ein Ersteller sein Konto auf privat gesetzt oder ein Video auf Freunde beschränkt hat, wird diese Datenschutzeinstellung respektiert. Gleiches gilt für gelöschte Videos: da wir keine Kopien behalten, gibt es nichts herunterzuladen, wenn der Inhalt nicht mehr auf TikTok ist.']
    ],
    catCopySteps: [
      ['TikTok öffnen', 'Finden Sie das Video, die Slideshow, das Foto-Karussell oder die Story, die Sie speichern wollen, in der App oder auf tiktok.com.'],
      ['Link kopieren', 'Auf Teilen → Link kopieren tippen. Kurze vm.tiktok.com- und vt.tiktok.com-Links funktionieren auch.'],
      ['Einfügen & herunterladen', 'URL oben einfügen — der Download startet automatisch, dann HD MP4, MP3-Audio oder Bilder wählen.']
    ],
    metaDescription: 'Kostenloser TikTok-Downloader: Videos, Fotos und Inhalte ohne Wasserzeichen in HD-Qualität speichern, plus MP3. Keine Anmeldung, keine App; Link einfügen.',
    guide: {
      sections: [
        { h: 'Warum TikTok-Videos Speichern?', p: 'Der häufigste Fall sind die Ersteller selbst. Sie wollen eine Kopie ihrer Videos in Originalqualität, um auf Reels oder Shorts ohne das Logo einer anderen Plattform reposten zu können, oder einfach ein Backup zu haben, falls sie jemals den Zugriff auf ihr Konto verlieren. TikTok bietet keinen bequemen Weg, eigene Inhalte sauber zu exportieren, und ein Downloader schließt diese Lücke.\n\nEs gibt auch alltägliche Nutzung. Lehrer speichern Material für den Unterricht ohne WLAN-Abhängigkeit, Leute sammeln Rezepte, Workout-Routinen oder Tutorials, und jeder, der ein Referenzvideo behalten will, bevor der Autor es löscht. Das ist die ganze Idee: Link einfügen, suchen, herunterladen.' },
        { h: 'Ohne Wasserzeichen Herunterladen', p: 'Hier ist das Detail, das fast niemand erklärt. Wenn Sie den Video-speichern-Button in der App nutzen, erzeugt TikTok eine Kopie mit Logo und @Username in das Bild eingebrannt. Aber die Version, die in der App spielt — die der Ersteller tatsächlich hochgeladen hat — trägt diese Schicht nicht. Ein Downloader lokalisiert genau diese Originaldatei und liefert sie so: ohne Rekodierung, ohne Zuschneiden, nichts hinzugefügt.\n\nDeshalb bedeutet kein Wasserzeichen nicht, das Logo mit Bearbeitungstricks zu entfernen, was immer Schlieren oder unscharfe Stellen hinterlässt. Es bedeutet, Sie laden die saubere Version herunter, die bereits auf TikToks Servern existierte. Das Video kommt raus bereit zum Bearbeiten, Archivieren, oder was Sie brauchen.' },
        { h: 'Funktioniert in den USA, UK und Überall', p: 'Vereinigte Staaten, Vereinigtes Königreich, Kanada, Australien, Irland, Neuseeland, Philippinen und alle anderen Länder, in denen TikTok Inhalte ausliefert. Es funktioniert auf Ihrem Handy (iPhone oder Android) oder Ihrem Computer (Windows-PC, Mac oder Chromebook). Wir wenden keine Geo-Blocks und keine Regionslimits an.\n\nDie einzige Ausnahme ist ein Ersteller, der sein Video auf bestimmte Länder beschränkt hat. Diese Beschränkung bleibt bestehen, weil sie von TikTok kommt, nicht von uns. Alles andere ist offen, so können Sie von überall herunterladen.' },
        { h: 'Wie Es Unter Der Haube Funktioniert', p: 'Kein Geheimnis. Wenn Sie einen Link einfügen, sucht das Tool den Post genauso wie Ihr Browser und liest die Daten, die TikTok öffentlich bereitstellt, damit der Post abgespielt werden kann. Unter diesen Daten ist die Adresse der ursprünglichen Videodatei — dieselbe, die die App streamt, wenn Sie den TikTok ansehen.\n\nDas Tool reicht Ihnen diese Datei so weiter, ohne Rekompression oder Rekodierung, deshalb ist die Qualität identisch zur App. Wir verarbeiten das Video nicht; wir bringen Ihnen nur etwas, das bereits öffentlich erreichbar war. Das erklärt auch die Limits: wenn TikTok ein Stück Inhalt nicht offen ausliefert, können wir es auch nicht liefern.' },
        { h: 'Welche Qualität Bekommen Sie Wirklich?', p: 'Was der Ersteller hochgeladen hat, nicht mehr und nicht weniger. TikTok speichert Videos als MP4 mit H.264-Codec, meist in vertikal 1080 x 1920 bei Upload von einem aktuellen Handy. Das Tool findet die beste verfügbare Version jener Datei, und das ist die, die Sie herunterladen, ohne Zwischenschritte, die das Bild verschlechtern.\n\nJetzt der ehrliche Teil. Wenn der Ersteller in 720p gefilmt hat, von einer Drittanbieter-App gepostet hat, oder TikTok den Upload recomprimiert hat, gibt es keine 1080p-Kopie auf keinem Server. Kein Downloader kann ein Video über sein Original hinaus verbessern — wir machen kein Upscaling, wir liefern einfach das originale MP4/HD-File.' },
        { h: 'Was Es Nicht Kann', p: 'Private Videos oder private Accounts: nein, und das ist Absicht, keine technische Limitierung, die wir beheben wollen. Wir greifen nur auf zu, was TikTok öffentlich ohne Login ausliefert. Wenn ein Ersteller seine Inhalte einschränkt, wird diese Entscheidung respektiert. Gelöschte Inhalte gleich: wenn das Video nicht mehr auf TikTok ist, gibt es keine Datei mehr zum Herunterladen, weil wir nichts kopieren.\n\nWir umgehen auch keine Alters- oder Regionsbeschränkungen, die auf einem Video liegen, und erfinden keine Auflösung, die das Original nie hatte. Das Tool respektiert TikToks Beschränkungen und liefert nur, was TikTok öffentlich ausliefert. Das sind keine Bugs zum Umgehen; das sind die Grenzen, die das Tool ehrlich und sicher halten.' },
        { h: 'Nutzen Sie Es Verantwortungsvoll', p: 'Das Tool erleichtert das Herunterladen öffentlicher TikTok-Inhalte. Nutzer sind verantwortlich für die Einhaltung von Urheberrechtsgesetzen und TikToks Nutzungsbedingungen. Wir empfehlen, heruntergeladene Inhalte für persönliche Nutzung zu verwenden, dem ursprünglichen Ersteller Credit zu geben, oder Erlaubnis für kommerzielle Nutzung einzuholen. Wir fördern keine Urheberrechtsverletzung.' }
      ],
      featuresTitle: 'Warum TikNoWatermark.app Wählen?',
      responsible: 'Das Tool erleichtert das Herunterladen öffentlicher TikTok-Inhalte. Nutzer sind verantwortlich für die Einhaltung von Urheberrechtsgesetzen und TikToks Nutzungsbedingungen. Wir empfehlen, heruntergeladene Inhalte für persönliche Nutzung zu verwenden, dem ursprünglichen Ersteller Credit zu geben, oder Erlaubnis für kommerzielle Nutzung einzuholen. Wir fördern keine Urheberrechtsverletzung.'
    },
    howto: {
      stats: [
        { value: '30 Sek', label: 'Ø Zeit' },
        { value: '100%', label: 'Sicher & privat' },
        { value: 'HD', label: 'Max. Qualität' }
      ],
      sections: [
        { h: 'In 4 Schritten von Jedem Gerät Herunterladen', p: 'Die gleiche Methode funktioniert auf PC, Mac, Android, iPhone und Tablets. Sie brauchen nur einen öffentlichen TikTok-Link und einen Browser.', steps: [
          'TikTok öffnen und das Video, die Slideshow oder Story finden, die Sie speichern wollen, in der App oder auf tiktok.com.',
          'Link kopieren: Auf Teilen → Link kopieren tippen. Kurze vm.tiktok.com- und vt.tiktok.com-Links gehen auch.',
          'URL in das Feld oben einfügen und Suchen drücken, um den Post zu lesen.',
          'Herunterladen: HD Video, MP3 oder Bilder wählen. Die Datei geht direkt auf Ihr Gerät als MP4, MP3 oder JPG/PNG.'
        ]},
        { h: 'Auf PC (Windows, Mac, Linux)', p: 'Der Desktop-Flow ist bei allen Browsern gleich, und die saubere Datei landet direkt in Ihrem Editor.', steps: [
          'tiktok.com im Browser öffnen (Chrome, Firefox, Edge oder Safari) und das Video finden. Wenn Sie es auf dem Handy sahen, schicken Sie sich den Link per WhatsApp oder Telegram und öffnen Sie ihn am Computer.',
          'URL direkt aus der Adressleiste kopieren, oder den Teilen → Link kopieren-Button des Videos nutzen.',
          'Zu TikNoWatermark.app gehen, Link mit Strg+V (Cmd+V auf Mac) einfügen, und Suchen klicken.',
          'HD Video oder MP3 Audio wählen. Die Datei landet in Ihrem Downloads-Ordner mit .mp4 oder .mp3, bereit zum Ziehen in CapCut, Premiere oder DaVinci.',
          'Wenn das Video in einem neuen Tab aufgeht statt zu laden, Rechtsklick auf das Bild und Video speichern unter wählen, um es woanders zu speichern.'
        ], tip: 'Tipp: Das Download-Panel des Browsers (Strg+J unter Windows und Linux) zeigt die soeben gespeicherte Datei mit Shortcut zu ihrem Ordner, falls Sie sie nicht finden.' },
        { h: 'Auf Android', p: 'Android handhabt Downloads sauber über Chrome, und die Datei erscheint in Ihrer Galerie innerhalb von Sekunden.', steps: [
          'TikTok öffnen, Video finden und Teilen → Link kopieren tippen.',
          'Chrome (oder Ihren üblichen Browser) öffnen, zu TikNoWatermark.app gehen, und das Suchfeld lange drücken um Einfügen zu wählen.',
          'Suchen tippen und Ihr Format wählen: HD Video (MP4) oder MP3 Audio. Beim ersten Mal fragt der Browser evtl. nach Erlaubnis zum Datei-Download oder Speicherzugriff: akzeptieren, weil er nur einmal fragt.',
          'Die Datei landet im Download-Ordner Ihres internen Speichers. MP4-Videos tauchen in Ihrer Galerie-App oder Google Photos auf, sobald das System sie indexiert, meist innerhalb von Sekunden.',
          'Wenn Sie sie nicht in der Galerie sehen, öffnen Sie die Dateien-App Ihres Handys, gehen Sie zu Downloads, und öffnen Sie sie dort. Sie können sie auch in Movies oder DCIM verschieben, um Ordnung zu halten.'
        ], tip: 'Tipp: Mehrere Dateien hintereinander heruntergeladen, z. B. die Fotos eines Karussells? In Chrome die drei Punkte → Downloads tippen, um alle zu sehen ohne den Browser zu verlassen.' },
        { h: 'Auf iPhone oder iPad', p: 'Unter iOS ist Safari der Browser, der Downloads richtig handhabt, und die Datei landet in der Dateien-App.', steps: [
          'TikTok öffnen, Video finden und Teilen → Link kopieren tippen.',
          'Safari öffnen. Unter iOS ist Safari der Browser, der Datei-Downloads handhabt; andere Browser bieten evtl. keine Speicher-Option.',
          'Zu TikNoWatermark.app gehen, Suchfeld lange drücken, Einfügen tippen, dann Suchen.',
          'HD Video (MP4) oder MP3 Audio wählen. Die Datei speichert sich in der Dateien-App, im Downloads-Ordner. Von dort können Sie sie teilen, in Fotos verschieben, oder per AirDrop senden.'
        ], tip: 'Tipp: Wenn Safari fragt "Downloads von dieser Website erlauben?", tippen Sie Erlauben. Erscheint nur beim ersten Mal.' },
        { h: 'Fehlerbehebung', p: 'Die meisten Probleme lassen sich mit einem dieser Schritte lösen:', steps: [
          'Das Video ist nicht öffentlich oder der Link zeigt auf ein Profil, nicht auf einen konkreten Post.',
          'Auf iPhone Safari nutzen — andere Browser können den Download blockieren.',
          'Der Link wurde unvollständig kopiert oder kommt von einem Verkürzer wie bit.ly; erneut aus Teilen → Link kopieren von TikTok kopieren.',
          'Das Video hat eine Alters- oder Regionsbeschränkung von TikTok; das können wir nicht umgehen.',
          'Browser-Cache leeren oder Inkognito-Tab öffnen probieren.'
        ]}
      ]
    },
    trust: {
      title: 'Vertrauen & Transparenz',
      body: 'TikNoWatermark.app ist ein unabhängiger Service, betrieben aus Santo Domingo, Dominikanische Republik. Er ist nicht mit TikTok oder ByteDance Ltd. verbunden, wird nicht von ihnen gesponsert oder unterstützt. Der Service ist kostenlos, erfordert kein Konto und sammelt keine personenbezogenen Daten außer standardisierter, anonymisierter Analytik. Bei Fragen, Korrekturen oder Löschanfragen nutzen Sie die <a href="/contact">Kontaktseite</a> oder prüfen Sie unsere <a href="/privacy-policy">Datenschutzerklärung</a> und <a href="/terms-of-service">Nutzungsbedingungen</a>. Methodik und Quellen sind auf der <a href="/about">Über-uns-Seite</a> dokumentiert.',
      fineprint: 'Verfasst und gepflegt vom TikNoWatermark.app-Redaktionsteam. Betreiber: unabhängiger Entwickler, Santo Domingo, Dominikanische Republik. Quellen und Referenzen: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">TikTok-Nutzungsbedingungen</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok für Entwickler</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — moderne Bildformate</a> und <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nLetzte Aktualisierung: 15. Dezember 2026.'
    },
    whyItWorks: {
      title: 'Warum Es Funktioniert',
      items: [
        { icon: 'zap', title: 'Originalqualität', text: 'Keine Rekodierung — die Datei, die TikTok streamt, ist die Datei, die Sie herunterladen.' },
        { icon: 'shield', title: 'Sicher & Privat', text: 'Kein Tracking, kein Login, keine Speicherung Ihrer Downloads oder Links.' },
        { icon: 'music', title: 'MP3 & Bilder Auch', text: 'Audio extrahieren, Slideshow-Fotos herunterladen, Transkripte erhalten — alles kostenlos.' }
      ]
    },
    howItWorks: {
      title: 'Wie TikNoWatermark.app Funktioniert',
      lead: 'TikNoWatermark.app ist ein kostenloses, unabhängiges Webtool, das die öffentlichen Medien-URLs auflöst, die TikTok für einen bestimmten Post bereitstellt, und sie Ihrem Browser zum Download übergibt. Es hostet, speichert oder rekodiert keine Medien auf eigenen Servern und funktioniert nur mit Inhalten, die bereits öffentlich auf TikTok verfügbar sind. Quelle: öffentliche TikTok-Webendpoints und die standardmäßige HTTP-Medienauslieferung von tiktok.com.'
    },
    about: {
      sections: [
        ['Nutzung & Limits', 'Das Tool ist auf 200 Anfragen pro Minute pro IP-Adresse begrenzt, damit der Dienst für alle schnell und verfügbar bleibt. Eine normale persönliche Nutzung erreicht dieses Limit nie. Wenn Sie eine Ratenlimit-Meldung erhalten, warten Sie eine Minute und versuchen Sie es erneut. Anfragenkörper sind auf 200 KB begrenzt. Der Dienst scheitert sicher: wenn der Ratenlimiter nicht verfügbar ist, werden Anfragen abgelehnt, statt unkontrolliert durchgelassen zu werden. Wir speichern nichts von dem, was Sie herunterladen — Dateien reisen direkt von TikTok zu Ihrem Gerät, und kein Download- oder Suchverlauf wird gespeichert.'],
        ['API-Dokumentation', 'TikNoWatermark.app stellt öffentliche API-Endpoints unter https://tiktmeta-api.xfrancois786.workers.dev bereit. Alle sind POST, außer /api/health (GET). Senden Sie die TikTok-URL im Anfragetext als JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nEndpoints:\n• /api/download-video — gibt die saubere MP4-Video-URL ohne Wasserzeichen zurück.\n• /api/download-music — gibt die MP3-Audio-URL zurück, die aus einem Video extrahiert wurde.\n• /api/download-photo — gibt JPG/PNG-Bild-URLs von Karussells und Fotobeiträgen zurück.\n• /api/post-detail — gibt Post-Metadaten zurück (Autor, Bildunterschrift, Statistiken, Medien-URLs).\n• /api/user-info — gibt öffentliche TikTok-Profilinformationen zurück.\n• /api/transcript — gibt Untertitel (SRT) für ein Video zurück.\n• /api/health — GET-Endpunkt, der den Dienststatus zurückgibt.\n\nRatenlimit: 200 Anfragen/Minute pro IP. Max. Anfragenkörper: 200 KB. Fehler sind bereinigt (keine Stack-Traces oder interne Details). CORS ist auf die TikNoWatermark.app-Frontend-Domain beschränkt.'],
        ['Datenquellen & Zuverlässigkeit', 'Alle TikTok-Daten werden in Echtzeit aus den öffentlichen Web-Endpoints von TikTok abgerufen — dieselben Daten, die die TikTok-App und -Website jedem Besucher bereitstellen. Wir schrappen nicht, umgehen keine privaten Konten und greifen nicht auf nicht-öffentliche Inhalte zu. Wenn ein Video gelöscht, privat oder regionsgebunden vom Ersteller eingeschränkt ist, gibt der Endpoint einen Fehler zurück; wir liefern niemals zwischengespeicherte oder erfundene Daten für nicht verfügbare Inhalte. Die Antwortdaten stammen direkt aus TikToks CDN und öffentlichen Seiten, daher hängt die Genauigkeit von der Datenverfügbarkeit von TikTok ab.']
      ]
    },
    ui: {
      whyChoose: 'Warum TikNoWatermark.app Wählen?',
      getStarted: 'Loslegen',
      open: 'Öffnen',
      safePrivate: 'Sicher & Privat',
      noReg: 'Keine Registrierung Erforderlich',
      independent: 'ist ein unabhängiger Dienst und steht in keiner Verbindung zu TikTok oder ByteDance Ltd., wird von diesen weder gesponsert noch unterstützt.',
      rights: 'Alle Rechte vorbehalten.',
      freeForever: 'Schnell herunterladen. Für immer kostenlos.',
      madeWith: 'Erstellt mit',
      madeIn: 'in der Dominikanischen Republik',
      terms: 'Nutzungsbedingungen',
      privacy: 'Datenschutzerklärung',
      cookies: 'Cookie-Richtlinie',
      legal: 'Rechtliches',
      quickLinks: 'Schnellzugriff',
      otherToolsLead: 'Weitere Tools für Ihre Bedürfnisse',
      cte: { title: 'Bereit zum Herunterladen?', text: 'Ihren TikTok-Link oben einfügen und die Datei in Sekunden erhalten — ohne Wasserzeichen, ohne Anmeldung, ohne Komplikationen.' },
      steps: { title: 'In 3 Schritten Herunterladen', lead: 'Der Prozess ist einfach und funktioniert auf jedem Gerät:' },
      nav: { tools: 'Tools', blog: 'Blog', about: 'Über uns', contact: 'Kontakt', faq: 'FAQ' },
      relatedPages: 'Verwandte Seiten',
      relatedPagesLead: 'Seiten, die dieselbe Frage beantworten',
      alternatives: 'Alternativen',
      download: 'Herunterladen',
      openProfile: 'Profil öffnen',
      paste: 'TikTok-Link einfügen',
      pasteBtn: 'Einfügen',
      whyWatermark: 'Warum laden manche TikTok-Videos nur mit Wasserzeichen herunter?',
      privateVideos: 'Funktioniert es mit privaten Videos oder privaten Konten?',
      legalDownload: 'Ist es legal, TikTok-Videos herunterzuladen?',
      needAccount: 'Muss ich ein Konto erstellen oder etwas installieren?',
      storeVideos: 'Speichern Sie meine Videos auf Ihren Servern?',
      videoQuality: 'In welcher Qualität werden die Videos heruntergeladen?',
      worksUS: 'Funktioniert es in den USA und anderen Ländern?',
      downloadFail: 'Was tun, wenn der Download nicht startet?',
      useResponsibly: 'Verantwortungsvoll Nutzen',
      whySave: 'Warum TikTok-Videos Speichern?',
      downloadNoWatermark: 'Ohne Wasserzeichen Herunterladen',
      worksEverywhere: 'Funktioniert in den USA, UK und Überall',
      howItWorks: 'Wie Es Unter Der Haube Funktioniert',
      whatQuality: 'Welche Qualität Bekommen Sie Wirklich?',
      whatCannot: 'Was Es Nicht Kann'
    }
  },
  ar: {
    features: [
      { icon: 'video', title: 'بدون علامة مائية — فيديو MP4 نظيف', text: 'تحصل على نسخة المنشئ الأصلية — نفس الملف النظيف الذي يشغله تيك توك داخل التطبيق، وليس النسخة التي تحمل الشعار التي يولدها زر الحفظ. جاهز للأرشيف الشخصي أو إعادة تحرير المحتوى الخاص بك، بدون تراكب للقص أو الإخفاء. يزيل العلامة المائية فوراً.' },
      { icon: 'zap', title: 'جودة HD / 1080p', text: 'يتم تحميل الملف exactly كما نُشر، بدون إعادة ضغط. إذا رفع المنشئ بجودة 1080p، تحصل على 1080p؛ إذا صور بدقة 720p، فالسقف الحقيقي هو ذلك. ما تراه في التطبيق هو ما تحفظه، بدون خطوة وسطية تُدهن الصورة.' },
      { icon: 'music', title: 'استخراج صوت MP3 وأصوات', text: 'استخرج المسار الصوتي لأي فيديو تيك توك كملف MP3 عالي الجودة. احفظ الموسيقى أو التعليقات الصوتية أو الأصوات للاستماع دون إنترنت أو إعادة المزج — مجاناً، بدون تسجيل دخول.' },
      { icon: 'image', title: 'دعم العروض الشرائحية والصور والكراسيل', text: 'حمل العروض الشرائحية والكراسيل من تيك توك كصور منفصلة (JPG/PNG). كل صورة تُحفظ بدقتها الأصلية بدون علامة مائية، جاهزة لمعرض صورك أو للتحرير.' },
      { icon: 'user-check', title: 'مجاني، بدون تسجيل، بدون دخول', text: 'بدون حسابات، بدون اشتراكات، بدون رسوم تحميل. احفظ محتواك كلما احتجت، دائماً مجاناً. نطبق حماية خفيفة ضد الإساءة لا يلاحظها الاستخدام العادي، حتى تظل الأداة سريعة ومتاحة للجميع.' },
      { icon: 'globe', title: 'تعمل في كل مكان — أداة على الإنترنت', text: 'آي فون، أندرويد، ويندوز، ماك، لينكس وكتاب 크وم. أي متصفح حديث يعمل، بدون تطبيقات أو ملحقات للتثبيت. نفس واجهة الاستخدام تغطي جميع الأجهزة، على الإنترنت ومجاناً.' },
      { icon: 'shield', title: 'الخصوصية أولاً', text: 'لا نخزن تحميلاتك، لا نتتبع روابطك، لا نطلب بيانات شخصية. الفيديو يذهب مباشرة من شبكة تيك توك لتوزيع المحتوى إلى جهازك. تحليلاتنا مجهولة ومجمعة، بدون ملفات تعريف.' },
      { icon: 'file-text', title: 'فيديو إلى نص — ترجمات وملفات SRT', text: 'استخرج الترجمات أو النصوص المكتوبة أو ملفات STR من أي فيديو تيك توك. مفيد للوصولية، الترجمة، البحث أو إعادة استخدام المحتوى المنطوق في منشورات المدونات والملاحظات.' }
    ],
    faq: [
      ['هل تحميل فيديوهات تيك توك قانوني؟', 'الأداة تسمح فقط بتحميل المحتوى العام من تيك توك — نفس المحتوى الذي يمكن لأي شخص مشاهدته بدون تسجيل دخول. حفظ فيديو للاستخدام الشخصي، مثل المشاهدة دون إنترنت أو الاحتفاظ به كمرجع، هو ممارسة شائعة. ما قد ينتهك حقوق النشر هو إعادة نشر محتوى غيره كخاص بك أو استغلاله تجارياً بدون إذن. النصيحة دائماً هي نفسها: استخدام شخصي، عزِّر المؤلف إذا شاركت، واحصل على إذن صريح من المنشئ عند الاستخدام التجاري.'],
      ['هل أحتاج لإنشاء حساب أو تثبيت شيء؟', 'لا. كل شيء على الويب ولا يحتاج تثبيت. الصق الرابط ويبدأ التحميل تلقائياً — بدون تطبيقات، بدون ملحقات، بدون تسجيل.'],
      ['هل تخزنون فيديوهاتي على خوادمكم؟', 'لا. لا نحتفظ بأي شيء تحمله. الملف ينتقل مباشرة من شبكة تيك توك لتوزيع المحتوى إلى جهازك. عندما تغلق العلامة، لا يبقى أي سجل لما بحثت عنه.'],
      ['بأي جودة تُحمل الفيديوهات؟', 'أفضل جودة يقدمها تيك توك لهذا الفيديو — بدون إعادة ضغط. إذا كان الأصل 1080p، تأخذ 1080p. إذا كان 720p، فهذا هو الحد الحقيقي؛ nessun محمل يمكن أن يخترع دقة غير موجودة.'],
      ['هل تعمل في الولايات المتحدة وبلدان أخرى؟', 'نعم. تعمل في الولايات المتحدة، المملكة المتحدة، كندا، أستراليا، إسبانيا، المكسيك، الأرجنتين، كولومبيا وجميع البلدان التي يقدم فيها تيك توك المحتوى. لا نطبق حجبات جغرافية ولا حدود حسب المنطقة.'],
      ['ماذا أفعل إذا لم يبدأ التحميل؟', 'تحقق من أن الفيديو عام وأن الرابط يشير إلى منشور محدد، وليس إلى ملف شخصي. على آي فون استخدم سفاري، المتصفح الذي يدعم التحميل على iOS. إذا لم يحدث شيء عند النقر على تحميل، فمن المحتمل أن متصفحك حظره؛ ابحث عن الإشعار بجانب شريط العنوان واسمح به. كملاذ أخير، انسخ الرابط مرة أخرى من زر مشاركة تيك توك وكرر العملية.'],
      ['لماذا بعض فيديوهات تيك توك تحمل علامة مائية فقط عند التحميل؟', 'عندما يرفع منشئ فيديو، قد يعرض تيك توك نسخة تحمل علامة مائية فقط لهذا المنشور (على سبيل المثال، في مناطق معينة، الثنائيات، التزائد، أو المحتوى المقيد بالعمر). TikNoWatermark.app يعيد ملف أفضل جودة وأ_cleaner يقدمه تيك توك فعلياً لهذا الرابط — لا يمكنه اختراع نسخة بدون علامة لم يقدمها تيك توك أبداً. إذا أظهرت النتيجة العلامة، فذلك هو الملف الأصلي الذي سلّمه تيك توك، وليس قيداً في هذه الأداة. أحياناً نسخ الرابط مرة أخرى من التطبيق أو الانتظار قليلاً يحل الأمر. تجربة مرآة مختلفة أو الرفع الأصلي للمنشئ هي الطريقة الوحيدة للحصول على نسخة نظيفة في هذه الحالة.'],
      ['هل تعمل مع فيديوهات أو حسابات خاصة؟', 'لا، وهذا قرار متعمد، وليس ثغرة تقنية سنقوم بإصلاحها. الأداة تصل فقط إلى ما يقدمه تيك توك علناً بدون تسجيل دخول. إذا وضع المنشئ حسابه على خاص أو قيد فيديو للأصدقاء فقط، فإعداد الخصوصية يُحترم. same for videos المحذوفة: بما أننا لا نحتفظ بنسخ من أي شيء، إذا لم يعد المحتوى على تيك توك، فلا يوجد شيء للتحميل.']
    ],
    catCopySteps: [
      ['فتح تيك توك', 'اعثر على الفيديو، العرض الشريحي، carousel الصور أو القصة التي تريد حفظها في التطبيق أو على tiktok.com.'],
      ['نسخ الرابط', 'اضغط على مشاركة → نسخ الرابط. الروابط القصيرة vm.tiktok.com و vt.tiktok.com تعمل أيضاً.'],
      ['لصق والتحميل', 'الصق الرابط أعلاه — يبدأ التحميل تلقائياً، ثم اختر فيديو MP4 عالي الدقة، أو صوت MP3، أو صور.']
    ],
    metaDescription: 'برنامج تحميل تيك توك مجاني: احفظ الفيديوهات، الصور والمحتوى بدون علامة مائية بجودة عالية، بالإضافة إلى MP3. بدون تسجيل دخول أو تطبيق؛ الصق رابطاً.',
    guide: {
      sections: [
        { h: 'لماذا تحفظ فيديوهات تيك توك؟', p: 'الحالة الأكثر شيوعاً هي المنشئون أنفسهم. يريدون نسخة من فيديوهاتهم بجودة أصلية لإعادة النشر على رييلز أو شورتس بدون شعار منصة أخرى مطبوع فوقها، أو ببساطة للاحتفاظ بنسخة احتياطية في حال فقدوا وصولهم إلى حسابهم. تيك توك لا يوفر طريقة مريحة لتصدير المحتوى الخاص بك نظيفاً، وبرنامج التحميل يسد هذه الفجوة.\n\nهناك استخدامات يومية أيضاً. المعلمون يحفظون المواد للعرض في الفصل بدون الاعتماد على الواي فاي، والناس يجمعون وصفات، تمارين رياضية أو دروس، وأي شخص يريد الاحتفاظ بفيديو مرجعي قبل أن يحذفه مؤلفيه. هذه هي الفكرة بأكملها: الصق رابطاً، ابحث، حمّل.' },
        { h: 'تحميل بدون علامة مائية', p: 'هنا التفاصيل التي لا يشرحها أحد تقريباً. عندما تستخدم زر حفظ الفيديو داخل التطبيق، ينشئ تيك توك نسخة مع شعار واسم المستخدم محروقين في الصورة. لكن النسخة التي تعمل داخل التطبيق — التي رفعها المنشئ فعلاً — لا تحمل هذه الطبقة. برنامج التحميل يحدد بدقة هذا الملف الأصلي ويسلمه كما هو: بدون إعادة ترميز، بدون قص، بدون إضافة.\n\nلذلك لا تعني بدون علامة مائية حذف الشعار بخدع تحرير، التي تترك دائماً بقع أو رقع ضبابية. تعني أنك تحمل النسخة النظيفة التي كانت موجودة أصلاً على خوادم تيك توك. الفيديو يخرج جاهزاً للتحرير، الأرشفة أو ما تحتاجه.' },
        { h: 'تعمل في الولايات المتحدة، المملكة المتحدة وفي كل مكان', p: 'الولايات المتحدة، المملكة المتحدة، كندا، أستراليا، أيرلندا، نيوزيلندا، الفلبين وجميع البلدان الأخرى التي يقدم فيها تيك توك المحتوى. يعمل على هاتفك (آي فون أو أندرويد) أو على جهاز كمبيوتر (PC Windows، ماك أو كروم بوك). لا نطبق حجبات جغرافية ولا حدود حسب المنطقة.\n\nالاستثناء الوحيد هو منشئ قيد فيديو لبلدان معينة. هذه القيود تبقى سارية، لأنها تأتي من تيك توك، ليس منا. كل شيء آخر مفتوح، لذا يمكنك التحميل من wherever أنت.' },
        { h: 'كيف تعمل خلف الكواليس', p: 'لا سر. عندما تلصق رابطاً، يبحث الأداة عن المنشور كما يفعل متصفحك ويقرأ البيانات التي يعرضها تيك توك علناً ليتمكن المنشور من التشغيل. من بين هذه البيانات عنوان ملف الفيديو الأصلي — نفسه الذي تبثه التطبيق عندما تشاهد تيك توك.\n\nالأداة تسلمك هذا الملف كما هو، بدون إعادة ضغط أو إعادة ترميز، لذلك الجودة مماثلة للتطبيق. لا نعالج الفيديو؛ نحن نجلب لك شيئاً كان متاحاً علناً بالفعل. هذا يشرح أيضاً الحدود: إذا لم يقدم تيك توك محتوى بشكل علني، لا يمكننا نحن أيضاً تسليمه.' },
        { h: 'أي جودة تحصل عليها حقاً؟', p: 'ما رفعه المنشئ، لا أكثر ولا أقل. يخزن تيك توك الفيديوهات كملفات MP4 مع ترميز H.264، عادة عمودياً 1080 × 1920 عند النشر من هاتف حديث. الأداة تحدد أفضل نسخة متاحة من ذلك الملف، وهذه هي التي تحملها، بدون خطوات وسطية تُدهن الصورة.\n\nالآن الجزء الصادق. إذا صور المنشئ بدقة 720p، أو نشر من تطبيق جهة خارجية، أو ضغط تيك توك الرفع، فلا توجد نسخة 1080p على أي خادم. nessun محمل يمكن أن يحسن فيديو Beyond أصله — نحن نسلم فقط ملف MP4/HD الأصلي بدون تكبير، الذي يزيد حجم الملف فقط ويجعل الصورة ضبابية.' },
        { h: 'ما لا يمكن فعله', p: 'الفيديوهات أو الحسابات الخاصة: لا، وهذا متعمد، وليس قيداً تقنياً نخطط لإصلاحه. نصل فقط إلى ما يقدمه تيك توك علناً بدون تسجيل دخول. إذا قيد المنشئ محتواه، فإن هذا القرار يُحترم. المحتوى المحذوف هو نفس الشيء: إذا لم يعد الفيديو على تيك توك، فلا يبقى ملف للتحميل، لأننا لا نحتفظ بنسخ من أي شيء.\n\nنحن لا نتجاوز قيود العمر أو المنطقة الموضوعة على فيديو، ولا نختكر دقة لم يكن للأصل فيها أبداً. الأداة تحترم قيود تيك توك وتسلم فقط ما يقدمه تيك توك علناً. هذه ليست أخطاء للتجاوز؛ هي الحدود التي تبقي الأداة صادقة وآمنة.' },
        { h: 'استخدمها بمسؤولية', p: 'الأداة تسهل تحميل المحتوى العام من تيك توك. المستخدمون مسؤولون عن الامتثال لقوانين حقوق النشر وشروط تيك توك. نوصي باستخدام المحتوى المحمل للاستخدام الشخصي، وتقديم Crédit للمنشئ الأصلي، أو طلب إذن للاستخدام التجاري. نحن لا نشجع انتهاك حقوق النشر.' }
      ],
      featuresTitle: 'لماذا تختار TikNoWatermark.app؟',
      responsible: 'الأداة تسهل تحميل المحتوى العام من تيك توك. المستخدمون مسؤولون عن الامتثال لقوانين حقوق النشر وشروط تيك توك. نوصي باستخدام المحتوى المحمل للاستخدام الشخصي، وتقديم Crédit للمنشئ الأصلي، أو طلب إذن للاستخدام التجاري. نحن لا نشجع انتهاك حقوق النشر.'
    },
    howto: {
      stats: [
        { value: '30 ثانية', label: 'الوقت المتوسط' },
        { value: '100%', label: 'آمن وخاص' },
        { value: 'HD', label: 'أقصى جودة' }
      ],
      sections: [
        { h: 'تحميل في 4 خطوات من أي جهاز', p: 'نفس الطريقة تعمل على PC، ماك، أندرويد، آي فون والأجهزة اللوحية. أنت تحتاج فقط لرابط تيك توك عام ومتصفح.', steps: [
          'افتح تيك توك واعثر على الفيديو، الكراسيل أو القصة التي تريد حفظها، في التطبيق أو على tiktok.com.',
          'انسخ الرابط: اضغط مشاركة → نسخ الرابط. الروابط القصيرة vm.tiktok.com و vt.tiktok.com تعمل أيضاً.',
          'الصق الرابط في الحقل أعلاه واضغط بحث لقراءة المنشور.',
          'حمّل: اختر فيديو عالي الدقة، MP3 أو صور. الملف يذهب مباشرة إلى جهازك كملف MP4، MP3 أو JPG/PNG.'
        ]},
        { h: 'على الكمبيوتر (ويندوز، ماك، لينكس)', p: 'تدفق سطح المكتب هو نفسه في جميع المتصفحات، والملف النظيف يسقط مباشرة في محرر البرنامج الخاص بك.', steps: [
          'افتح tiktok.com في متصفحك (كروم، فايرفوكس، إيدج أو سفاري) واعثر على الفيديو. إذا رأيته على هاتفك، أرسل الرابط لنفسك عبر واتساب أو تيليجرام وافتحه على الكمبيوتر.',
          'انسخ الرابط مباشرة من شريط العنوان، أو استخدم زر مشاركة → نسخ الرابط في الفيديو نفسه.',
          'اذهب إلى TikNoWatermark.app، الصق الرابط مع Ctrl+V (Cmd+V على ماك)، واضغط بحث.',
          'اختر فيديو عالي الدقة أو صوت MP3. الملف يسقط في مجلد التنزيلات مع امتداد .mp4 أو .mp3، جاهزاً للسحب إلى كاب كات، بريمير أو دافنشي.',
          'إذا فتح الفيديو في علامة جديدة بدلاً من التحميل، انقر بزر الماوس الأيمن على الصورة واختر حفظ الفيديو كما لحفظه أينما تريد.'
        ], tip: 'نصيحة: لوحة تنزيلات المتصفح (Ctrl+J على ويندوز ولينكس) تظهر الملف الذي حفظته للتو مع اختصار لمجلده، في حالة عدم العثور عليه.' },
        { h: 'على أندرويد', p: 'أندرويد يدير التنزيلات بشكل نظيف عبر كروم، ويظهر الملف في معرض الصور الخاص بك في ثوانٍ.', steps: [
          'افتح تيك توك، اعثر على الفيديو واضغط مشاركة → نسخ الرابط.',
          'افتح كروم (أو متصفحك المعتاد)، اذهب إلى TikNoWatermark.app، واضغط مع الاستمرار على حقل البحث لاختيار لصق.',
          'اضغط بحث واختر تنسيقك: فيديو عالي الدقة (MP4) أو صوت MP3. في المرة الأولى، قد يطلب المتصفح إذناً لتنزيل الملفات أو الوصول للتخزين: قبول، لأنه يسأل مرة واحدة فقط.',
          'ينتهي الملف في مجلد التنزيلات في التخزين الداخلي الخاص بك. فيديوهات MP4 تظهر في تطبيق معرض الصور الخاص بك أو صور جوجل بمجرد أن يفهرسها النظام، عادة في ثوانٍ.',
          'إذا لم تره في المعرض، افتح تطبيق الملفات في هاتفك، اذهب إلى التنزيلات وافتحه من هناك. يمكنك أيضاً نقله إلى أفلام أو DCIM لتنظيمه.'
        ], tip: 'نصيحة: حمّلت عدة ملفات على التوالي، مثل صور كراسيل؟ في كروم، اضغط على النقاط الثلاث → التنزيلات لتراهم جميعاً بدون مغادرة المتصفح.' },
        { h: 'على آي فون أو آيباد', p: 'على iOS، سفاري هو المتصفح الذي يدير التنزيلات بشكل صحيح، والملف يقع في تطبيق الملفات.', steps: [
          'افتح تيك توك، اعثر على الفيديو واضغط مشاركة → نسخ الرابط.',
          'افتح سفاري. على iOS، سفاري هو المتصفح الذي يدير تنزيلات الملفات؛ المتصفحات الأخرى قد لا توفر خيار الحفظ.',
          'اذهب إلى TikNoWatermark.app، اضغط مع الاستمرار على حقل البحث، اضغط لصق، ثم بحث.',
          'اختر فيديو عالي الدقة (MP4) أو صوت MP3. الملف يُحفظ في تطبيق الملفات، في مجلد التنزيلات. من هناك يمكنك مشاركته، نقله إلى الصور، أو إرساله عبر إير دروب.'
        ], tip: 'نصيحة: إذا سألك سفاري «السماح بالتنزيلات من هذا الموقع؟»، اضغط سماح. يظهر فقط في المرة الأولى.' },
        { h: 'استكشاف الأخطاء وإصلاحها', p: 'معظم المشاكل تُحل مع أحد هذه الخطوات:', steps: [
          'الفيديو ليس عاماً أو الرابط يشير إلى ملف شخصي، وليس إلى منشور محدد.',
          'على آي فون، استخدم سفاري — المتصفحات الأخرى قد تحظر التحميل.',
          'الرابط نُسخ ناقصاً أو يأتي من مختصر مثل bit.ly؛ انسخه مرة أخرى من مشاركة → نسخ الرابط في تيك توك.',
          'الفيديو لديه قيود عمر أو منطقة مفروضة من تيك توك؛ لا يمكننا تجاوزها.',
          'جرب مسح ذاكرة التخزين المؤقت للمتصفح أو افتح علامة تخفي.'
        ]}
      ]
    },
    trust: {
      title: 'الثقة والشفافية',
      body: 'TikNoWatermark.app هو خدمة مستقلة تُدار من سانتو دومينغو، جمهورية الدومينيكان. غير منتسبة، غير ممولة ولا موصى بها من تيك توك أو شركة بايتدانس. الخدمة مجانية، لا تتطلب حساباً ولا تجمع بيانات شخصية سوى التحليلات القياسية المجهولة. للأسئلة، التصحيحات أو طلبات الإزالة، استخدم <a href="/contact">صفحة الاتصال</a> أو راجع <a href="/privacy-policy">سياسة الخصوصية</a> و <a href="/terms-of-service">شروط الخدمة</a>. تفاصيل المنهجية والمصادر موجودة في <a href="/about">صفحة عنا</a>.',
      fineprint: 'أُنشئ وصُيِّر من قبل فريق التحرير في TikNoWatermark.app. المشغل: مطوّر مستقل، سانتو دومينغو، جمهورية الدومينيكان. المصادر والمراجع: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">شروط خدمة تيك توك</a>، <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">تيك توك للمطوّرين</a>، <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — تنسيقات الصور الحديثة</a> و <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nآخر تحديث: 15 ديسمبر 2026.'
    },
    whyItWorks: {
      title: 'لماذا تعمل',
      items: [
        { icon: 'zap', title: 'الجودة الأصلية', text: 'بدون إعادة ترميز — الملف الذي يبثه تيك توك هو الملف الذي تحمله.' },
        { icon: 'shield', title: 'آمن وخاص', text: 'بدون تتبع، بدون دخول، بدون تخزين لتحميلاتك أو روابطك.' },
        { icon: 'music', title: 'MP3 وصور أيضاً', text: 'استخرج الصوت، حمل صور العروض، احصل على نصوص مكتوبة — كل شيء مجاناً.' }
      ]
    },
    howItWorks: {
      title: 'كيف تعمل TikNoWatermark.app',
      lead: 'TikNoWatermark.app هي أداة ويب مجانية ومستقلة تحلل عناوين الوسائط العامة التي يقدمها تيك توك لمنشور معين وتسلمها لمتصفحك للتحميل. لا تستضيف، تخزن أو تعيد ترميز الوسائط على خوادمها الخاصة، وتعمل فقط مع المحتوى المتاح بالفعل علناً على تيك توك. المصدر: نقاط نهاية الويب العامة لتيك توك وتوزيع الوسائط القياسي عبر HTTP المستخدم من tiktok.com.'
    },
    about: {
      sections: [
        ['الاستخدام والحدود', 'الأداة محدودة بـ 200 طلب في الدقيقة لكل عنوان IP للحفاظ على الخدمة سريعة ومتاحة للجميع. الاستخدام الشخصي العادي لا يصل إلى هذا الحد. إذا تلقيت رسالة حد المعدل، انتظر دقيقة وحاول مرة أخرى. جسيمات الطلب محدودة بـ 200 كيلو بايت. الخدمة تفشل بشكل آمن: إذا كان محدود المعدل غير متاح، يتم رفض الطلبات بدلاً من تمريرها دون تحكم. لا نخزن أي شيء تحمل — الملفات تنتقل مباشرة من تيك توك إلى جهازك، ولا يُحتفظ بسجل للتحميلات أو البحث.'],
        ['توثيق واجهة برمجة التطبيقات', 'TikNoWatermark.app تكشف عن نقاط نهاية واجهة برمجة تطبيقات عامة تحت https://tiktmeta-api.xfrancois786.workers.dev. جميعها POST باستثناء /api/health (GET). أرسل رابط تيك توك في جسم الطلب كملف JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nالنقاط النهائية:\n• /api/download-video — يعيد رابط فيديو MP4 نظيف بدون علامة مائية.\n• /api/download-music — يعيد رابط صوت MP3 تم استخراجه من فيديو.\n• /api/download-photo — يعيد روابط صور JPG/PNG من عروض الشرائح والمنشورات التي تحتوي على صور.\n• /api/post-detail — يعيد بيانات post الوصفية (المؤلف، التعليق التوضيحي، الإحصائيات، روابط الوسائط).\n• /api/user-info — يعيد معلومات الملف الشخصي العام لتيك توك.\n• /api/transcript — يعيد التعليقات التوضيحية (SRT) لفيديو.\n• /api/health — نقطة نهاية GET تعيد حالة الخدمة.\n\nحد المعدل: 200 طلب في الدقيقة لكل عنوان IP. أقصى حجم لجسم الطلب: 200 كيلو بايت. الأخطاء يتم تنقيتها (بدون آثار مكدس أو تفاصيل داخلية مسربة). CORS مقيد بنطاق واجهة المستخدم الأمامية لـ TikNoWatermark.app.'],
        ['مصادر البيانات والموثوقية', 'جميع بيانات تيك توك يتم جلبها في الوقت الفعلي من نقاط نهاية الويب العامة لتيك توك — نفس البيانات التي يخدمها تطبيق وموقع تيك توك لأي زائر. لا نقوم بالكشط، ولا نتجاوز الحسابات الخاصة، ولا نصل إلى محتوى غير عام. إذا كان الفيديو محذوفًا أو خاصًا أو مقيدًا بالمنطقة من قبل منشئه، تعيد النقطة النهائية خطأ؛ نحن لا نقدم بيانات مخبأة أو ملفقة للمحتوى غير المتاح. بيانات الاستجابة تأتي مباشرة من شبكة توزيع المحتوى (CDN) وصفحات تيك توك العامة، لذلك تعتمد الدقة على توفر بيانات تيك توك.']
      ]
    },
    ui: {
      whyChoose: 'لماذا تختار TikNoWatermark.app؟',
      getStarted: 'ابدأ',
      open: 'افتح',
      safePrivate: 'آمن وخاص',
      noReg: 'لا يتطلب تسجيل',
      independent: 'هي خدمة مستقلة وغير منتسبة أو ممولة أو مرتبطة بتيك توك أو شركة بايتدانس.',
      rights: 'جميع الحقوق محفوظة.',
      freeForever: 'تحميل سريع. مجاني للأبد.',
      madeWith: 'صنع بـ',
      madeIn: 'في جمهورية الدومينيكان',
      terms: 'شروط الخدمة',
      privacy: 'سياسة الخصوصية',
      cookies: 'سياسة ملفات تعريف الارتباط',
      legal: 'قانوني',
      quickLinks: 'روابط سريعة',
      otherToolsLead: 'أدوات إضافية لاحتياجاتك',
      cta: { title: 'مستعد للتحميل؟', text: 'الصق رابط تيك توك الخاص بك أعلاه واحصل على الملف في ثوانٍ — بدون علامة مائية، بدون تسجيل، بدون تعقيدات.' },
      steps: { title: 'تحميل في 3 خطوات', lead: 'العملية بسيطة وتعمل على أي جهاز:' },
      nav: { tools: 'أدوات', blog: 'مدونة', about: 'عنا', contact: 'اتصل بنا', faq: 'الأسئلة الشائعة' },
      relatedPages: 'صفحات ذات صلة',
      relatedPagesLead: 'صفحات تجيب على نفس السؤال',
      alternatives: 'بدائل',
      download: 'تحميل',
      openProfile: 'فتح الملف الشخصي',
      paste: 'لصق رابط تيك توك',
      pasteBtn: 'لصق',
      whyWatermark: 'لماذا بعض فيديوهات تيك توك تحمل علامة مائية فقط عند التحميل؟',
      privateVideos: 'هل تعمل مع فيديوهات أو حسابات خاصة؟',
      legalDownload: 'هل تحميل فيديوهات تيك توك قانوني؟',
      needAccount: 'هل أحتاج لإنشاء حساب أو تثبيت شيء؟',
      storeVideos: 'هل تخزنون فيديوهاتي على خوادمكم؟',
      videoQuality: 'بأي جودة تُحمل الفيديوهات؟',
      worksUS: 'هل تعمل في الولايات المتحدة وبلدان أخرى؟',
      downloadFail: 'ماذا أفعل إذا لم يبدأ التحميل؟',
      useResponsibly: 'استخدمها بمسؤولية',
      whySave: 'لماذا تحفظ فيديوهات تيك توك؟',
      downloadNoWatermark: 'تحميل بدون علامة مائية',
      worksEverywhere: 'تعمل في الولايات المتحدة، المملكة المتحدة وفي كل مكان',
      howItWorks: 'كيف تعمل خلف الكواليس',
      whatQuality: 'أي جودة تحصل عليها حقاً؟',
      whatCannot: 'ما لا يمكن فعله'
    }
  },
  hi: {
    features: [
      { icon: 'video', title: 'बिना वॉटरमार्क — साफ MP4', text: 'आपको क्रिएटर का मूल वर्जन मिलता है — वही साफ फाइल जिसे टिकटॉक ऐप के अंदर चलाता है, न कि सेव बटन द्वारा बनाया गया लोगो वाली कॉपी। अपने पर्सनल आर्काइव या अपने कंटेंट को फिर से एडिट करने के लिए तैयार, बिना काटने या छिपाने के किसी ओवरलैप के। वॉटरमार्क तुरंत हटाता है।' },
      { icon: 'zap', title: 'एचडी / 1080p क्वालिटी', text: 'फाइल वैसे ही डाउनलोड होती है जैसे पब्लिश हुई थी, बिना रीकंप्रेशन के। अगर क्रिएटर ने 1080p अपलोड किया है, तो आपको 1080p मिलता है; अगर उन्होंने 720p में शूट किया है, तो वही असली सीलिंग है। जो आप ऐप में देखते हैं वही आप सेव करते हैं, बिना इमेज को खराब करने वाले किसी इंटरमीडिएट स्टेप के।' },
      { icon: 'music', title: 'एमपी3 ऑडियो और साउंड एक्सट्रैक्शन', text: 'किसी भी टिकटॉक वीडियो से ऑडियो ट्रैक को हाई-क्वालिटी एमपी3 फाइल के रूप में एक्सट्रैक्ट करें। ऑफलाइन सुनने या रीमिक्स करने के लिए म्यूजिक, वॉइसओवर या साउंड सेव करें — मुफ्त, लॉगिन के बिना।' },
      { icon: 'image', title: 'स्लाइडशो, फोटो और कैरोसेल सपोर्ट', text: 'टिकटॉक स्लाइडशो और कैरोसेल को इंडिविजुअल इमेज (JPG/PNG) के रूप में डाउनलोड करें। हर फोटो अपनी ओरिजिनल रेजोल्यूशन में बिना वॉटरमार्क सेव होती है, आपकी गैलरी या एडिटिंग के लिए तैयार।' },
      { icon: 'user-check', title: 'मुफ्त, बिना रजिस्ट्रेशन, बिना लॉगिन', text: 'कोई अकाउंट नहीं, कोई सब्सक्रिप्शन नहीं, कोई डाउनलोड चार्ज नहीं। अपने कंटेंट को जितनी बार जरूरत हो सेव करें, हमेशा मुफ्त। हम सिर्फ एक हल्का एंटी-अब्यूस प्रोटेक्शन लगाते हैं जो नॉर्मल यूसेज में कभी नोटिस नहीं होता, ताकि टूल सभी के लिए तेज और उपलब्ध रहे।' },
      { icon: 'globe', title: 'हर जगह काम करता है — ऑनलाइन टूल', text: 'आईफोन, एंड्रॉयड, विंडोज, मैक, लिनक्स और क्रोमबुक। कोई भी मॉडर्न ब्राउज़र काम करता है, बिना ऐप्स या एक्सटेंशन इंस्टॉल किए। वही इंटरफेस सभी डिवाइस को कवर करता है, ऑनलाइन और फ्री।' },
      { icon: 'shield', title: 'प्राइवेसी पहले', text: 'हम आपके डाउनलोड स्टोर नहीं करते, आपके लिंक्स ट्रैक नहीं करते, कोई पर्सनल डेटा नहीं मांगते। वीडियो सीधे टिकटॉक के CDN से आपके डिवाइस पर जाता है। हमारा एनालिटिक्स अनॉनिमस और एग्रीगेटेड है, बिना प्रोफाइलिंग के।' },
      { icon: 'file-text', title: 'वीडियो से टेक्स्ट — सबटाइटल और SRT', text: 'किसी भी टिकटॉक वीडियो से सबटाइटल, ट्रांसक्रिप्शन या SRT सबटाइटल एक्सट्रैक्ट करें। एक्सेसिबिलिटी, ट्रांसलेशन, रिसर्च या ब्लॉग पोस्ट और नोट्स में बोले गए कंटेंट को रियूज़ करने के लिए उपयोगी।' }
    ],
    faq: [
      ['क्या टिकटॉक वीडियो डाउनलोड करना कानूनी है?', 'यह टूल सिर्फ पब्लिक टिकटॉक कंटेंट डाउनलोड करने की अनुमति देता है — वही कंटेंट जिसे कोई भी लॉगिन किए बिना देख सकता है। पर्सनल उपयोग के लिए वीडियो सेव करना, जैसे ऑफलाइन देखना या रेफरेंस के रूप में रखना, एक सामान्य प्रैक्टिस है। जो कॉपीराइट का उल्लंघन कर सकता है वह है दूसरे के कंटेंट को अपना बताकर रीपब्लिश करना या बिना अनुमति कमर्शियल इस्तेमाल करना। सलाह हमेशा एक ही है: पर्सनल उपयोग, शेयर करने पर क्रिएटर को क्रेडिट दें, और कमर्शियल उपयोग के लिए क्रिएटर से स्पष्ट अनुमति लें।'],
      ['मुझे अकाउंट बनाने या कुछ इंस्टॉल करने की जरूरत है?', 'नहीं। सब कुछ वेब-बेस्ड है और किसी इंस्टॉलेशन की जरूरत नहीं है। लिंक पेस्ट करें और डाउनलोड ऑटोमैटिकली शुरू हो जाता है — कोई ऐप नहीं, कोई एक्सटेंशन नहीं, कोई रजिस्ट्रेशन नहीं।'],
      ['क्या आप मेरे वीडियो अपने सर्वर पर स्टोर करते हैं?', 'नहीं। हम आपके डाउनलोड किए गए कुछ भी स्टोर नहीं करते। फाइल सीधे टिकटॉक के CDN से आपके डिवाइस तक जाती है। जब आप टैब बंद करते हैं, तो आपके सर्च का कोई रिकॉर्ड नहीं बचता।'],
      ['वीडियो किस क्वालिटी में डाउनलोड होते हैं?', 'टिकटॉक उस वीडियो के लिए जो सर्वश्रेष्ठ क्वालिटी देता है — बिना रीकंप्रेशन के। अगर ओरिजिनल 1080p है, तो आपको 1080p मिलता है। अगर 720p है, तो यही असली लिमिट है; कोई डाउनलोडर मौजूद नहीं रेजोल्यूशन आविष्कार कर सकता।'],
      ['क्या यह USA और अन्य देशों में काम करता है?', 'हां। यह USA, UK, कनाडा, ऑस्ट्रेलिया, स्पेन, मेक्सिको, अर्जेंटीना, कोलंबिया और सभी देशों में काम करता है जहां टिकटॉक कंटेंट सर्व करता है। हम कोई जियो-ब्लॉक या रीजनल लिमिट लागू नहीं करते।'],
      ['अगर डाउनलोड शुरू न हो तो क्या करें?', 'चेक करें कि वीडियो पब्लिक है और लिंक किसी विशिष्ट पोस्ट की ओर इशारा करता है, प्रोफाइल की ओर नहीं। iPhone पर सफारी का इस्तेमाल करें, जो iOS पर डाउनलोड मैनेज करने वाला ब्राउज़र है। अगर डाउनलोड पर टैप करने पर कुछ नहीं होता, तो आपका ब्राउज़र शायद इसे ब्लॉक कर चुका है; एड्रेस बार के पास वाले नोटिस को खोजें और इसे अलाउ करें। अंतिम विकल्प के रूप में, टिकटॉक के शेयर बटन से लिंक फिर से कॉपी करें और प्रक्रिया दोहराएं।'],
      ['कुछ टिकटॉक वीडियो केवल वॉटरमार्क के साथ ही क्यों डाउनलोड होते हैं?', 'जब एक क्रिएटर वीडियो अपलोड करता है, तो टिकटॉक उस पोस्ट के लिए केवल वॉटरमार्क वाला वर्जन एक्सपोज कर सकता है (उदाहरण के लिए, कुछ रीजन, डुएट्स, स्टिचेज या एज-रेस्ट्रिक्टेड कंटेंट के लिए)। TikNoWatermark.app सबसे अच्छी क्वालिटी और क्लीन फाइल लौटाता है जो टिकटॉक उस लिंक के लिए वास्तव में सर्व करता है — यह टिकटॉक द्वारा कभी प्रोवाइड न की गई बिना वॉटरमार्क कॉपी नहीं बना सकता। अगर नतीजे में अभी भी वॉटरमार्क दिखता है, तो वह टिकटॉक द्वारा डिलीवर किया गया सोर्स फाइल है, इस टूल की लिमिट नहीं। कभी-कभी ऐप से लिंक फिर से कॉपी करना या थोड़ा इंतजार करना समाधान कर देता है। उस स्थिति में क्लीन वर्जन पाने का एकमात्र तरीका कोई दूसरा मिरर या क्रिएटर का ओरिजिनल अपलोड आज़माना है।'],
      ['क्या यह प्राइवेट वीडियो या अकाउंट के साथ काम करता है?', 'नहीं, और यह जानबूझकर किया गया निर्णय है, कोई तकनीकी खामी नहीं जिसे हम ठीक करेंगे। टूल केवल उसी कंटेंट तक पहुंचता है जो टिकटॉक बिना लॉगिन पब्लिकली सर्व करता है। अगर क्रिएटर ने अपना अकाउंट प्राइवेट कर रखा है या वीडियो केवल दोस्तों तक सीमित कर रखा है, तो यह प्राइवेसी सेटिंग का सम्मान किया जाता है। डिलीटेड वीडियो के लिए भी यही बात है: चूंकि हम कुछ भी कॉपी नहीं रखते, अगर कंटेंट अब टिकटॉक पर नहीं है, तो डाउनलोड करने के लिए कुछ नहीं है।']
    ],
    catCopySteps: [
      ['टिकटॉक खोलें', 'ऐप या tiktok.com पर वह वीडियो, स्लाइडशो, फोटो कैरोसेल या स्टोरी खोजें जिसे आप सेव करना चाहते हैं।'],
      ['लिंक कॉपी करें', 'शेयर → कॉपी लिंक पर टैप करें। छोटे vm.tiktok.com और vt.tiktok.com लिंक भी काम करते हैं।'],
      ['पेस्ट और डाउनलोड', 'ऊपर URL पेस्ट करें — डाउनलोड ऑटोमैटिकली शुरू होता है, फिर एचडी MP4, एमपी3 ऑडियो या इमेज चुनें।']
    ],
    metaDescription: 'मुफ्त टिकटॉक डाउनलोडर: वीडियो, फोटो और कंटेंट बिना वॉटरमार्क एचडी क्वालिटी में सेव करें, साथ में एमपी3। बिना रजिस्ट्रेशन या ऐप के; एक लिंक पेस्ट करें।',
    guide: {
      sections: [
        { h: 'टिकटॉक वीडियो सेव क्यों करें?', p: 'सबसे आम मामला खुद क्रिएटर्स का होता है। वे अपने वीडियो की ओरिजिनल क्वालिटी की कॉपी चाहते हैं ताकि वे किसी दूसरे प्लेटफॉर्म के लोगो के बिना रील्स या शॉर्ट्स पर रीपोस्ट कर सकें, या बस बैकअप के रूप में रख सकें अगर वे अपने अकाउंट का एक्सेस खो देते हैं। टिकटॉक अपना कंटेंट क्लीनली एक्सपोर्ट करने का कोई सुविधाजनक तरीका नहीं देता, और एक डाउनलोडर इस गैप को भरता है।\n\nदैनिक उपयोग भी हैं। शिक्षक क्लास में दिखाने के लिए मटीरियल सेव करते हैं बिना वाई-फाई पर निर्भर रहे, लोग रेसिपी, वर्कआउट रूटीन या ट्यूटोरियल कलेक्ट करते हैं, और कोई भी कोई रेफरेंस वीडियो सेव करना चाहता है इससे पहले कि उसका लेखक इसे डिलीट कर दे। यही पूरा विचार है: लिंक पेस्ट करें, खोजें, डाउनलोड करें।' },
        { h: 'बिना वॉटरमार्क डाउनलोड करें', p: 'यह वही डिटेल है जिसे लगभग कोई नहीं समझाता। जब आप ऐप के अंदर सेव वीडियो बटन का इस्तेमाल करते हैं, तो टिकटॉक लोगो और यूजरनेम इमेज में बर्न करके एक कॉपी बनाता है। लेकिन ऐप के अंदर चलने वाला वर्जन — जिसे क्रिएटर ने वास्तव में अपलोड किया है — में वह लेयर नहीं होती। एक डाउनलोडर ठीक उस ओरिजिनल फाइल का पता लगाता है और उसे वैसे ही डिलीवर करता है: बिना री-एनकोडिंग, बिना क्रॉपिंग, कुछ भी जोड़े बिना।\n\nइसलिए बिना वॉटरमार्क का मतलब लोगो को एडिटिंग ट्रिक्स से मिटाना नहीं है, जो हमेशा दाग या धुंधले पैच छोड़ते हैं। इसका मतलब है कि आप वह क्लीन वर्जन डाउनलोड करते हैं जो पहले से ही टिकटॉक के सर्वर पर मौजूद था। वीडियो एडिट, आर्काइव या आपकी जरूरत के लिए तैयार बाहर आता है।' },
        { h: 'USA, UK और हर जगह काम करता है', p: 'USA, UK, कनाडा, ऑस्ट्रेलिया, आयरलैंड, न्यूज़ीलैंड, फिलीपींस और सभी अन्य देश जहां टिकटॉक कंटेंट सर्व करता है। यह आपके मोबाइल (आईफोन या एंड्रॉयड) या कंप्यूटर (विंडोज पीसी, मैक या क्रोमबुक) पर काम करता है। हम कोई जियो-ब्लॉक या रीजनल लिमिट लागू नहीं करते।\n\nएकमात्र अपवाद वह क्रिएटर है जिसने अपने वीडियो को कुछ देशों तक सीमित कर दिया है। वह प्रतिबंध बना रहता है, क्योंकि यह टिकटॉक से आता है, हमसे नहीं। बाकी सब खुला है, इसलिए आप कहीं से भी डाउनलोड कर सकते हैं।' },
        { h: 'यह पर्दे के पीछे कैसे काम करता है', p: 'कोई रहस्य नहीं। जब आप एक लिंक पेस्ट करते हैं, तो टूल पोस्ट को वैसे ही खोजता है जैसे आपका ब्राउज़र करता है और उन डेटा को पढ़ता है जो टिकटॉक पोस्ट को चलाने के लिए पब्लिकली एक्सपोज करता है। उनमें से एक ओरिजिनल वीडियो फाइल का पता है — वही जिसे ऐप स्ट्रीम करता है जब आप टिकटॉक देखते हैं।\n\nटूल आपको वह फाइल वैसे ही देता है, बिना रीकंप्रेस या री-एनकोड किए, इसलिए क्वालिटी ऐप के समान होती है। हम वीडियो प्रोसेस नहीं करते; हम बस आपको कुछ ऐसा लाते हैं जो पहले से पब्लिकली उपलब्ध था। यह लिमिट को भी समझाता है: अगर टिकटॉक कोई कंटेंट खुलकर सर्व नहीं करता, तो हम भी इसे डिलीवर नहीं कर सकते।' },
        { h: 'वास्तव में आपको कौन सी क्वालिटी मिलती है?', p: 'जो क्रिएटर ने अपलोड किया है, न अधिक न कम। टिकटॉक वीडियो को H.264 कोडेक के साथ MP4 के रूप में स्टोर करता है, आमतौर पर हालिया फोन से पोस्ट करने पर वर्टिकल 1080 x 1920 में। टूल उस फाइल का सर्वश्रेष्ठ उपलब्ध वर्जन ढूंढता है, और वही वह है जिसे आप डाउनलोड करते हैं, बिना इमेज को खराब करने वाले किसी इंटरमीडिएट स्टेप के।\n\nअब ईमानदार हिस्सा। अगर क्रिएटर ने 720p में शूट किया है, किसी थर्ड-पार्टी ऐप से पोस्ट किया है, या टिकटॉक ने अपलोड को रीकंप्रेस किया है, तो किसी सर्वर पर 1080p कॉपी मौजूद नहीं है। कोई डाउनलोडर अपने ओरिजिनल से परे वीडियो को बेहतर नहीं कर सकता — हम बस ओरिजिनल MP4/HD फाइल डिलीवर करते हैं, कोई अपस्केल नहीं, जो केवल फाइल साइज़ बढ़ाता है और इमेज को धुंधला करता है।' },
        { h: 'यह क्या नहीं कर सकता', p: 'प्राइवेट वीडियो या प्राइवेट अकाउंट: नहीं, और यह जानबूझकर है, कोई तकनीकी लिमिट नहीं जिसे हम ठीक करने की योजना बना रहे हैं। हम केवल उसी कंटेंट तक पहुंचते हैं जो टिकटॉक बिना लॉगिन पब्लिकली सर्व करता है। अगर क्रिएटर अपने कंटेंट को रिस्ट्रिक्ट करता है, तो उस निर्णय का सम्मान किया जाता है। डिलीटेड कंटेंट भी ऐसा ही है: अगर वीडियो अब टिकटॉक पर नहीं है, तो डाउनलोड करने के लिए कोई फाइल नहीं बचती, क्योंकि हम कुछ भी कॉपी नहीं रखते।\n\nहम किसी वीडियो पर लगाई गई एज या रीजन रिस्ट्रिक्शन को बाईपास नहीं करते, और ओरिजिनल में कभी न रही रेजोल्यूशन आविष्कार नहीं करते। टूल टिकटॉक की रिस्ट्रिक्शन्स का सम्मान करता है और केवल वही डिलीवर करता है जो टिकटॉक पब्लिकली सर्व करता है। ये बग नहीं हैं जिन्हें बाईपास किया जाए; ये वे बाउंड्री हैं जो टूल को ईमानदार और सुरक्षित रखती हैं।' },
        { h: 'जिम्मेदारी से उपयोग करें', p: 'यह टूल टिकटॉक से पब्लिक कंटेंट डाउनलोड करना आसान बनाता है। उपयोगकर्ता कॉपीराइट कानूनों और टिकटॉक की शर्तों का पालन करने के लिए जिम्मेदार हैं। हम डाउनलोड किए गए कंटेंट का पर्सनल उपयोग करने, ओरिजिनल क्रिएटर को क्रेडिट देने, या कमर्शियल उपयोग के लिए अनुमति मांगने की सलाह देते हैं। हम कॉपीराइट उल्लंघन को बढ़ावा नहीं देते।' }
      ],
      featuresTitle: 'TikNoWatermark.app क्यों चुनें?',
      responsible: 'यह टूल टिकटॉक से पब्लिक कंटेंट डाउनलोड करना आसान बनाता है। उपयोगकर्ता कॉपीराइट कानूनों और टिकटॉक की शर्तों का पालन करने के लिए जिम्मेदार हैं। हम डाउनलोड किए गए कंटेंट का पर्सनल उपयोग करने, ओरिजिनल क्रिएटर को क्रेडिट देने, या कमर्शियल उपयोग के लिए अनुमति मांगने की सलाह देते हैं। हम कॉपीराइट उल्लंघन को बढ़ावा नहीं देते।'
    },
    howto: {
      stats: [
        { value: '30 सेकंड', label: 'औसत समय' },
        { value: '100%', label: 'सुरक्षित और निजी' },
        { value: 'HD', label: 'अधिकतम गुणवत्ता' }
      ],
      sections: [
        { h: 'किसी भी डिवाइस से 4 चरणों में डाउनलोड करें', p: 'यह वही विधि PC, मैक, एंड्रॉयड, आईफोन और टैबलेट पर काम करती है। आपको केवल एक पब्लिक टिकटॉक लिंक और एक ब्राउज़र चाहिए।', steps: [
          'टिकटॉक खोलें और वह वीडियो, कैरोसेल या स्टोरी खोजें जिसे आप सेव करना चाहते हैं, ऐप या tiktok.com पर।',
          'लिंक कॉपी करें: शेयर → कॉपी लिंक पर टैप करें। छोटे vm.tiktok.com और vt.tiktok.com लिंक भी काम करते हैं।',
          'ऊपर के फ़ील्ड में URL पेस्ट करें और पोस्ट पढ़ने के लिए सर्च दबाएं।',
          'डाउनलोड करें: एचडी वीडियो, एमपी3 या इमेज चुनें। फाइल सीधे आपके डिवाइस पर MP4, MP3 या JPG/PNG के रूप में जाती है।'
        ]},
        { h: 'PC पर (विंडोज, मैक, लिनक्स)', p: 'डेस्कटॉप फ्लो सभी ब्राउज़र पर समान है, और क्लीन फाइल सीधे आपके एडिटर में ड्रॉप हो जाती है।', steps: [
          'अपने ब्राउज़र (क्रोम, फायरफॉक्स, एज या सफारी) में tiktok.com खोलें और वीडियो खोजें। अगर आपने इसे अपने फोन पर देखा है, तो अपने आप को व्हाट्सएप या टेलीग्राम पर लिंक भेजें और कंप्यूटर पर खोलें।',
          'एड्रेस बार से URL सीधे कॉपी करें, या वीडियो के अपने शेयर → कॉपी लिंक बटन का उपयोग करें।',
          'TikNoWatermark.app पर जाएं, लिंक पेस्ट करें Ctrl+V (मैक पर Cmd+V) के साथ, और सर्च दबाएं।',
          'एचडी वीडियो या एमपी3 ऑडियो चुनें। फाइल आपके डाउनलोड फोल्डर में .mp4 या .mp3 एक्सटेंशन के साथ आती है, जिसे कैपकट, प्रीमियर या डाविंसी में खींचने के लिए तैयार किया गया है।',
          'अगर वीडियो डाउनलोड होने के बजाय एक नए ब्राउज़र टैब में खुलता है, तो इमेज पर राइट-क्लिक करें और सेव वीडियो एज़ चुनें ताकि इसे कहीं भी सेव कर सकें।'
        ], tip: 'टिप: ब्राउज़र का डाउनलोड पैनल (विंडोज और लिनक्स पर Ctrl+J) वह फाइल दिखाता है जिसे आपने अभी सेव किया है, उसके फोल्डर के शॉर्टकट के साथ, अगर आप इसे नहीं ढूंढ पा रहे हैं।' },
        { h: 'एंड्रॉयड पर', p: 'एंड्रॉयड क्रोम के माध्यम से डाउनलोड को साफ़ तरीके से मैनेज करता है, और फाइल कुछ सेकंड में आपकी गैलरी में दिखाई देती है।', steps: [
          'टिकटॉक खोलें, वीडियो खोजें और शेयर → कॉपी लिंक पर टैप करें।',
          'क्रोम (या आपका सामान्य ब्राउज़र) खोलें, TikNoWatermark.app पर जाएं, और पेस्ट चुनने के लिए सर्च फ़ील्ड पर लॉन्ग-प्रेस करें।',
          'सर्च पर टैप करें और अपना फॉर्मेट चुनें: एचडी वीडियो (MP4) या एमपी3 ऑडियो। पहली बार, ब्राउज़र फाइलें डाउनलोड करने या स्टोरेज तक पहुंचने की अनुमति मांग सकता है: इसे स्वीकार करें, क्योंकि यह केवल एक बार पूछता है।',
          'फाइल आपके आंतरिक स्टोरेज के डाउनलोड फोल्डर में समाप्त होती है। MP4 वीडियो आपकी गैलरी ऐप या गूगल फोटोज़ में दिखाई देते हैं जैसे ही सिस्टम उन्हें इंडेक्स करता है, आमतौर पर कुछ सेकंड में।',
          'अगर आप इसे गैलरी में नहीं देखते हैं, तो अपने फोन का फ़ाइल ऐप खोलें, डाउनलोड पर जाएं, और वहां से इसे खोलें। आप इसे व्यवस्थित करने के लिए मूवीज़ या DCIM में भी ले जा सकते हैं।'
        ], tip: 'टिप: लगातार कई फाइलें डाउनलोड की हैं, जैसे कैरोसेल की फोटो? क्रोम में, तीन डॉट्स पर टैप करें → डाउनलोड उन्हें ब्राउज़र छोड़े बिना देखने के लिए।' },
        { h: 'आईफोन या आईपैड पर', p: 'iOS पर, सफारी वह ब्राउज़र है जो डाउनलोड को ठीक से मैनेज करता है, और फाइल फ़ाइल्स ऐप में आती है।', steps: [
          'टिकटॉक खोलें, वीडियो खोजें और शेयर → कॉपी लिंक पर टैप करें।',
          'सफारी खोलें। iOS पर, सफारी वह ब्राउज़र है जो फाइल डाउनलोड को हैंडल करता है; अन्य ब्राउज़र सेव करने का विकल्प नहीं दे सकते।',
          'TikNoWatermark.app पर जाएं, सर्च फ़ील्ड पर लॉन्ग-प्रेस करें, पेस्ट पर टैप करें, और फिर सर्च करें।',
          'एचडी वीडियो (MP4) या एमपी3 ऑडियो चुनें। फाइल फ़ाइल्स ऐप में सेव होती है, डाउनलोड फोल्डर में। वहां से आप इसे शेयर कर सकते हैं, फोटोज़ में ले जा सकते हैं, या एयरड्रॉप के माध्यम से भेज सकते हैं।'
        ], tip: 'टिप: अगर सफारी पूछता है कि "क्या इस वेबसाइट से डाउनलोड की अनुमति दें?" तो अलाउ पर टैप करें। यह केवल पहली बार दिखाई देता है।' },
        { h: 'समस्या निवारण', p: 'अधिकांश समस्याएं इनमें से किसी एक कदम से ठीक हो जाती हैं:', steps: [
          'वीडियो पब्लिक नहीं है या लिंक किसी विशिष्ट पोस्ट की ओर नहीं, बल्कि प्रोफाइल की ओर इशारा करता है।',
          'आईफोन पर, सफारी का उपयोग करें — अन्य ब्राउज़र डाउनलोड को ब्लॉक कर सकते हैं।',
          'लिंक अधूरा कॉपी किया गया था या किसी शॉर्टनर जैसे bit.ly से आता है; टिकटॉक पर शेयर → कॉपी लिंक से फिर से कॉपी करें।',
          'वीडियो पर टिकटॉक द्वारा लगाया गया एज या रीजन प्रतिबंध है; हम इसे बाईपास नहीं कर सकते।',
          'ब्राउज़र कैश साफ़ करने का प्रयास करें या एक इनकॉग्निटो टैब खोलें।'
        ]}
      ]
    },
    trust: {
      title: 'विश्वास और पारदर्शिता',
      body: 'TikNoWatermark.app एक स्वतंत्र सेवा है जिसे डोमिनिकन गणराज्य के सैंटो डोमिंगो से संचालित किया जाता है। यह टिकटॉक या बाइटडांस लिमिटेड से संबद्ध, प्रायोजित या समर्थित नहीं है। सेवा मुफ्त है, किसी खाते की आवश्यकता नहीं है, और मानक अनामीकृत एनालिटिक्स से परे कोई व्यक्तिगत डेटा एकत्र नहीं करती है। प्रश्नों, सुधारों या हटाने के अनुरोधों के लिए, <a href="/contact">संपर्क पृष्ठ</a> का उपयोग करें या हमारी <a href="/privacy-policy">गोपनीयता नीति</a> और <a href="/terms-of-service">सेवा की शर्तें</a> की समीक्षा करें। पद्धति और स्रोतों का विवरण <a href="/about">हमारे बारे में पृष्ठ</a> पर है।',
      fineprint: 'TikNoWatermark.app की संपादकीय टीम द्वारा बनाया और बनाए रखा गया। संचालक: स्वतंत्र डेवलपर, सैंटो डोमिंगो, डोमिनिकन गणराज्य। स्रोत और संदर्भ: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">टिकटॉक सेवा की शर्तें</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">डेवलपर्स के लिए टिकटॉक</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — आधुनिक छवि प्रारूप</a> और <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nअंतिम अद्यतन: 15 दिसंबर 2026।'
    },
    whyItWorks: {
      title: 'यह क्यों काम करता है',
      items: [
        { icon: 'zap', title: 'मूल गुणवत्ता', text: 'बिना री-एनकोडिंग के — फाइल जिसे टिकटॉक स्ट्रीम करता है वही फाइल है जिसे आप डाउनलोड करते हैं।' },
        { icon: 'shield', title: 'सुरक्षित और निजी', text: 'कोई ट्रैकिंग नहीं, कोई लॉगिन नहीं, आपके डाउनलोड या लिंक का कोई स्टोरेज नहीं।' },
        { icon: 'music', title: 'एमपी3 और इमेज भी', text: 'ऑडियो एक्सट्रैक्ट करें, स्लाइडशो फोटो डाउनलोड करें, ट्रांसक्रिप्शन प्राप्त करें — सब कुछ मुफ्त।' }
      ]
    },
    howItWorks: {
      title: 'TikNoWatermark.app कैसे काम करता है',
      lead: 'TikNoWatermark.app एक मुफ्त, स्वतंत्र वेब टूल है जो किसी दिए गए पोस्ट के लिए टिकटॉक द्वारा प्रदान किए गए सार्वजनिक मीडिया URLs को हल करता है और उन्हें डाउनलोड के लिए आपके ब्राउज़र को सौंपता है। यह अपने स्वयं के सर्वर पर मीडिया होस्ट, स्टोर या री-एनकोड नहीं करता है, और केवल उस कंटेंट के साथ काम करता है जो पहले से टिकटॉक पर सार्वजनिक रूप से उपलब्ध है। स्रोत: टिकटॉक के सार्वजनिक वेब एंडपॉइंट और tiktok.com द्वारा उपयोग किया जाने वाला मानक HTTP मीडिया डिलीवरी।'
    },
    about: {
      sections: [
        ['उपयोग और सीमाएं', 'टूल प्रति आईपी पते पर 200 अनुरोध प्रति मिनट तक सीमित है ताकि सेवा सभी के लिए तेज और उपलब्ध रहे। सामान्य व्यक्तिगत उपयोग इस सीमा तक कभी नहीं पहुंचता। यदि आपको दर-सीमा संदेश मिलता है, तो एक मिनट प्रतीक्षा करें और पुनः प्रयास करें। अनुरोध शरीर 200 केबी तक सीमित हैं। सेवा सुरक्षित रूप से विफल होती है: यदि दर-सीमितर उपलब्ध नहीं है, तो अनुरोध अस्वीकार कर दिए जाते हैं बजाय बिना नियंत्रण के गुजरने के। हम आपके द्वारा डाउनलोड किए गए कुछ भी संग्रहीत नहीं करते — फाइलें सीधे टिकटॉक से आपके डिवाइस तक यात्रा करती हैं, और कोई डाउनलोड या खोज इतिहास नहीं रखा जाता।'],
        ['API दस्तावेज़ीकरण', 'TikNoWatermark.app सार्वजनिक API एंडपॉइंट्स https://tiktmeta-api.xfrancois786.workers.dev पर उपलब्ध कराता है। सभी एंडपॉइंट POST हैं सिवाय /api/health (GET) के। टिकटॉक URL को अनुरोध बॉडी में JSON के रूप में भेजें: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nएंडपॉइंट्स:\n• /api/download-video — वॉटरमार्क के बिना साफ MP4 वीडियो URL लौटाता है।\n• /api/download-music — वीडियो से निकाले गए MP3 ऑडियो URL लौटाता है।\n• /api/download-photo — कैरोसेल और फोटो पोस्ट से JPG/PNG छवि URL लौटाता है।\n• /api/post-detail — पोस्ट मेटाडेटा लौटाता है (लेखक, कैप्शन, आंकड़े, मीडिया URL)।\n• /api/user-info — सार्वजनिक टिकटॉक प्रोफ़ाइल जानकारी लौटाता है।\n• /api/transcript — वीडियो के लिए कैप्शन/उपशीर्षक (SRT) लौटाता है।\n• /api/health — सेवा की स्थिति लौटाने वाला GET एंडपॉइंट।\n\nदर-सीमा: प्रति आईपी 200 अनुरोध/मिनट। अधिकतम बॉडी: 200 KB। त्रुटियाँ साफ़ की जाती हैं (स्टैक ट्रेस या आंतरिक विवरण लीक नहीं होते)। CORS TikNoWatermark.app फ्रंटेंड डोमेन तक सीमित है।'],
        ['डेटा स्रोत और विश्वसनीयता', 'सभी टिकटॉक डेटा टिकटॉक के सार्वजनिक वेब एंडपॉइंट्स से रीयल-टाइम में लाया जाता है — वही डेटा जो टिकटॉक ऐप और वेबसाइट किसी भी आगंतुक को प्रदान करते हैं। हम स्क्रैप नहीं करते, निजी खातों को बायपास नहीं करते, और सार्वजनिक रूप से उपलब्ध सामग्री तक नहीं पहुंचते। यदि कोई वीडियो हटा दिया गया है, निजी कर दिया गया है, या इसके निर्माता द्वारा क्षेत्र-प्रतिबंधित है, तो एंडपॉइंट एक त्रुटि लौटाता है; हम अप्राप्य सामग्री के लिए कैश किया गया या fabricated डेटा कभी नहीं परोसते। प्रतिक्रिया डेटा सीधे टिकटॉक के CDN और सार्वजनिक पेजों से आता है, इसलिए सटीकता टिकटॉक के अपने डेटा की उपलब्धता पर निर्भर करती है.']
      ]
    },
    ui: {
      whyChoose: 'TikNoWatermark.app क्यों चुनें?',
      getStarted: 'शुरू करें',
      open: 'खोलें',
      safePrivate: 'सुरक्षित और निजी',
      noReg: 'कोई पंजीकरण आवश्यक नहीं',
      independent: 'यह एक स्वतंत्र सेवा है और टिकटॉक या बाइटडांस लिमिटेड से संबद्ध, प्रायोजित या जुड़ी नहीं है।',
      rights: 'सर्वाधिकार सुरक्षित।',
      freeForever: 'तेज़ डाउनलोड। हमेशा मुफ्त।',
      madeWith: 'के साथ बनाया गया',
      madeIn: 'डोमिनिकन गणराज्य में',
      terms: 'सेवा की शर्तें',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकी नीति',
      legal: 'कानूनी',
      quickLinks: 'त्वरित लिंक',
      otherToolsLead: 'आपकी जरूरतों के लिए और टूल',
      cta: { title: 'डाउनलोड करने के लिए तैयार?', text: 'अपना टिकटॉक लिंक ऊपर पेस्ट करें और सेकंड में फाइल प्राप्त करें — कोई वॉटरमार्क नहीं, कोई पंजीकरण नहीं, कोई जटिलता नहीं।' },
      steps: { title: '3 चरणों में डाउनलोड करें', lead: 'प्रक्रिया सरल है और किसी भी डिवाइस पर काम करती है:' },
      nav: { tools: 'टूल्स', blog: 'ब्लॉग', about: 'हमारे बारे में', contact: 'संपर्क', faq: 'अक्सर पूछे जाने वाले प्रश्न' },
      relatedPages: 'संबंधित पृष्ठ',
      relatedPagesLead: 'उन पृष्ठ जो एक ही प्रश्न का उत्तर देते हैं',
      alternatives: 'विकल्प',
      download: 'डाउनलोड करें',
      openProfile: 'प्रोफ़ाइल खोलें',
      paste: 'टिकटॉक लिंक पेस्ट करें',
      pasteBtn: 'पेस्ट करें',
      whyWatermark: 'कुछ टिकटॉक वीडियो केवल वॉटरमार्क के साथ ही क्यों डाउनलोड होते हैं?',
      privateVideos: 'क्या यह प्राइवेट वीडियो या अकाउंट के साथ काम करता है?',
      legalDownload: 'क्या टिकटॉक वीडियो डाउनलोड करना कानूनी है?',
      needAccount: 'क्या मुझे अकाउंट बनाने या कुछ इंस्टॉल करने की जरूरत है?',
      storeVideos: 'क्या आप मेरे वीडियो अपने सर्वर पर स्टोर करते हैं?',
      videoQuality: 'वीडियो किस क्वालिटी में डाउनलोड होते हैं?',
      worksUS: 'क्या यह USA और अन्य देशों में काम करता है?',
      downloadFail: 'अगर डाउनलोड शुरू न हो तो क्या करें?',
      useResponsibly: 'जिम्मेदारी से उपयोग करें',
      whySave: 'टिकटॉक वीडियो सेव क्यों करें?',
      downloadNoWatermark: 'बिना वॉटरमार्क डाउनलोड करें',
      worksEverywhere: 'USA, UK और हर जगह काम करता है',
      howItWorks: 'यह पर्दे के पीछे कैसे काम करता है',
      whatQuality: 'वास्तव में आपको कौन सी क्वालिटी मिलती है?',
      whatCannot: 'यह क्या नहीं कर सकता'
    }
  },
  zh: {
    features: [
      { icon: 'video', title: '无水印 — 纯净 MP4', text: '您获得创作者的原始版本 — 与 TikTok App 内播放的相同纯净文件，而非保存按钮生成的带 Logo 的副本。已准备好用于个人存档或重新编辑您自己的内容，无需裁剪或遮盖任何叠加层。即时去除水印。' },
      { icon: 'zap', title: 'HD / 1080p 画质', text: '文件以发布时的状态下载，无重新压缩。如果创作者上传了 1080p，您将获得 1080p；如果是 720p 拍摄，那就是真实上限。您在 App 中看到的就是您保存的内容，没有任何中间步骤来降低画质。' },
      { icon: 'music', title: 'MP3 音频和声音提取', text: '从任何 TikTok 视频中提取音频轨道为高质量 MP3 文件。保存音乐、配音或声音以供离线收听或混音 — 免费，无需登录。' },
      { icon: 'image', title: '支持幻灯片、照片和图集', text: '将 TikTok 幻灯片和图集下载为单独图片 (JPG/PNG)。每张照片均以原始分辨率保存，无水印，可直接用于您的相册或编辑。' },
      { icon: 'user-check', title: '免费，无需注册，无需登录', text: '无账户，无订阅，无下载费用。随时随地保存您的内容，永久免费。我们仅应用轻度的防滥用保护，正常使用感知不到，让工具始终快速且对所有人可用。' },
      { icon: 'globe', title: '随处可用 — 在线工具', text: 'iPhone、Android、Windows、Mac、Linux 和 Chromebook 均可使用。任何现代浏览器都可工作，无需安装应用或扩展。相同界面涵盖所有设备，在线且免费。' },
      { icon: 'shield', title: '隐私优先', text: '我们不存储您的下载内容，不跟踪您的链接，不要求个人数据。视频直接从 TikTok CDN 传送到您的设备。我们的分析是匿名且聚合的，无用户画像。' },
      { icon: 'file-text', title: '视频转文本 — 字幕和 SRT', text: '从任何 TikTok 视频提取字幕、转录或 SRT 字幕。适用于无障碍访问、翻译、研究，或在博客文章和笔记中重复使用口语内容。' }
    ],
    faq: [
      ['下载 TikTok 视频是否合法？', '该工具仅允许下载公开的 TikTok 内容 — 即任何人无需登录即可观看的相同内容。为个人使用保存视频（如离线观看或作为参考）是一种常见做法。可能侵犯版权的是将他人内容当作己有重新发布，或未经许可进行商业利用。建议始终如一：个人使用，分享时注明原作者，商业使用前征得创作者明确许可。'],
      ['我需要创建账户或安装什么吗？', '不需要。一切基于 Web，无需安装。粘贴链接，下载将自动开始 — 无应用，无扩展，无注册。'],
      ['你们会把我的视频存储在服务器上吗？', '不会。我们不保留您下载的任何内容。文件直接从 TikTok CDN 传送到您的设备。关闭标签页后，不会留下任何您搜索过的记录。'],
      ['视频以什么画质下载？', 'TikTok 为该视频提供的最佳画质 — 无重新压缩。如果原始视频是 1080p，您将获得 1080p；如果是 720p，那就是真实限制；没有任何下载器可以凭空创造不存在的分辨率。'],
      ['它在美国和其他国家/地区可用吗？', '可以。它在美国、英国、加拿大、澳大利亚、西班牙、墨西哥、阿根廷、哥伦比亚以及 TikTok 提供内容的所有国家/地区均可用。我们不实施地理封锁或区域限制。'],
      ['如果下载未开始怎么办？', '请确认视频是公开的，且链接指向具体帖子而非个人主页。iPhone 上请使用 Safari，它是 iOS 上处理下载的浏览器。如果点击下载后没有任何反应，您的浏览器可能拦截了它；请查找地址栏旁边的提示并允许。作为最后手段，请从 TikTok 分享按钮重新复制链接并重复该过程。'],
      ['为什么某些 TikTok 视频只能下载带水印的版本？', '当创作者上传视频时，TikTok 可能只为该帖子提供带水印的版本（例如，在某些地区、二重剪辑、拼接或受年龄限制的内容中）。TikNoWatermark.app 会返回 TikTok 为该链接实际提供的最高画质、最干净的文件 — 它无法凭空创造 TikTok 从未提供的无水印副本。如果结果中仍显示水印，那是 TikTok 提供的源文件，而非本工具的限制。有时从 App 中重新复制链接或等待片刻即可解决。在这种情况下，尝试不同的镜像或创作者的原始上传是获得干净版本的唯一方式。'],
      ['它支持私密视频或私密账户吗？', '不支持，这是一个经过深思熟虑的决定，而非我们会修复的技术漏洞。该工具只能访问 TikTok 无需登录即公开提供的内容。如果创作者将账户设为私密，或将视频仅限于好友可见，该隐私设置将被尊重。已删除的视频也是如此：由于我们不保留任何副本，如果内容不再在 TikTok 上，就没有可供下载的内容。']
    ],
    catCopySteps: [
      ['打开 TikTok', '在 App 或 tiktok.com 上找到您想保存的视频、幻灯片、照片图集或故事。'],
      ['复制链接', '点按 分享 → 复制链接。短链接 vm.tiktok.com 和 vt.tiktok.com 也可用。'],
      ['粘贴并下载', '在上方粘贴 URL — 下载将自动开始，然后选择高清 MP4、MP3 音频或图片。']
    ],
    metaDescription: '免费 TikTok 下载器：以高清画质保存无水印视频、照片和内容，支持 MP3。无需注册或安装 App；粘贴链接即可。',
    guide: {
      sections: [
        { h: '为何要保存 TikTok 视频？', p: '最常见的情况是创作者自己。他们希望以原始画质保存自己视频的副本，以便在 Reels 或 Shorts 上重新发布而不带有其他平台的 Logo，或者仅仅作为备份，以防丢失账户访问权限。TikTok 没有提供导出自己内容的便捷方式，下载器填补了这一空白。\n\n也有日常用途。教师保存教材以便在课堂上展示而不依赖 Wi-Fi，人们收集食谱、健身计划或教程，任何人都希望在作者删除前保存参考视频。这就是全部想法：粘贴链接，搜索，下载。' },
        { h: '下载无水印版本', p: '这是几乎没人解释的细节。当您使用 App 内的“保存视频”按钮时，TikTok 会生成一个在图像中烧入 Logo 和 @用户名的副本。但 App 内播放的版本 — 即创作者真正上传的版本 — 不带有那一层。下载器精确定位该原始文件，并按原样交付：无重新编码，无裁剪，无添加。\n\n因此，无水印并不意味着用编辑技巧擦除 Logo — 那总会留下污渍或模糊补丁。意味着您下载的就是 TikTok 服务器上已经存在的干净版本。视频可直接用于编辑、归档或其他任何用途。' },
        { h: '在美国、英国及各地均可用', p: '美国、英国、加拿大、澳大利亚、爱尔兰、新西兰、菲律宾以及 TikTok 提供内容的所有其他国家/地区。它在您的手机（iPhone 或 Android）或电脑（Windows PC、Mac 或 Chromebook）上均可使用。我们不实施地理封锁或区域限制。\n\n唯一例外是创作者将视频限制在特定国家/地区。该限制保持不变，因为它来自 TikTok，而非我们。其余一切均开放，因此您可以随时随地下载。' },
        { h: '它在幕后如何工作', p: '没有秘密。当您粘贴链接时，工具会像您的浏览器一样搜索帖子，并读取 TikTok 为使帖子可播放而公开提供的数据。其中包含原始视频文件的地址 — 与您观看 TikTok 时 App 流式传输的相同文件。\n\n工具会按原样为您提供该文件，无重新压缩或重新编码，因此画质与 App 相同。我们不处理视频；只是为您带来已经公开可用的内容。这也解释了限制：如果 TikTok 不公开提供某内容，我们也无法交付。' },
        { h: '您实际能获得什么画质？', p: '创作者上传的内容，既不多也不少。TikTok 将视频存储为带 H.264 编解码器的 MP4，通常从最新手机发布时为竖屏 1080 x 1920。工具会定位该文件的最佳可用版本，您下载的就是该版本，无任何中间步骤来降低画质。\n\n现在是坦诚的部分。如果创作者以 720p 拍摄，通过第三方应用发布，或 TikTok 对上传进行了重新压缩，那么任何服务器上都不存在 1080p 副本。没有任何下载器可以在原始内容之上提升画质 — 我们只提供原始 MP4/HD 文件，无上采样，上采样只会膨胀文件大小并模糊图像。' },
        { h: '它无法做到什么', p: '私密视频或私密账户：不行，这是经过深思熟虑的决定，而非我们计划修复的技术限制。我们只访问 TikTok 无需登录即公开提供的内容。如果创作者限制了其内容，该决定将被尊重。已删除的内容也是如此：如果视频已不在 TikTok 上，就没有文件可供下载，因为我们不保留任何副本。\n\n我们不绕过视频上的年龄或地区限制，也不凭空创造原始从未拥有过的分辨率。该工具尊重 TikTok 的限制，仅提供 TikTok 公开提供的内容。这些不是可绕过的 bug，而是让工具保持诚实和安全的边界。' },
        { h: '负责任地使用', p: '该工具让从 TikTok 下载公开内容变得轻松。用户有责任遵守版权法和 TikTok 的服务条款。我们建议将下载的内容用于个人用途，向原始创作者致谢，或为商业使用请求许可。我们不鼓励侵犯版权。' }
      ],
      featuresTitle: '为何选择 TikNoWatermark.app？',
      responsible: '该工具让从 TikTok 下载公开内容变得轻松。用户有责任遵守版权法和 TikTok 的服务条款。我们建议将下载的内容用于个人用途，向原始创作者致谢，或为商业使用请求许可。我们不鼓励侵犯版权。'
    },
    howto: {
      stats: [
        { value: '30 秒', label: '平均耗时' },
        { value: '100%', label: '安全且私密' },
        { value: 'HD', label: '最高画质' }
      ],
      sections: [
        { h: '在任何设备上 4 步下载', p: '相同方法适用于 PC、Mac、Android、iPhone 和平板电脑。您只需要一个公开的 TikTok 链接和一个浏览器。', steps: [
          '打开 TikTok，在 App 或 tiktok.com 上找到您想保存的视频、图集或故事。',
          '复制链接：点按 分享 → 复制链接。短链接 vm.tiktok.com 和 vt.tiktok.com 也可用。',
          '在上方字段粘贴 URL 并点按 搜索 读取帖子。',
          '下载：选择高清视频、MP3 或图片。文件将作为 MP4、MP3 或 JPG/PNG 直接传输到您的设备。'
        ]},
        { h: '在电脑上 (Windows、Mac、Linux)', p: '桌面端流程在所有浏览器中均相同，干净文件会直接落入您的编辑器。', steps: [
          '在浏览器 (Chrome、Firefox、Edge 或 Safari) 中打开 tiktok.com 并找到视频。如果您在手机上发现了它，请通过 WhatsApp 或 Telegram 将链接发给自己，并在电脑上打开。',
          '直接从地址栏复制 URL，或使用视频本身的 分享 → 复制链接 按钮。',
          '前往 TikNoWatermark.app，粘贴链接 (Ctrl+V / Mac 上 Cmd+V)，点按 搜索。',
          '选择高清视频或 MP3 音频。文件会以 .mp4 或 .mp3 扩展名落入您的下载文件夹，可直接拖入 CapCut、Premiere 或 DaVinci。',
          '如果视频在新标签页中打开而不是下载，请右键点击图片并选择 将视频另存为 以保存到您喜欢的位置。'
        ], tip: '提示：浏览器的下载面板 (Windows 和 Linux 上 Ctrl+J) 会显示您刚刚保存的文件，并附带文件夹快捷方式，以防找不到它。' },
        { h: '在 Android 上', p: 'Android 通过 Chrome 干净地处理下载，文件会在几秒钟内出现在您的相册中。', steps: [
          '打开 TikTok，找到视频，点按 分享 → 复制链接。',
          '打开 Chrome (或您惯用的浏览器)，前往 TikNoWatermark.app，长按搜索框并选择 粘贴。',
          '点按 搜索 并选择您的格式：高清视频 (MP4) 或 MP3 音频。第一次使用时，浏览器可能会要求下载文件或访问存储的权限：请接受，因为它只会询问一次。',
          '文件将结束于您内部存储的下载文件夹中。MP4 视频会在系统索引后，通常在几秒钟内出现在您的 相册 或 Google Photos 中。',
          '如果在相册中看不到，请打开手机的 文件 应用，前往 下载，并从那里打开。您也可以将其移至 电影 或 DCIM 以保持整洁。'
        ], tip: '提示：连续下载了多个文件，例如图集的照片？在 Chrome 中，点按三个点 → 下载，即可在不离开浏览器的情况下查看它们全部。' },
        { h: '在 iPhone 或 iPad 上', p: '在 iOS 上，Safari 是正确处理下载的浏览器，文件会落入 文件 应用。', steps: [
          '打开 TikTok，找到视频，点按 分享 → 复制链接。',
          '打开 Safari。在 iOS 上，Safari 是处理文件下载的浏览器；其他浏览器可能不提供保存选项。',
          '前往 TikNoWatermark.app，长按搜索框，点按 粘贴，然后点按 搜索。',
          '选择高清视频 (MP4) 或 MP3 音频。文件会保存在 文件 应用的 下载 文件夹中。从那里，您可以共享、移动到 照片，或通过 AirDrop 发送。'
        ], tip: '提示：如果 Safari 询问“允许从此网站下载吗？”，请点按 允许。这只会在第一次出现。' },
        { h: '故障排除', p: '大多数问题都可以通过以下步骤之一解决：', steps: [
          '视频不是公开的，或者链接指向个人主页而非具体帖子。',
          '在 iPhone 上，请使用 Safari — 其他浏览器可能会拦截下载。',
          '链接复制不完整，或来自 bit.ly 之类的缩短服务；请从 TikTok 分享 → 复制链接重新复制。',
          '视频上有 TikTok 施加的年龄或地区限制；我们无法绕过。',
          '尝试清除浏览器缓存，或打开无痕标签页。'
        ]}
      ]
    },
    trust: {
      title: '信任与透明度',
      body: 'TikNoWatermark.app 是一项独立服务，运营于多米尼加共和国圣多明各。它与 TikTok 或字节跳动有限公司无关联、未获其赞助或背书。该服务免费，不要求账户，也不收集超出标准匿名化分析之外的个人数据。如有问题、更正或删除请求，请使用 <a href="/contact">联系页面</a> 或查阅我们的 <a href="/privacy-policy">隐私政策</a> 和 <a href="/terms-of-service">服务条款</a>。方法论和来源详情请见 <a href="/about">关于页面</a>。',
      fineprint: '由 TikNoWatermark.app 编辑团队创建和维护。运营者：独立开发者，多米尼加共和国圣多明各。来源和参考：<a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">TikTok 服务条款</a>，<a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok 面向开发者</a>，<a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — 现代图片格式</a> 和 <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>。\n最后更新：2026 年 12 月 15 日。'
    },
    whyItWorks: {
      title: '它为什么有效',
      items: [
        { icon: 'zap', title: '原始画质', text: '无重新编码 — TikTok 流式传输的文件就是您下载的文件。' },
        { icon: 'shield', title: '安全且私密', text: '无跟踪，无登录，不存储您的下载或链接。' },
        { icon: 'music', title: 'MP3 和图片也支持', text: '提取音频，下载幻灯片图片，获取转录 — 全部免费。' }
      ]
    },
    howItWorks: {
      title: 'TikNoWatermark.app 如何工作',
      lead: 'TikNoWatermark.app 是一个免费的独立 Web 工具，它解析 TikTok 为给定帖子提供的公共媒体 URL，并将其传送到您的浏览器以供下载。它不在自己的服务器上托管、存储或重新编码媒体，仅适用于 TikTok 上已公开可用的内容。来源：TikTok 的公共 Web 端点以及 tiktok.com 使用的标准 HTTP 媒体传送。'
    },
    about: {
      sections: [
        ['使用 & 限制', '该工具每个 IP 地址每分钟限制 200 次请求，以保持服务对所有人都快速且可用。正常个人使用永远不会达到此限制。如果收到限流消息，请等待一分钟后重试。请求正文限制为 200 KB。服务在限流器不可用时安全失败：请求会被拒绝，而不是放行。我们不存储你下载的任何内容 — 文件直接从 TikTok 传输到你的设备，不保留任何下载或搜索历史。'],
        ['API 文档', 'TikNoWatermark.app 在 https://tiktmeta-api.xfrancois786.workers.dev 提供公共 API 端点。除 /api/health（GET）外，全部为 POST。在请求正文中以 JSON 形式发送 TikTok URL：{\"url\": \"https://tiktok.com/@user/video/...\"}。\n\n端点:\n• /api/download-video — 返回无水印的干净 MP4 视频 URL。\n• /api/download-music — 返回从视频中提取的 MP3 音频 URL。\n• /api/download-photo — 返回轮播和照片帖子的 JPG/PNG 图片 URL。\n• /api/post-detail — 返回帖子元数据（作者、标题、统计数据、媒体 URL）。\n• /api/user-info — 返回公开的 TikTok 个人资料信息。\n• /api/transcript — 返回视频的字幕/转录（SRT）。\n• /api/health — 返回服务状态的 GET 端点。\n\n限流：每个 IP 地址每分钟 200 次请求。最大请求正文：200 KB。错误经过清理（不泄露堆栈跟踪或内部详情）。CORS 仅限 TikNoWatermark.app 前端域名。'],
        ['数据来源与可靠性', '所有 TikTok 数据均实时从 TikTok 的公共 Web 端点获取 — 与 TikTok App 和网站提供给任何访问者的数据相同。我们不抓取，不绕过私有账户，不访问非公开内容。如果视频被删除、设为私有或被创作者限制地区，端点将返回错误；我们绝不为不可用内容提供缓存或捏造的数据。响应数据直接来自 TikTok 的 CDN 和公共页面，因此准确性取决于 TikTok 自身的数据可用性。']
      ]
    },
    ui: {
      whyChoose: '为何选择 TikNoWatermark.app？',
      getStarted: '开始使用',
      open: '打开',
      safePrivate: '安全且私密',
      noReg: '无需注册',
      independent: '它是一项独立服务，与 TikTok 或字节跳动有限公司无关联、未获其赞助或关联。',
      rights: '版权所有。',
      freeForever: '快速下载。永久免费。',
      madeWith: '用 制作',
      madeIn: '位于多米尼加共和国',
      terms: '服务条款',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律',
      quickLinks: '快速链接',
      otherToolsLead: '更多满足您需求的工具',
      cta: { title: '准备好下载了吗？', text: '在上方粘贴您的 TikTok 链接，几秒钟内获得文件 — 无水印，无注册，无复杂步骤。' },
      steps: { title: '3 步下载', lead: '流程简单，适用于任何设备：' },
      nav: { tools: '工具', blog: '博客', about: '关于', contact: '联系', faq: '常见问题' },
      relatedPages: '相关页面',
      relatedPagesLead: '回答相同问题的页面',
      alternatives: '替代方案',
      download: '下载',
      openProfile: '打开个人资料',
      paste: '粘贴 TikTok 链接',
      pasteBtn: '粘贴',
      whyWatermark: '为什么某些 TikTok 视频只能下载带水印的版本？',
      privateVideos: '它支持私密视频或私密账户吗？',
      legalDownload: '下载 TikTok 视频是否合法？',
      needAccount: '我需要创建账户或安装什么吗？',
      storeVideos: '你们会把我的视频存储在服务器上吗？',
      videoQuality: '视频以什么画质下载？',
      worksUS: '它在美国和其他国家/地区可用吗？',
      downloadFail: '如果下载未开始怎么办？',
      useResponsibly: '负责任地使用',
      whySave: '为何要保存 TikTok 视频？',
      downloadNoWatermark: '下载无水印版本',
      worksEverywhere: '在美国、英国及各地均可用',
      howItWorks: '它在幕后如何工作',
      whatQuality: '您实际能获得什么画质？',
      whatCannot: '它无法做到什么'
    }
  },
  ja: {
    features: [
      { icon: 'video', title: 'ウォーターマークなし — クリーンなMP4', text: 'クリエイターのオリジナルバージョンを入手できます — TikTokアプリ内で再生される同じクリーンなファイルで、保存ボタンが生成するロゴ入りのコピーではありません。個人アーカイブや自分のコンテンツの再編集にご利用いただけます。トリミングや隠蔽が必要なオーバーレイはありません。ウォーターマークを即時削除します。' },
      { icon: 'zap', title: 'HD / 1080p 画質', text: 'ファイルは公開されたままの状態でダウンロードされ、再圧縮は行われません。クリエイターが1080pでアップロードした場合は1080pを、720pで撮影した場合はそれが実際の上限です。アプリ内で見たものがそのまま保存されます。画質を劣化させる中間ステップはありません。' },
      { icon: 'music', title: 'MP3オーディオとサウンド抽出', text: 'あらゆるTikTok動画からオーディオトラックを高品質のMP3ファイルとして抽出できます。オフライン再生やリミックスのために、音楽、ナレーション、サウンドを保存できます。無料、ログイン不要。' },
      { icon: 'image', title: 'スライドショー、写真、カルーセルに対応', text: 'TikTokのスライドショーやカルーセルを個別の画像（JPG/PNG）としてダウンロードできます。各写真は元の解像度でウォーターマークなしに保存され、ギャラリーや編集の準備が整っています。' },
      { icon: 'user-check', title: '無料、登録不要、ログイン不要', text: 'アカウントなし、サブスクリプションなし、ダウンロード料金なし。必要な時にいつでもコンテンツを保存でき、常に無料です。通常の利用では気づかない軽度の不正使用防止保護を適用しており、ツールは常に高速で誰でも利用可能なままです。' },
      { icon: 'globe', title: 'どこでも動作 — オンラインツール', text: 'iPhone、Android、Windows、Mac、Linux、Chromebookで動作します。あらゆるモダンブラウザで動作し、アプリや拡張機能のインストールは不要です。同じインターフェースがすべてのデバイスをカバーし、オンラインで無料です。' },
      { icon: 'shield', title: 'プライバシー最優先', text: 'ダウンロードは保存せず、リンクを追跡せず、個人情報も要求しません。動画はTikTokのCDNから直接デバイスに送信されます。アナリティクスは匿名かつ集計され、プロファイリングはありません。' },
      { icon: 'file-text', title: '動画をテキストに — 字幕とSRT', text: 'あらゆるTikTok動画から字幕、転写、SRT字幕を抽出できます。アクセシビリティ、翻訳、調査、ブログ記事やノートでの口頭コンテンツの再利用に便利です。' }
    ],
    faq: [
      ['TikTok動画のダウンロードは合法ですか？', 'このツールは公開されているTikTokコンテンツのダウンロードのみを許可します — これはログインなしで誰でも視聴できるものと同じです。個人用として動画を保存すること（オフライン視聴や参考資料としての保管など）は一般的な慣行です。著作権を侵害する可能性があるのは、他者のコンテンツを自分のものとして再公開したり、許可なく商業利用したりすることです。アドバイスは常に同じです：個人利用、共有時は作者にクレジットを与える、商業利用の際はクリエイターから明示的な許可を得る。'],
      ['アカウントを作成したり何かをインストールしたりする必要はありますか？', 'いいえ。すべてウェブベースであり、インストールは不要です。リンクを貼り付けるだけで、ダウンロードは自動的に開始されます — アプリなし、拡張機能なし、登録なし。'],
      ['動画はサーバーに保存されますか？', 'いいえ。ダウンロードしたものは何も保存しません。ファイルはTikTokのCDNから直接デバイスに送信されます。タブを閉じると、何を検索したかの記録は残りません。'],
      ['動画はどの画質でダウンロードされますか？', 'TikTokがその動画に対して提供する最高品質 — 再圧縮なし。オリジナルが1080pなら1080pを、720pならそれが実際の上限です。存在しない解像度をダウンローダーがでっち上げることはできません。'],
      ['アメリカや他の国でも動作しますか？', 'はい。アメリカ、英国、カナダ、オーストラリア、スペイン、メキシコ、アルゼンチン、コロンビア、そしてTikTokがコンテンツを提供するすべての国で動作します。地理的ブロックや地域制限は適用しません。'],
      ['ダウンロードが開始されない場合はどうすればよいですか？', '動画が公開されていること、リンクがプロフィールではなく特定の投稿を指していることを確認してください。iPhoneではSafariを使用してください。SafariはiOSでダウンロードを処理するブラウザです。ダウンロードをタップしても何も起こらない場合、ブラウザがブロックしている可能性があります。アドレスバーの横にある通知を探して許可してください。最後の手段として、TikTokの共有ボタンからリンクを再度コピーし、プロセスを繰り返してください。'],
      ['なぜ一部のTikTok動画はウォーターマーク付きでしかダウンロードできないのですか？', 'クリエイターが動画をアップロードする際、TikTokはその投稿に対してウォーターマーク付きのバージョンのみを公開する場合があります（例：特定の地域、デュエット、ステッチ、年齢制限付きコンテンツなど）。TikNoWatermark.appは、TikTokがそのリンクに対して実際に提供する最高品質で最もクリーンなファイルを返します — TikTokが一度も提供したことのないウォーターマークなしのコピーを作成することはできません。結果にまだウォーターマークが表示される場合、それはTikTokが配信したソースファイルであり、このツールの制限ではありません。アプリからリンクを再度コピーするか、しばらく待つと解決することがあります。この場合、クリーンなバージョンを入手する唯一の方法は、別のミラーを試すかクリエイターのオリジナルアップロードを試すことです。'],
      ['プライベート動画やプライベートアカウントに対応していますか？', 'いいえ。これは意図的な決定であり、修正すべき技術的な欠陥ではありません。ツールはTikTokがログインなしで公開提供するコンテンツにのみアクセスします。クリエイターがアカウントを非公開にしたり、動画を友人のみに制限したりした場合、そのプライバシー設定は尊重されます。削除された動画も同様です — 何もコピーを保存していないため、コンテンツがTikTokになくなればダウンロードできるものは何もありません。']
    ],
    catCopySteps: [
      ['TikTokを開く', 'アプリまたはtiktok.comで保存したい動画、スライドショー、フォトカルーセル、ストーリーを見つけます。'],
      ['リンクをコピー', '共有 → リンクをコピーをタップします。vm.tiktok.comおよびvt.tiktok.comの短縮リンクも動作します。'],
      ['貼り付けてダウンロード', '上のURLを貼り付けます — ダウンロードは自動的に開始され、その後HD MP4、MP3オーディオ、または画像を選択します。']
    ],
    metaDescription: '無料TikTokダウンローダー — 動画、写真、コンテンツをウォーターマークなしでHD画質で保存、MP3も。登録やアプリは不要、リンクを貼り付けるだけ。',
    guide: {
      sections: [
        { h: 'TikTok動画を保存する理由', p: '最も一般的なケースはクリエイター自身です。自分たちの動画をオリジナル品質のコピーとして保存し、別のプラットフォームのロゴが入ったままReelsやShortsに再投稿したい、あるいはアカウントへのアクセスを失った場合のバックアップとして保存したいと考えています。TikTokは自分のコンテンツをクリーンにエクスポートする便利な方法を提供しておらず、ダウンローダーがそのギャップを埋めます。\n\n日常的な用途もあります。教師はWi-Fiに依存せずに授業で教材を再生するために保存し、人々はレシピやワークアウトルーチン、チュートリアルを収集し、誰かが動画を削除する前に参考動画を保存したいと考える人もいます。これこそがすべての考えです — リンクを貼り付け、検索し、ダウンロードする。' },
        { h: 'ウォーターマークなしでダウンロード', p: 'ここがほとんど誰も説明しない詳細です。アプリ内の「動画を保存」ボタンを使用すると、TikTokはロゴとユーザー名が画像に焼き付けられたコピーを生成します。しかし、アプリ内で再生されるバージョン — クリエイターが実際にアップロードしたバージョン — はそのレイヤーを持ちません。ダウンローダーはそのオリジナルファイルを正確に特定し、そのまま提供します — 再エンコードなし、トリミングなし、何も追加されません。\n\nしたがって、ウォーターマークなしとは、編集テクニックでロゴを消すことを意味しません。それはいつも染みやぼやけたパッチを残します。つまり、TikTokのサーバー上にすでに存在していたクリーンなバージョンをダウンロードすることを意味します。動画は編集、アーカイブ、その他必要な用途にそのまま使用できます。' },
        { h: 'アメリカ、英国、そしてどこでも動作', p: 'アメリカ合衆国、英国、カナダ、オーストラリア、アイルランド、ニュージーランド、フィリピン、そしてTikTokがコンテンツを提供するすべての他の国で動作します。携帯電話（iPhoneまたはAndroid）またはコンピュータ（Windows PC、Mac、Chromebook）で動作します。地理的ブロックや地域制限は適用しません。\n\n唯一の例外は、クリエイターが動画を特定の国に制限した場合です。その制限はTikTokから来るものであり、私たちからのものではないため、維持されます。それ以外はすべて開放されており、どこからでもダウンロードできます。' },
        { h: '裏側での仕組み', p: '謎はありません。リンクを貼り付けると、ツールはブラウザと同じように投稿を検索し、TikTokが投稿を再生するために公開提供するデータを読み取ります。そのデータの中には、オリジナル動画ファイルのアドレスが含まれています — あなたがTikTokを視聴する際にアプリがストリーミングするのと同じファイルです。\n\nツールはそのファイルをそのまま提供し、再圧縮も再エンコードも行いません。そのため品質はアプリと同じです。動画は処理しません — 単にすでに公開可能だったものをお届けするだけです。これはまた制限を説明しています — TikTokがコンテンツを公開して提供しない場合、私たちもそれを提供することはできません。' },
        { h: '実際にどのような品質が得られますか？', p: 'クリエイターがアップロードしたもの、それ以上でもそれ以下でもありません。TikTokは動画をH.264コーデックのMP4として保存し、最近のスマートフォンから投稿した場合は通常縦向きの1080 x 1920です。ツールはそのファイルの最良の利用可能バージョンを特定し、それをダウンロードします。画質を劣化させる中間ステップはありません。\n\n正直なところ — クリエイターが720pで撮影した、サードパーティアプリから投稿した、あるいはTikTokがアップロードを再圧縮した場合、どのサーバーにも1080pのコピーは存在しません。どのダウンローダーもオリジナルを超えて動画を向上させることはできません — 単にオリジナルのMP4/HDファイルを提供し、アップスケールは行いません。アップスケールはファイルサイズを膨らませ、画像をぼかすだけです。' },
        { h: 'できないこと', p: 'プライベート動画やプライベートアカウント：いいえ、これは意図的なものであり、修正しようとする技術的な制限ではありません。私たちはTikTokがログインなしで公開提供するコンテンツにのみアクセスします。クリエイターがコンテンツを制限した場合、その決定は尊重されます。削除されたコンテンツも同様です — 動画がTikTokになくなれば、何もコピーを保存していないためダウンロードできるファイルは残っていません。\n\n動画上の年齢や地域制限をバイパスすることも、オリジナルに決して存在しなかった解像度をでっち上げることもありません。ツールはTikTokの制限を尊重し、TikTokが公開提供するもののみを提供します。これらはバイパスすべきバグではなく、ツールを正直かつ安全に保つ境界線です。' },
        { h: '責任を持ってご利用ください', p: 'このツールはTikTokからの公開コンテンツのダウンロードを容易にします。ユーザーは著作権法とTikTokの利用規約を遵守する責任があります。ダウンロードしたコンテンツは個人利用、オリジナルクリエイターへのクレジット表記、または商用利用の許可を求めることを推奨します。著作権侵害を助長することはありません。' }
      ],
      featuresTitle: 'なぜTikNoWatermark.appを選ぶのか？',
      responsible: 'このツールはTikTokからの公開コンテンツのダウンロードを容易にします。ユーザーは著作権法とTikTokの利用規約を遵守する責任があります。ダウンロードしたコンテンツは個人利用、オリジナルクリエイターへのクレジット表記、または商用利用の許可を求めることを推奨します。著作権侵害を助長することはありません。'
    },
    howto: {
      stats: [
        { value: '30秒', label: '平均所要時間' },
        { value: '100%', label: '安全でプライベート' },
        { value: 'HD', label: '最高品質' }
      ],
      sections: [
        { h: 'あらゆるデバイスから4ステップでダウンロード', p: '同じ方法がPC、Mac、Android、iPhone、タブレットで動作します。公開されたTikTokリンクとブラウザだけが必要です。', steps: [
          'TikTokを開き、アプリまたはtiktok.comで保存したい動画、カルーセル、ストーリーを見つけます。',
          'リンクをコピー：共有 → リンクをコピーをタップします。vm.tiktok.comおよびvt.tiktok.comの短縮リンクも動作します。',
          '上のフィールドにURLを貼り付け、投稿を読み込むために検索を押します。',
          'ダウンロード：HD動画、MP3、または画像を選択します。ファイルはMP4、MP3、またはJPG/PNGとして直接デバイスに送信されます。'
        ]},
        { h: 'PC上 (Windows、Mac、Linux)', p: 'デスクトップの流れはすべてのブラウザで同じで、クリーンなファイルは直接エディタにドロップされます。', steps: [
          'ブラウザ（Chrome、Firefox、Edge、Safari）でtiktok.comを開き、動画を見つけます。スマートフォンで見つけた場合は、自分にWhatsAppやTelegramでリンクを送信し、コンピュータで開きます。',
          'アドレスバーからURLを直接コピーするか、動画自体の共有 → リンクをコピーボタンを使用します。',
          'TikNoWatermark.appにアクセスし、リンクを貼り付けて（Ctrl+V / MacはCmd+V）、検索を押します。',
          'HD動画またはMP3オーディオを選択します。ファイルは.mp4または.mp3の拡張子でダウンロードフォルダに保存され、CapCut、Premiere、DaVinciにドラッグする準備が整います。',
          '動画がダウンロードではなく新しいブラウザタブで開かれた場合、画像を右クリックして「動画を名前を付けて保存」を選択し、好きな場所に保存してください。'
        ], tip: 'ヒント：ブラウザのダウンロードパネル（WindowsとLinuxではCtrl+J）は、保存したばかりのファイルとそのフォルダへのショートカットを表示します。見つからない場合に便利です。' },
        { h: 'Android上', p: 'AndroidはChromeを通じてクリーンにダウンロードを処理し、ファイルは数秒以内にギャラリーに表示されます。', steps: [
          'TikTokを開き、動画を見つけて共有 → リンクをコピーをタップします。',
          'Chrome（または通常のブラウザ）を開き、TikNoWatermark.appにアクセスし、検索フィールドを長押しして貼り付けを選択します。',
          '検索をタップし、形式を選択します：HD動画（MP4）またはMP3オーディオ。初めての場合、ブラウザがファイルのダウンロードやストレージへのアクセス権限を求めることがあります。許可してください。一度だけ尋ねられます。',
          'ファイルは内部ストレージのダウンロードフォルダに保存されます。MP4動画は、システムがインデックス化した後、通常数秒以内にギャラリーアプリまたはGoogle Photosに表示されます。',
          'ギャラリーに表示されない場合は、電話のファイルアプリを開き、ダウンロードに移動してそこから開いてください。整理するためにムービーやDCIMに移動することもできます。'
        ], tip: 'ヒント：カルーセルの写真など、複数のファイルを連続でダウンロードしましたか？ Chromeで三点リーダー → ダウンロードをタップすると、ブラウザを離れずにすべて表示できます。' },
        { h: 'iPhoneまたはiPad上', p: 'iOSでは、Safariがダウンロードを適切に処理するブラウザであり、ファイルはファイルアプリに保存されます。', steps: [
          'TikTokを開き、動画を見つけて共有 → リンクをコピーをタップします。',
          'Safariを開きます。iOSでは、Safariがファイルダウンロードを処理するブラウザです。他のブラウザは保存オプションを提供しない場合があります。',
          'TikNoWatermark.appにアクセスし、検索フィールドを長押しし、貼り付けをタップしてから検索をタップします。',
          'HD動画（MP4）またはMP3オーディオを選択します。ファイルはファイルアプリのダウンロードフォルダに保存されます。そこから共有したり、フォトに移動したり、AirDropで送信したりできます。'
        ], tip: 'ヒント：Safariが「このウェブサイトからのダウンロードを許可しますか？」と尋ねた場合、許可をタップしてください。これは初回のみ表示されます。' },
        { h: 'トラブルシューティング', p: 'ほとんどの問題は以下のステップのいずれかで解決します：', steps: [
          '動画が非公開か、リンクが特定の投稿ではなくプロフィールを指しています。',
          'iPhoneではSafariを使用してください — 他のブラウザはダウンロードをブロックする場合があります。',
          'リンクが不完全にコピーされたか、bit.lyのような短縮サービスからのものです。TikTokの共有 → リンクをコピーから再度コピーしてください。',
          '動画にTikTokによる年齢制限や地域制限があります。これは回避できません。',
          'ブラウザのキャッシュをクリアするか、プライベートタブを開いてみてください。'
        ]}
      ]
    },
    trust: {
      title: '信頼と透明性',
      body: 'TikNoWatermark.appはドミニカ共和国サントドミンゴで運営される独立したサービスです。TikTokまたはByteDance Ltd.とは提携、スポンサーシップ、または承認されていません。サービスは無料で、アカウントは不要であり、標準的な匿名化された分析を超えて個人データを収集しません。質問、修正、削除リクエストについては、<a href="/contact">お問い合わせページ</a>をご利用いただくか、<a href="/privacy-policy">プライバシーポリシー</a>と<a href="/terms-of-service">利用規約</a>をご確認ください。方法論と情報源の詳細は<a href="/about">会社概要ページ</a>をご覧ください。',
      fineprint: 'TikNoWatermark.app編集チームにより作成および維持されています。運営者：独立開発者、ドミニカ共和国サントドミンゴ。情報源と参考文献：<a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">TikTok利用規約</a>、<a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok for Developers</a>、<a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — モダンな画像フォーマット</a>および<a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>。\n最終更新：2026年12月15日。'
    },
    whyItWorks: {
      title: 'なぜ機能するか',
      items: [
        { icon: 'zap', title: 'オリジナル品質', text: '再エンコードなし — TikTokがストリーミングするファイルがダウンロードするファイルです。' },
        { icon: 'shield', title: '安全でプライベート', text: 'トラッキングなし、ログインなし、ダウンロードやリンクの保存なし。' },
        { icon: 'music', title: 'MP3と画像も対応', text: 'オーディオを抽出、スライドショー画像をダウンロード、転写を取得 — すべて無料。' }
      ]
    },
    howItWorks: {
      title: 'TikNoWatermark.appの仕組み',
      lead: 'TikNoWatermark.appは、特定の投稿に対してTikTokが提供する公開メディアURLを解決し、それをダウンロードのためにブラウザに引き渡す無料の独立したウェブツールです。自社サーバーでメディアをホスト、保存、再エンコードすることはなく、TikTok上で既に公開可能なコンテンツにのみ対応します。情報源：TikTokのパブリックウェブエンドポイントおよびtiktok.comで使用される標準的なHTTPメディア配信。'
    },
    about: {
      sections: [
        ['使用 & 制限', 'このツールは、サービスをすべてのユーザーにとって高速かつ利用可能に保つため、IPアドレスあたり毎分200リクエストに制限されています。通常の個人利用がこの制限に達することはありません。レート制限メッセージを受信した場合は、1分待ってから再試行してください。リクエストボディは200 KBに制限されています。レート制限装置が利用できない場合、リクエストは制限なく通過するのではなく拒否されます（安全に失敗）。ダウンロードしたものは何も保存されません — ファイルはTikTokから直接デバイスに送信され、ダウンロードや検索の履歴は保存されません。'],
        ['API ドキュメント', 'TikNoWatermark.app は https://tiktmeta-api.xfrancois786.workers.dev に公開 API エンドポイントを提供しています。/api/health（GET）を除き、すべて POST です。TikTok URL をリクエストボディに JSON として送信してください: {\"url\": \"https://tiktok.com/@user/video/...\"}。\n\nエンドポイント:\n• /api/download-video — ウォーターマークなしのクリーンな MP4 動画 URL を返します。\n• /api/download-music — 動画から抽出された MP3 オーディオ URL を返します。\n• /api/download-photo — カルーセルや写真投稿の JPG/PNG 画像 URL を返します。\n• /api/post-detail — 投稿メタデータ（作者、キャプション、統計情報、メディア URL）を返します。\n• /api/user-info — 公開 TikTok プロフィール情報を返します。\n• /api/transcript — 動画の字幕/転写（SRT）を返します。\n• /api/health — サービスの状態を返す GET エンドポイント。\n\nレート制限: IP アドレスあたり毎分 200 リクエスト。最大リクエストボディ: 200 KB。エラーはサニタイズされます（スタックトレースや内部詳細は漏洩しません）。CORS は TikNoWatermark.app のフロントエンドドメインに制限されています。'],
        ['データソースと信頼性', 'すべての TikTok データは、TikTok のパブリック Web エンドポイントからリアルタイムで取得されます — TikTok アプリとウェブサイトがあらゆる訪問者に提供するのと同じデータです。スクレイピングは行わず、プライベートアカウントをバイパスせず、非公開のコンテンツにアクセスしません。動画が削除された、非公開になった、または作成者によって地域制限されている場合、エンドポイントはエラーを返します。利用できないコンテンツに対してキャッシュ済みまたは捏造されたデータは決して提供されません。レスポンスデータは直接 TikTok の CDN とパブリックページから取得されるため、正確性は TikTok 自身のデータの可用性に依存します。']
      ]
    },
    ui: {
      whyChoose: 'なぜTikNoWatermark.appを選ぶのか？',
      getStarted: 'はじめる',
      open: '開く',
      safePrivate: '安全でプライベート',
      noReg: '登録不要',
      independent: 'これは独立したサービスであり、TikTokまたはByteDance Ltd.とは提携、スポンサーシップ、または関連付けられていません。',
      rights: '全著作権所有。',
      freeForever: '高速ダウンロード。永遠に無料。',
      madeWith: '制作',
      madeIn: 'ドミニカ共和国にて',
      terms: '利用規約',
      privacy: 'プライバシーポリシー',
      cookies: 'クッキーポリシー',
      legal: '法務',
      quickLinks: 'クイックリンク',
      otherToolsLead: 'お客様のニーズに応えるその他のツール',
      cta: { title: 'ダウンロードの準備はできていますか？', text: '上にTikTokリンクを貼り付け、数秒でファイルを入手 — ウォーターマークなし、登録なし、複雑さなし。' },
      steps: { title: '3ステップでダウンロード', lead: 'プロセスは簡単で、あらゆるデバイスで動作します：' },
      nav: { tools: 'ツール', blog: 'ブログ', about: '会社概要', contact: 'お問い合わせ', faq: 'よくある質問' },
      relatedPages: '関連ページ',
      relatedPagesLead: '同じ質問に答えるページ',
      alternatives: '代替案',
      download: 'ダウンロード',
      openProfile: 'プロフィールを開く',
      paste: 'TikTokリンクを貼り付ける',
      pasteBtn: '貼り付け',
      whyWatermark: 'なぜ一部のTikTok動画はウォーターマーク付きでしかダウンロードできないのですか？',
      privateVideos: 'プライベート動画やプライベートアカウントに対応していますか？',
      legalDownload: 'TikTok動画のダウンロードは合法ですか？',
      needAccount: 'アカウントを作成したり何かをインストールしたりする必要はありますか？',
      storeVideos: '動画はサーバーに保存されますか？',
      videoQuality: '動画はどの画質でダウンロードされますか？',
      worksUS: 'アメリカや他の国でも動作しますか？',
      downloadFail: 'ダウンロードが開始されない場合はどうすればよいですか？',
      useResponsibly: '責任を持ってご利用ください',
      whySave: 'TikTok動画を保存する理由',
      downloadNoWatermark: 'ウォーターマークなしでダウンロード',
      worksEverywhere: 'アメリカ、英国、そしてどこでも動作',
      howItWorks: '裏側での仕組み',
      whatQuality: '実際にどのような品質が得られますか？',
      whatCannot: 'できないこと'
    }
  },
  ru: {
    features: [
      { icon: 'video', title: 'Без водяного знака — чистое MP4', text: 'Вы получаете оригинальную версию создателя — тот же чистый файл, который воспроизводится в приложении TikTok, а не копия с логотипом, которую генерирует кнопка Сохранить. Готово к личному архиву или пересмотру вашего собственного контента, без наложения, которое нужно обрезать или скрывать. Удаляет водяной знак мгновенно.' },
      { icon: 'zap', title: 'HD / 1080p качество', text: 'Файл скачивается именно так, как был опубликован, без рекомпрессии. Если создатель загрузил в 1080p, вы получаете 1080p; если снимали в 720p, то это реальный потолок. То, что вы видите в приложении, то и сохраняете, без промежуточного шага, который ухудшает изображение.' },
      { icon: 'music', title: 'Извлечение аудио MP3 и звуков', text: 'Извлеките звуковую дорожку любого видео TikTok в виде высококачественного MP3 файла. Сохраняйте музыку, озвучку или звуки для прослушивания офлайн или ремиксов — бесплатно, без входа в систему.' },
      { icon: 'image', title: 'Поддержка слайд-шоу, фотографий и каруселей', text: 'Скачивайте слайд-шоу и карусели TikTok как отдельные изображения (JPG/PNG). Каждая фотография сохраняется в исходном разрешении без водяного знака, готовая для вашей галереи или редактирования.' },
      { icon: 'user-check', title: 'Бесплатно, без регистрации, без входа', text: 'Нет учетных записей, нет подписок, нет оплаты за скачивание. Сохраняйте свой контент сколько угодно раз, всегда бесплатно. Мы применяем лишь легкую защиту от злоупотреблений, которую обычная работа не замечает, чтобы инструмент оставался быстрым и доступным для всех.' },
      { icon: 'globe', title: 'Работает везде — онлайн-инструмент', text: 'iPhone, Android, Windows, Mac, Linux и Chromebook. Любой современный браузер работает, без приложений или расширений для установки. Тот же интерфейс охватывает все устройства, онлайн и бесплатно.' },
      { icon: 'shield', title: 'Конфиденциальность на первом месте', text: 'Мы не храним ваши загрузки, не отслеживаем ваши ссылки, не требуем личных данных. Видео идет напрямую от CDN TikTok на ваше устройство. Наша аналитика анонимна и агрегирована, без профилирования.' },
      { icon: 'file-text', title: 'Видео в текст — субтитры и SRT', text: 'Извлекайте субтитры, транскрипции или субтитры SRT из любого видео TikTok. Полезно для доступности, перевода, исследований или повторного использования речевого контента в блогах и заметках.' }
    ],
    faq: [
      ['Законно ли скачивать видео TikTok?', 'Инструмент позволяет скачивать только публичный контент TikTok — тот же контент, который может видеть любой без входа в систему. Сохранение видео для личного использования, например для просмотра офлайн или в качестве ссылки, является распространенной практикой. То, что может нарушить авторские права, — это republication чужого контента как своего или его коммерческое использование без разрешения. Совет всегда один и тот же: личное использование, credits создателю, если делитесь, и явное разрешение создателя для коммерческого использования.'],
      ['Нужно ли создавать учетную запись или что-то устанавливать?', 'Нет. Все веб-базировано и не требует установки. Вставьте ссылку, и загрузка начнется автоматически — без приложений, без расширений, без регистрации.'],
      ['Храните ли вы мои видео на своих серверах?', 'Нет. Мы не храним ничего из того, что вы скачиваете. Файл идет напрямую от CDN TikTok на ваше устройство. Когда вы закрываете вкладку, не остается никакой записи о том, что вы искали.'],
      ['В каком качестве скачиваются видео?', 'Лучшее качество, которое предоставляет TikTok для этого видео — без рекомпрессии. Если оригинал 1080p, вы получаете 1080p. Если 720p, это реальный предел; никакой скачиватель не может выдумать разрешение, которого не существует.'],
      ['Работает ли это в США и других странах?', 'Да. Работает в США, Великобритании, Канаде, Австралии, Испании, Мексике, Аргентине, Колумбии и всех странах, где TikTok предоставляет контент. Мы не применяем геоблоки или региональные ограничения.'],
      ['Что делать, если загрузка не начинается?', 'Проверьте, что видео публично и ссылка указывает на конкретный пост, а не на профиль. На iPhone используйте Safari — браузер, который обрабатывает загрузки в iOS. Если ничего не происходит при нажатии на Скачать, ваш браузер, вероятно, заблокировал это; найдите уведомление рядом со строкой адреса и разрешите его. Как крайняя мера, скопируйте ссылку снова из кнопки Поделиться в TikTok и повторите процесс.'],
      ['Почему некоторые видео TikTok скачиваются только с водяным знаком?', 'Когда создатель загружает видео, TikTok может предоставлять только версию с водяным знаком для этого поста (например, для определенных регионов, дуэтов, сшитых видео или контента с возрастным ограничением). TikNoWatermark.app возвращает файл наивысшего качества и самых чистый, который TikTok действительно предоставляет для этой ссылки — он не может создать версию без водяного знака, которую TikTok никогда не предоставлял. Если результат по-прежнему показывает водяной знак, это исходный файл, который доставил TikTok, а не ограничение этого инструмента. Иногда копирование ссылки снова из приложения или ожидание немного помогает. Попробовать другое зеркало или исходную загрузку создателя — единственный способ получить чистую версию в этом случае.'],
      ['Работает ли это с приватными видео или приватными аккаунтами?', 'Нет, и это осознанное решение, а не техническая лазейка, которую мы собираемся исправить. Инструмент обращается только к тому контенту, который TikTok предоставляет публично без входа в систему. Если создатель сделал свой аккаунт приватным или ограничил видео только друзьями, этот параметр конфиденциальности уважается. То же самое с удаленными видео: так как мы не храним копий ничего, если контента больше нет на TikTok, то скачивать нечего.']
    ],
    catCopySteps: [
      ['Открыть TikTok', 'Найдите видео, слайд-шоу, карусель фотографий или историю, которую хотите сохранить, в приложении или на tiktok.com.'],
      ['Скопировать ссылку', 'Нажмите Поделиться → Скопировать ссылку. Короткие ссылки vm.tiktok.com и vt.tiktok.com также работают.'],
      ['Вставить и скачать', 'Вставьте URL выше — загрузка начнется автоматически, затем выберите HD MP4, аудио MP3 или изображения.']
    ],
    metaDescription: 'Бесплатный загрузчик TikTok: видео, фото без водяного знака в HD, плюс MP3. Без регистрации; вставьте ссылку.',
    guide: {
      sections: [
        { h: 'Почему сохранять видео TikTok?', p: 'Самый частый случай — сами создатели. Они хотят копию своих видео в исходном качестве, чтобы репостить в Reels или Shorts без логотипа другой платформы, просто напечатанного сверху, или просто иметь бэкап на случай, если потеряют доступ к своему аккаунту. TikTok не предлагает удобного способа экспортировать свой собственный контент чисто, и загрузчик заполняет этот пробел.\n\nЕсть также повседневное использование. Учителя сохраняют материал для показа в классе без зависимости от Wi-Fi, люди собирают рецепты, тренировочные программы или обучающие видео, и любой, кто хочет сохранить реферальное видео, прежде чем его автор удалит его. Вот и вся идея: вставьте ссылку, найдите, скачайте.' },
        { h: 'Скачивание без водяного знака', p: 'Вот деталь, которую почти никто не объясняет. Когда вы используете кнопку Сохранить видео внутри приложения, TikTok создает копию с логотипом и @username, впечатанными в изображение. Но версия, которая воспроизводится внутри приложения — та, которую создатель на самом деле загрузил — не несет этого слоя. Загрузчик точно находит этот исходный файл и доставляет его как есть: без рекодирования, без обрезки, ничего добавлено.\n\nПоэтому без водяного знака не означает удаление логотипа с помощью трюков редактирования, которые всегда оставляют пятна или размытые заплаты. Это означает, что вы скачиваете чистую версию, которая уже существовала на серверах TikTok. Видео выходит готовым к редактированию, архивации или чему бы вы ни benötiling.' },
        { h: 'Работает в США, Великобритании и повсюду', p: 'США, Великобритания, Канада, Австралия, Ирландия, Новая Зеландия, Филиппины и все остальные страны, где TikTok предоставляет контент. Работает на вашем телефоне (iPhone или Android) или компьютере (ПК Windows, Mac или Chromebook). Мы не применяем геоблоки или региональные ограничения.\n\nЕдинственное исключение — создатель, который ограничил свое видео определенными странами. Это ограничение остается в силе, потому что оно приходит от TikTok, а не от нас. Все остальное открыто, так что вы можете скачивать отовсюду.' },
        { h: 'Как это работает под капотом', p: 'Никакой тайны. Когда вы вставляете ссылку, инструмент ищет пост так же, как ваш браузер, и читает данные, которые TikTok предоставляет публично, чтобы пост можно было воспроизвести. Среди этих данных — адрес исходного видеофайла — тот же, который транслирует приложение, когда вы смотрите TikTok.\n\nИнструмент предоставляет вам этот файл как есть, без рекомпрессии или рекодирования, поэтому качество идентично приложению. Мы не обрабатываем видео; мы просто доставляем вам то, что уже было общедоступным. Это также объясняет ограничения: если TikTok не предоставляет контент открыто, мы тоже не можем его доставить.' },
        { h: 'Какое качество вы действительно получаете?', p: 'То, что загрузил создатель, ни больше ни меньше. TikTok хранит видео как MP4 с кодеком H.264, обычно вертикально 1080 x 1920 при загрузке с недавнего телефона. Инструмент находит наилучшую доступную версию этого файла, и именно её вы скачиваете, без промежуточных шагов, которые ухудшают изображение.\n\nТеперь честная часть. Если создатель снимал в 720p, загружал из стороннего приложения, или TikTok рекомпрессировал загрузку, то копии 1080p нет ни на каком сервере. Никакой загрузчик не может улучшить видео сверх его оригинала — мы просто доставляем исходный файл MP4/HD без апскейлинга, который только раздувает размер файла и размывает изображение.' },
        { h: 'Что он не может сделать', p: 'Приватные видео или приватные аккаунты: нет, и это осознанно, а не техническое ограничение, которое мы планируем исправить. Мы обращаемся только к тому, что TikTok предоставляет публично без входа. Если создатель ограничивает свой контент, это решение уважается. Удаленный контент то же самое: если видео больше нет на TikTok, не осталось файла для скачивания, потому что мы не храним копий ничего.\n\nМы также не обходим ограничения по возрасту или региону, наложенные на видео, и не выдумываем разрешение, которого у оригинала никогда не было. Инструмент уважает ограничения TikTok и доставляет только то, что TikTok предоставляет публично. Это не баги для обхода — это границы, которые делают инструмент честным и безопасным.' },
        { h: 'Используйте ответственно', p: 'Инструмент облегчает скачивание публичного контента из TikTok. Пользователи несут ответственность за соблюдение законов об авторском праве и условий обслуживания TikTok. Мы рекомендуем использовать скачанный контент для личного использования, отдавать должное оригинальному создателю или запрашивать разрешение на коммерческое использование. Мы не поощряем нарушение авторских прав.' }
      ],
      featuresTitle: 'Почему стоит выбрать TikNoWatermark.app?',
      responsible: 'Инструмент облегчает скачивание публичного контента из TikTok. Пользователи несут ответственность за соблюдение законов об авторском праве и условий обслуживания TikTok. Мы рекомендуем использовать скачанный контент для личного использования, отдавать должное оригинальному создателю или запрашивать разрешение на коммерческое использование. Мы не поощряем нарушение авторских прав.'
    },
    howto: {
      stats: [
        { value: '30 сек', label: 'Среднее время' },
        { value: '100%', label: 'Безопасно и приватно' },
        { value: 'HD', label: 'Максимальное качество' }
      ],
      sections: [
        { h: 'Скачивание за 4 шага с любого устройства', p: 'Тот же метод работает на ПК, Mac, Android, iPhone и планшетах. Вам нужна только публичная ссылка TikTok и браузер.', steps: [
          'Откройте TikTok и найдите видео, карусель или историю, которую хотите сохранить, в приложении или на tiktok.com.',
          'Скопируйте ссылку: нажмите Поделиться → Скопировать ссылку. Короткие ссылки vm.tiktok.com и vt.tiktok.com также работают.',
          'Вставьте URL в поле выше и нажмите Поиск, чтобы прочитать пост.',
          'Скачайте: выберите Видео HD, MP3 или изображения. Файл идет напрямую на ваше устройство как MP4, MP3 или JPG/PNG.'
        ]},
        { h: 'На ПК (Windows, Mac, Linux)', p: 'Рабочий процесс на рабочем столе одинаков во всех браузерах, и чистый файл попадает прямо в ваш редактор.', steps: [
          'Откройте tiktok.com в вашем браузере (Chrome, Firefox, Edge или Safari) и найдите видео. Если вы увидели его на телефоне, отправьте себе ссылку через WhatsApp или Telegram и откройте на компьютере.',
          'Скопируйте URL прямо из адресной строки или используйте кнопку Поделиться → Скопировать ссылку самого видео.',
          'Перейдите на TikNoWatermark.app, вставьте ссылку с помощью Ctrl+V (Cmd+V на Mac) и нажмите Поиск.',
          'Выберите Видео HD или Аудио MP3. Файл попадает в папку Загрузки с расширением .mp4 или .mp3, готовый к перетаскиванию в CapCut, Premiere или DaVinci.',
          'Если видео открывается в новой вкладке вместо скачивания, щелкните правой кнопкой мыши на изображении и выберите Сохранить видео как, чтобы сохранить его где угодно.'
        ], tip: 'Совет: панель загрузок браузера (Ctrl+J на Windows и Linux) показывает файл, который вы только что сохранили, с ярлыком к его папке, если вы не можете его найти.' },
        { h: 'На Android', p: 'Android чисто управляет загрузками через Chrome, и файл появляется в вашей галерее в течение секунд.', steps: [
          'Откройте TikTok, найдите видео и нажмите Поделиться → Скопировать ссылку.',
          'Откройте Chrome (или ваш обычный браузер), перейдите на TikNoWatermark.app и зажмите поле поиска, чтобы выбрать Вставить.',
          'Нажмите Поиск и выберите формат: Видео HD (MP4) или Аудио MP3. В первый раз браузер может запросить разрешение на скачивание файлов или доступ к хранилищу: примите, так как он спрашивает только один раз.',
          'Файл попадает в папку Загрузки вашего внутреннего накопителя. Видео MP4 появляются в вашем приложении Галерея или Google Photos, как только система проиндексирует их, обычно в течение секунд.',
          'Если вы не видите его в галерее, откройте приложение Файлы на вашем телефоне, перейдите в Загрузки и откройте его оттуда. Вы также можете переместить его в Фильмы или DCIM для большего порядка.'
        ], tip: 'Совет: скачали несколько файлов подряд, например фотографии карусели? В Chrome нажмите три точки → Загрузки, чтобы увидеть их все, не выходя из браузера.' },
        { h: 'На iPhone или iPad', p: 'На iOS Safari — это браузер, который правильно обрабатывает загрузки, и файл попадает в приложение Файлы.', steps: [
          'Откройте TikTok, найдите видео и нажмите Поделиться → Скопировать ссылку.',
          'Откройте Safari. На iOS Safari — это браузер, который обрабатывает загрузку файлов; другие браузеры могут не предлагать опцию сохранения.',
          'Перейдите на TikNoWatermark.app, зажмите поле поиска, нажмите Вставить, а затем Поиск.',
          'Выберите Видео HD (MP4) или Аудио MP3. Файл сохраняется в приложение Файлы, в папку Загрузки. Оттуда вы можете поделиться им, переместить в Фото или отправить через AirDrop.'
        ], tip: 'Совет: если Safari спрашивает «Разрешить загрузки с этого веб-сайта?», нажмите Разрешить. Он появляется только в первый раз.' },
        { h: 'Устранение неполадок', p: 'Большинство проблем решается одним из этих шагов:', steps: [
          'Видео не является публичным или ссылка указывает на профиль, а не на конкретный пост.',
          'На iPhone используйте Safari — другие браузеры могут блокировать загрузку.',
          'Ссылка была скопирована неполно или приходит от сокращателя типа bit.ly; скопируйте снова из Поделиться → Скопировать ссылку в TikTok.',
          'Видео имеет ограничение по возрасту или региону, наложенное TikTok; мы не можем его обойти.',
          'Попробуйте очистить кэш браузера или открыть вкладку инкогнито.'
        ]}
      ]
    },
    trust: {
      title: 'Доверие и прозрачность',
      body: 'TikNoWatermark.app — независимый сервис, работающий из Санто-Доминго, Доминиканской Республики. Он не affiliated, не спонсируется и не поддерживается TikTok или ByteDance Ltd. Сервис бесплатный, не требует учетной записи и не собирает личных данных, кроме стандартной анонимизированной аналитики. Для вопросов, исправлений или запросов на удаление используйте <a href="/contact">страницу контактов</a> или ознакомьтесь с нашей <a href="/privacy-policy">политикой конфиденциальности</a> и <a href="/terms-of-service">условиями обслуживания</a>. Подробности методологии и источников на <a href="/about">странице о нас</a>.',
      fineprint: 'Создано и поддерживается редакционной командой TikNoWatermark.app. Оператор: независимый разработчик, Санто-Доминго, Доминиканская Республика. Источники и ссылки: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">Условия обслуживания TikTok</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok для разработчиков</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — современные форматы изображений</a> и <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.\nПоследнее обновление: 15 декабря 2026 года.'
    },
    whyItWorks: {
      title: 'Почему это работает',
      items: [
        { icon: 'zap', title: 'Оригинальное качество', text: 'Без рекодирования — файл, который транслирует TikTok, это файл, который вы скачиваете.' },
        { icon: 'shield', title: 'Безопасно и приватно', text: 'Нет отслеживания, нет входа, нет хранения ваших загрузок или ссылок.' },
        { icon: 'music', title: 'MP3 и изображения также', text: 'Извлекайте аудио, скачивайте фотографии слайд-шоу, получайте транскрипции — все бесплатно.' }
      ]
    },
    howItWorks: {
      title: 'Как работает TikNoWatermark.app',
      lead: 'TikNoWatermark.app — это бесплатный独立ный веб-инструмент, который разрешает публичные медиа-URL, которые TikTok предоставляет для данного поста, и передает их вашему браузеру для скачивания. Он не хостит, не хранит и не рекодирует медиа на своих собственных серверах, и работает только с контентом, который уже общедоступен на TikTok. Источник: публичные веб-эндпоинты TikTok и стандартная HTTP-доставка медиа, используемая tiktok.com.'
    },
    about: {
      sections: [
        ['Использование & лимиты', 'Инструмент ограничен 200 запросами в минуту на один IP-адрес, чтобы сервис оставался быстрым и доступным для всех. Обычное личное использование никогда не достигает этого лимита. Если вы получаете сообщение о лимите скорости, подождите минуту и попробуйте снова. Тела запросов ограничены 200 КБ. Сервис безопасно завершается с ошибкой: если лимитер скорости недоступен, запросы отклоняются, а не пропускаются без контроля. Мы не храним ничего из того, что вы скачиваете — файлы идут напрямую от TikTok на ваше устройство, и история загрузок или поиска не сохраняется.'],
        ['Документация API', 'TikNoWatermark.app предоставляет публичные API-эндпоинты по адресу https://tiktmeta-api.xfrancois786.workers.dev. Все это POST, за исключением /api/health (GET). Отправляйте URL TikTok в теле запроса в формате JSON: {\"url\": \"https://tiktok.com/@user/video/...\"}.\n\nЭндпоинты:\n• /api/download-video — возвращает чистый URL видео MP4 без водяного знака.\n• /api/download-music — возвращает URL аудио MP3, извлеченного из видео.\n• /api/download-photo — возвращает URL изображений JPG/PNG из каруселей и фото-постов.\n• /api/post-detail — возвращает метаданные поста (автор, подпись, статистика, URL медиа).\n• /api/user-info — возвращает публичную информацию профиля TikTok.\n• /api/transcript — возвращает субтитры/расшифровку (SRT) для видео.\n• /api/health — GET-эндпоинт, возвращающий состояние сервиса.\n\nЛимит скорости: 200 запросов/минуту на один IP. Максимальный размер тела запроса: 200 КБ. Ошибки санитизируются (стек-трейс или внутренние детали не утекают). CORS ограничен доменом фронтенда TikNoWatermark.app.'],
        ['Источники данных и надежность', 'Все данные TikTok получаются в реальном времени из публичных веб-эндпоинтов TikTok — таких же данных, которые приложение и веб-сайт TikTok предоставляют любому посетителю. Мы не делаем скрапинг, не обходим приватные аккаунты и не получаем доступ к непубличному контенту. Если видео удалено, сделано приватным или ограничено по региону создателем, эндпоинт возвращает ошибку; мы никогда не предоставляем кэшированные или выдуманные данные для недоступного контента. Данные ответа поступают напрямую из CDN и публичных страниц TikTok, поэтому точность зависит от доступности данных самого TikTok.']
      ]
    },
    ui: {
      whyChoose: 'Почему стоит выбрать TikNoWatermark.app?',
      getStarted: 'Начать',
      open: 'Открыть',
      safePrivate: 'Безопасно и приватно',
      noReg: 'Регистрация не требуется',
      independent: 'это независимый сервис, не affiliated, не спонсируемый и не связанный с TikTok или ByteDance Ltd.',
      rights: 'Все права защищены.',
      freeForever: 'Быстрое скачивание. Бесплатно навсегда.',
      madeWith: 'Сделано с',
      madeIn: 'в Доминиканской Республике',
      terms: 'Условия обслуживания',
      privacy: 'Политика конфиденциальности',
      cookies: 'Политика cookie',
      legal: 'Юридически',
      quickLinks: 'Быстрые ссылки',
      otherToolsLead: 'Другие инструменты для ваших нужд',
      cta: { title: 'Готовы к скачиванию?', text: 'Вставьте свою ссылку TikTok выше и получите файл за несколько секунд — без водяного знака, без регистрации, без сложностей.' },
      steps: { title: 'Скачивание за 3 шага', lead: 'Процесс прост и работает на любом устройстве:' },
      nav: { tools: 'Инструменты', blog: 'Блог', about: 'О нас', contact: 'Контакты', faq: 'Часто задаваемые вопросы' },
      relatedPages: 'Связанные страницы',
      relatedPagesLead: 'Страницы, отвечающие на тот же вопрос',
      alternatives: 'Альтернативы',
      download: 'Скачать',
      openProfile: 'Открыть профиль',
      paste: 'Вставить ссылку TikTok',
      pasteBtn: 'Вставить',
      whyWatermark: 'Почему некоторые видео TikTok скачиваются только с водяным знаком?',
      privateVideos: 'Работает ли это с приватными видео или приватными аккаунтами?',
      legalDownload: 'Законно ли скачивать видео TikTok?',
      needAccount: 'Нужно ли создавать учетную запись или что-то устанавливать?',
      storeVideos: 'Храните ли вы мои видео на своих серверах?',
      videoQuality: 'В каком качестве скачиваются видео?',
      worksUS: 'Работает ли это в США и других странах?',
      downloadFail: 'Что делать, если загрузка не начинается?',
      useResponsibly: 'Используйте ответственно',
      whySave: 'Почему сохранять видео TikTok?',
      downloadNoWatermark: 'Скачивание без водяного знака',
      worksEverywhere: 'Работает в США, Великобритании и повсюду',
      howItWorks: 'Как это работает под капотом',
      whatQuality: 'Какое качество вы действительно получаете?',
      whatCannot: 'Что он не может сделать'
    }
  }
};

for (const loc of LOCALES) {
  const t = TRANSLATIONS[loc];
  if (!t) { console.log(loc, 'MISSING TRANSLATIONS'); continue; }
  const p = `content/${loc}.json`;
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  
  // Update features
  d.home.features = t.features;
  // Update FAQ
  d.home.faq.items = t.faq;
  // Update catCopy
  d.catCopy.video.steps = t.catCopySteps;
  // Update metaDescription
  d.ui.metaDescription = t.metaDescription;
  // Update guide
  d.home.guide.sections = t.guide.sections;
  d.home.guide.featuresTitle = t.guide.featuresTitle;
  d.home.guide.responsible = t.guide.responsible;
  // Update pageBody howto
  d.pageBody.howto.stats = t.howto.stats;
  d.pageBody.howto.sections = t.howto.sections;
  // Update pageBody about (usage & limits)
  d.pageBody.about.sections = t.about.sections;
  // Update trust block (used in templates)
  d.home.trust = t.trust;
  d.home.howItWorks = t.howItWorks;
  d.home.whyItWorks = t.whyItWorks;
  // Update UI strings
  Object.assign(d.ui, t.ui);
  
  fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n');
  console.log(loc, 'updated');
}
console.log('All locales updated!');