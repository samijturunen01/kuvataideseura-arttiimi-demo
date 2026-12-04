/**
 * Verified content of Kuvataideseura Arttiimi ry (sources: the association's blog
 * kuvataideseuraarttiimi.blogspot.com and its Facebook page, checked 4.12.2026 –
 * docs/CONTENT_SOURCES.md). Do not add anything that is not published by the association.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export const ORG = {
  name: 'Kuvataideseura Arttiimi ry',
  short: 'Arttiimi',
  founded: 1979,
  email: 'arttiimikuvataideseura@gmail.com',
  phone: '040 9365022',
  venue: 'Maria Jotunin koulu',
  street: 'Vuorikatu 9 C',
  postalCode: '70100',
  city: 'Kuopio',
  facebook: 'https://www.facebook.com/Arttiimi',
  instagram: 'https://www.instagram.com/arttiimi/',
  mapsQuery: 'Vuorikatu 9 C, 70100 Kuopio',
} as const

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(ORG.mapsQuery)}&hl=fi&z=16&output=embed`
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ORG.mapsQuery)}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ORG.mapsQuery)}`

export const FEES = {
  year: 2026,
  member: 30,
  student: 15,
}

/** Weekly groups at the association's premises. */
export const weekly = [
  { day: 'Maanantaisin', time: 'klo 18–20', name: 'Akvarelliryhmä', text: 'Vesivärimaalausta yhdessä Arttiimin toimitiloissa.' },
  { day: 'Keskiviikkoisin', time: 'klo 11–14', name: 'Vapaat maalarit', text: 'Omatoimista työskentelyä samassa tilassa muiden maalaajien kanssa.' },
] as const

export const studioPrices = [
  { label: 'Jäsenen omatoiminen työskentely kerran viikossa', price: '17 €', unit: 'kuukausi' },
  { label: 'Jäsenen omatoiminen työskentely kaksi tai useampia kertoja viikossa', price: '25 €', unit: 'kalenterikuukausi' },
  { label: 'Ulkopuolisen ryhmän kokoontuminen', price: '30 €', unit: 'kerta' },
  { label: 'Pitkäaikainen vuokraus ulkopuolisille', price: 'Sopimuksen mukaan', unit: '' },
] as const

export interface Person {
  name: string
  role: string
  email?: string
  phone?: string
}

/** Contact persons by topic, as named in the association's own posts. */
export const contacts: Record<'chair' | 'spaces' | 'longLease' | 'paintingDays', Person & { topic: string }> = {
  chair: {
    name: 'Irja Sokka',
    role: 'puheenjohtaja',
    topic: 'Yleiset tiedustelut, näyttelyt ja Ikinuoret-ryhmän ilmoittautumiset',
    email: 'irja.sokka@hotmail.com',
    phone: '050 3130773',
  },
  spaces: {
    name: 'Juha Pärnänen',
    role: 'tilat, kurssit ja näyttelyt',
    topic: 'Tilojen käyttö ja omatoiminen työskentely',
    email: 'juha.parnanen66@gmail.com',
    phone: '050 4619752',
  },
  longLease: {
    name: 'Kusti Tasken',
    role: 'tiedotus ja kumppanuudet',
    topic: 'Pitkäaikainen tilavuokraus ulkopuolisille',
    email: 'kulttuuritasken@gmail.com',
    phone: '040 9365022',
  },
  paintingDays: {
    name: 'Mia Sotkasiira',
    role: 'tapahtumat ja visuaalinen ilme',
    topic: 'Maalauspäivät',
    email: 'msotkasiira@gmail.com',
  },
}

export const board2026: { title: string; people: Person[] }[] = [
  { title: 'Puheenjohtaja', people: [{ name: 'Irja Sokka', role: 'puheenjohtaja' }] },
  {
    title: 'Varsinaiset jäsenet',
    people: [
      { name: 'Senja Heiskanen', role: 'sihteeri, talousasiat ja jäsenmaksut' },
      { name: 'Taru Malmberg', role: 'näyttelyt' },
      { name: 'Juha Pärnänen', role: 'tilat, kurssit ja näyttelyt' },
      { name: 'Maritta Tasken', role: 'sosiaalinen media' },
      { name: 'Mia Sotkasiira', role: 'tapahtumat ja visuaalinen ilme' },
      { name: 'Kusti Tasken', role: 'tiedotus ja kumppanuudet' },
    ],
  },
  {
    title: 'Varajäsenet',
    people: [
      { name: 'Susanna Mäkeläinen', role: 'varajäsen' },
      { name: 'Anja Laukkanen-Kuosmanen', role: 'varajäsen' },
    ],
  },
]

