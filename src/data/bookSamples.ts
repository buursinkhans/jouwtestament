// Concept pages of the booklet, shared by the homepage and /invulboek/.
// All institution names are fictitious.
export const bookContents = [
  ['Waar vind je alles?', 'Banken, verzekeringen, beleggingen en pensioen', 'Woning, hypotheek, leningen en vaste lasten', 'Vindplaatsen, notaris en andere contactpersonen'],
  ['Wat willen we bespreken?', 'Het huis, schenkingen en familieleningen', 'Dierbare spullen, wensen en vragen voor de notaris', 'Mijn woorden voor later'],
  ['Wat moeten nabestaanden weten?', 'Wie kan helpen en wie informeren we eerst?', 'Belangrijke documenten, instellingen en uitvaartwensen', 'Vragen die nog openstaan'],
];

export interface SamplePage {
  title: string;
  info: string;
  fields: string[];
  long?: boolean;
}

export const sampleGroups: { title: string; pages: SamplePage[] }[] = [
  {
    title: 'Bankrekeningen en verzekeringen', pages: [
      { title: 'Bij welke banken loop je?', info: 'Voorbeeld: Voorbeeldbank · spaarrekening · blauwe map, tabblad Bank. Houd toegangscodes apart.', fields: ['Naam bank en type rekening', 'Waar liggen de documenten?', 'Wie kan helpen?'] },
      { title: 'Waar lopen je verzekeringen?', info: 'Voorbeeld: Voorbeeldverzekeraar · woonverzekering · map Verzekeringen.', fields: ['Naam verzekeraar en type polis', 'Vindplaats van de polis', 'Contactpersoon of algemeen contactnummer'] },
    ],
  },
  {
    title: 'Het familiegesprek', pages: [
      { title: 'Het huis en de familie', info: 'Schrijf op wat jullie willen bespreken. Iedereen bepaalt zelf wat die deelt.', fields: ['Wat hopen we dat er met het huis gebeurt?', 'Welke schenkingen of leningen willen we bespreken?', 'Welke vraag nemen we mee naar de notaris?'] },
      { title: 'Wat spreken we af over het vervolg?', info: 'Gebruik deze pagina voor gesprekspunten. Formele wensen bespreek je met een notaris.', fields: ['Wat willen we nog uitzoeken?', 'Wie wil dit oppakken?', 'Wanneer praten we verder?'] },
    ],
  },
  {
    title: 'Een persoonlijke boodschap', pages: [
      { title: 'Mijn woorden voor later', info: 'Schrijf een herinnering of een boodschap op. Je kunt hier ook een geprinte tekst bewaren.', fields: ['Voor wie en datum', 'Wat wil ik meegeven?'], long: true },
    ],
  },
  {
    title: 'Een wegwijzer voor naasten', pages: [
      { title: 'Hier kunnen jullie beginnen', info: 'Vertel een vertrouwd persoon waar dit boek ligt. Werk de vindplaatsen bij als iets verandert.', fields: ['Laatst bijgewerkt op', 'Wie kan als eerste helpen?', 'Waar liggen de belangrijkste documenten en uitvaartwensen?', 'Contactgegevens van de notaris of adviseur'] },
    ],
  },
];
