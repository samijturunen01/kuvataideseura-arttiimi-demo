/**
 * Membership questions. Pure data (also used by src/routes.ts for FAQPage structured data).
 * Every answer is based on the association's own published information (docs/CONTENT_SOURCES.md).
 */
export interface FaqItem {
  question: string
  answer: string
}

export const membershipFaq: readonly FaqItem[] = [
  {
    question: 'Kuka voi liittyä Arttiimin jäseneksi?',
    answer:
      'Arttiimi on avoin kaikille kuvataiteen tekijöille ja seuraajille. Yhdistys haluaa tarjota puitteet kuvataiteen tekemiseen ja kokemiseen kaikille kuopiolaisille ja lähiseudun asukkaille koulutustaustasta ja taidoista riippumatta.',
  },
  {
    question: 'Paljonko jäsenyys maksaa?',
    answer: 'Jäsenmaksu vuodelle 2026 on 30 euroa henkilöltä. Opiskelijoiden jäsenmaksu on 15 euroa.',
  },
  {
    question: 'Miten liityn?',
    answer:
      'Lähetä vapaamuotoinen jäsenhakemus sähköpostilla osoitteeseen arttiimikuvataideseura@gmail.com tai tämän sivun lomakkeella. Saat paluupostissa tiedon jäseneksi hyväksymisestä sekä tilinumeron ja muut tarvittavat tiedot.',
  },
  {
    question: 'Pitääkö minun olla kokenut taiteilija?',
    answer:
      'Ei tarvitse. Arttiimin jäsenet ovat sekä taiteen harrastajia että ammattimaisemmin taidetta tekeviä. Esimerkiksi Ikinuoret-ryhmään ei tarvita aiempaa kuvataiteen kokemusta, vaan maalaamiseen sopivat vaatteet ja kokeilunhaluinen mieli.',
  },
  {
    question: 'Pääsenkö jäsenenä mukaan näyttelyihin?',
    answer:
      'Jäsenillä on mahdollisuus osallistua Arttiimin järjestämiin yhteisnäyttelyihin Kuopion alueella ja muualla. Näyttelyihin voi kuulua osallistumismaksu: esimerkiksi kesän 2026 Tunnelmakuvia Kuopiosta -näyttelyssä jyrytys- ja osallistumismaksu oli 20 euroa ja mukaan sai tuoda 1–3 teosta.',
  },
  {
    question: 'Voinko käyttää Arttiimin tiloja omaan työskentelyyn?',
    answer:
      'Kyllä. Jäsenet voivat työskennellä Arttiimin tiloissa omatoimisesti kohtuullista korvausta vastaan: kerran viikossa 17 euroa kuukaudessa, kaksi tai useampia kertoja viikossa 25 euroa kalenterikuukaudessa.',
  },
]