export const partners = [
  'Kuopion kaupunki',
  'Pohjois-Savon hyvinvointialue',
  'Kuopion Korttelimuseo',
  'Kuopion kaupunginkirjasto',
  'Kehysliike Sallinen',
  'Askartelukulma',
  'Pohjois-Savon Kuvataideseurat',
  'Kulttuuri Tasken',
] as const

/** Exhibition venues that recur year after year (archive 2022–2026). */
export const venues = [
  { name: 'Kuopion Korttelimuseo', place: 'Kesänäyttelyt museokorttelin aitoissa', address: 'Kirkkokatu 22, Kuopio' },
  { name: 'Kuopion kaupunginkirjasto', place: 'Syksyn näyttelyt pääkirjaston näyttelytilassa', address: 'Maaherrankatu 12, Kuopio' },
  { name: 'KYS Galleriakäytävä', place: 'Pitkät näyttelyt Kaarisairaalan A1-galleriakäytävällä', address: 'Puijonlaaksontie 2, Kuopio' },
  { name: 'Pappilan kivinavetta', place: 'Pohjois-Savon Kuvataideseurojen kesänäyttely', address: 'Eemil Halosen tie 6, Lapinlahti' },
] as const

export type EventStatus = 'now' | 'next' | 'past'

export interface ArttiimiEvent {
  date: string
  title: string
  kind: 'Näyttely' | 'Tapahtuma' | 'Jäsenille' | 'Ilta' | 'Ryhmä'
  place: string
  text: string
  status: EventStatus
  details?: string[]
}

/**
 * The 2026 programme. Status is fixed for this version of the demo (checked 4.12.2026); update it
 * with the programme. Times in conflict between sources are left out (docs/CONTENT_SOURCES.md).
 */
export const events2026: ArttiimiEvent[] = [
  {
    date: '23.11.–5.12.2026',
    title: 'Kertomuksia',
    kind: 'Näyttely',
    place: 'Kuopion kaupunginkirjasto, näyttelytila, Maaherrankatu 12',
    status: 'now',
    text: 'Jäsenten yhteisnäyttelyssä on esillä yli 70 teosta, joissa kohtaavat erilaiset tekniikat, näkökulmat ja tavat kertoa tarinoita kuvataiteen keinoin. Vapaa pääsy.',
    details: ['Lauantaina 28.11. noin parikymmentä taiteilijaa esitteli teoksiaan ja työskentelyään, ja pop-up-taidepuoti kokosi runsaasti kävijöitä.'],
  },
  {
    date: '9.12.2026',
    title: 'Jäsenten pikkujoulut',
    kind: 'Jäsenille',
    place: 'Arttiimin toimitilat, Vuorikatu 9 C',
    status: 'next',
    text: 'Vuoden päättävä jäsenilta, jossa julkistetaan Vuoden Arttiimilainen.',
  },
  {
    date: '18.11.2026',
    title: 'Teemailta: Klassinen taide',
    kind: 'Ilta',
    place: 'Arttiimin toimitilat',
    status: 'past',
    text: 'Katsaus taiteen historiaan, taidemaalari Juha Pärnänen (AMK).',
  },
  {
    date: '4.11.2026',
    title: 'Kritiikki- ja palauteilta',
    kind: 'Ilta',
    place: 'Arttiimin toimitilat',
    status: 'past',
    text: 'Keskeneräinen työ – miten jatkaa? Palautetta ja opastusta antoi Kuopion Kansalaisopiston kuvataiteen suunnitteluopettaja Juha-Pekka Pohjolainen.',
  },
  {
    date: '15.10.2026',
    title: 'Vierailu Askartelukulmaan',
    kind: 'Jäsenille',
    place: 'Askartelukulma, Kuopio',
    status: 'past',
    text: 'Yhteistyökumppani esitteli arttiimilaisille materiaaleja, maaleja ja välineitä. Ystävänkin sai ottaa mukaan.',
  },
  {
    date: '1.9.2026 alkaen',
    title: 'Ikinuoret-kuvataideryhmä',
    kind: 'Ryhmä',
    place: 'Arttiimin työtilat, Vuorikatu 9 C',
    status: 'past',
    text: 'Ikäihmisille suunnattu, matalan kynnyksen ryhmä. Syyskaudella tutustuttiin akryylimaalaukseen eri menetelmillä.',
  },
  {
    date: '28.8.2026',
    title: 'Taiteiden Yö Kauppakadulla',
    kind: 'Tapahtuma',
    place: 'Kauppakatu, Kuopio',
    status: 'past',
    text: 'Yhteisöllinen maalaustapahtuma keräsi yli 200 osallistujaa, jotka loivat yhdessä värikkään teoksen arttiimilaisten ohjauksessa. Yhteistyössä Galleria Ars Liberan kanssa.',
  },
  {
    date: '7.7.–25.9.2026',
    title: 'Valo',
    kind: 'Näyttely',
    place: 'KYS Kaarisairaala, A1 Galleriakäytävä, Puijonlaaksontie 2',
    status: 'past',
    text: 'Valo-aiheinen näyttely Kuopion yliopistollisen sairaalan galleriakäytävällä, mukana 13 jäsentaiteilijaa.',
  },
  {
    date: '14.7.–9.8.2026',
    title: 'Tunnelmakuvia Kuopiosta',
    kind: 'Näyttely',
    place: 'Kuopion Korttelimuseo, Kirkkokatu 22',
    status: 'past',
    text: 'Kuopio-aiheinen kesänäyttely Korttelimuseon aitoissa. Avajaisten tarjoilu yhteistyössä Cafe Mandariinin kanssa.',
  },
  {
    date: '16.6.–2.8.2026',
    title: 'Pohjois-Savon Kuvataideseurojen kesänäyttely',
    kind: 'Näyttely',
    place: 'Pappilan kivinavetta, Lapinlahti',
    status: 'past',
    text: 'Kymmenen taideseuran ja -yhteisön yhteinen kesän suurnäyttely, jossa Arttiimi oli mukana.',
  },
  {
    date: '16.5.2026',
    title: 'Vanha Kuopio -päivä',
    kind: 'Tapahtuma',
    place: 'Arttiimin toimitilat ja piha-alue, Vuorikatu 9 C',
    status: 'past',
    text: 'Arttiimi esitteli toimintaansa: taidekirpputori ja taidearpajaiset. Käsillä ry:n kahvila, kehruunäytös, musiikkia ja lasten leikkipiha.',
  },
  {
    date: '25.2.2026',
    title: 'Teoksia hyvinvointialueen taidekokoelmiin',
    kind: 'Tapahtuma',
    place: 'Pohjois-Savon hyvinvointialue',
    status: 'past',
    text: 'Arttiimi lahjoitti teoksia Kuopio taiteen silmin -näyttelystä Pohjois-Savon hyvinvointialueen taidekokoelmiin. Teokset tulevat esille KYS Kampuksen uudelle Harjulan vuodeosastolle.',
  },
]

