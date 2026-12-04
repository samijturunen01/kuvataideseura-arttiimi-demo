/**
 * PROJECT ROUTE REGISTRY – Kuvataideseura Arttiimi ry (Apollo).
 * Pure data: also read by Playwright, Node scripts and the generic tests.
 *
 * Information architecture (docs/CONVERSION_STRATEGY.md): the home page leads to membership
 * (primary goal); exhibitions, activities and the studio answer what members and visitors get;
 * the association page carries the trust (history since 1979, board, network).
 */
import { site } from '../site.config'
import { faqJsonLd } from './core/seo/jsonld'
import { defineRoutes } from './core/routing/routes'
import { membershipFaq } from './data/faq'

const heroSrcset = [360, 520, 720, 960, 1150].map((w) => `images/hero-taiteiden-yo-${w}.webp ${w}w`).join(', ')

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Kuvataideseura Kuopiossa vuodesta 1979',
      description:
        'Kuvataideseura Arttiimi ry on avoin kaikille kuvataiteen tekijöille ja seuraajille Kuopiossa: näyttelyt, maalausryhmät, kurssit ja oma työtila. Liity jäseneksi.',
      nav: { label: 'Etusivu', order: 0 },
      preload: [{ as: 'image', imagesrcset: heroSrcset, imagesizes: '(min-width: 1024px) 23rem, (min-width: 640px) 22rem, calc(64vw - 1.6rem)' }],
    },
    {
      id: 'exhibitions',
      path: '/nayttelyt',
      title: 'Näyttelyt ja tapahtumat',
      description:
        'Arttiimin taidenäyttelyt Kuopion kaupunginkirjastossa, Korttelimuseossa ja KYS:n Galleriakäytävällä sekä tapahtumat, taidepäivät ja näyttelyarkisto vuodesta 2022.',
      nav: { label: 'Näyttelyt', order: 10 },
    },
    {
      id: 'activities',
      path: '/toiminta',
      title: 'Maalausryhmät, kurssit ja teemaillat',
      description:
        'Akvarelliryhmä maanantaisin, Vapaat maalarit keskiviikkoisin, Ikinuoret-kuvataideryhmä, maalauspäivät, kritiikki-illat ja teemaillat Arttiimin tiloissa Kuopiossa.',
      nav: { label: 'Toiminta', order: 20 },
    },
    {
      id: 'studio',
      path: '/tilat',
      title: 'Työtila ja tilavuokra Kuopion keskustassa',
      description:
        'Arttiimin työtila Maria Jotunin koululla, Vuorikatu 9 C: jäsenille omatoiminen työskentely 17–25 €/kk, ulkopuolisille ryhmille 30 €/kerta ja pitkäaikainen vuokraus.',
      nav: { label: 'Työtila', order: 30 },
    },
    {
      id: 'membership',
      path: '/jasenyys',
      title: 'Liity jäseneksi',
      description:
        'Arttiimin jäsenmaksu on 30 € vuodessa, opiskelijoille 15 €. Jäsenenä pääset yhteisnäyttelyihin, ryhmiin ja työtilaan. Lähetä vapaamuotoinen jäsenhakemus.',
      nav: { label: 'Jäsenyys', order: 40 },
      jsonLd: () => [faqJsonLd(membershipFaq.map(({ question, answer }) => ({ question, answer })))],
    },
    {
      id: 'association',
      path: '/yhdistys',
      title: 'Yhdistys ja historia',
      description:
        'Kuvataiteen Harrastajat perustettiin Kuopiossa 1979, ja vuodesta 2008 nimi on ollut Kuvataideseura Arttiimi ry. Historia, hallitus 2026 ja yhteistyökumppanit.',
      nav: { label: 'Yhdistys', order: 50 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja yhteydenotto',
      description:
        'Ota yhteyttä Kuvataideseura Arttiimiin: arttiimikuvataideseura@gmail.com, 040 9365022. Toimitilat Maria Jotunin koululla, Vuorikatu 9 C, 70100 Kuopio.',
      nav: { label: 'Yhteystiedot', order: 60 },
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description:
        'Miten Kuvataideseura Arttiimi ry:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai katso Arttiimin näyttelyt ja tapa liittyä jäseneksi.',
    },
  ],
  site,
)
