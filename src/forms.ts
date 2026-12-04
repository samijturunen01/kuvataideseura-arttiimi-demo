/**
 * PROJECT FORM REGISTRY – the forms whose payload a backend receives, by form id.
 * apps-script/Site.js mirrors the fields of `contact` (apps-script/site-sync.test.ts checks it).
 *
 * One form serves every way people contact the association: joining as a member (the main goal),
 * groups and courses, the studio, exhibitions and anything else. The topic decides which
 * free-text field is shown, so a membership application stays short.
 */
import type { FormSpec } from './core/forms/types'

export const topics = [
  { value: 'jasenyys', label: 'Haluan liittyä jäseneksi' },
  { value: 'ryhmat', label: 'Ryhmät, kurssit ja Ikinuoret' },
  { value: 'tilat', label: 'Työtila tai tilavuokra' },
  { value: 'nayttelyt', label: 'Näyttelyt ja yhteistyö' },
  { value: 'muu', label: 'Muu asia' },
] as const

export type TopicValue = (typeof topics)[number]['value']

export const contactForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'aihe', label: 'Mitä asiasi koskee?', type: 'radio', required: true, options: topics },
    { name: 'opiskelija', label: 'Olen opiskelija (jäsenmaksu 15 €)', type: 'checkbox', showWhen: (v) => v.aihe === 'jasenyys' },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'sahkoposti', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
    {
      name: 'esittely',
      label: 'Kerro halutessasi itsestäsi ja taiteestasi',
      type: 'textarea',
      maxLength: 2000,
      showWhen: (v) => v.aihe === 'jasenyys',
    },
    {
      name: 'viesti',
      label: 'Viesti',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 2000,
      showWhen: (v) => Boolean(v.aihe) && v.aihe !== 'jasenyys',
    },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: contactForm,
}
