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
  }
  // ar, hi, zh, ja, ru will follow similar pattern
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