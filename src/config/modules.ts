/** The malagasy-intl modules, with their docs slug and English and French sidebar labels. */
export const MODULES = [
  { slug: 'number-words', label: 'Number words', fr: 'Nombres en lettres' },
  { slug: 'phone-number', label: 'Phone numbers', fr: 'Numéros de téléphone' },
  { slug: 'ariary', label: 'Ariary amounts', fr: 'Montants en ariary' },
  { slug: 'date-time', label: 'Dates and times', fr: 'Dates et heures' },
] as const;

/** The malagasy-address modules. */
export const ADDRESS_MODULES = [{ slug: 'places', label: 'Places', fr: 'Lieux' }] as const;
