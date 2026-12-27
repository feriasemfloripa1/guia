/* ==========================================================================
   Férias em Floripa — Dados do Guia de Hóspedes (V1)
   --------------------------------------------------------------------------
   COMO ATUALIZAR PARA v1.2, v1.3, etc.:
   Basta editar os campos marcados com "PENDING" abaixo (Wi-Fi, Portão,
   Jacuzzi, Sinuca) e trocar `pending: true` para `pending: false`.
   Tudo o que estiver em SHARED vale automaticamente para Casa 1 e Casa 4.
   ========================================================================== */

window.GUIDE_DATA = {
  version: "v1.0",

  shared: {
    brand: "Férias em Floripa",
    locationShort: "Praia dos Ingleses · Florianópolis",
    addressLine1: "Servidão dos Lírios, 149",
    addressCity: "Ingleses do Rio Vermelho, Florianópolis - SC",
    addressLine2: "Ingleses do Rio Vermelho, Florianópolis - SC · CEP 88058-425",
    cep: "88058-425",
    coords: { lat: -27.442303, lng: -48.396272 },

    hostName: "Dalva",
    whatsappNumber: "5548996337662",
    whatsappDisplay: "+55 (48) 99633-7662",
    instagramHandle: "@feriasemfloripa1",
    instagramUrl: "https://www.instagram.com/feriasemfloripa1/",

    checkIn: "14:00 – 20:00",
    checkOut: "10:00",
    quietHours: "22:00 – 08:00",

    pedestrianGateCode: "******",
    pedestrianGateSequence: ["Senha", "*", "*", "*", "*", "*", "*"],
    pedestrianExitIllustration: "../assets/images/portao-botao-saida.jpg",
    trashIllustration: "../assets/images/lixo-baldoes.jpg?v=3",
    pedestrianGatePrefixPending: false,
    carGatePending: false,
    parkingPending: false,

    upaLocation: {
      name: "UPA Norte da Ilha (24h)",
      address: "Rua Francisco Faustino Martins, s/n – Canasvieiras, Florianópolis",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=-27.442303,-48.396272&destination=UPA+Norte+da+Ilha+Florianopolis"
    },

    // Pontos de interesse validados no Google Maps (Ingleses do Rio Vermelho)
    places: [
      {
        id: "beach-centrinho",
        category: "beach",
        lat: -27.43705,
        lng: -48.39115,
        hours: { pt: "Acesso livre 24h", es: "Acceso libre 24 h", en: "Open 24/7" },
        distance: { pt: "~14 min a pé · 4 min carro", es: "~14 min a pie · 4 min auto", en: "~14 min walk · 4 min drive" },
        address: "Estr. Dom João Becker, 300 – Ingleses",
        mapsQuery: "Estrada Dom João Becker, 300, Ingleses, Florianópolis - SC",
        name: {
          pt: "Acesso à Praia — Centrinho",
          es: "Acceso a la Playa — Centrinho",
          en: "Beach Access — Main Strip (Centrinho)"
        },
        badge: { pt: "Acesso Praia", es: "Acceso Playa", en: "Beach Access" },
        desc: {
          pt: "Entrada principal com coqueiros e quiosques direto na areia da Praia dos Ingleses.",
          es: "Entrada principal con palmeras y quioscos directo a la arena de Praia dos Ingleses.",
          en: "Main palm-lined access directly onto Praia dos Ingleses beach, close to kiosks."
        }
      },
      {
        id: "beach-ireno",
        category: "beach",
        lat: -27.43795,
        lng: -48.38955,
        hours: { pt: "Acesso livre 24h", es: "Acceso libre 24 h", en: "Open 24/7" },
        distance: { pt: "~15 min a pé · 4 min carro", es: "~15 min a pie · 4 min auto", en: "~15 min walk · 4 min drive" },
        address: "Servidão Ireno Luiz Martins – Ingleses",
        mapsQuery: "Servidão Ireno Luiz Martins, Ingleses, Florianópolis - SC",
        name: {
          pt: "Acesso à Praia — Serv. Ireno Luiz Martins",
          es: "Acceso a la Playa — Serv. Ireno Luiz Martins",
          en: "Beach Access — Serv. Ireno Luiz Martins"
        },
        badge: { pt: "Acesso Praia", es: "Acceso Playa", en: "Beach Access" },
        desc: {
          pt: "Passagem tranquila até a faixa de areia, ótima alternativa pertinho da Estr. Dom João Becker.",
          es: "Acceso más tranquilo hacia la arena, excelente alternativa cerca de Estr. Dom João Becker.",
          en: "Quieter pedestrian path straight to the sand, right off Estr. Dom João Becker."
        }
      },
      {
        id: "centrinho",
        category: "center",
        lat: -27.4376,
        lng: -48.3919,
        hours: { pt: "Comércio ativo dia e noite", es: "Comercios activos día y noche", en: "Shops open day & evening" },
        distance: { pt: "~12 min a pé · 3 min carro", es: "~12 min a pie · 3 min auto", en: "~12 min walk · 3 min drive" },
        address: "Estr. Dom João Becker & R. Mercúrio",
        mapsQuery: "Centrinho dos Ingleses, Estrada Dom João Becker, Florianópolis - SC",
        name: {
          pt: "Centrinho dos Ingleses",
          es: "Centrinho de Ingleses",
          en: "Ingleses Town Center (Centrinho)"
        },
        badge: { pt: "Centrinho", es: "Centro", en: "Town Center" },
        desc: {
          pt: "Região central com lojas, farmácias, sorveterias, restaurantes e calçadão à beira-mar.",
          es: "Zona comercial central con tiendas, farmacias, heladerías, restaurantes y paseo costero.",
          en: "Lively central area with shops, pharmacies, ice cream parlors, and beachfront dining."
        }
      },
      {
        id: "top-da-ilha",
        category: "market",
        lat: -27.442312,
        lng: -48.397562,
        hours: { pt: "Aberto até 22h", es: "Abierto hasta las 22:00", en: "Open until 10:00 PM" },
        distance: { pt: "Na esquina (~2 min a pé)", es: "En la esquina (~2 min a pie)", en: "On the corner (~2 min walk)" },
        address: "Estr. Dário Manoel Cardoso, 328",
        mapsQuery: "Top da Ilha Supermercados, Estr. Dário Manoel Cardoso, 328, Florianópolis - SC",
        name: {
          pt: "Top da Ilha Supermercados",
          es: "Supermercado Top da Ilha",
          en: "Top da Ilha Supermarket"
        },
        badge: { pt: "Na Esquina", es: "En la Esquina", en: "Closest" },
        desc: {
          pt: "Supermercado mais próximo da casa — ideal para compras rápidas do dia a dia e bebidas.",
          es: "El supermercado más cercano a la casa, ideal para compras rápidas diarias y bebidas.",
          en: "The closest supermarket to the house — perfect for quick daily groceries and drinks."
        }
      },
      {
        id: "angeloni",
        category: "market",
        lat: -27.437188,
        lng: -48.398187,
        hours: { pt: "Aberto 24 horas", es: "Abierto 24 horas", en: "Open 24 Hours" },
        distance: { pt: "~3 min de carro · 10 min a pé", es: "~3 min en auto · 10 min a pie", en: "~3 min drive · 10 min walk" },
        address: "Rod. SC-403 (Armando Calil Bulos), 6375",
        mapsQuery: "Angeloni Supermercado Ingleses, Rodovia SC-403, 6375, Florianópolis - SC",
        name: {
          pt: "Angeloni Supermercado",
          es: "Supermercado Angeloni",
          en: "Angeloni Supermarket"
        },
        badge: { pt: "24 Horas", es: "24 Horas", en: "Open 24/7" },
        desc: {
          pt: "Supermercado completo com açougue, hortifrúti, padaria, adega e estacionamento coberto.",
          es: "Supermercado grande y completo con carnicería, verdulería, panadería y estacionamiento cubierto.",
          en: "Full-service supermarket with butcher, fresh produce, bakery, wine section, and covered parking."
        }
      },
      {
        id: "brasil-atacadista",
        category: "market",
        lat: -27.438063,
        lng: -48.403063,
        hours: { pt: "Aberto 24 horas", es: "Abierto 24 horas", en: "Open 24 Hours" },
        distance: { pt: "~4 min de carro", es: "~4 min en auto", en: "~4 min drive" },
        address: "Rod. Armando Calil Bulos, 5890",
        mapsQuery: "Brasil Atacadista Ingleses, Rodovia Armando Calil Bulos, 5890, Florianópolis - SC",
        name: {
          pt: "Brasil Atacadista — Ingleses",
          es: "Brasil Atacadista — Ingleses",
          en: "Brasil Atacadista — Ingleses"
        },
        badge: { pt: "Atacarejo 24h", es: "Mayorista 24 h", en: "Wholesale 24/7" },
        desc: {
          pt: "Ótimo para compras maiores de grupos e churrasco, com preços de atacado e funcionamento 24h.",
          es: "Excelente para compras grandes en grupo y asados, con precios mayoristas y abierto 24 h.",
          en: "Great for big group grocery runs and BBQ supplies, with wholesale pricing open 24/7."
        }
      },
      {
        id: "koch",
        category: "market",
        lat: -27.448187,
        lng: -48.404563,
        hours: { pt: "Aberto até 22h", es: "Abierto hasta las 22:00", en: "Open until 10:00 PM" },
        distance: { pt: "~5 min de carro", es: "~5 min en auto", en: "~5 min drive" },
        address: "Rod. João Gualberto Soares, 1087",
        mapsQuery: "Koch Supermercados, Rodovia João Gualberto Soares, 1087, Florianópolis - SC",
        name: {
          pt: "Koch Supermercados",
          es: "Supermercados Koch",
          en: "Koch Supermarket"
        },
        badge: { pt: "Grande Porte", es: "Supermercado", en: "Large Market" },
        desc: {
          pt: "Rede catarinense muito bem avaliada, ótima variedade de carnes, bebidas e itens de praia.",
          es: "Cadena local muy bien valorada, con gran variedad de carnes, bebidas y artículos de playa.",
          en: "Well-rated regional supermarket chain with a great selection of meats, drinks, and essentials."
        }
      },
      {
        id: "princesa-da-ilha",
        category: "bakery",
        lat: -27.43935,
        lng: -48.39685,
        hours: { pt: "Aberto até 22h20", es: "Abierto hasta las 22:20", en: "Open until 10:20 PM" },
        distance: { pt: "~5 min a pé (2 quadras)", es: "~5 min a pie (2 cuadras)", en: "~5 min walk (2 blocks)" },
        address: "R. Intendente João Nunes Vieira, 1370",
        mapsQuery: "Padaria e Lanchonete Princesa da Ilha, Rua Intendente João Nunes Vieira, 1370, Florianópolis - SC",
        name: {
          pt: "Padaria Princesa da Ilha",
          es: "Panadería Princesa da Ilha",
          en: "Princesa da Ilha Bakery"
        },
        badge: { pt: "Mais Próxima", es: "Más Cercana", en: "Nearest Bakery" },
        desc: {
          pt: "A padaria mais perto da casa — pães quentinhos, salgados, doces e lanches rápidos.",
          es: "La panadería más cercana: pan recién horneado, salados, dulces y desayunos.",
          en: "Closest bakery to the house — fresh bread, savory pastries, cakes, and coffee."
        }
      },
      {
        id: "padaria-estrela",
        category: "bakery",
        lat: -27.44085,
        lng: -48.40315,
        hours: { pt: "Aberto até 20h", es: "Abierto hasta las 20:00", en: "Open until 8:00 PM" },
        distance: { pt: "~3 min de carro · 11 min a pé", es: "~3 min en auto · 11 min a pie", en: "~3 min drive · 11 min walk" },
        address: "Rod. João Gualberto Soares, 187",
        mapsQuery: "Padaria e Confeitaria Estrela, Rodovia João Gualberto Soares, 187, Florianópolis - SC",
        name: {
          pt: "Padaria e Confeitaria Estrela",
          es: "Panadería y Confitería Estrela",
          en: "Estrela Bakery & Café"
        },
        badge: { pt: "Padaria & Café", es: "Panadería", en: "Bakery & Café" },
        desc: {
          pt: "Confeitaria tradicional com ótimo café da manhã, bolos caseiros e lanches.",
          es: "Confitería tradicional con excelentes desayunos, tortas caseras y cafetería.",
          en: "Traditional neighborhood bakery serving breakfast, homemade cakes, and light meals."
        }
      },
      {
        id: "ms-doces",
        category: "bakery",
        lat: -27.439312,
        lng: -48.406188,
        hours: { pt: "Aberto até 20h", es: "Abierto hasta las 20:00", en: "Open until 8:00 PM" },
        distance: { pt: "~4 min de carro", es: "~4 min en auto", en: "~4 min drive" },
        address: "R. Intendente João Nunes Vieira, 497",
        mapsQuery: "MS Doces e Salgados, Rua Intendente João Nunes Vieira, 497, Florianópolis - SC",
        name: {
          pt: "MS Doces e Salgados",
          es: "MS Doces e Salgados",
          en: "MS Doces e Salgados"
        },
        badge: { pt: "4,7★ Café", es: "4,7★ Café", en: "4.7★ Café" },
        desc: {
          pt: "Muito elogiada pelos doces, tortas e salgados feitos na hora — ótima para o café da tarde.",
          es: "Muy recomendada por sus dulces, tortas y bocaditos recién hechos; ideal para la merienda.",
          en: "Highly rated local spot for fresh pastries, cakes, and afternoon coffee treats."
        }
      }
    ]
  },

  houses: {
    "casa-4": {
      id: "casa-4",
      unitNumber: "Casa 4",
      airbnbCode: "S5",
      hasJacuzzi: true,
      hasPoolTable: true,
      heroImage: "../assets/images/01-jacuzzi.webp",
      otherHouseHref: "../casa-1/index.html",
      otherHouseName: { pt: "Ver guia da Casa 1", es: "Ver guía de la Casa 1", en: "View Casa 1 guide" },
      title: {
        pt: "Casa 4",
        es: "Casa 4",
        en: "Casa 4"
      },
      subtitle: {
        pt: "Duplex 3 dormitórios · Até 8 hóspedes",
        es: "Dúplex de 3 dormitorios · Hasta 8 huéspedes",
        en: "3-Bedroom Duplex · Up to 8 Guests"
      },
      wifi: {
        pending: false,
        network: "BEM VINDOS",
        password: "floripa01"
      },
      parkingSpot: {
        pt: "<strong>1 vaga coberta disponível</strong> — a vaga da <strong>Casa 4 é a primeira vaga</strong> do estacionamento.",
        es: "<strong>1 cochera cubierta disponible</strong> — el lugar de la <strong>Casa 4 es la primera plaza</strong> del estacionamiento.",
        en: "<strong>1 covered parking spot included</strong> — <strong>Casa 4's spot is the first space</strong> in the parking area."
      },
      parkingGateNote: {
        pt: "Você conta com <strong>2 conjuntos</strong> contendo a <strong>chave da casa</strong> e o <strong>controle remoto do portão</strong> da sua vaga coberta (<strong>primeira vaga</strong> do estacionamento).",
        es: "Dispones de <strong>2 juegos</strong> con la <strong>llave de la casa</strong> y el <strong>control remoto del portón</strong> de tu cochera cubierta (<strong>primera plaza</strong> del estacionamiento).",
        en: "You are provided with <strong>2 sets</strong> containing the <strong>house key</strong> and the <strong>electronic gate remote</strong> for your covered parking spot (<strong>first space</strong> in the lot)."
      },
      jacuzzi: {
        pending: false,
        photo: "../assets/images/01-jacuzzi.webp",
        remotePhoto: "../assets/images/jacuzzi-controle.jpg",
        panelPhoto: "../assets/images/jacuzzi-painel.jpg"
      },
      poolTable: {
        pending: true,
        photo: "../assets/images/08-sala-sinuca.webp"
      },
      menuItems: [
        "wifi", "gates", "jacuzzi",
        "hours", "rules", "parking",
        "houseTips", "map", "emergency"
      ],
      gallery: [
        { src: "../assets/images/01-jacuzzi.webp", cap: { pt: "Jacuzzi privativa no deck", es: "Jacuzzi privado en el deck", en: "Private outdoor hot tub" } },
        { src: "../assets/images/08-sala-sinuca.webp", cap: { pt: "Sala de TV com mesa de sinuca", es: "Sala de TV con mesa de pool", en: "Living room with pool table" } },
        { src: "../assets/images/09-cozinha.webp", cap: { pt: "Cozinha completa", es: "Cocina totalmente equipada", en: "Fully equipped kitchen" } },
        { src: "../assets/images/15-cozinha-bancada.webp", cap: { pt: "Bancada americana", es: "Barra desayunadora", en: "Kitchen breakfast bar" } },
        { src: "../assets/images/02-quarto-1.webp", cap: { pt: "Suíte com ar-condicionado", es: "Suite con aire acondicionado", en: "Air-conditioned master bedroom" } },
        { src: "../assets/images/05-fachada.webp", cap: { pt: "Fachada da Casa 4", es: "Fachada de la Casa 4", en: "Casa 4 exterior" } }
      ]
    },

    "casa-1": {
      id: "casa-1",
      unitNumber: "Casa 1",
      airbnbCode: "S1",
      hasJacuzzi: false,
      hasPoolTable: false,
      heroImage: "../assets/images/08-sala-tv.webp",
      otherHouseHref: "../casa-4/index.html",
      otherHouseName: { pt: "Ver guia da Casa 4", es: "Ver guía de la Casa 4", en: "View Casa 4 guide" },
      title: {
        pt: "Casa 1",
        es: "Casa 1",
        en: "Casa 1"
      },
      subtitle: {
        pt: "Duplex 3 dormitórios · Até 8 hóspedes",
        es: "Dúplex de 3 dormitorios · Hasta 8 huéspedes",
        en: "3-Bedroom Duplex · Up to 8 Guests"
      },
      wifi: {
        pending: false,
        network: "Gratidao",
        password: "Estrela01"
      },
      parkingSpot: {
        pt: "<strong>1 vaga coberta disponível</strong> — a vaga da <strong>Casa 1 é a última vaga</strong> do estacionamento.",
        es: "<strong>1 cochera cubierta disponible</strong> — el lugar de la <strong>Casa 1 es la última plaza</strong> del estacionamiento.",
        en: "<strong>1 covered parking spot included</strong> — <strong>Casa 1's spot is the last space</strong> in the parking area."
      },
      parkingGateNote: {
        pt: "Você conta com <strong>2 conjuntos</strong> contendo a <strong>chave da casa</strong> e o <strong>controle remoto do portão</strong> da sua vaga coberta (<strong>última vaga</strong> do estacionamento).",
        es: "Dispones de <strong>2 juegos</strong> con la <strong>llave de la casa</strong> y el <strong>control remoto del portón</strong> de tu cochera cubierta (<strong>última plaza</strong> del estacionamiento).",
        en: "You are provided with <strong>2 sets</strong> containing the <strong>house key</strong> and the <strong>electronic gate remote</strong> for your covered parking spot (<strong>last space</strong> in the lot)."
      },
      menuItems: [
        "wifi", "gates", "hours",
        "rules", "parking", "houseTips",
        "map", "emergency", "host"
      ],
      gallery: [
        { src: "../assets/images/08-sala-tv.webp", cap: { pt: "Sala de estar com Smart TV e ar-condicionado", es: "Sala de estar con Smart TV y aire acondicionado", en: "Living room with Smart TV & A/C" } },
        { src: "../assets/images/12-churrasqueira.webp", cap: { pt: "Espaço gourmet com churrasqueira", es: "Quincho con parrilla", en: "Covered BBQ area" } },
        { src: "../assets/images/praia-aerea.webp", cap: { pt: "Praia dos Ingleses — Norte da Ilha", es: "Praia dos Ingleses — Norte de la Isla", en: "Praia dos Ingleses — North Island" } }
      ]
    }
  },

  /* ========================================================================
     TRADUÇÕES NATIVAS (PT-BR, ES, EN) — Padrão de Hospitalidade
     ======================================================================== */
  i18n: {
    pt: {
      pageTitleSuffix: "Guia de Boas-Vindas · Férias em Floripa",
      kicker: "Praia dos Ingleses · SC",
      heroTitle: "Guia de<br>Boas-Vindas",
      checkInLabel: "Check-in",
      checkOutLabel: "Check-out",
      quietLabel: "Silêncio",
      v1Notice: "<strong>Prévia V1:</strong> o item com pontinho dourado (Wi-Fi) está reservado para preenchermos a rede e a senha definitiva da casa.",

      menuEyebrow: "Acesso rápido",
      menuTitle: "Tudo na palma da mão",
      menuSub: "Toque em um ícone para ver instruções, senhas ou abrir no mapa.",

      addressEyebrow: "Endereço do Condomínio",
      copyAddressLabel: "Copiar:",
      copyBtn: "Copiar",
      copyStreetBtn: "Rua e nº",
      copyCepBtn: "CEP",
      copyFullBtn: "Tudo",
      copiedToast: "Copiado para a área de transferência!",
      copiedStreetToast: "Rua e número copiados!",
      copiedCepToast: "CEP copiado!",
      copiedFullToast: "Endereço completo copiado!",
      copyPendingToast: "Este dado ainda será preenchido na v1.2.",

      mapEyebrow: "Mapa da Região",
      mapTitle: "Praia, mercados e padarias",
      mapSub: "Toque em um filtro ou no local desejado para traçar a rota saindo da casa.",
      filterAll: "Todos",
      filterBeach: "Praia & Centrinho",
      filterMarket: "Mercados",
      filterBakery: "Padarias",
      legendHome: "Sua Casa",
      legendBeach: "Praia",
      legendCenter: "Centrinho",
      legendMarket: "Mercados",
      legendBakery: "Padarias",
      openRoute: "Abrir rota no Maps",
      viewOnMap: "Ver no mapa",
      homePinLabel: "Você está aqui",
      placesToggleTitle: "Locais listados",
      placesExpand: "Ver lista",
      placesCollapse: "Recolher",

      galleryEyebrow: "Conheça o espaço",
      galleryTitle: "Sua casa na Praia dos Ingleses",

      hostEyebrow: "Atendimento Direto",
      hostTitle: "Precisa de ajuda?",
      hostText: "Qualquer dúvida durante a sua estadia, é só chamar a Dalva pelo WhatsApp. Desejamos férias incríveis em Floripa!",
      whatsappBtn: "Chamar Dalva no WhatsApp",
      whatsappPrefill: "Olá Dalva! Estou hospedado(a) na {UNIT} (Servidão dos Lírios, 149) e gostaria de tirar uma dúvida.",
      instagramBtn: "Siga @feriasemfloripa1 no Instagram",
      footerNote: "Guia Digital · Servidão dos Lírios, 149 · Praia dos Ingleses",
      emergencyShortcut: "Telefones de Emergência e UPA 24h",

      menu: {
        wifi: "Wi-Fi",
        gates: "Portões",
        jacuzzi: "Jacuzzi",
        poolTable: "Sinuca",
        hours: "Horários",
        rules: "Regras",
        parking: "Garagem",
        houseTips: "Lixo",
        beach: "Praia",
        markets: "Mercados",
        bakeries: "Padarias",
        map: "Mapa",
        host: "Anfitriã",
        emergency: "Emergência"
      },

      modals: {
        pendingTag: "A preencher · v1.2",
        confirmedTag: "Confirmado",

        wifiTitle: "Conexão Wi-Fi",
        wifiIntro: "Conecte-se à rede da casa durante toda a sua estadia.",
        wifiNetworkLabel: "Rede (Wi-Fi)",
        wifiPassLabel: "Senha",
        wifiPendingHint: "Espaço reservado para o nome da rede e senha definitiva desta casa. Assim que confirmarmos, o botão acima copiará a senha com 1 toque.",

        gatesTitle: "Portões & Chaves",
        pedGateTitle: "Portão de Pedestres (Entrada)",
        pedGateHint: "No teclado ao lado do portão, aperte primeiro o botão <strong>Senha</strong> e depois os números disponibilizados pela anfitriã da casa:",
        pedGateLabel: "Código numérico",
        pedGateAriaLabel: "Aperte Senha e os 6 números disponibilizados pela anfitriã",
        pedGateWhatsappBtn: "Peça o código no WhatsApp",
        pedGateWhatsappPrefill: "Olá Dalva! Estou hospedado(a) na {UNIT} (Servidão dos Lírios, 149) e gostaria do código do portão de pedestres.",
        pedExitTitle: "Saída a pé (por dentro)",
        pedExitText: "Para abrir o portão de pedestres por dentro, pressione o <strong>botão na parede em frente à segunda vaga de garagem</strong>.",
        pedExitImgAlt: "Ilustração indicando o botão metálico de saída na parede em frente à segunda vaga de garagem",
        carGateTitle: "Portão de Veículos & Chaves",

        jacuzziTitle: "Jacuzzi Privativa",
        jacuzziRulesTitle: "Regras de uso e manutenção",
        jacuzziRules: [
          "<strong>Uso livre durante o dia</strong> para relaxar em família — pode combinar os botões do controle e da banheira sem problema.",
          "<strong>Desligue sempre</strong> à noite e quando não estiver em uso.",
          "<strong>Manutenção diária:</strong> adicione cloro pela manhã e deixe o botão <strong>S2</strong> ligado por <strong>2 horas</strong> para filtragem da água."
        ],
        jacuzziRemoteTitle: "Controle Remoto (Master LED)",
        jacuzziRemoteButtons: [
          { key: "S2", text: "<strong>Filtro / Limpeza:</strong> usado para filtrar e limpar a água (ideal para as 2h pela manhã com cloro), mas também pode ficar ligado durante o banho." },
          { key: "S1", text: "<strong>Bolhinhas (borbulhas):</strong> ativa as bolhas de ar na água. Pode ser usado sozinho ou junto com o S2." },
          { key: "LED", text: "<strong>Iluminação colorida:</strong> 1 toque curto liga e troca a cor da luz; <strong>segure pressionado</strong> para desligar." }
        ],
        jacuzziPanelTitle: "Painel na Borda da Banheira (Sanspray 3F)",
        jacuzziPanelButtons: [
          { key: "⏻", text: "<strong>Liga / Desliga (Aquecimento):</strong> deixe ligado se quiser a água mais quente e desligue quando não quiser aquecer. <em>Dica: botão sensível — pressione com calma.</em>" },
          { key: "+ / −", text: "<strong>Temperatura:</strong> aumenta ou diminui a temperatura exibida no visor digital." },
          { key: "Hidro", text: "<strong>Hidromassagem (ícone de jato à direita):</strong> liga e desliga os jatos de hidromassagem. Pode ser usado junto com o controle remoto." }
        ],

        poolTitle: "Mesa de Sinuca",
        poolIntroTitle: "Como funciona o tampão",
        poolIntroText: "A mesa possui um <strong>tampão protetor</strong> que fica guardado <strong>embaixo da própria mesa</strong> enquanto você estiver jogando.",
        poolPendingTitle: "Passo a passo & cuidados",
        poolPendingText: "Espaço reservado para as instruções detalhadas de como retirar e recolocar o tampão com segurança, além dos cuidados com o pano e tacos.",
        poolPhotoSlot: "Espaço reservado para fotos da mesa com tampão e aberta para jogo",

        hoursTitle: "Horários da Estadia",
        hoursList: [
          "<strong>Check-in:</strong> das 14h às 20h.",
          "<strong>Check-out:</strong> até as 10h. Ao sair, lembre-se de desligar os aparelhos de ar-condicionado e trancar portas e janelas.",
          "<strong>Lei do silêncio:</strong> das 22h às 08h. Contamos com sua colaboração para manter o clima tranquilo do condomínio."
        ],

        rulesTitle: "Regras da Casa",
        rulesIntro: "Agradecemos por escolher nossa casa de veraneio! Para uma estadia agradável para todos, observe:",
        rulesList: [
          "<strong>Ar-condicionado:</strong> desligar sempre ao sair da casa ou quando portas e janelas estiverem abertas.",
          "<strong>Banheiros:</strong> por favor, <strong>não jogue papel higiênico no vaso sanitário</strong> — utilize a lixeira ao lado para evitar entupimentos.",
          "<strong>Lei do silêncio:</strong> respeitar o silêncio após as 22h (até 08h).",
          "<strong>Capacidade e eventos:</strong> máximo de 8 hóspedes. Não são permitidas festas ou eventos."
        ],

        parkingTitle: "Estacionamento",
        parkingRules: [
          "<strong>Corredor livre:</strong> mantenha sempre o corredor de acesso do condomínio desobstruído para passagem de pedestres.",
          "<strong>Chaves e controles:</strong> 2 conjuntos com chave da casa e controle do portão da sua vaga estão à disposição durante a estadia."
        ],

        houseTipsTitle: "Descarte de Lixo",
        trashTitle: "Onde descartar o lixo",
        trashText: "Os sacos de lixo bem fechados devem ser descartados nos <strong>baldões de lixo localizados em frente ao condomínio</strong>.",
        trashImgAlt: "Ilustração indicando os baldões de lixo em frente ao condomínio",
        amenitiesTitle: "O que você encontra na casa",
        amenitiesText: "Cozinha completa, área de churrasqueira, lavanderia com máquina de lavar, sala de TV com ar-condicionado e 3 dormitórios climatizados.",

        emergencyTitle: "Emergências & Saúde",
        samu: "SAMU",
        fire: "Bombeiros",
        police: "Polícia",
        upaTitle: "Pronto Atendimento 24h",
        upaText: "A unidade pública de urgência mais próxima da região dos Ingleses fica em Canasvieiras (~15 min de carro).",
        callHostNote: "Para qualquer imprevisto na casa (água, energia, chaves), fale diretamente com a Dalva pelo WhatsApp."
      }
    },

    es: {
      pageTitleSuffix: "Guía de Bienvenida · Férias em Floripa",
      kicker: "Praia dos Ingleses · Florianópolis",
      heroTitle: "Guía de<br>Bienvenida",
      checkInLabel: "Check-in",
      checkOutLabel: "Check-out",
      quietLabel: "Silencio",
      v1Notice: "<strong>Vista previa V1:</strong> el ícono con punto dorado (Wi-Fi) reserva el espacio para completar la red y la contraseña definitiva de la casa.",

      menuEyebrow: "Acceso rápido",
      menuTitle: "Todo a un toque",
      menuSub: "Toca un ícono para ver instrucciones, contraseñas o abrir el mapa.",

      addressEyebrow: "Dirección del Condominio",
      copyAddressLabel: "Copiar:",
      copyBtn: "Copiar",
      copyStreetBtn: "Calle y nº",
      copyCepBtn: "CEP",
      copyFullBtn: "Todo",
      copiedToast: "¡Copiado al portapapeles!",
      copiedStreetToast: "¡Calle y número copiados!",
      copiedCepToast: "¡CEP copiado!",
      copiedFullToast: "¡Dirección completa copiada!",
      copyPendingToast: "Este dato se completará en la próxima actualización (v1.2).",

      mapEyebrow: "Mapa de la Zona",
      mapTitle: "Playa, supermercados y panaderías",
      mapSub: "Elige una categoría o un lugar para abrir la ruta desde la casa en Google Maps.",
      filterAll: "Todos",
      filterBeach: "Playa y Centro",
      filterMarket: "Mercados",
      filterBakery: "Panaderías",
      legendHome: "Tu Casa",
      legendBeach: "Playa",
      legendCenter: "Centrinho",
      legendMarket: "Mercados",
      legendBakery: "Panaderías",
      openRoute: "Cómo llegar (Maps)",
      viewOnMap: "Ver en el mapa",
      homePinLabel: "Estás aquí",
      placesToggleTitle: "Lugares listados",
      placesExpand: "Ver lista",
      placesCollapse: "Ocultar",

      galleryEyebrow: "Conoce el espacio",
      galleryTitle: "Tu casa en Praia dos Ingleses",

      hostEyebrow: "Contacto Directo",
      hostTitle: "¿Necesitas ayuda?",
      hostText: "Ante cualquier consulta durante tu estadía, escríbele directamente a Dalva por WhatsApp. ¡Te deseamos unas excelentes vacaciones en Floripa!",
      whatsappBtn: "Escribir a Dalva por WhatsApp",
      whatsappPrefill: "¡Hola Dalva! Estoy hospedado/a en la {UNIT} (Servidão dos Lírios, 149) y tengo una consulta.",
      instagramBtn: "Seguir a @feriasemfloripa1 en Instagram",
      footerNote: "Guía Digital · Servidão dos Lírios, 149 · Praia dos Ingleses",
      emergencyShortcut: "Teléfonos de Emergencia y UPA 24 h",

      menu: {
        wifi: "Wi-Fi",
        gates: "Portones",
        jacuzzi: "Jacuzzi",
        poolTable: "Pool",
        hours: "Horarios",
        rules: "Normas",
        parking: "Cochera",
        houseTips: "Basura",
        beach: "Playa",
        markets: "Mercados",
        bakeries: "Panaderías",
        map: "Mapa",
        host: "Anfitriona",
        emergency: "Emergencias"
      },

      modals: {
        pendingTag: "Por completar · v1.2",
        confirmedTag: "Confirmado",

        wifiTitle: "Conexión Wi-Fi",
        wifiIntro: "Conéctate a la red de la casa durante toda tu estadía.",
        wifiNetworkLabel: "Red (Wi-Fi)",
        wifiPassLabel: "Contraseña",
        wifiPendingHint: "Espacio reservado para el nombre de red y la contraseña definitiva de esta casa. Una vez confirmado, podrás copiarla con un solo toque.",

        gatesTitle: "Portones y Llaves",
        pedGateTitle: "Portón Peatonal (Entrada)",
        pedGateHint: "En el teclado junto al portón, presiona primero el botón <strong>Senha</strong> y luego los números proporcionados por la anfitriona:",
        pedGateLabel: "Código numérico",
        pedGateAriaLabel: "Presiona Senha y los 6 dígitos proporcionados por la anfitriona",
        pedGateWhatsappBtn: "Pedir el código por WhatsApp",
        pedGateWhatsappPrefill: "¡Hola Dalva! Estoy hospedado/a en la {UNIT} (Servidão dos Lírios, 149) y me gustaría solicitar el código del portón peatonal.",
        pedExitTitle: "Salida a pie (desde adentro)",
        pedExitText: "Para abrir el portón peatonal desde adentro, presiona el <strong>botón en la pared frente a la segunda cochera</strong>.",
        pedExitImgAlt: "Ilustración indicando el botón metálico de salida en la pared frente a la segunda cochera",
        carGateTitle: "Portón Vehicular y Llaves",

        jacuzziTitle: "Jacuzzi Privado",
        jacuzziRulesTitle: "Normas de uso y mantenimiento",
        jacuzziRules: [
          "<strong>Uso libre durante el día</strong> para relajarse en familia; puedes combinar las funciones del control y del panel sin problema.",
          "<strong>Apagar siempre</strong> por la noche y cuando no esté en uso.",
          "<strong>Mantenimiento diario:</strong> agregar cloro por la mañana y dejar encendido el botón <strong>S2</strong> durante <strong>2 horas</strong> para filtrar el agua."
        ],
        jacuzziRemoteTitle: "Control Remoto (Master LED)",
        jacuzziRemoteButtons: [
          { key: "S2", text: "<strong>Filtro / Limpieza:</strong> se usa principalmente para filtrar y limpiar el agua (ideal para las 2 h de la mañana con cloro), y también puede usarse durante el baño." },
          { key: "S1", text: "<strong>Burbujas:</strong> activa las burbujas de aire en el agua. Se puede usar solo o junto con S2." },
          { key: "LED", text: "<strong>Luces de colores:</strong> 1 toque corto enciende y cambia de color; <strong>mantén presionado</strong> para apagar." }
        ],
        jacuzziPanelTitle: "Panel en el Borde (Sanspray 3F)",
        jacuzziPanelButtons: [
          { key: "⏻", text: "<strong>Encendido / Calefacción:</strong> déjalo encendido si deseas agua más caliente y apágalo si no necesitas calentar. <em>Consejo: botón táctil sensible, presiona suavemente.</em>" },
          { key: "+ / −", text: "<strong>Temperatura:</strong> sube o baja la temperatura mostrada en la pantalla digital." },
          { key: "Hidro", text: "<strong>Hidromasaje (ícono de chorro a la derecha):</strong> enciende y apaga los chorros de hidromasaje. Se puede combinar con el control remoto." }
        ],

        poolTitle: "Mesa de Pool / Billar",
        poolIntroTitle: "Cómo funciona la tapa protectora",
        poolIntroText: "La mesa cuenta con una <strong>tapa superior</strong> que se guarda <strong>debajo de la misma mesa</strong> mientras se utiliza para jugar.",
        poolPendingTitle: "Paso a paso y cuidados",
        poolPendingText: "Espacio reservado para las instrucciones de cómo retirar y volver a colocar la tapa con cuidado, y recomendaciones para preservar el paño y los tacos.",
        poolPhotoSlot: "Espacio reservado para fotos de la mesa tapada y abierta para jugar",

        hoursTitle: "Horarios de la Estadía",
        hoursList: [
          "<strong>Check-in:</strong> de 14:00 a 20:00 h.",
          "<strong>Check-out:</strong> hasta las 10:00 h. Al retirarte, recuerda apagar los aires acondicionados y cerrar bien puertas y ventanas.",
          "<strong>Horario de silencio:</strong> de 22:00 a 08:00 h. Agradecemos respetar el descanso de los vecinos del condominio."
        ],

        rulesTitle: "Normas de la Casa",
        rulesIntro: "¡Gracias por elegir nuestra casa de vacaciones! Para disfrutar de una estadía cómoda y agradable, ten en cuenta:",
        rulesList: [
          "<strong>Aire acondicionado:</strong> apagarlo siempre al salir de la casa o con puertas y ventanas abiertas.",
          "<strong>Baños:</strong> por favor, <strong>no arrojar papel higiénico en el inodoro</strong>; utiliza el cesto de basura para evitar obstrucciones.",
          "<strong>Horario de silencio:</strong> respetar el silencio después de las 22:00 h (hasta las 08:00 h).",
          "<strong>Capacidad y eventos:</strong> máximo 8 huéspedes. No se permiten fiestas ni eventos."
        ],

        parkingTitle: "Estacionamiento",
        parkingRules: [
          "<strong>Pasillo despejado:</strong> mantén siempre libre el pasillo de acceso del condominio para el paso de peatones.",
          "<strong>Llaves y controles:</strong> dispones de 2 juegos completos con la llave de la casa y el control remoto del portón de tu cochera."
        ],

        houseTipsTitle: "Basura",
        trashTitle: "Dónde tirar la basura",
        trashText: "Las bolsas de basura bien cerradas deben depositarse en los <strong>contenedores grandes ubicados frente al condominio</strong>.",
        trashImgAlt: "Ilustración indicando los contenedores de basura frente al condominio",
        amenitiesTitle: "Equipamiento de la casa",
        amenitiesText: "Cocina equipada, parrilla (churrasqueira), lavadero con lavarropas, sala de TV con aire acondicionado y 3 dormitorios climatizados.",

        emergencyTitle: "Emergencias y Salud",
        samu: "Ambulancia",
        fire: "Bomberos",
        police: "Policía",
        upaTitle: "Guardia Médica 24 h (UPA)",
        upaText: "El centro público de urgencias más cercano a Ingleses está en Canasvieiras (~15 min en auto).",
        callHostNote: "Ante cualquier inconveniente en la casa (agua, luz, llaves), comunícate directamente con Dalva por WhatsApp."
      }
    },

    en: {
      pageTitleSuffix: "Welcome Guide · Férias em Floripa",
      kicker: "Praia dos Ingleses · Florianópolis",
      heroTitle: "Welcome<br>Guide",
      checkInLabel: "Check-in",
      checkOutLabel: "Check-out",
      quietLabel: "Quiet Hours",
      v1Notice: "<strong>V1 Preview:</strong> the icon with a gold dot (Wi-Fi) is a placeholder awaiting the final network name and password for this house.",

      menuEyebrow: "Quick Access",
      menuTitle: "Everything at a glance",
      menuSub: "Tap any icon for instructions, access codes, or directions on the map.",

      addressEyebrow: "Condominium Address",
      copyAddressLabel: "Copy:",
      copyBtn: "Copy",
      copyStreetBtn: "Street",
      copyCepBtn: "ZIP / CEP",
      copyFullBtn: "Full",
      copiedToast: "Copied to clipboard!",
      copiedStreetToast: "Street & number copied!",
      copiedCepToast: "ZIP / CEP copied!",
      copiedFullToast: "Full address copied!",
      copyPendingToast: "This detail will be filled in on v1.2.",

      mapEyebrow: "Neighborhood Map",
      mapTitle: "Beach, supermarkets & bakeries",
      mapSub: "Filter by category or tap any spot for turn-by-turn directions from the house.",
      filterAll: "All",
      filterBeach: "Beach & Center",
      filterMarket: "Supermarkets",
      filterBakery: "Bakeries",
      legendHome: "Your House",
      legendBeach: "Beach",
      legendCenter: "Town Center",
      legendMarket: "Markets",
      legendBakery: "Bakeries",
      openRoute: "Get Directions",
      viewOnMap: "Show on map",
      homePinLabel: "You are here",
      placesToggleTitle: "Listed places",
      placesExpand: "Show list",
      placesCollapse: "Hide",

      galleryEyebrow: "Explore the Space",
      galleryTitle: "Your home in Praia dos Ingleses",

      hostEyebrow: "Host Support",
      hostTitle: "Need anything?",
      hostText: "If you have any questions during your stay, message Dalva anytime on WhatsApp. Wishing you a wonderful stay in Florianópolis!",
      whatsappBtn: "Message Dalva on WhatsApp",
      whatsappPrefill: "Hi Dalva! I'm staying at {UNIT} (Servidão dos Lírios, 149) and have a quick question.",
      instagramBtn: "Follow @feriasemfloripa1 on Instagram",
      footerNote: "Digital Guest Guide · Servidão dos Lírios, 149 · Praia dos Ingleses",
      emergencyShortcut: "Emergency Numbers & 24/7 Urgent Care",

      menu: {
        wifi: "Wi-Fi",
        gates: "Gates",
        jacuzzi: "Hot Tub",
        poolTable: "Pool Table",
        hours: "Hours",
        rules: "House Rules",
        parking: "Parking",
        houseTips: "Trash",
        beach: "Beach",
        markets: "Markets",
        bakeries: "Bakeries",
        map: "Map",
        host: "Host",
        emergency: "Emergency"
      },

      modals: {
        pendingTag: "Coming in v1.2",
        confirmedTag: "Confirmed",

        wifiTitle: "Wi-Fi Connection",
        wifiIntro: "Connect to the house Wi-Fi network throughout your stay.",
        wifiNetworkLabel: "Network (SSID)",
        wifiPassLabel: "Password",
        wifiPendingHint: "Placeholder ready for this unit's Wi-Fi network and password. Once updated, guests can copy the password with one tap.",

        gatesTitle: "Gates & Keys",
        pedGateTitle: "Pedestrian Gate (Entry)",
        pedGateHint: "On the keypad next to the gate, press the button labeled <strong>Senha</strong> first, followed by the digits provided by your host:",
        pedGateLabel: "Numeric code",
        pedGateAriaLabel: "Press Senha followed by the 6 digits provided by your host",
        pedGateWhatsappBtn: "Request code on WhatsApp",
        pedGateWhatsappPrefill: "Hi Dalva! I'm staying at {UNIT} (Servidão dos Lírios, 149) and would like the pedestrian gate access code.",
        pedExitTitle: "Exiting on Foot (From Inside)",
        pedExitText: "To open the pedestrian gate from inside, press the <strong>button on the wall in front of the second parking spot</strong>.",
        pedExitImgAlt: "Illustration showing the metallic exit button on the wall in front of the second parking spot",
        carGateTitle: "Vehicle Gate & Keys",

        jacuzziTitle: "Private Hot Tub (Jacuzzi)",
        jacuzziRulesTitle: "Usage & Daily Care",
        jacuzziRules: [
          "<strong>Free to enjoy all day</strong> — you can combine the remote and tub panel functions at the same time with no issue.",
          "<strong>Always switch off</strong> at night and whenever not in use.",
          "<strong>Daily maintenance:</strong> add chlorine in the morning and run button <strong>S2</strong> for <strong>2 hours</strong> to filter and keep the water crystal clear."
        ],
        jacuzziRemoteTitle: "Wireless Remote (Master LED)",
        jacuzziRemoteButtons: [
          { key: "S2", text: "<strong>Filter / Cleaning:</strong> mainly used to filter and clean the water (ideal for the 2-hour morning cycle with chlorine), and can also be used while soaking." },
          { key: "S1", text: "<strong>Air Bubbles:</strong> turns on the gentle air bubbles. Can be used on its own or together with S2." },
          { key: "LED", text: "<strong>Color Lights:</strong> press once briefly to turn on and cycle colors; <strong>press and hold</strong> to turn off." }
        ],
        jacuzziPanelTitle: "Tub Edge Control Panel (Sanspray 3F)",
        jacuzziPanelButtons: [
          { key: "⏻", text: "<strong>Power / Heater:</strong> leave on when you want warm water, and turn off if heating is not needed. <em>Tip: touch-sensitive button — press gently and steadily.</em>" },
          { key: "+ / −", text: "<strong>Temperature:</strong> raises or lowers the target temperature shown on the digital display." },
          { key: "Jets", text: "<strong>Hydro-Massage (spray icon on the right):</strong> turns the massage jets on/off. Can be combined with the wireless remote." }
        ],

        poolTitle: "Pool Table",
        poolIntroTitle: "About the protective cover top",
        poolIntroText: "The table comes with a <strong>removable cover top</strong> that stores neatly <strong>underneath the table</strong> while you play.",
        poolPendingTitle: "How to open, close & care tips",
        poolPendingText: "Placeholder for step-by-step instructions to remove/replace the top safely and care tips for the felt and cues.",
        poolPhotoSlot: "Placeholder for photos of the table covered and ready to play",

        hoursTitle: "Stay Hours",
        hoursList: [
          "<strong>Check-in:</strong> 2:00 PM – 8:00 PM.",
          "<strong>Check-out:</strong> by 10:00 AM. Before leaving, please turn off all A/C units and lock all doors and windows.",
          "<strong>Quiet hours:</strong> 10:00 PM – 8:00 AM. Thank you for helping keep the condominium peaceful for all neighbors."
        ],

        rulesTitle: "House Rules",
        rulesIntro: "Thank you for choosing our beach house! To ensure a smooth and relaxing stay, please follow these simple rules:",
        rulesList: [
          "<strong>Air conditioning:</strong> please switch off all A/C units whenever leaving the house or when doors/windows are open.",
          "<strong>Bathrooms:</strong> please <strong>do not flush toilet paper</strong> — use the wastebasket provided to prevent plumbing clogs.",
          "<strong>Quiet hours:</strong> please keep noise down after 10:00 PM (until 8:00 AM).",
          "<strong>Occupancy & events:</strong> maximum 8 guests. No parties or events allowed."
        ],

        parkingTitle: "Parking",
        parkingRules: [
          "<strong>Keep walkway clear:</strong> please keep the condominium access corridor unobstructed at all times for pedestrian passage.",
          "<strong>Keys & gate remotes:</strong> 2 sets with the house key and the electronic gate remote for your parking spot are available for your stay."
        ],

        houseTipsTitle: "Trash Disposal",
        trashTitle: "Where to dispose of trash",
        trashText: "Please tie trash bags securely and place them in the <strong>large bins located right in front of the condominium</strong>.",
        trashImgAlt: "Illustration showing the large trash bins in front of the condominium",
        amenitiesTitle: "Included in the house",
        amenitiesText: "Full kitchen, BBQ grill area (churrasqueira), laundry area with washing machine, air-conditioned TV room, and 3 air-conditioned bedrooms.",

        emergencyTitle: "Emergency & Urgent Care",
        samu: "Ambulance",
        fire: "Fire Dept",
        police: "Police",
        upaTitle: "24/7 Urgent Care (UPA)",
        upaText: "The nearest public 24-hour urgent care clinic for Ingleses is located in Canasvieiras (~15 min drive).",
        callHostNote: "For any urgent house issue (water, power, locks), message Dalva directly on WhatsApp."
      }
    }
  }
};
