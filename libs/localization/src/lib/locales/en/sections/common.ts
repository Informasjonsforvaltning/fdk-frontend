const common = {
  breadcrumbs: {
    label: "Breadcrumbs",
    home: "Home",
  },
  footer: {
    digdirCredit: "a service from",
    languageToggleGroup: "select language",
    transportportal: {
      collaboration:
        "Transportportal is a collaboration between the Norwegian Public Roads Administration, the Norwegian Railway Directorate, Entur and the Norwegian Digitalisation Agency.",
      searchDatasets: "Search datasets",
    },
  },
  header: {
    menuButton: "Menu",
    shareDataButton: "Share data",
    skipToMain: "Skip to main content",
    alert: {
      linkText: "Read more at Datalandsbyen",
      closeButton: "Close message",
    },
  },
  search: {
    searchButton: "Search",
  },
  tp: {
    tagline: "National access point for road and transport data",
    searchPlaceholder: 'Search for datasets, e.g. "public transport"',
    partnersTitle: "A {{link}} between",
    partnersTitleLink: "collaboration",
    photoBy: "Photo by {{photographer}}",
    frontpageLinks: {
      roadAndInfrastructure: "Road and infrastructure",
      publicTransport: "Public transport",
      trafficAndTravelInformation: "Traffic and travel information",
      mobilityServices: "Mobility services",
      vehicles: "Vehicles",
      allDatasets: "All datasets",
    },
  },
  mainMenu: {
    label: "Main menu",
    transportportal: {
      heading: "About Transportportal.no",
      legalHeading: "Legal",
      links: {
        generalInfo: "General information",
        rolesResponsibilities: "Roles and responsibilities",
        itsDirective: "The ITS Directive and regulations",
        news: "News",
        offerData: "Offer data",
        sparql: "SPARQL search",
        oaiPmh: "Fetch data via OAI-PMH",
        declarationOfCompliance: "Declaration of compliance",
        registrationHelp: "Help with registration",
        reports: "Reports",
        community: "Datalandsbyen",
      },
    },
    about: {
      heading: "About data.norge.no",
      links: {
        aboutUs: "About us",
        contactUs: "Contact us",
        reports: "Reports & key figures",
        a11yStatement: "Accesibility statement",
        cookiePolicy: "Cookie policy",
        privacyPolicy: "Privacy policy",
        githubFollow: "Follow us on Github",
      },
    },
    catalogs: {
      label: "Catalogs menu",
      ai: {
        description: "AI projects in the public sector",
        title: "Artificial Intelligence",
      },
      apis: {
        description: "Communication protocols for data systems with dynamic and realtime data",
        title: "APIs",
      },
      datasets: {
        description: "Collections of structured data that can be downloaded or accessed through APIs",
        title: "Datasets",
      },
      heading: "Data catalogs",
      informationModels: {
        description: "Structured representations of information and data for datasets and APIs",
        title: "Information Models",
      },
      servicesEvents: {
        description: "Services provided by or on behalf of the public sector and events that may trigger such services",
        title: "Services and events",
      },
      terms: {
        description: "Definitions of concepts that the organization uses in its data",
        title: "Concepts",
      },
    },
    help: {
      heading: "Help and guidance",
      links: {
        community: "Community",
        technical: "Technical documentation",
        userGuide: "User guide",
      },
    },
    tools: {
      heading: "Tools",
      links: {
        dataHunter: "Data Hunter",
        organizations: "Organizations",
        requestData: "Request data",
        sparqlSandbox: "SPARQL sandbox",
      },
    },
  },
  notFound: {
    title: "404: Page Not Found ☹️",
    message: "Unfortunately, we couldn't find the page you requested.",
    button: "Go to the homepage",
  },
  openDataTag: {
    label: "Open data",
    helpTextTitle: "Explanation",
    helpText:
      "The dataset is classified as public access and has at least one distribution with an approved open license.",
    readMoreLinkText: "Read more about licenses here",
  },
  openLicenseTag: {
    label: "Open license",
    helpTextTitle: "Explanation",
    helpText:
      "This is a valid open license that allows free use, sharing, and reuse of data in compliance with open data principles. These licenses are recognized for use in public and private datasets, both nationally and internationally.",
    linkText: "Read more about licenses here",
  },
  unavailableTag: {
    label: "No distributions",
    helpTextTitle: "Explanation",
    helpText:
      "Dette datasettet har ingen distribusjoner. Det betyr at kun beskrivelsen av datasettet er tilgjengelig, mens selve innholdet og dataene ennå ikke er publisert.",
  },
  mobilityDcatTag: {
    label: "MobilityDCAT",
    helpTextTitle: "Explanation",
    helpText: "The dataset is described in accordance to mobilityDCAT, a standardization for mobility data.",
  },
  highValueTag: {
    label: "High value",
    helpTextTitle: "Explanation",
    helpText:
      "The dataset contains information that is particularly useful for businesses, civil society and/or the public sector. The label is based on European or national schemes.",
    linkText: "Read more about the «High value» label",
  },
  unpublishedTag: {
    label: "Unpublished",
    helpTextTitle: "Explanation",
    helpText:
      "This resource has been unpublished from data.norge.no by the publisher. The resource is no longer maintained or updated. The information may be outdated and unavailable.",
    lastUpdated: "Last updated {{date}}",
  },
  general: {
    loading: "Loading...",
    redirecting: "Redirecting...",
  },
  feedbackBanner: {
    heading: "Did you find what you were looking for?",
    text: "You can {{contactLink}} here, or ask for help in our {{communityLink}}.",
    contactLinkText: "contact us",
    communityLinkText: "Community",
  },
  leavingGateway: {
    heading: "Caution! You are now leaving data.norge.no...",
    linkLabel: "The link you clicked points to the following address:",
    alertText:
      "Please be aware of the following:\n- The destination is not part of data.norge.no\n- We have no control over the content at the destination\n- Report broken links to the responsible organization",
    abortButton: "Stay on data.norge.no",
    continueButton: "Continue",
    transportportal: {
      heading: "Caution! You are now leaving Transportportal.no...",
      alertText:
        "Please be aware of the following:\n- The destination is not part of Transportportal.no\n- We have no control over the content at the destination\n- Report broken links to the responsible organization",
      abortButton: "Stay on Transportportal.no",
    },
  },
  consent: {
    heading: "We use statistics to improve this website",
    description:
      "To understand how the website is used, we collect anonymous statistics. This stores information in your browser. You decide whether to allow it.",
    necessaryNote:
      "We also store necessary information that cannot be turned off, so the website works and stays secure.",
    readMoreLinkText: "Read more about cookies",
    readMoreHref: "https://www.digdir.no/digdir/informasjonskapsler/707",
    acceptButton: "Accept",
    rejectButton: "Reject",
    reopenLink: "Manage cookies",
  },
  aiPromoSplash: {
    heading: "Ask our AI search using natural language ✨",
    examplePrefix: "Try e.g. ",
    exampleLinkText: "How much forest does Norway have?",
    aboutLinkText: "Read more about our AI search here",
  },
  entities: {
    DATASET: "Dataset",
    DATA_SERVICE: "API",
    CONCEPT: "Concept",
    INFORMATION_MODEL: "Information model",
    SERVICE: "Service",
    EVENT: "Event",
  },
  specializedServices: {
    service: "Service",
    publicService: "Public service",
  },
  teaser: {
    openData: "Open data",
    missingDescription: "Missing description",
    llmHitTooltip: "Result from AI search",
  },
  shareDataDialog: {
    heading: "Share your data",
    helpHeading: "Help and guidance",
    accessLink: "How to get access to our solutions",
    registration: {
      title: "Manual registration",
      description: "Use our registration solution to manually register datasets, APIs, concepts and services.",
      cta: "Go to registration",
      getStartedLink: "Get started with registration",
      createDescriptionsLink: "How to create descriptions in the registration solution",
    },
    harvesting: {
      title: "Automatic harvesting",
      description: "Use our harvesting solution to automatically harvest data from your own data catalogs.",
      cta: "Go to harvesting",
      getStartedLink: "Get started with harvesting",
      registerEndpointLink: "How to register an endpoint for harvesting",
    },
  },
};

export default common;
