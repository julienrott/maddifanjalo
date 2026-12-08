/**
 * Fichier central de données des chiens et portées — Élevage Madd'ifa Njalo.
 *
 * Pour ajouter un futur chien :
 * 1. Créer son dossier dans `public/images/chiens/<slug>/` (avec un sous-dossier `galerie/`).
 * 2. Ajouter son objet dans le tableau `DOGS` ci-dessous (catégorie : 'males' | 'femelles' | 'en-memoire').
 *    La navigation hiérarchisée et les sections de la page s'actualisent automatiquement.
 */

export const DOG_CATEGORIES = [
  {
    id: 'males',
    label: 'Mâles',
    anchor: 'nos-chiens-males',
    description: 'Nos mâles Rhodesian Ridgeback',
  },
  {
    id: 'femelles',
    label: 'Femelles',
    anchor: 'nos-chiens-femelles',
    description: 'Nos femelles Rhodesian Ridgeback',
  },
  {
    id: 'en-memoire',
    label: 'En mémoire',
    anchor: 'nos-chiens-en-memoire',
    description: 'Celles et ceux qui demeurent dans nos cœurs',
  },
];

export const DOGS = [
  {
    slug: 'nyangoma-i-am-urus',
    name: 'Nyangoma I am Urus',
    callName: 'Urus',
    sex: 'male',
    sexSymbol: '♂',
    category: 'males',
    birthDate: '2023-08-15',
    birthDateDisplay: '15/08/2023',
    role: 'Mâle',
    inMemory: false,
    folder: 'images/chiens/nyangoma-i-am-urus',
    portrait: null, // ex: 'portrait.jpg' (relatif à `folder`)
    gallery: [], // ex: [{ file: 'galerie/01.jpg', alt: '...', caption: '' }]
    instagram: 'https://www.instagram.com/nyangoma_i_am_urus',
    bio: '',
    lof: {
      number: '',
      chip: '',
      confirmed: null, // true | false | null (en attente)
      confirmationDate: '',
      confirmationPdf: null, // ex: 'confirmation.pdf' (relatif à `folder`)
    },
    pedigree: {
      breeder: '',
      country: '',
      sire: '',
      dam: '',
      pdf: null, // ex: 'pedigree.pdf'
      externalUrl: '',
    },
    health: {
      hips: '', // Dysplasie des hanches (HD)
      elbows: '', // Dysplasie des coudes (ED)
      ocd: '', // Ostéochondrose épaule
      dm: '', // Myélopathie dégénérative
      jme: '', // Épilepsie myoclonique juvénile
      eoad: '', // Surdité précoce adulte
      hemophiliaB: '', // Hémophilie B
      bLocus: '', // Locus B (truffe)
      dLocus: '', // Locus D (dilution)
      ridge: '', // Gène du ridge (R/R ou R/r)
      thyroid: '', // Bilan thyroïdien
      dnaProfile: '', // Identification génétique ADN
      summaryPdf: null, // ex: 'bilan-sante.pdf'
      certificates: [], // ex: [{ label: 'Dysplasie HD/ED', file: 'hd-ed.pdf' }]
    },
    shows: [], // ex: [{ date: '', event: '', class: '', result: '' }]
  },
  {
    slug: 'rijstone-stardust-dream-athena',
    name: 'Rijstone Stardust Dream Athéna',
    callName: 'Athéna',
    sex: 'female',
    sexSymbol: '♀',
    category: 'femelles',
    birthDate: '2025-08-27',
    birthDateDisplay: '27/08/2025',
    role: 'Femelle',
    inMemory: false,
    folder: 'images/chiens/rijstone-stardust-dream-athena',
    portrait: null,
    gallery: [],
    instagram: 'https://www.instagram.com/rijstone_stardust_dream_athena',
    bio: '',
    lof: {
      number: '',
      chip: '',
      confirmed: null,
      confirmationDate: '',
      confirmationPdf: null,
    },
    pedigree: {
      breeder: '',
      country: '',
      sire: '',
      dam: '',
      pdf: null,
      externalUrl: '',
    },
    health: {
      hips: '',
      elbows: '',
      ocd: '',
      dm: '',
      jme: '',
      eoad: '',
      hemophiliaB: '',
      bLocus: '',
      dLocus: '',
      ridge: '',
      thyroid: '',
      dnaProfile: '',
      summaryPdf: null,
      certificates: [],
    },
    shows: [],
  },
  {
    slug: 'akono-nayoma-fajua-kemi-maddy',
    name: 'Akono Nayoma Fajua Kemi "Maddy"',
    callName: 'Maddy',
    sex: 'female',
    sexSymbol: '♀',
    category: 'en-memoire',
    birthDate: '2013-12-04',
    birthDateDisplay: '04/12/2013',
    role: 'Notre regrettée fondatrice',
    inMemory: true,
    folder: 'images/chiens/akono-nayoma-fajua-kemi-maddy',
    portrait: null,
    gallery: [],
    instagram: '',
    bio: "Première Rhodesian Ridgeback de la famille, chien de cœur dont l'empreinte demeure à travers le nom Madd'ifa Njalo.",
    lof: {
      number: '',
      chip: '',
      confirmed: null,
      confirmationDate: '',
      confirmationPdf: null,
    },
    pedigree: {
      breeder: '',
      country: '',
      sire: '',
      dam: '',
      pdf: null,
      externalUrl: '',
    },
    health: {
      hips: '',
      elbows: '',
      ocd: '',
      dm: '',
      jme: '',
      eoad: '',
      hemophiliaB: '',
      bLocus: '',
      dLocus: '',
      ridge: '',
      thyroid: '',
      dnaProfile: '',
      summaryPdf: null,
      certificates: [],
    },
    shows: [],
  },
];

/**
 * Portées de l'élevage (utilisé par le menu « Chiots / Portées » et la section dédiée).
 * Ajouter une nouvelle portée ici mettra automatiquement à jour le menu déroulant.
 */
export const LITTERS = [
  {
    slug: 'prochaine-portee',
    label: 'Prochaine portée',
    anchor: 'portee-prochaine-portee',
    status: 'a-venir',
    statusLabel: 'À venir',
    sireSlug: null,
    damSlug: null,
    expectedPeriod: '',
    summary: 'Nos futurs projets de portée seront présentés ici dès leur confirmation.',
  },
];

export function getDogsByCategory(categoryId) {
  return DOGS.filter((dog) => dog.category === categoryId);
}

export function getDogBySlug(slug) {
  return DOGS.find((dog) => dog.slug === slug) || null;
}

export function getDogMediaUrl(base, dog, relativeFile) {
  if (!relativeFile) return null;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${dog.folder}/${relativeFile}`;
}