/** Exhibition archive as published by the association. */
export const archive: { year: number; items: string[] }[] = [
  {
    year: 2025,
    items: [
      '1.7.–2.8. Arttiimi 45 vuotta – juhlavuoden retrospektiivinen näyttely, Kuopion Korttelimuseo',
      '17.6.–3.8. Pohjois-Savon Kuvataideseurojen kesänäyttely, Pappilan kivinavetta, Lapinlahti',
      '29.8. Taiteiden Yö, Kauppakatu, Kuopio',
      '17.–29.11. Kuopio taiteen silmin – Kuopio 250 vuotta -juhlavuoden näyttely ja keskustelutilaisuus, Kuopion kaupunginkirjasto',
      'Joulukuu: Kissa vieköön -näyttely kaikille arttiimilaisille, Rosebud-kirjakauppa, Kauppakeskus Sektori',
    ],
  },
  {
    year: 2024,
    items: [
      '5.–29.2. Vuodenkierto, yhteisnäyttely Taideyhdistys Mikkelangelojen kanssa, Varkauden kirjasto',
      '13.6.–4.8. Pohjois-Savon Kuvataideseurojen yhteisnäyttely, Pappilan kivinavetta, Lapinlahti',
      '28.6.–2.8. Oman näköinen, Kuopion Korttelimuseon aitat – Suomen kuvataiteen päivänä maalattiin ja piirrettiin yhdessä',
      '23.8. Taiteiden Yö: pop-up-näyttely, ulkoilmamaalausta, työpajoja ja taidekirpputori, Maria Jotunin koulu',
      '3.–15.9. Minulle rakas, Kuopion kaupunginkirjasto',
      '1.10.–31.12. Ilo, Galleriakäytävä, KYS',
    ],
  },
  {
    year: 2023,
    items: [
      '29.–30.4. Tapahtumakumppanina Digital Art Festival Kuopio, Toriparkki K3',
      '20.6.–5.8. Pohjois-Savon Kuvataideseurojen yhteisnäyttely, Pappilan kivinavetta',
      '27.6.–30.7. Matkamuistoja, Kuopion Korttelimuseon aitat',
      '4.7.–29.9. Vesi, Galleriakäytävä, KYS',
      '7.–20.8. Unelmia, Kuopion kaupunginkirjasto',
      '23.8. Taiteiden Yö, Maria Jotunin koulu',
    ],
  },
  {
    year: 2022,
    items: [
      '2.–29.4. Kokeillen kevääseen, Artsi, Siilinjärvi',
      '15.6.–3.8. Pohjois-Savon Kuvataideseurojen jyrytetty yhteisnäyttely, Pappilan kivinavetta',
      '28.6.–30.7. Valo Toivo, Kuopion Korttelimuseon aitat',
      '1.–14.8. Elokuun satoa, Kuopion kaupunginkirjasto',
      '26.8. Taiteiden Yö, Maria Jotunin koulu',
      '4.10.–29.12. Minun maisemani, Galleriakäytävä, KYS',
    ],
  },
]

