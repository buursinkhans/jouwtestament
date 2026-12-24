// Example pages in the page-turning booklet on the homepage. "Riet" and everything she wrote
// are made up. Order matters: page 0 is the cover, then front and back of each leaf in turn.
// TODO(review-partner): the part 1 pages explain what a notary does.
export interface BookField {
  label: string;
  /** Pencil lines, already broken to fit the width of the page. */
  lines: string[];
  tall?: boolean;
}

export interface BookPage {
  /** Announced below the booklet on phones, where one page shows at a time. */
  name: string;
  part?: string;
  title: string;
  intro?: string;
  fields?: BookField[];
  contents?: { title: string; text: string }[];
  roles?: { who: string; does: string }[];
  note?: string;
}

/** Pages 2 to 10; the cover (0) and the inside of the cover (1) have their own markup. */
export const bookPages: BookPage[] = [
  {
    name: 'Inhoud',
    title: 'Wat staat erin',
    contents: [
      { title: '1. Hoe werkt nalatenschap?', text: 'Praktische uitleg over erven en regelen' },
      { title: '2. Waar vind je alles?', text: 'Banken, verzekeringen, pensioen, woning, vaste lasten en contactpersonen' },
      { title: '3. Wat wil je eigenlijk?', text: 'Het huis, dierbare spullen, uitvaartwensen en je eigen woorden' },
      { title: 'Voor je naasten', text: 'Hier kunnen jullie beginnen' },
    ],
  },
  {
    name: 'Deel 1: wie doet wat',
    part: 'Deel 1',
    title: 'Wie doet wat?',
    roles: [
      { who: 'Jij', does: 'Schrijft op waar alles ligt en wat je belangrijk vindt.' },
      { who: 'De notaris', does: 'Bespreekt je wensen en legt ze vast in een testament.' },
      { who: 'Je naasten', does: 'Gebruiken het boekje om de weg te vinden.' },
    ],
    note: 'Dit boekje vervangt geen testament. Het helpt je wel om je gesprek bij de notaris voor te bereiden.',
  },
  {
    name: 'Deel 1: wat wil je nog uitzoeken',
    part: 'Deel 1',
    title: 'Wat wil je nog uitzoeken?',
    intro: 'Schrijf op wat je niet zeker weet. Neem deze pagina mee naar de notaris.',
    fields: [
      { label: 'Heb ik een testament? Klopt het nog?', lines: ['Ja, uit 1998. Nakijken!'] },
      { label: 'Wat wil ik vragen?', lines: ['Kan het huis naar Karin?', 'En wat krijgt Peter dan?'] },
      { label: 'Wie gaat er met me mee?', lines: ['Karin'] },
    ],
  },
  {
    name: 'Deel 2: banken',
    part: 'Deel 2',
    title: 'Bij welke banken loop je?',
    intro: 'Noteer waar het te vinden is. Schrijf geen pincodes of wachtwoorden op.',
    fields: [
      { label: 'Naam bank en type rekening', lines: ['Voorbeeldbank, betaalrekening', 'en een spaarrekening'] },
      { label: 'Waar liggen de documenten?', lines: ['Blauwe map, bureau boven'] },
      { label: 'Wie kan helpen?', lines: ['Peter, die doet mijn aangifte'] },
    ],
  },
  {
    name: 'Deel 2: verzekeringen',
    part: 'Deel 2',
    title: 'Waar lopen je verzekeringen?',
    fields: [
      { label: 'Verzekeraar en type polis', lines: ['Voorbeeldverzekeraar:', 'huis en inboedel'] },
      { label: 'Waar ligt de polis?', lines: ['Map Verzekeringen, zolder'] },
      { label: 'Wie kunnen jullie bellen?', lines: ['Nummer staat voorin de map'] },
    ],
  },
  {
    name: 'Deel 3: huis en spullen',
    part: 'Deel 3',
    title: 'Het huis en dierbare spullen',
    intro: 'Formele wensen bespreek je met een notaris. Hier schrijf je op wat jullie thuis willen bespreken.',
    fields: [
      { label: 'Wat hoop je dat er met het huis gebeurt?', lines: ['Liefst blijft het in de familie'] },
      { label: 'Welke spullen hebben een verhaal?', lines: ['Opa’s klok, voor Peter', 'Het receptenschrift: Karin'] },
    ],
  },
  {
    name: 'Deel 3: mijn woorden voor later',
    part: 'Deel 3',
    title: 'Mijn woorden voor later',
    fields: [
      { label: 'Voor wie', lines: ['Karin en Peter'] },
      {
        label: 'Wat wil ik meegeven?',
        lines: ['Maak er geen stille dag van.', 'Zet de ramen open, draai de', 'muziek die ik altijd te hard', 'zette, en eet appeltaart.'],
        tall: true,
      },
    ],
  },
  {
    name: 'Voor je naasten: hier beginnen',
    part: 'Voor je naasten',
    title: 'Hier kunnen jullie beginnen',
    fields: [
      { label: 'Laatst bijgewerkt op', lines: ['eerste zondag van maart'] },
      { label: 'Wie kan als eerste helpen?', lines: ['Marijke, van hiernaast'] },
      { label: 'Waar liggen de belangrijkste papieren?', lines: ['Blauwe map, bureau boven', 'Testament: bij de notaris'] },
    ],
  },
  {
    name: 'Voor je naasten: wie bellen',
    part: 'Voor je naasten',
    title: 'Wie moeten jullie bellen?',
    fields: [
      { label: 'Familie en vrienden', lines: ['Tante Ans, zij belt de rest'] },
      { label: 'Notaris of adviseur', lines: ['Kaartje zit achterin'] },
      { label: 'Vereniging, werk of vrijwilligerswerk', lines: ['Het koor, dinsdagavond'] },
      { label: 'Wie zorgt er voor de kat?', lines: ['Marijke. Is al gevraagd!'] },
    ],
  },
];

/** What two facing pages show together; also the tabs above the booklet. */
export const bookSpreads = [
  { tab: 'Omslag', status: 'Omslag' },
  { tab: 'Inhoud', status: 'Voorin en inhoud' },
  { tab: '1. Uitleg', status: 'Deel 1: hoe werkt nalatenschap?' },
  { tab: '2. Waar alles ligt', status: 'Deel 2: waar vind je alles?' },
  { tab: '3. Wat je wilt', status: 'Deel 3: wat wil je eigenlijk?' },
  { tab: 'Voor je naasten', status: 'Voor je naasten' },
];
