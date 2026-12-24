// The separate page is parked during the demand test (redirect in netlify.toml).
export const bookPath = '/#boekje';
export const businessPath = '/zakelijk/';
export const bookFormsEnabled = import.meta.env.PUBLIC_BOOK_VALIDATION_ENABLED === 'true';
export const bookTitle = 'Als jullie iets moeten regelen';
export const bookVariants = {
  single: {
    title: 'Eén boekje', price: '€ 24,95', button: 'Ik wil dit boekje', inSentence: 'één boekje',
    description: 'Om zelf in te vullen, of om cadeau te geven.',
  },
  duo: {
    title: 'Het duo', price: '€ 44,99', button: 'Ik wil het duo', inSentence: 'het duo',
    description: 'Twee boekjes, bijvoorbeeld voor jou en je volwassen kind.',
  },
} as const;
export const organizationTypes = ['Notaris', 'Hypotheekadvies', 'Uitvaart', 'Werkgever', 'Zorg of welzijn', 'Anders'] as const;
export const printRuns = ['25–49', '50–99', '100–499', '500+'] as const;
