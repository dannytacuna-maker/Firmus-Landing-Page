export type Locale = "es" | "en";

export type Dictionary = {
  nav: {
    about: string;
    hotels: string;
    corridor: string;
    services: string;
    contact: string;
    talk: string;
    aria: string;
    openMenu: string;
    closeMenu: string;
  };
  nosotros: {
    eyebrow: string;
    title: string;
    support: string;
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
    commitmentLabel: string;
    commitments: string[];
    teamEyebrow: string;
    teamTitle: string;
    teamSupport: string;
    back: string;
    cta: string;
    members: {
      name: string;
      role: string;
      email: string;
      bio: string[];
      quote?: string;
    }[];
  };
  hero: {
    imageAlt: string;
    logoAlt: string;
    title: string;
    support: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    support: string;
    dragHint: string;
    visitSite: string;
    showMore: string;
    showLess: string;
    hotels: {
      name: string;
      place: string;
      blurb: string;
      images: string[];
      logo: string;
      url: string;
    }[];
  };
  corridor: {
    eyebrow: string;
    title: string;
    body: string;
    diagramLabel: string;
    diagramAria: string;
    mapLabel: string;
    mapAria: string;
    yourHotel: string;
    footnote: string;
    markets: string[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    support: string;
    pillars: { title: string; body: string }[];
  };
  authority: {
    eyebrow: string;
    title: string;
    body: string;
    leadership: string;
    teamCta: string;
    proofs: { label: string; value: string; detail: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    support: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    submit: string;
    sent: string;
    mailSubject: string;
    mailName: string;
    mailEmail: string;
    mailPhone: string;
    whatsapp: string;
    whatsappLabel: string;
    instagram: string;
    instagramLabel: string;
    facebook: string;
    facebookLabel: string;
    youtube: string;
    youtubeLabel: string;
  };
  footer: {
    line: string;
    tagline: string;
    contactLabel: string;
    directLabel: string;
  };
  lang: { es: string; en: string; switchTo: string };
};

const hotelMedia = {
  lagarta: {
    images: [
      "/brand/galleries/lagarta/01.jpg",
      "/brand/galleries/lagarta/02.jpg",
      "/brand/galleries/lagarta/03.jpg",
      "/brand/galleries/lagarta/04.jpg",
      "/brand/galleries/lagarta/05.jpg",
    ],
    logo: "/brand/hotels/lagarta.png",
    url: "https://www.lagartalodge.com/",
  },
  arenal: {
    images: [
      "/brand/galleries/arenal/01.jpg",
      "/brand/galleries/arenal/02.jpg",
      "/brand/galleries/arenal/03.jpg",
      "/brand/galleries/arenal/04.jpg",
      "/brand/galleries/arenal/05.jpg",
    ],
    logo: "/brand/hotels/arenal.png",
    url: "https://arenalmanoa.com/",
  },
  parador: {
    images: [
      "/brand/galleries/parador/01.jpg",
      "/brand/galleries/parador/02.jpg",
      "/brand/galleries/parador/03.jpg",
      "/brand/galleries/parador/04.jpg",
      "/brand/galleries/parador/05.jpg",
    ],
    logo: "/brand/hotels/parador.png",
    url: "https://www.hotelparador.com/",
  },
  chachagua: {
    images: [
      "/brand/galleries/chachagua/01.jpg",
      "/brand/galleries/chachagua/02.jpg",
      "/brand/galleries/chachagua/03.jpg",
      "/brand/galleries/chachagua/04.jpg",
      "/brand/galleries/chachagua/05.jpg",
    ],
    logo: "/brand/hotels/chachagua.png",
    url: "https://chachaguarainforesthotel.com/",
  },
  maquenque: {
    images: [
      "/brand/galleries/maquenque/01.jpg",
      "/brand/galleries/maquenque/02.jpg",
      "/brand/galleries/maquenque/03.jpg",
      "/brand/galleries/maquenque/04.jpg",
      "/brand/galleries/maquenque/05.jpg",
    ],
    logo: "/brand/hotels/maquenque.png",
    url: "https://maquenquelodge.com/",
  },
  canoa: {
    images: [
      "/brand/galleries/canoa/01.jpg",
      "/brand/galleries/canoa/02.jpg",
      "/brand/galleries/canoa/03.jpg",
      "/brand/galleries/canoa/04.jpg",
      "/brand/galleries/canoa/05.jpg",
    ],
    logo: "/brand/hotels/canoa.png",
    url: "https://canoa-aventura.com/",
  },
  cativo: {
    images: [
      "/brand/galleries/cativo/01.jpg",
      "/brand/galleries/cativo/02.jpg",
      "/brand/galleries/cativo/03.jpg",
      "/brand/galleries/cativo/04.jpg",
      "/brand/galleries/cativo/05.jpg",
    ],
    logo: "/brand/hotels/cativo.svg",
    url: "https://www.playacativo.com/",
  },
};

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    nav: {
      about: "Nosotros",
      hotels: "Hoteles",
      corridor: "Servicio",
      services: "Servicios",
      contact: "Contacto",
      talk: "Contacto",
      aria: "Principal",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    nosotros: {
      eyebrow: "Nosotros",
      title: "Conozca a Firmus Costa Rica",
      support:
        "Firmus Costa Rica es una empresa fiable dirigida a apoyar hoteles que quieren incrementar sus ingresos. Casi tres décadas en turismo, trato humano y personalizado, y la confianza construida con compradores internacionales son la fortaleza del equipo.",
      missionLabel: "Misión",
      mission:
        "Proveer un servicio personalizado de consultoría y representación para potenciar compañías en el área de turismo, desarrollando estrategias a la medida que promuevan sus productos a nivel local e internacional.",
      visionLabel: "Visión",
      vision:
        "Ser la mejor compañía de consultoría en mercadeo, posicionamiento de servicios y comunicación para las distintas áreas turísticas de la región.",
      commitmentLabel: "Nuestro compromiso",
      commitments: [
        "Contacto humano",
        "Confidencialidad",
        "Planes a la medida de sus necesidades",
        "Profesionalismo",
        "Propuestas de mejora tangibles que agreguen valor a su producto",
        "Ejecución y seguimiento",
      ],
      teamEyebrow: "Equipo",
      teamTitle: "Allan Ortega y Jackie Aguilar",
      teamSupport:
        "El portafolio humano detrás de Firmus: experiencia hotelera, mercadeo internacional y acompañamiento cercano a cada propiedad.",
      back: "Volver al inicio",
      cta: "Hablar con el equipo",
      members: [
        {
          name: "Allan Ortega",
          role: "Director",
          email: "allan.ortega@firmuscr.com",
          bio: [
            "Cerca de 30 años en el sector turístico y más de 21 en hotelería. La hotelería es una pasión que inició en 1997, con la apertura del Hotel Occidental La Condesa y la promoción de propiedades en Costa Rica, Estados Unidos, Canadá, España, Inglaterra y Alemania.",
            "Sus 15 años en Hotel Parador (Manuel Antonio) le dieron una trayectoria internacional en ferias como Fitur (Madrid), World Travel Market (Londres), Top Resa (Francia) e ITB (Berlín), además de presentaciones a agencias en América y Europa.",
            "Su enfoque está orientado al servicio y a relaciones sólidas: está convencido de que los negocios se hacen con personas, no con compañías.",
          ],
          quote: "Hacer negocios con amigos es más fácil.",
        },
        {
          name: "Jackie Aguilar",
          role: "Ventas y Mercadeo",
          email: "jackie.aguilar@firmuscr.com",
          bio: [
            "Traductora profesional inglés–español y profesional con dos décadas de experiencia turística, especialmente en desarrollo de programas de viaje, producto y promoción de viajes hacia Costa Rica.",
            "Por su ojo detallista, identifica con precisión mejoras de servicio y de planta física en hoteles, fruto de muchos años de inspecciones en propiedades.",
            "Junto a Allan, forma la dupla que sostiene la representación comercial y el acompañamiento cercano a cada hotel de la cartera Firmus.",
          ],
        },
      ],
    },
    hero: {
      imageAlt:
        "Vista del Parador Nature Resort en Manuel Antonio — Firmus Costa Rica",
      logoAlt: "Firmus Costa Rica — Boutique Hotel Consulting",
      title: "Representación y mercadeo para hoteles sobresalientes en Costa Rica",
      support:
        "Tomamos en serio el turismo en Costa Rica. Representamos hoteles boutique y de experiencias únicas — segmento premium — con asesoría comercial, promoción ante agencias y mayoristas, y acompañamiento cercano. +30 años en turismo; 21+ años en hotelería.",
      ctaPrimary: "Contactar por WhatsApp",
      ctaSecondary: "Ver servicios",
    },
    portfolio: {
      eyebrow: "Cartera",
      title: "Nuestra selección de hoteles boutique",
      support:
        "Propiedades premium en distintas regiones del país. Haga clic en la ficha del hotel para visitar su sitio.",
      dragHint: "Arrastra",
      visitSite: "Visitar sitio →",
      showMore: "Ver más hoteles",
      showLess: "Ver menos",
      hotels: [
        {
          name: "Lagarta Lodge",
          place: "Nosara, Guanacaste",
          blurb:
            "Hotel boutique junto a ríos, playas y bosque en la costa del Pacífico Norte, con reserva natural privada.",
          ...hotelMedia.lagarta,
        },
        {
          name: "Arenal Manoa & Hot Springs",
          place: "Volcán Arenal",
          blurb:
            "Resort con vistas al Volcán Arenal, aguas termales, hospitalidad local y cocina de temporada.",
          ...hotelMedia.arenal,
        },
        {
          name: "Parador Nature Resort & Spa",
          place: "Manuel Antonio",
          blurb:
            "Resort en Punta Quepos sobre casi cinco hectáreas de jungla, con vistas al Pacífico y al área de Manuel Antonio.",
          ...hotelMedia.parador,
        },
        {
          name: "Chachagua Rainforest Hotel",
          place: "La Fortuna, Volcán Arenal",
          blurb:
            "Hotel ecológico con bungalows y villas en reserva de bosque lluvioso, aguas termales y cercanía al Volcán Arenal.",
          ...hotelMedia.chachagua,
        },
        {
          name: "Maquenque Lodge",
          place: "Boca Tapada, San Carlos",
          blurb:
            "Eco lodge en humedales y bosque tropical, con bungalows y tree houses orientados a naturaleza y avistamiento de aves.",
          ...hotelMedia.maquenque,
        },
        {
          name: "Canoa Aventura",
          place: "La Fortuna, Arenal",
          blurb:
            "Operador de eco-tours y aventura en la zona de Arenal: ríos, senderos, puentes colgantes y experiencias de naturaleza.",
          ...hotelMedia.canoa,
        },
        {
          name: "Playa Cativo Lodge",
          place: "Golfo Dulce",
          blurb:
            "Lodge de lujo accesible solo en bote, en reserva privada junto al Parque Nacional Piedras Blancas, en el Golfo Dulce.",
          ...hotelMedia.cativo,
        },
      ],
    },
    corridor: {
      eyebrow: "Cómo trabajamos",
      title: "Relaciones comerciales con agencias y mayoristas",
      body: "Mantenemos contacto directo con decisores en mayoristas y agencias en mercados clave. Nuestra fortaleza es sostener relaciones cercanas — a menudo de amistad — con quien decide la compra. El objetivo es posicionar su hotel de forma personalizada e incluirlo en carteras activas de venta.",
      diagramLabel: "Mercados de trabajo",
      diagramAria:
        "Diagrama de mercados internacionales vinculados a su hotel a través de Firmus",
      mapLabel: "Presencia en Costa Rica",
      mapAria:
        "Mapa de Costa Rica con la ubicación de los hoteles boutique de la cartera Firmus",
      yourHotel: "Su hotel",
      footnote:
        "+30 años en turismo · 21+ años en hotelería · Estados Unidos, Reino Unido, España, Alemania, Suiza, Bélgica",
      markets: [
        "Estados Unidos",
        "Reino Unido",
        "España",
        "Alemania",
        "Suiza",
        "Bélgica",
      ],
    },
    capabilities: {
      eyebrow: "Servicios",
      title: "Representación, imagen y promoción",
      support:
        "Consultoría y representación a la medida para hoteles boutique y de experiencias únicas, con promoción local e internacional ante agencias, mayoristas y prensa.",
      pillars: [
        {
          title: "Representación",
          body: "Posicionar el hotel con agencias y mayoristas: inclusión en carteras, seguimiento comercial y contacto continuo con quien decide la compra.",
        },
        {
          title: "Imagen corporativa",
          body: "Auditoría de material promocional y consultoría en branding, papelería, social media, fotografía, video y piezas de venta.",
        },
        {
          title: "Promoción y mercadeo",
          body: "Ferias internacionales, road shows, workshops, sales calls, fam trips, press trips, especiales de temporada baja y envío de tarifas y contratos.",
        },
      ],
    },
    authority: {
      eyebrow: "Equipo",
      title: "Experiencia en turismo y hotelería",
      body: "Firmus Costa Rica está dirigida a hoteles boutique y de experiencias únicas que requieren representación comercial seria y trato personalizado. Creemos que el éxito se construye con relaciones cercanas: tratando al cliente como aliado. La experiencia en agencias y en operación hotelera — incluido el lanzamiento de Lagarta Lodge — sostiene el método de trabajo.",
      leadership: "Conozca al equipo que dirige Firmus",
      teamCta: "Nosotros",
      proofs: [
        {
          label: "Turismo",
          value: "+30 años",
          detail: "en el sector",
        },
        {
          label: "Hotelería",
          value: "21+ años",
          detail: "en operación y ventas",
        },
        {
          label: "Mercados",
          value: "6+",
          detail: "Estados Unidos, Reino Unido, España, Alemania, Suiza, Bélgica",
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Pongámonos en contacto",
      support:
        "Indique el nombre de su propiedad y los mercados de interés. Use el formulario o escríbanos por WhatsApp — los correos del equipo están en el pie de página.",
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      message: "Mensaje",
      submit: "Enviar",
      sent: "Se abrirá su correo para completar el envío.",
      mailSubject: "Consulta Firmus",
      mailName: "Nombre",
      mailEmail: "Email",
      mailPhone: "Teléfono",
      whatsapp: "WhatsApp",
      whatsappLabel: "Contactar por WhatsApp",
      instagram: "Instagram",
      instagramLabel: "Seguir en Instagram",
      facebook: "Facebook",
      facebookLabel: "Seguir en Facebook",
      youtube: "YouTube",
      youtubeLabel: "Seguir en YouTube",
    },
    footer: {
      line: "Boutique Hotel Consulting · Costa Rica · info@firmuscr.com",
      tagline:
        "Consultoría y representación comercial para hoteles boutique en Costa Rica.",
      contactLabel: "Equipo",
      directLabel: "Contacto directo",
    },
    lang: {
      es: "ES",
      en: "EN",
      switchTo: "Idioma",
    },
  },
  en: {
    nav: {
      about: "About",
      hotels: "Hotels",
      corridor: "Approach",
      services: "Services",
      contact: "Contact",
      talk: "Contact",
      aria: "Primary",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    nosotros: {
      eyebrow: "About us",
      title: "Meet Firmus Costa Rica",
      support:
        "Firmus Costa Rica is a reliable firm built to help hotels grow revenue. Nearly three decades in tourism, personalized human service, and trusted relationships with international buyers are the team’s strength.",
      missionLabel: "Mission",
      mission:
        "Provide personalized consulting and representation that strengthens tourism companies through tailored strategies promoting their products locally and internationally.",
      visionLabel: "Vision",
      vision:
        "To be the leading consulting company in marketing, service positioning, and communication across the region’s tourism sectors.",
      commitmentLabel: "Our commitment",
      commitments: [
        "Human contact",
        "Confidentiality",
        "Plans tailored to your needs",
        "Professionalism",
        "Tangible improvement proposals that add value to your product",
        "Execution and follow-up",
      ],
      teamEyebrow: "Team",
      teamTitle: "Allan Ortega and Jackie Aguilar",
      teamSupport:
        "The people behind Firmus: hospitality experience, international marketing, and close support for every property.",
      back: "Back to home",
      cta: "Talk with the team",
      members: [
        {
          name: "Allan Ortega",
          role: "Director",
          email: "allan.ortega@firmuscr.com",
          bio: [
            "Nearly 30 years in tourism and more than 21 in hospitality. Hospitality has been a passion since 1997, beginning with Hotel Occidental La Condesa and promoting properties across Costa Rica, the United States, Canada, Spain, England, and Germany.",
            "Fifteen years at Hotel Parador in Manuel Antonio built an international fair circuit—Fitur (Madrid), World Travel Market (London), Top Resa (France), and ITB (Berlin)—plus agency presentations across the Americas and Europe.",
            "His approach is service-led and relationship-driven: he is convinced that business is done with people, not with companies.",
          ],
          quote: "Doing business with friends is easier.",
        },
        {
          name: "Jackie Aguilar",
          role: "Sales & Marketing",
          email: "jackie.aguilar@firmuscr.com",
          bio: [
            "Professional English–Spanish translator with two decades in tourism—especially travel-program development, product design, and promoting trips to Costa Rica.",
            "A detail-oriented eye for service and physical-plant improvements, shaped by years of hotel inspections.",
            "Together with Allan, she forms the partnership behind Firmus’ commercial representation and close support for every hotel in the portfolio.",
          ],
        },
      ],
    },
    hero: {
      imageAlt:
        "Parador Nature Resort in Manuel Antonio — Firmus Costa Rica",
      logoAlt: "Firmus Costa Rica — Boutique Hotel Consulting",
      title: "Representation and marketing for outstanding hotels in Costa Rica",
      support:
        "We take Costa Rica tourism seriously. We represent boutique hotels and unique-experience properties — a premium segment — with commercial advisory, promotion to agencies and wholesalers, and close follow-up. +30 years in tourism; 21+ years in hospitality.",
      ctaPrimary: "Contact on WhatsApp",
      ctaSecondary: "View services",
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Our selection of boutique hotels",
      support:
        "Premium properties across Costa Rica. Click a hotel card to open its official website.",
      dragHint: "Drag",
      visitSite: "Visit website →",
      showMore: "Show more hotels",
      showLess: "Show less",
      hotels: [
        {
          name: "Lagarta Lodge",
          place: "Nosara, Guanacaste",
          blurb:
            "Boutique hotel beside rivers, beaches, and forest on the North Pacific coast, with a private natural reserve.",
          ...hotelMedia.lagarta,
        },
        {
          name: "Arenal Manoa & Hot Springs",
          place: "Arenal Volcano",
          blurb:
            "Resort with Arenal Volcano views, hot springs, local hospitality, and seasonal cuisine.",
          ...hotelMedia.arenal,
        },
        {
          name: "Parador Nature Resort & Spa",
          place: "Manuel Antonio",
          blurb:
            "Resort at Punta Quepos on nearly five hectares of jungle, with Pacific and Manuel Antonio views.",
          ...hotelMedia.parador,
        },
        {
          name: "Chachagua Rainforest Hotel",
          place: "La Fortuna, Arenal Volcano",
          blurb:
            "Eco hotel with bungalows and villas in a rainforest reserve, hot springs, and proximity to Arenal Volcano.",
          ...hotelMedia.chachagua,
        },
        {
          name: "Maquenque Lodge",
          place: "Boca Tapada, San Carlos",
          blurb:
            "Eco lodge amid wetlands and tropical forest, with bungalows and tree houses suited to nature and birdwatching stays.",
          ...hotelMedia.maquenque,
        },
        {
          name: "Canoa Aventura",
          place: "La Fortuna, Arenal",
          blurb:
            "Eco-tour and adventure operator in the Arenal area—rivers, trails, hanging bridges, and nature-first experiences.",
          ...hotelMedia.canoa,
        },
        {
          name: "Playa Cativo Lodge",
          place: "Golfo Dulce",
          blurb:
            "Boat-access luxury lodge on a private reserve beside Piedras Blancas National Park, on the Golfo Dulce.",
          ...hotelMedia.cativo,
        },
      ],
    },
    corridor: {
      eyebrow: "How we work",
      title: "Commercial relationships with agencies and wholesalers",
      body: "We maintain direct contact with decision-makers at wholesalers and agencies in key markets. Our strength is sustaining close relationships—often friendships—with the people who decide what to buy. The aim is to position your hotel personally and place it in active sales portfolios.",
      diagramLabel: "Markets we work",
      diagramAria:
        "Diagram of international markets connected to your hotel through Firmus",
      mapLabel: "Presence in Costa Rica",
      mapAria:
        "Map of Costa Rica showing boutique hotels in the Firmus portfolio",
      yourHotel: "Your hotel",
      footnote:
        "+30 years in tourism · 21+ years in hospitality · United States, United Kingdom, Spain, Germany, Switzerland, Belgium",
      markets: [
        "United States",
        "United Kingdom",
        "Spain",
        "Germany",
        "Switzerland",
        "Belgium",
      ],
    },
    capabilities: {
      eyebrow: "Services",
      title: "Representation, image, and promotion",
      support:
        "Tailored consulting and representation for boutique hotels and unique-experience properties, with local and international promotion to agencies, wholesalers, and press.",
      pillars: [
        {
          title: "Representation",
          body: "Position the hotel with agencies and wholesalers: portfolio inclusion, commercial follow-up, and ongoing contact with purchasing decision-makers.",
        },
        {
          title: "Corporate image",
          body: "Promotional-material audits and advisory on branding, stationery, social media, photography, video, and sales assets.",
        },
        {
          title: "Promotion & marketing",
          body: "International trade shows, road shows, workshops, sales calls, fam trips, press trips, low-season specials, and rate contracts.",
        },
      ],
    },
    authority: {
      eyebrow: "Team",
      title: "Experience in tourism and hospitality",
      body: "Firmus Costa Rica works with boutique hotels and unique-experience properties that need serious commercial representation and personalized service. We believe success is built on close relationships—treating the client as an ally. Experience in agencies and hotel operations—including the launch of Lagarta Lodge—underpins how we work.",
      leadership: "Meet the team that leads Firmus",
      teamCta: "About us",
      proofs: [
        {
          label: "Tourism",
          value: "+30 years",
          detail: "in the sector",
        },
        {
          label: "Hospitality",
          value: "21+ years",
          detail: "in operations and sales",
        },
        {
          label: "Markets",
          value: "6+",
          detail: "United States, United Kingdom, Spain, Germany, Switzerland, Belgium",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s get in touch",
      support:
        "Share your property name and priority markets. Use the form or WhatsApp — team emails are in the footer.",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      message: "Message",
      submit: "Send",
      sent: "Your email client will open to complete the send.",
      mailSubject: "Firmus inquiry",
      mailName: "Name",
      mailEmail: "Email",
      mailPhone: "Phone",
      whatsapp: "WhatsApp",
      whatsappLabel: "Contact on WhatsApp",
      instagram: "Instagram",
      instagramLabel: "Follow on Instagram",
      facebook: "Facebook",
      facebookLabel: "Follow on Facebook",
      youtube: "YouTube",
      youtubeLabel: "Follow on YouTube",
    },
    footer: {
      line: "Boutique Hotel Consulting · Costa Rica · info@firmuscr.com",
      tagline:
        "Boutique hotel consulting and commercial representation in Costa Rica.",
      contactLabel: "Team",
      directLabel: "Direct contact",
    },
    lang: {
      es: "ES",
      en: "EN",
      switchTo: "Language",
    },
  },
};
