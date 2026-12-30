const en = {
  lang: 'en',
  base: '/',
  otherLanguage: { lang: 'fr', base: '/fr/', label: 'FR', title: 'Version française' },
  title: 'Addok — The open-source address search engine',
  description:
    'Addok turns an address into coordinates, and back, even with typos. It is open source and runs on your own servers.',
  image: 'Addok, the open-source address search engine',
  header: {
    newRelease: 'New release',
    announcement: 'Addok 1.4 is out',
    announcementLink: "See what's new",
    home: 'Addok home',
    openMenu: 'Open menu',
    mainNavigation: 'Main navigation',
    engine: 'Engine',
    release: "What's new",
    benchmarks: 'Benchmarks',
    blog: 'Blog',
    support: 'Support',
    docs: 'Docs'
  },
  footer: {
    tagline: 'The open-source address search engine.',
    documentation: 'Documentation',
    community: 'Community',
    license: 'MIT License',
    contributors: '© Addok contributors',
    legal: 'Legal notice',
    builtBy: 'Built by an open-source community.',
    publisher: 'Site published by'
  },
  hero: {
    overline: 'Open source · MIT license',
    heading: 'The <span>address</span> search engine.',
    text: 'Addok turns an address into coordinates, and back, even with typos. Fast and accurate, it runs on your own servers. Proven at national scale.',
    install: 'Install Addok',
    documentation: 'Read the documentation',
    meta: ['<b>Self-hosted</b> by design', '<b>Extensible</b> with plugins']
  },
  playground: {
    title: 'Try Addok',
    data: 'Base Adresse Nationale',
    placeholder: 'Search for an address in France',
    examples: [
      { title: 'With typos', text: '10 ru de rivolli pari', q: '10 ru de rivolli pari' },
      { title: 'Around the map', text: 'the nearest “rue de la mairie”', q: 'rue de la mairie', center: [6.1294, 45.8992], zoom: 11 },
      { title: 'Reverse geocoding', text: 'the addresses around a point of the map', center: [7.74925, 48.58125], zoom: 16, lat: 48.58125, lon: 7.74925 }
    ],
    wholeAreaButton: 'Whole of France',
    open: 'Open the answer of the API',
    time: 'Time until the answer, network included',
    messages: {
      start: 'Type an address, or try an example:',
      expand: 'Expand',
      reduce: 'Reduce',
      score: 'Score, from 0 to 1',
      noResult: 'No address found.',
      clickMap: 'Click on the map to get the addresses around',
      nearest: 'The nearest addresses, up to {distance} from the point you clicked:',
      noAddress: 'No address within {distance} of this point.',
      tooMany: 'Too many searches in a short time. Try again in a moment.',
      unavailable: 'The demo is not responding right now. Try again later.',
      wholeArea: 'Search in the whole of France',
      aroundPlace: 'Search around this point',
      searchAround: 'Search around this point',
      map: {
        'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + scroll to zoom the map',
        'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + scroll to zoom the map',
        'CooperativeGesturesHandler.MobileHelpText': 'Use two fingers to move the map'
      }
    }
  },
  users: {
    title: 'Used by',
    geoplateforme: { name: 'Géoplateforme', text: 'IGN’s geocoder, which took over from the API Adresse.' },
    nexsis: { name: 'NexSIS 18-112', text: 'The information system of the French fire and rescue services.' },
    link: 'Do you use Addok? Tell us'
  },
  engine: {
    overline: 'The engine',
    heading: 'What Addok does',
    text: 'Addok indexes your addresses in Redis, then answers searches through an HTTP API. It is written in Python.',
    search: {
      title: 'Search',
      text: 'Tolerance to typos, autocomplete, processing specific to each language and configurable ranking.'
    },
    geographic: {
      title: 'Location and filters',
      text: 'Results near a point first, reverse geocoding, filters on your own fields.'
    },
    anywhere: {
      title: 'Data and plugins',
      text: 'Your data, on your servers, and plugins to adapt the engine.'
    }
  },
  release: {
    overline: 'Latest release',
    heading: "What's new in Addok 1.4",
    text: 'Better geographical relevance. Nearly twice as many searches per minute. A more resilient engine for production deployments.',
    reverse: {
      title: 'Reverse geocoding, extended.',
      text: 'Find the closest addresses up to 10 km away and return the nearest house numbers, even along the same street.'
    },
    relevance: {
      letters: 'letters instead of 9',
      title: 'The right street, much sooner.',
      text: 'With the position of the user, the right street or locality appears after a median of 4 letters, instead of 9 with 1.3.2. And a misspelled name comes first 9 times out of 10, up from 1 in 10.'
    },
    performance: {
      title: 'Far more searches on the same machine.',
      text: 'From 17,000 to 32,000 everyday searches per minute between 1.3.2 and 1.4, on all the addresses in France. 99% are answered in under 61 ms, down from 378 ms.',
      link: 'Run the benchmark yourself'
    },
    operations: {
      label: 'Operations',
      title: 'In production.',
      text: 'Redis TLS and authentication, stronger health checks, deterministic results across processes and an updated Python stack.',
      tags: ['TLS', '/health', 'Python 3.10+']
    },
    article: 'Read the article on 1.4',
    changelog: 'Read the changelog'
  },
  benchmarks: {
    overline: 'Performance & quality',
    heading: 'Measure quality and speed',
    text: 'Good geocoding is more than raw throughput. The new benchmark suite evaluates quality and response times on the addresses of the French Base Adresse Nationale.',
    link: 'Explore the benchmark suite',
    toolkit: 'Benchmark toolkit',
    reproducible: 'Reproducible',
    compare: '# Compare two versions',
    metrics: [
      { title: 'Result relevance', text: 'Top result, rank and missing matches' },
      { title: 'Response times', text: 'Latency and slow-query investigation' },
      { title: 'Autocomplete quality', text: 'Find the right answer while typing' },
      { title: 'Load testing', text: 'Compare across worker counts' }
    ]
  },
  start: {
    overline: 'Get started',
    heading: 'Install Addok',
    text: 'Install the engine, index your own address dataset and start serving queries. For the addresses in France, a guide gives the data and the configuration.',
    installation: 'Installation documentation',
    france: 'Guide for French addresses',
    terminal: 'Terminal',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select code to copy',
    install: '# Install the engine',
    index: '# Index your address data',
    serve: '# Start the server',
    requires: 'Requires Python and Redis',
    fullDocumentation: 'Full documentation'
  },
  community: {
    overline: 'Open source, for the long run',
    heading: 'Contribute to Addok',
    text: 'Addok is a community project, published under the MIT license. Contribute code, share use cases or help improve the engine.',
    contribute: 'Contribute on GitHub',
    forum: 'Community forum',
    roadmap: [
      { version: '1.4', text: 'Released' },
      { version: '1.5', text: 'Planned development' },
      { version: '2.0', text: 'Architecture exploration' }
    ]
  },
  services: {
    overline: 'Professional services',
    heading: 'Get support',
    text: 'Living Data, a maintainer and longstanding contributor to Addok, offers technical expertise for production deployments, integration and custom development.',
    fundingTitle: 'Fund Addok',
    funding: 'A feature, a fix or the maintenance of the project: if Addok is useful to you, you can fund its development.',
    link: 'Contact Living Data',
    note: 'Addok remains fully open source.'
  },
  legal: {
    title: 'Legal notice',
    description: 'Publisher, publication director and host of the Addok website.',
    sections: [
      {
        title: 'Publisher of the site',
        lines: [
          'Living Data, a French simplified joint-stock company (SAS) with a capital of €1,100.',
          'Registered office: 55 bis Grand’Rue, 57050 Lorry-lès-Metz, France.',
          'Metz trade and companies register (RCS) no. 813 600 889.',
          'EU VAT number: FR21813600889.',
          'Contact: <a href="mailto:contact@livingdata.co">contact@livingdata.co</a>'
        ]
      },
      { title: 'Publication director', lines: ['Jérôme Desboeufs, president of Living Data.'] },
      {
        title: 'Hosting',
        lines: [
          'The site is hosted by GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
          'The demo instance is hosted by Scaleway SAS, 8 rue de la Ville-l’Évêque, 75008 Paris, France.'
        ]
      },
      {
        title: 'A community project',
        lines: [
          'Addok is free software, developed by its contributors and published under the <a href="https://github.com/addok/addok/blob/main/LICENSE">MIT license</a>.',
          'Living Data publishes this site and is legally responsible for it. This gives it no particular right over Addok, which remains a community project.'
        ]
      }
    ]
  },
  blog: {
    title: 'Blog',
    description: 'Releases, technical articles and news of Addok.',
    overline: 'News',
    draft: 'Draft',
    back: 'All articles'
  }
}

export default en
export type Strings = typeof en
