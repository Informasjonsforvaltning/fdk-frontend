const common = {
  breadcrumbs: {
    label: "Brødsmulesti",
    home: "Heim",
  },
  footer: {
    digdirCredit: "ei teneste frå",
    languageToggleGroup: "vel språk",
    transportportal: {
      collaboration:
        "Transportportal er eit samarbeid mellom Statens vegvesen, Jernbanedirektoratet, Entur og Digitaliseringsdirektoratet.",
      searchDatasets: "Søk i datasett",
    },
  },
  header: {
    menuButton: "Meny",
    shareDataButton: "Del data",
    skipToMain: "Hopp til hovudinnhald",
    alert: {
      linkText: "Les meir på Datalandsbyen",
      closeButton: "Lukk melding",
    },
  },
  search: {
    searchButton: "Søk",
  },
  tp: {
    tagline: "Nasjonalt tilgangspunkt for veg- og transportdata",
    searchPlaceholder: 'Søk etter datasett, t.d. "kollektivtransport"',
    partnersTitle: "Eit {{link}} mellom",
    partnersTitleLink: "samarbeid",
    photoBy: "Foto av {{photographer}}",
    frontpageLinks: {
      roadAndInfrastructure: "Veg og infrastruktur",
      publicTransport: "Kollektivtransport",
      trafficAndTravelInformation: "Trafikk og reiseinformasjon",
      mobilityServices: "Mobilitetstenester",
      vehicles: "Køyretøy",
      allDatasets: "Alle datasett",
    },
  },
  mainMenu: {
    label: "Hovudmeny",
    transportportal: {
      heading: "Om Transportportal.no",
      legalHeading: "Juridisk",
      links: {
        generalInfo: "Generell informasjon",
        rolesResponsibilities: "Roller og ansvar",
        itsDirective: "ITS-direktivet og forordningar",
        news: "Nyheiter",
        offerData: "Tilby data",
        sparql: "SPARQL-søk",
        oaiPmh: "Hente data via OAI-PMH",
        declarationOfCompliance: "Samsvarserklæring",
        registrationHelp: "Hjelp til å registrere",
        reports: "Rapportar",
        community: "Datalandsbyen",
      },
    },
    about: {
      heading: "Om data.norge.no",
      links: {
        aboutUs: "Om oss",
        contactUs: "Kontakt oss",
        reports: "Rapportar og nøkkeltal",
        a11yStatement: "Tilgjengeerklæring",
        cookiePolicy: "Informasjonskapslar",
        privacyPolicy: "Personvernerklæring",
        githubFollow: "Følg oss på Github",
      },
    },
    catalogs: {
      label: "Katalogar",
      ai: {
        description: "KI-prosjekt i offentleg sektor",
        title: "Kunstig intelligens",
      },
      apis: {
        description: "Protokollar for å kommunisere med datasystem med dynamiske data og data i sanntid",
        title: "API",
      },
      datasets: {
        description: "Samlingar av strukturert data som kan lastast ned eller aksesserast via APIar",
        title: "Datasett",
      },
      heading: "Datakatalogar",
      informationModels: {
        description: "Strukturerte representasjonar av informasjon og data for datasett og APIar",
        title: "Informasjonsmodellar",
      },
      servicesEvents: {
        description:
          "Tenester som blir tilbodne av eller på vegne av offentleg sektor, og hendingar som kan utløyse slike tenester",
        title: "Tenester og hendingar",
      },
      terms: {
        description: "Definisjonar av omgrep som verksemda brukar i sine data",
        title: "Omgrep",
      },
    },
    help: {
      heading: "Hjelp og rettleiing",
      links: {
        community: "Datafellesskapet",
        technical: "Teknisk dokumentasjon",
        userGuide: "Brukerveileiing",
      },
    },
    tools: {
      heading: "Verktøy",
      links: {
        dataHunter: "Datajegeren",
        organizations: "Verksemdsoversikt",
        requestData: "Etterspør data",
        sparqlSandbox: "SPARQL-sandkasse",
      },
    },
  },
  notFound: {
    title: "404: Sida vart ikkje funnen ☹️",
    message: "Vi klarte dessverre ikkje å finne sida du bad om.",
    button: "Gå til framsida",
  },
  openDataTag: {
    label: "Opne data",
    helpTextTitle: "Omgrep",
    helpText: "Datasettet er klassifisert som allmenn tilgang og har minst éi distribuering med godkjend open lisens.",
    readMoreLinkText: "Les meir om lisensar her",
  },
  openLicenseTag: {
    label: "Open lisens",
    helpTextTitle: "Omgrep",
    helpText:
      "Dette er ein godkjend open lisens som tillèt fri bruk, deling og gjenbruk av data i samsvar med prinsippa for opne data. Desse lisensane er anerkjende for bruk i offentlege og private datasett, både nasjonalt og internasjonalt.",
    linkText: "Les meir om lisensar her",
  },
  unavailableTag: {
    label: "Ingen distribusjonar",
    helpTextTitle: "Omgrep",
    helpText:
      "Dette datasettet har ingen distribusjoner. Det betyr at kun beskrivelsen av datasettet er tilgjengelig, mens selve innholdet og dataene ennå ikke er publisert.",
  },
  mobilityDcatTag: {
    label: "MobilityDCAT",
    helpTextTitle: "Omgrepsforklaring",
    helpText:
      "Datasettet er beskrive i medhald av mobilityDCAT-AP, ein standard for beskriving av samferdsels- og mobilitetsdata",
  },
  highValueTag: {
    label: "Høg verdi",
    helpTextTitle: "Omgrepsforklaring",
    helpText:
      "Datasettet inneheld opplysningar som er særleg nyttige for næringslivet, sivilsamfunnet og/eller offentleg sektor. Merket byggjer på europeiske eller nasjonale ordningar.",
    linkText: "Les meir om merket «Høg verdi»",
  },
  unpublishedTag: {
    label: "Avpublisert",
    helpTextTitle: "Omgrepsforklaring",
    helpText:
      "Denne ressursen er avpublisert frå data.norge.no av utgjevar. Ressursen blir ikkje vedlikehalden eller oppdatert. Informasjonen kan vere utdatert og utilgjengeleg.",
    lastUpdated: "Sist oppdatert {{date}}",
  },
  general: {
    loading: "Lastar...",
    redirecting: "Videresendar...",
  },
  feedbackBanner: {
    heading: "Fann du det du leitte etter?",
    text: "{{contactLink}} med oss her, eller spør om hjelp i {{communityLink}}.",
    contactLinkText: "Ta kontakt",
    communityLinkText: "Datalandsbyen",
  },
  leavingGateway: {
    heading: "Obs! Du forlet no data.norge.no...",
    linkLabel: "Lenka du har klikka på peikar til følgjande adresse:",
    alertText:
      "Vær merksam på følgjande:\n- Destinasjonen er ikkje ein del av data.norge.no\n- Vi har ingen kontroll over innhaldet på destinasjonen\n- Melde frå om brotne lenker til det ansvarlege organet",
    abortButton: "Bli på data.norge.no",
    continueButton: "Fortsett",
    transportportal: {
      heading: "Obs! Du forlet no Transportportal.no...",
      alertText:
        "Vær merksam på følgjande:\n- Destinasjonen er ikkje ein del av Transportportal.no\n- Vi har ingen kontroll over innhaldet på destinasjonen\n- Melde frå om brotne lenker til det ansvarlege organet",
      abortButton: "Bli på Transportportal.no",
    },
  },
  consent: {
    heading: "Vi brukar statistikk for å forbetre nettstaden",
    description:
      "For å forstå korleis nettstaden blir brukt samlar vi anonym statistikk. Dette lagrar informasjon i nettlesaren din. Du vel sjølv om du vil tillate det.",
    necessaryNote:
      "Vi lagrar også nødvendig informasjon som ikkje kan veljast bort, slik at nettstaden fungerer og er trygg.",
    readMoreLinkText: "Les meir om informasjonskapslar",
    readMoreHref: "https://www.digdir.no/digdir/informasjonskapsler/707",
    acceptButton: "Godta",
    rejectButton: "Avslå",
    reopenLink: "Administrer informasjonskapslar",
  },
  aiPromoSplash: {
    heading: "Spør KI-søket vårt med naturleg språk ✨",
    examplePrefix: "Prøv t.d. ",
    exampleLinkText: "Kor mykje skog har Noreg?",
    aboutLinkText: "Les meir om KI-søket vårt her",
  },
  entities: {
    DATASET: "Datasett",
    DATA_SERVICE: "API",
    CONCEPT: "Begrep",
    INFORMATION_MODEL: "Informasjonsmodell",
    SERVICE: "Teneste",
    EVENT: "Hending",
  },
  specializedServices: {
    service: "Tenestar",
    publicService: "Offentleg teneste",
  },
  teaser: {
    openData: "Opne data",
    missingDescription: "Manglar skildring",
    llmHitTooltip: "Treff frå KI-søk",
  },
  shareDataDialog: {
    heading: "Del dine data",
    helpHeading: "Hjelp og rettleiing",
    accessLink: "Korleis få tilgang til løysingane våre",
    registration: {
      title: "Manuell registrering",
      description: "Bruk registreringsløysinga vår til å manuelt registrere datasett, API, omgrep og tenester.",
      cta: "Gå til registrering",
      getStartedLink: "Kom i gang med registrering",
      createDescriptionsLink: "Korleis lage beskrivingar i registreringsløysinga",
    },
    harvesting: {
      title: "Automatisk hausting",
      description: "Bruk hausteløysinga vår til å automatisk hauste data frå dine eigne datakatalogar.",
      cta: "Gå til hausting",
      getStartedLink: "Kom i gang med hausting",
      registerEndpointLink: "Korleis registrere endepunkt for hausting",
    },
  },
};

export default common;
