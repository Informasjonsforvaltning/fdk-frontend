const common = {
  breadcrumbs: {
    label: "Brødsmulesti",
    home: "Hjem",
  },
  footer: {
    digdirCredit: "en tjeneste fra",
    languageToggleGroup: "velg språk",
    transportportal: {
      collaboration:
        "Transportportal er et samarbeid mellom Statens vegvesen, Jernbanedirektoratet, Entur og Digitaliseringsdirektoratet.",
      searchDatasets: "Søk i datasett",
    },
  },
  header: {
    menuButton: "Meny",
    shareDataButton: "Del data",
    skipToMain: "Hopp til hovedinnhold",
    alert: {
      linkText: "Les mer på Datalandsbyen",
      closeButton: "Lukk melding",
    },
  },
  search: {
    searchButton: "Søk",
  },
  tp: {
    tagline: "Nasjonalt tilgangspunkt for veg- og transportdata",
    searchPlaceholder: 'Søk etter datasett, f.eks. "kollektivtransport"',
    partnersTitle: "Et {{link}} mellom",
    partnersTitleLink: "samarbeid",
    photoBy: "Foto av {{photographer}}",
    frontpageLinks: {
      roadAndInfrastructure: "Veg og infrastruktur",
      publicTransport: "Kollektivtransport",
      trafficAndTravelInformation: "Trafikk og reiseinformasjon",
      mobilityServices: "Mobilitetstjenester",
      vehicles: "Kjøretøy",
      allDatasets: "Alle datasett",
    },
  },
  mainMenu: {
    label: "Hovedmeny",
    transportportal: {
      heading: "Om Transportportal.no",
      legalHeading: "Juridisk",
      links: {
        generalInfo: "Generell informasjon",
        rolesResponsibilities: "Roller og ansvar",
        itsDirective: "ITS-direktivet og forordninger",
        news: "Nyheter",
        offerData: "Tilby data",
        sparql: "SPARQL-søk",
        oaiPmh: "Hente data via OAI-PMH",
        declarationOfCompliance: "Samsvarserklæring",
        registrationHelp: "Hjelp til å registrere",
        reports: "Rapporter",
        community: "Datalandsbyen",
      },
    },
    about: {
      heading: "Om data.norge.no",
      links: {
        aboutUs: "Om oss",
        contactUs: "Kontakt oss",
        reports: "Rapporter og nøkkeltall",
        a11yStatement: "Tilgjengelighetserklæring",
        cookiePolicy: "Informasjonskapsler",
        privacyPolicy: "Personvernerklæring",
        githubFollow: "Følg oss på Github",
      },
    },
    catalogs: {
      label: "Kataloger",
      ai: {
        description: "KI-prosjekter i offentlig sektor",
        title: "Kunstig intelligens",
      },
      apis: {
        description: "Protokoller for å kommunisere med datasystemer med dynamisk data og data i sanntid",
        title: "API-er",
      },
      datasets: {
        description: "Samlinger av strukturert data som kan lastes ned eller aksesseres via APIer",
        title: "Datasett",
      },
      heading: "Datakataloger",
      informationModels: {
        description: "Strukturerte representasjoner av informasjon og data for datasett og APIer",
        title: "Informasjonsmodeller",
      },
      servicesEvents: {
        description:
          "Tjenester som tilbys av eller på vegne av offentlig sektor, og hendelser som kan utløse slike tjenester",
        title: "Tjenester og hendelser",
      },
      terms: {
        description: "Definisjoner av begreper som virksomheten bruker i sine data",
        title: "Begreper",
      },
    },
    help: {
      heading: "Hjelp og veiledning",
      links: {
        community: "Datalandsbyen",
        technical: "Teknisk dokumentasjon",
        userGuide: "Brukerveiledning",
      },
    },
    tools: {
      heading: "Verktøy",
      links: {
        dataHunter: "Datajegeren",
        organizations: "Virksomhetsoversikt",
        requestData: "Etterspør data",
        sparqlSandbox: "SPARQL-sandkasse",
      },
    },
  },
  notFound: {
    title: "404: Siden ble ikke funnet ☹️",
    message: "Vi klarte dessverre ikke å finne siden du ba om.",
    button: "Gå til forsiden",
  },
  openDataTag: {
    label: "Åpne data",
    helpTextTitle: "Begrepsforklaring",
    helpText: "Datasettet er klassifisert som allmenn tilgang og har minst 1 distribusjon med godkjent åpen lisens.",
    readMoreLinkText: "Les mer om lisenser her",
  },
  openLicenseTag: {
    label: "Åpen lisens",
    helpTextTitle: "Begrepsforklaring",
    helpText:
      "Dette er en godkjent åpen lisens som tillater fri bruk, deling og gjenbruk av data i samsvar med åpne data-prinsipper. Disse lisensene er anerkjent for bruk i offentlige og private datasett, både nasjonalt og internasjonalt.",
    linkText: "Les mer om lisenser her",
  },
  unavailableTag: {
    label: "Ingen distribusjoner",
    helpTextTitle: "Begrepsforklaring",
    helpText:
      "Dette datasettet har ingen distribusjoner. Det betyr at kun beskrivelsen av datasettet er tilgjengelig, mens selve innholdet og dataene ennå ikke er publisert.",
  },
  mobilityDcatTag: {
    label: "MobilityDCAT",
    helpTextTitle: "Begrepsforklaring",
    helpText:
      "Datasettet er beskrevet i henhold til mobilityDCAT-AP, en standard for beskrivelse av samferdsels- og mobilitetsdata.",
  },
  highValueTag: {
    label: "Høy verdi",
    helpTextTitle: "Begrepsforklaring",
    helpText:
      "Datasettet inneholder opplysninger som er særlig nyttige for næringslivet, sivilsamfunnet og/eller offentlig sektor. Merket bygger på europeiske eller nasjonale ordninger.",
    linkText: "Les mer om merket «Høy verdi»",
  },
  unpublishedTag: {
    label: "Avpublisert",
    helpTextTitle: "Begrepsforklaring",
    helpText:
      "Denne ressursen er avpublisert fra data.norge.no av utgiver. Ressursen blir ikke vedlikeholdt eller oppdatert. Informasjonen kan være utdatert og utilgjengelig.",
    lastUpdated: "Sist oppdatert {{date}}",
  },
  general: {
    loading: "Laster...",
    redirecting: "Videresender...",
  },
  feedbackBanner: {
    heading: "Finner du det du leter etter?",
    text: "{{contactLink}} med oss her, eller spør om hjelp i {{communityLink}}.",
    contactLinkText: "Ta kontakt",
    communityLinkText: "Datalandsbyen",
  },
  leavingGateway: {
    heading: "Obs! Du forlater nå data.norge.no...",
    linkLabel: "Lenken du har klikket på peker til følgende adresse:",
    alertText:
      "Vær obs på følgende:\n- Destinasjonen er ikke en del av data.norge.no\n- Vi har ingen kontroll over innholdet på destinasjonen\n- Meld fra om brutte lenker til den ansvarlige virksomheten",
    abortButton: "Bli på data.norge.no",
    continueButton: "Fortsett",
    transportportal: {
      heading: "Obs! Du forlater nå Transportportal.no...",
      alertText:
        "Vær obs på følgende:\n- Destinasjonen er ikke en del av Transportportal.no\n- Vi har ingen kontroll over innholdet på destinasjonen\n- Meld fra om brutte lenker til den ansvarlige virksomheten",
      abortButton: "Bli på Transportportal.no",
    },
  },
  consent: {
    heading: "Vi bruker statistikk for å forbedre nettstedet",
    description:
      "For å forstå hvordan nettstedet brukes samler vi anonym statistikk. Dette lagrer informasjon i nettleseren din. Du velger selv om du vil tillate det.",
    necessaryNote:
      "Vi lagrer også nødvendig informasjon som ikke kan velges bort, slik at nettstedet fungerer og er trygt.",
    readMoreLinkText: "Les mer om informasjonskapsler",
    readMoreHref: "https://www.digdir.no/digdir/informasjonskapsler/707",
    acceptButton: "Godta",
    rejectButton: "Avslå",
    reopenLink: "Administrer informasjonskapsler",
  },
  aiPromoSplash: {
    heading: "Spør vårt KI-søk med naturlig språk ✨",
    examplePrefix: "Prøv f.eks. ",
    exampleLinkText: "Hvor mye skog har Norge?",
    aboutLinkText: "Les mer om vårt KI-søk her",
  },
  entities: {
    DATASET: "Datasett",
    DATA_SERVICE: "API",
    CONCEPT: "Begrep",
    INFORMATION_MODEL: "Informasjonsmodell",
    SERVICE: "Tjeneste",
    EVENT: "Hendelse",
  },
  specializedServices: {
    service: "Tjenester",
    publicService: "Offentlig tjeneste",
  },
  teaser: {
    openData: "Åpne data",
    missingDescription: "Mangler beskrivelse",
    llmHitTooltip: "Treff fra KI-søk",
  },
  shareDataDialog: {
    heading: "Del dine data",
    helpHeading: "Hjelp og veiledning",
    accessLink: "Hvordan få tilgang til våre løsninger",
    registration: {
      title: "Manuell registrering",
      description: "Bruk vår registreringsløsning til å manuelt registrere datasett, API, begreper og tjenester.",
      cta: "Gå til registrering",
      getStartedLink: "Kom i gang med registrering",
      createDescriptionsLink: "Hvordan lage beskrivelser i registreringsløsningen",
    },
    harvesting: {
      title: "Automatisk høsting",
      description: "Bruk vår høsteløsning til å automatisk høste data fra dine egne datakataloger.",
      cta: "Gå til høsting",
      getStartedLink: "Kom i gang med høsting",
      registerEndpointLink: "Hvordan registrere endepunkt for høsting",
    },
  },
};

export default common;
