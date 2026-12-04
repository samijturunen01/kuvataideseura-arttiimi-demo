/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Mirrors the contact form of Kuvataideseura Arttiimi ry (src/forms.ts → contact). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Kuvataideseura Arttiimi ry',
  senderName: 'Arttiimin verkkosivujen lomake',
  subjectPrefix: 'Arttiimi: uusi yhteydenotto',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#013C86',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'aihe',
      label: 'Aihe',
      required: true,
      max: 200,
      options: {
        jasenyys: 'Jäsenhakemus',
        ryhmat: 'Ryhmät, kurssit ja Ikinuoret',
        tilat: 'Työtila tai tilavuokra',
        nayttelyt: 'Näyttelyt ja yhteistyö',
        muu: 'Muu asia',
      },
    },
    { key: 'opiskelija', label: 'Opiskelija (jäsenmaksu 15 €)', max: 10 },
    { key: 'nimi', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'sahkoposti', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'puhelin', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'esittely', label: 'Esittely', max: 2000, type: 'long' },
    { key: 'viesti', label: 'Viesti', min: 10, max: 2000, type: 'long' },
  ],
}
