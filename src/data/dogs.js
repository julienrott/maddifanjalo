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
    portrait: 'portrait.jpg',
    portraitPosition: 'center 22%',
    gallery: [
      { file: 'galerie/01-portrait.jpg', alt: 'Portrait de Nyangoma I am Urus' },
      { file: 'galerie/02-prairie.jpg', alt: 'Nyangoma I am Urus dans la prairie' },
      { file: 'galerie/03-podium-championnat-france.jpg', alt: 'Nyangoma I am Urus sur le podium du Championnat de France' },
      { file: 'galerie/04-chiot-valise.jpg', alt: 'Nyangoma I am Urus chiot' },
      { file: 'galerie/05-profil-nature.jpg', alt: 'Profil de Nyangoma I am Urus en pleine nature' },
      { file: 'galerie/06-regard-foret.jpg', alt: 'Nyangoma I am Urus en lisière de forêt' },
      { file: 'galerie/07-podium-luxembourg.jpg', alt: 'Nyangoma I am Urus sur le podium au Luxembourg' },
      { file: 'galerie/08-ring-allure.jpg', alt: 'Nyangoma I am Urus aux allures en exposition' },
    ],
    instagram: 'https://www.instagram.com/nyangoma_i_am_urus',
    bio: '',
    lof: {
      number: 'LOF 10106/1050',
      chip: '',
      confirmed: null, // true | false | null (à compléter à l'Étape 3)
      confirmationDate: '',
      confirmationPdf: null,
    },
    pedigree: {
      label: 'Pédigrée',
      registration: 'LOF 10106/1050',
      breeder: 'Nyangoma',
      country: '',
      sire: '',
      dam: '',
      pdf: 'pedigree.pdf',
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
    portrait: 'portrait.jpg',
    portraitPosition: 'center 26%',
    gallery: [
      { file: 'galerie/01-exposition.jpg', alt: 'Rijstone Stardust Dream Athéna en exposition' },
      { file: 'galerie/02-duo-maison.jpg', alt: 'Athéna et Urus à la maison' },
      { file: 'galerie/03-portrait-douceur.jpg', alt: 'Portrait de Rijstone Stardust Dream Athéna' },
      { file: 'galerie/04-sieste-canape.jpg', alt: 'Sieste complice sur le canapé' },
      { file: 'galerie/05-duo-exterieur.jpg', alt: 'Athéna et Urus ensemble en extérieur' },
    ],
    instagram: 'https://www.instagram.com/rijstone_stardust_dream_athena',
    bio: '',
    lof: {
      number: 'ANKC 3100499721',
      chip: '',
      confirmed: null,
      confirmationDate: '',
      confirmationPdf: null,
    },
    pedigree: {
      label: 'Pédigrée',
      registration: 'ANKC 3100499721',
      breeder: 'Rijstone',
      country: '',
      sire: '',
      dam: '',
      pdf: 'pedigree.pdf',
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
    portrait: 'portrait.jpg',
    portraitPosition: 'center 25%',
    gallery: [
      { file: 'galerie/01-mer-complicite.jpg', alt: 'Maddy au bord de la mer' },
      { file: 'galerie/02-herbe-paquerettes.jpg', alt: 'Maddy allongée dans l’herbe fleurie' },
      { file: 'galerie/03-sieste-chiot.jpg', alt: 'Moment de repos tout en douceur' },
      { file: 'galerie/04-regard-doux.jpg', alt: 'Regard tendre de Maddy' },
      { file: 'galerie/05-soleil.jpg', alt: 'Maddy au soleil' },
      { file: 'galerie/06-tendresse-enfant.jpg', alt: 'Maddy auprès d’un enfant' },
      { file: 'galerie/07-coin-du-feu.jpg', alt: 'Maddy au coin du feu' },
    ],
    instagram: '',
    bio: "Chienne de cœur et fondatrice de notre histoire, dont l'empreinte vit à travers le nom Madd'ifa Njalo.",
    lof: {
      number: '',
      chip: '',
      confirmed: null,
      confirmationDate: '',
      confirmationPdf: null,
    },
    pedigree: {
      label: 'Pédigrée',
      registration: '',
      breeder: 'Akono Nayoma',
      country: '',
      sire: '',
      dam: '',
      pdf: null, // Pédigrée non encore déposé : état discret « à venir »
      pendingLabel: 'Pédigrée à venir',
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