export interface Artwork {
  image: ImageName
  artist: string
  title?: string
  year?: number
  note?: string
  alt: string
  /** Frame aspect ratio (width / height) of the reproduction. */
  ratio: number
}

/** Members' works, credited exactly as on the association's own website. */
export const artworks: Artwork[] = [
  {
    image: 'teos-sokka',
    artist: 'Irja Sokka',
    title: 'Säkenöivää voimaa',
    year: 2024,
    alt: 'Maalaus kattokruunusta, jonka värikkäät kristallit loistavat syvänsinistä taustaa vasten.',
    ratio: 2037 / 2009,
  },
  {
    image: 'teos-antikainen',
    artist: 'Kaarina Antikainen',
    title: 'Aamun valo',
    year: 2024,
    alt: 'Öljyvärimaalaus järvenrannan kaislikosta aamuauringon kultaisessa valossa.',
    ratio: 2012 / 1407,
  },
  {
    image: 'teos-laitinen',
    artist: 'Tapani Laitinen',
    title: 'Terveisiä',
    year: 2024,
    alt: 'Kerroksellinen sekatekniikkateos, jossa vaaleanpunaisia ruutuja, pilkkukuvioita ja punaisella pohjalla valkoinen lehti.',
    ratio: 1202 / 1769,
  },
  {
    image: 'teos-heiskanen',
    artist: 'Senja Heiskanen',
    title: 'Leuto talvipäivä',
    year: 2023,
    alt: 'Talvimaisema, jossa koivut kasvavat lumisella kalliolla jäätyneen järven rannassa.',
    ratio: 1788 / 804,
  },
  {
    image: 'teos-sotkasiira',
    artist: 'Mia Sotkasiira',
    note: 'kollaasi Kuopiosta',
    alt: 'Värikäs kollaasi, jossa Kuopion kaupungintalo, Puijon torni ja järvimaisema yhdistyvät maalattuihin pintoihin ja huuhkajan silmään.',
    ratio: 1080 / 937,
  },
  {
    image: 'teos-makelainen',
    artist: 'Susanna Mäkeläinen',
    note: 'Kertomuksia-näyttelyn ilmoituskuva',
    alt: 'Maalaus valoisasta keittiöstä: ikkunalaudalla viherkasvi ja hedelmäkulho, verhossa värikkäitä kuvioita.',
    ratio: 526 / 340,
  },
]

/** Milestones from the association's history ("Historiikki"). */
export const history = [
  { year: '1978', title: 'Ajatus syntyy', text: 'Syyskesällä joukko kuvataiteen ystäviä alkaa miettiä, miten kuvataiteen harrastajien asemaa voisi parantaa Kuopiossa.' },
  { year: '1979', title: 'Kuvataiteen Harrastajat', text: 'Perustava kokous pidetään 4.5.1979 hotelli Cumuluksessa, ja paikalla on yli viisikymmentä henkilöä. Kesänäyttely järjestetään heti ensimmäisenä vuonna.' },
  { year: '1980', title: 'Rekisteröity yhdistys', text: 'Yhdistys rekisteröidään 24.11.1980. Toimitiloiksi saadaan linja-autoaseman vastainen väestönsuoja, jonka nimeksi vakiintuu ”Luola”.' },
  { year: '1983', title: 'Tullimakasiinin kultaiset vuodet', text: 'Kesänäyttelyt siirtyvät Kuopion sataman Tullimakasiiniin. Vuonna 1984 näyttelyssä käy tuhansia vieraita.' },
  { year: '2008', title: 'Nimeksi Arttiimi', text: 'Nimi juontaa yhdistyksen tiedotuslehdestä. Tavoitteena on tarjota puitteet kuvataiteen tekemiseen ja kokemiseen kaikille koulutustaustasta ja taidoista riippumatta.' },
  { year: '2012', title: 'Voiportin tilat', text: 'Myllyn kulttuuritoimijoiden yhteisistä tiloista muutetaan Voiporttiin, Tulliportinkatu 52:een.' },
  { year: 'Nyt', title: 'Maria Jotunin koulu', text: 'Arttiimi toimii Maria Jotunin koululla Vuorikatu 9 C:ssä yhteistyössä Käsillä ry:n kanssa. Vuonna 2025 juhlittiin 45-vuotista taivalta.' },
] as const

/** Course topics through the years ("Historiikki"). */
export const courseTopics = ['öljyvärimaalaus', 'vesivärimaalaus', 'temperamaalaus', 'metalligrafiikka', 'puupiirros', 'betoninveisto', 'kierrätystaide', 'värioppi', 'taidehistoria'] as const
