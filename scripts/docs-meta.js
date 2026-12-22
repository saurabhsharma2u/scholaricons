'use strict';

/**
 * Metadata for all 110 base icons (220 including -square variants) in Scholaricons.
 * Used by scripts/build-docs.js to generate crawlable HTML, per-icon pages,
 * related-icon links, and llms-full.txt.
 */
const BASE_META = {
  'academia': {
    name: 'Academia.edu',
    category: 'Research Profiles',
    description: 'Academia.edu, a commercial academic social networking platform for sharing research papers and tracking citations.'
  },
  'acclaim': {
    name: 'Acclaim (Credly)',
    category: 'Identifiers & Credentials',
    description: 'Acclaim (now Credly), a digital credentialing and open-badges platform used by universities and professional societies.'
  },
  'acm': {
    name: 'ACM',
    category: 'Publishers & Societies',
    description: 'the Association for Computing Machinery (ACM), the international learned society for computing.'
  },
  'acmdl': {
    name: 'ACM Digital Library',
    category: 'Publishers & Societies',
    description: 'the ACM Digital Library, the full-text collection of computing journals, proceedings, and newsletters published by ACM.'
  },
  'ads': {
    name: 'NASA ADS',
    category: 'Preprints & Repositories',
    description: 'the SAO/NASA Astrophysics Data System (ADS), a digital library portal for researchers in astronomy and physics.'
  },
  'africarxiv': {
    name: 'AfricArXiv',
    category: 'Preprints & Repositories',
    description: 'AfricArXiv, a community-led digital archive for African research and preprints.'
  },
  'archive': {
    name: 'Internet Archive',
    category: 'Preprints & Repositories',
    description: 'the Internet Archive, a non-profit digital library preserving websites, books, datasets, and scholarly materials.'
  },
  'arxiv': {
    name: 'arXiv',
    category: 'Preprints & Repositories',
    description: 'arXiv, the open-access preprint repository for physics, mathematics, computer science, quantitative biology, and related fields.'
  },
  'biorxiv': {
    name: 'bioRxiv',
    category: 'Preprints & Repositories',
    description: 'bioRxiv, the open-access preprint server for the biological sciences operated by Cold Spring Harbor Laboratory.'
  },
  'ceur': {
    name: 'CEUR-WS',
    category: 'Publishers & Societies',
    description: 'CEUR Workshop Proceedings (CEUR-WS), an open-access publication service for computer science workshop proceedings.'
  },
  'ciencia-vitae': {
    name: 'Ciência Vitae',
    category: 'Research Profiles',
    description: 'Ciência Vitae, the Portuguese national curriculum vitae and researcher profile management platform.'
  },
  'clarivate': {
    name: 'Clarivate',
    category: 'Publishers & Societies',
    description: 'Clarivate, the analytics and scholarly information provider behind Web of Science and Journal Citation Reports.'
  },
  'closed-access': {
    name: 'Closed Access',
    category: 'Open Science & Badges',
    description: 'closed-access publications, indicating articles or datasets that require a subscription or purchase to read.'
  },
  'conversation': {
    name: 'The Conversation',
    category: 'Research Communities',
    description: 'The Conversation, an independent news and commentary outlet authored by academics and researchers.'
  },
  'coursera': {
    name: 'Coursera',
    category: 'Tools & Platforms',
    description: 'Coursera, an online learning platform offering university courses, specializations, and degree programs.'
  },
  'crossref': {
    name: 'Crossref',
    category: 'Identifiers & Credentials',
    description: 'Crossref, a non-profit DOI registration agency that links scholarly publications, citations, and metadata.'
  },
  'cv': {
    name: 'Curriculum Vitae (CV)',
    category: 'Research Profiles',
    description: 'an academic curriculum vitae (CV), commonly linked from researcher homepages and lab directories.'
  },
  'datacite': {
    name: 'DataCite',
    category: 'Identifiers & Credentials',
    description: 'DataCite, a global non-profit organization that provides persistent DOIs for research data and other outputs.'
  },
  'dataverse': {
    name: 'Dataverse',
    category: 'Preprints & Repositories',
    description: 'Dataverse, an open-source research data repository software platform used by universities and research institutions.'
  },
  'dblp': {
    name: 'dblp',
    category: 'Publishers & Societies',
    description: 'the dblp computer science bibliography, an open bibliographic database indexing major computer science journals and conferences.'
  },
  'depsy': {
    name: 'Depsy',
    category: 'Tools & Platforms',
    description: 'Depsy, a project that tracked the scholarly impact of research software packages and citations.'
  },
  'doi': {
    name: 'DOI',
    category: 'Identifiers & Credentials',
    description: 'Digital Object Identifiers (DOIs), persistent handles used to uniquely identify scholarly articles, datasets, and reports.'
  },
  'dryad': {
    name: 'Dryad',
    category: 'Preprints & Repositories',
    description: 'Dryad, a curated general-purpose open data repository for research data underlying scientific publications.'
  },
  'elsevier': {
    name: 'Elsevier',
    category: 'Publishers & Societies',
    description: 'Elsevier, an international academic publisher of scientific, technical, and medical journals and books.'
  },
  'figshare': {
    name: 'figshare',
    category: 'Preprints & Repositories',
    description: 'figshare, an online open-access repository where researchers preserve and share figures, datasets, and media.'
  },
  'google-scholar': {
    name: 'Google Scholar',
    category: 'Research Profiles',
    description: 'Google Scholar, the academic search engine and researcher citation profile service.'
  },
  'hal': {
    name: 'HAL',
    category: 'Preprints & Repositories',
    description: 'HAL (Hyper Articles en Ligne), the French national open-access archive for scholarly documents and theses.'
  },
  'hypothesis': {
    name: 'Hypothes.is',
    category: 'Tools & Platforms',
    description: 'Hypothes.is, an open web annotation tool used for collaborative peer review, reading groups, and scholarly commentary.'
  },
  'ideas-repec': {
    name: 'IDEAS / RePEc',
    category: 'Preprints & Repositories',
    description: 'IDEAS / RePEc (Research Papers in Economics), a bibliographic database and working-paper archive for economics.'
  },
  'ieee': {
    name: 'IEEE',
    category: 'Publishers & Societies',
    description: 'the Institute of Electrical and Electronics Engineers (IEEE), the professional society and publisher for engineering and computing.'
  },
  'impactstory': {
    name: 'Impactstory',
    category: 'Research Profiles',
    description: 'Impactstory, an open-source altmetrics and researcher profile service created by OurResearch.'
  },
  'inaturalist': {
    name: 'iNaturalist',
    category: 'Research Communities',
    description: 'iNaturalist, a citizen-science biodiversity network and observation database used in ecology and taxonomy.'
  },
  'inpn': {
    name: 'INPN',
    category: 'Preprints & Repositories',
    description: 'the Inventaire National du Patrimoine Naturel (INPN), the French national biodiversity and natural heritage inventory.'
  },
  'inspire': {
    name: 'INSPIRE-HEP',
    category: 'Preprints & Repositories',
    description: 'INSPIRE-HEP, the open-access literature and citation database for high-energy physics.'
  },
  'isidore': {
    name: 'ISIDORE',
    category: 'Preprints & Repositories',
    description: 'ISIDORE, a scholarly search and enrichment platform for the humanities and social sciences.'
  },
  'isni': {
    name: 'ISNI',
    category: 'Identifiers & Credentials',
    description: 'the International Standard Name Identifier (ISNI), an ISO standard identifier for researchers, contributors, and organizations.'
  },
  'jstor': {
    name: 'JSTOR',
    category: 'Publishers & Societies',
    description: 'JSTOR, a digital library of academic journals, books, and primary sources across the humanities and sciences.'
  },
  'lattes': {
    name: 'Plataforma Lattes',
    category: 'Research Profiles',
    description: 'Plataforma Lattes, the Brazilian national curriculum vitae and research group database maintained by CNPq.'
  },
  'mathoverflow': {
    name: 'MathOverflow',
    category: 'Research Communities',
    description: 'MathOverflow, a question-and-answer community for research-level mathematicians.'
  },
  'mendeley': {
    name: 'Mendeley',
    category: 'Tools & Platforms',
    description: 'Mendeley, a reference manager and academic collaboration network.'
  },
  'moodle': {
    name: 'Moodle',
    category: 'Tools & Platforms',
    description: 'Moodle, an open-source learning management system widely used by universities and schools.'
  },
  'mtmt': {
    name: 'MTMT',
    category: 'Research Profiles',
    description: 'MTMT (Magyar Tudományos Művek Tára), the Hungarian national database of scholarly works and citations.'
  },
  'nakala': {
    name: 'NAKALA',
    category: 'Preprints & Repositories',
    description: 'NAKALA, a humanities and social sciences research data repository operated by Huma-Num.'
  },
  'obp': {
    name: 'Open Book Publishers',
    category: 'Publishers & Societies',
    description: 'Open Book Publishers (OBP), an independent open-access academic book publisher.'
  },
  'open-access': {
    name: 'Open Access',
    category: 'Open Science & Badges',
    description: 'open-access publishing, denoting scholarly outputs that are freely available to read and reuse.'
  },
  'open-data': {
    name: 'Open Data',
    category: 'Open Science & Badges',
    description: 'the Open Data badge, recognizing research studies whose underlying data are publicly archived.'
  },
  'open-materials': {
    name: 'Open Materials',
    category: 'Open Science & Badges',
    description: 'the Open Materials badge, recognizing studies whose experimental materials and protocols are publicly shared.'
  },
  'openalex': {
    name: 'OpenAlex',
    category: 'Identifiers & Credentials',
    description: 'OpenAlex, a free and open catalog of scholarly papers, authors, institutions, venues, and citations.'
  },
  'openedition': {
    name: 'OpenEdition',
    category: 'Publishers & Societies',
    description: 'OpenEdition, an electronic publishing infrastructure for humanities and social sciences journals, books, and blogs.'
  },
  'orcid': {
    name: 'ORCID',
    category: 'Identifiers & Credentials',
    description: 'ORCID (Open Researcher and Contributor ID), the persistent digital identifier that distinguishes individual researchers.'
  },
  'osf': {
    name: 'OSF',
    category: 'Preprints & Repositories',
    description: 'the Open Science Framework (OSF), a free open-source platform for managing research projects, preprints, and registrations.'
  },
  'overleaf': {
    name: 'Overleaf',
    category: 'Tools & Platforms',
    description: 'Overleaf, a collaborative cloud-based LaTeX editor widely used for writing academic papers and theses.'
  },
  'philpapers': {
    name: 'PhilPapers',
    category: 'Preprints & Repositories',
    description: 'PhilPapers, an index and bibliography of philosophy books, articles, and preprints.'
  },
  'piazza': {
    name: 'Piazza',
    category: 'Tools & Platforms',
    description: 'Piazza, a question-and-answer platform used in university courses for student and instructor discussions.'
  },
  'preregistered': {
    name: 'Preregistered',
    category: 'Open Science & Badges',
    description: 'the Preregistered badge, recognizing studies whose hypotheses and analysis plans were registered before data collection.'
  },
  'preregistered-de': {
    name: 'Preregistered (DE)',
    category: 'Open Science & Badges',
    description: 'the German-language Preregistered badge, recognizing studies with a time-stamped pre-analysis plan.'
  },
  'preregistered-de-plus': {
    name: 'Preregistered+ (DE)',
    category: 'Open Science & Badges',
    description: 'the German-language Preregistered+ badge, recognizing preregistered studies with verified adherence to the analysis plan.'
  },
  'preregistered-de-tc': {
    name: 'Preregistered TC (DE)',
    category: 'Open Science & Badges',
    description: 'the German-language Preregistered badge variant with transparent changes notation.'
  },
  'preregistered-de-tc-plus': {
    name: 'Preregistered+ TC (DE)',
    category: 'Open Science & Badges',
    description: 'the German-language Preregistered+ badge variant with transparent changes notation.'
  },
  'preregistered-tc': {
    name: 'Preregistered TC',
    category: 'Open Science & Badges',
    description: 'the Preregistered badge variant with transparent changes notation.'
  },
  'preregistered-tc-plus': {
    name: 'Preregistered+ TC',
    category: 'Open Science & Badges',
    description: 'the Preregistered+ badge variant with transparent changes notation.'
  },
  'protocols': {
    name: 'protocols.io',
    category: 'Tools & Platforms',
    description: 'protocols.io, an open-access platform for creating, sharing, and versioning scientific methods and lab protocols.'
  },
  'psyarxiv': {
    name: 'PsyArXiv',
    category: 'Preprints & Repositories',
    description: 'PsyArXiv, the open-access preprint repository for the psychological sciences hosted on OSF.'
  },
  'publons': {
    name: 'Publons',
    category: 'Research Profiles',
    description: 'Publons, a service for tracking peer reviews and editorial contributions (integrated into Web of Science).'
  },
  'pubmed': {
    name: 'PubMed',
    category: 'Publishers & Societies',
    description: 'PubMed, the biomedical and life sciences literature database maintained by the US National Library of Medicine.'
  },
  'pubpeer': {
    name: 'PubPeer',
    category: 'Research Communities',
    description: 'PubPeer, an online platform for post-publication peer review and discussion of scientific papers.'
  },
  'researcherid': {
    name: 'ResearcherID',
    category: 'Identifiers & Credentials',
    description: 'Web of Science ResearcherID, a persistent author identifier used to link publications and citation metrics.'
  },
  'researchgate': {
    name: 'ResearchGate',
    category: 'Research Profiles',
    description: 'ResearchGate, an academic social networking site for sharing papers, asking research questions, and finding collaborators.'
  },
  'ror': {
    name: 'ROR',
    category: 'Identifiers & Credentials',
    description: 'the Research Organization Registry (ROR), an open global registry of persistent identifiers for research organizations.'
  },
  'sci-hub': {
    name: 'Sci-Hub',
    category: 'Preprints & Repositories',
    description: 'Sci-Hub, a shadow library website providing access to paywalled academic papers.'
  },
  'scirate': {
    name: 'SciRate',
    category: 'Research Communities',
    description: 'SciRate, a community-driven platform for discussing and rating arXiv preprints.'
  },
  'scopus': {
    name: 'Scopus',
    category: 'Publishers & Societies',
    description: 'Scopus, Elsevier’s abstract and citation database of peer-reviewed literature.'
  },
  'semantic-scholar': {
    name: 'Semantic Scholar',
    category: 'Research Profiles',
    description: 'Semantic Scholar, an AI-powered academic search engine and literature graph developed by the Allen Institute for AI.'
  },
  'software-heritage': {
    name: 'Software Heritage',
    category: 'Preprints & Repositories',
    description: 'Software Heritage, the universal archive preserving software source code for science, culture, and industry.'
  },
  'springer': {
    name: 'Springer',
    category: 'Publishers & Societies',
    description: 'Springer, an international academic publisher of books, journals, and reference works.'
  },
  'ssrn': {
    name: 'SSRN',
    category: 'Preprints & Repositories',
    description: 'SSRN (Social Science Research Network), a repository for preprints and working papers in the social sciences and humanities.'
  },
  'stackoverflow': {
    name: 'Stack Overflow',
    category: 'Research Communities',
    description: 'Stack Overflow, the community question-and-answer site for software developers and computational researchers.'
  },
  'viaf': {
    name: 'VIAF',
    category: 'Identifiers & Credentials',
    description: 'the Virtual International Authority File (VIAF), an international authority file linking library name records.'
  },
  'wikidata': {
    name: 'Wikidata',
    category: 'Identifiers & Credentials',
    description: 'Wikidata, the free and open structured knowledge base operated by the Wikimedia Foundation.'
  },
  'wiley': {
    name: 'Wiley',
    category: 'Publishers & Societies',
    description: 'Wiley, a global academic publisher of scholarly journals, books, and digital learning resources.'
  },
  'zenodo': {
    name: 'Zenodo',
    category: 'Preprints & Repositories',
    description: 'Zenodo, the general-purpose open-access repository operated by CERN for datasets, software, preprints, and reports.'
  },
  'zotero': {
    name: 'Zotero',
    category: 'Tools & Platforms',
    description: 'Zotero, a free and open-source reference management tool for collecting, organizing, and citing research sources.'
  },
  'acl-anthology': {
    name: 'ACL Anthology',
    category: 'Preprints & Repositories',
    description: 'the ACL Anthology, the open-access digital archive of papers in computational linguistics and natural language processing.'
  },
  'acs': {
    name: 'ACS',
    category: 'Publishers & Societies',
    description: 'the American Chemical Society (ACS), a major scientific society and publisher of peer-reviewed chemistry journals.'
  },
  'aps': {
    name: 'IEEE APS',
    category: 'Publishers & Societies',
    description: 'the IEEE Antennas and Propagation Society (APS), a professional society advancing antenna theory, propagation, and wireless engineering.'
  },
  'data-stewardship-wizard': {
    name: 'Data Stewardship Wizard',
    category: 'Tools & Platforms',
    description: 'Data Stewardship Wizard, an open-source tool for creating FAIR data management plans.'
  },
  'ecoevorxiv': {
    name: 'EcoEvoRxiv',
    category: 'Preprints & Repositories',
    description: 'EcoEvoRxiv, a free preprint service for ecology, evolution, and conservation research.'
  },
  'erc': {
    name: 'ERC',
    category: 'Publishers & Societies',
    description: 'the European Research Council (ERC), the premier European funding organization for frontier research.'
  },
  'etis': {
    name: 'ETIS',
    category: 'Research Profiles',
    description: 'ETIS, the Estonian Research Information System for researchers, projects, and scholarly publications.'
  },
  'eurographics': {
    name: 'Eurographics',
    category: 'Publishers & Societies',
    description: 'Eurographics, the European Association for Computer Graphics.'
  },
  'frontiers': {
    name: 'Frontiers',
    category: 'Publishers & Societies',
    description: 'Frontiers, an open-access academic publisher of peer-reviewed scientific journals.'
  },
  'gbif': {
    name: 'GBIF',
    category: 'Preprints & Repositories',
    description: 'the Global Biodiversity Information Facility (GBIF), an international open-data network providing biodiversity data.'
  },
  'gnd': {
    name: 'GND',
    category: 'Identifiers & Credentials',
    description: 'the Integrated Authority File (GND), the German authority file for organizing bibliographic and scholarly entities.'
  },
  'idiv': {
    name: 'iDiv',
    category: 'Research Communities',
    description: 'the German Centre for Integrative Biodiversity Research (iDiv), a collaborative research center studying biodiversity.'
  },
  'instructure': {
    name: 'Instructure',
    category: 'Tools & Platforms',
    description: 'Instructure, the educational technology company behind the Canvas learning management system.'
  },
  'issn': {
    name: 'ISSN',
    category: 'Identifiers & Credentials',
    description: 'the International Standard Serial Number (ISSN), a persistent identifier for serial publications and journals.'
  },
  'jama-network': {
    name: 'JAMA Network',
    category: 'Publishers & Societies',
    description: 'the JAMA Network, the family of peer-reviewed medical journals published by the American Medical Association.'
  },
  'lacuna': {
    name: 'Lacuna',
    category: 'Preprints & Repositories',
    description: 'Lacuna, a scholarly archive and research platform.'
  },
  'mathscinet': {
    name: 'MathSciNet',
    category: 'Research Profiles',
    description: 'MathSciNet, the American Mathematical Society database of reviews, abstracts, and bibliographic data for mathematical research.'
  },
  'openreview': {
    name: 'OpenReview',
    category: 'Preprints & Repositories',
    description: 'OpenReview, an open peer-review platform for scientific conferences and journals.'
  },
  'orkg': {
    name: 'ORKG',
    category: 'Tools & Platforms',
    description: 'the Open Research Knowledge Graph (ORKG), a structured scholarly knowledge platform for comparing research contributions.'
  },
  'perma-cc': {
    name: 'Perma.cc',
    category: 'Tools & Platforms',
    description: 'Perma.cc, a web archiving service developed by the Harvard Library Innovation Lab to prevent link rot in scholarly citations.'
  },
  'plantnet': {
    name: 'Pl@ntNet',
    category: 'Research Communities',
    description: 'Pl@ntNet, a citizen-science platform for identifying plant species from photographs and collecting biodiversity observations.'
  },
  'quarto': {
    name: 'Quarto',
    category: 'Tools & Platforms',
    description: 'Quarto, an open-source scientific and technical publishing system built on Pandoc.'
  },
  'readcube': {
    name: 'ReadCube',
    category: 'Tools & Platforms',
    description: 'ReadCube, a reference manager and PDF reading platform for academic researchers.'
  },
  'sciprofiles': {
    name: 'SciProfiles',
    category: 'Research Profiles',
    description: 'SciProfiles, an academic social network and researcher profile platform operated by MDPI.'
  },
  'scite': {
    name: 'scite',
    category: 'Tools & Platforms',
    description: 'scite, a research platform providing smart citations that classify how scientific articles cite one another.'
  },
  'seamless-access': {
    name: 'SeamlessAccess',
    category: 'Identifiers & Credentials',
    description: 'SeamlessAccess, a service enabling federated single sign-on access to scholarly resources and publisher platforms.'
  },
  'usenix': {
    name: 'USENIX',
    category: 'Publishers & Societies',
    description: 'USENIX, the Advanced Computing Systems Association hosting open-access systems and security conferences.'
  },
  'vde': {
    name: 'VDE',
    category: 'Publishers & Societies',
    description: 'VDE, the German Association for Electrical, Electronic & Information Technologies.'
  }
};

function getIconMeta(slug) {
  const isSquare = slug.endsWith('-square');
  const base = isSquare ? slug.slice(0, -'-square'.length) : slug;
  const meta = BASE_META[base];
  if (!meta) {
    return {
      slug,
      base,
      isSquare,
      displayName: isSquare ? `${base} (Square)` : base,
      category: 'Academic Icons',
      description: `${base} in academic and scholarly web contexts.`
    };
  }
  return {
    slug,
    base,
    isSquare,
    displayName: isSquare ? `${meta.name} (Square)` : meta.name,
    category: meta.category,
    description: meta.description
  };
}

module.exports = { BASE_META, getIconMeta };
