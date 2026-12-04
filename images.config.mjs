/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Sources: source-assets/original (authentic association photos and members' artworks, see
 * docs/ASSET_PROVENANCE.md). No stock or AI photos are used.
 */
const fb = 'source-assets/original/facebook'
const blog = 'source-assets/original/blog'

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Artworks are reproduced at a higher quality: colour and texture matter. */
  quality: 82,
  images: {
    // Hero: Taiteiden Yö 2026, community street painting guided by members (square for the disc frame)
    'hero-taiteiden-yo': { file: `${fb}/taiteiden-yo-2026-yhteismaalaus.jpg`, widths: [360, 520, 720, 960, 1150], crop: [430, 0, 1153, 1153] },
    'taiteiden-yo-maalaajat': { file: `${fb}/taiteiden-yo-2026-maalaajat.jpg`, widths: [480, 720, 1000] },
    'taiteiden-yo-lahikuva': { file: `${fb}/taiteiden-yo-2026-maalaus-lahikuva.jpg`, widths: [480, 720, 1000] },
    'nayttely-aitta': { file: `${fb}/nayttely-korttelimuseo-aitta.jpg`, widths: [480, 720, 1000, 1400, 2000] },
    'nayttely-veistokset': { file: `${fb}/nayttely-korttelimuseo-veistokset.jpg`, widths: [480, 720, 1000, 1400] },
    'avajaiset-korttelimuseo': { file: `${fb}/avajaiset-korttelimuseo.jpg`, widths: [480, 720, 1000, 1400] },
    'nayttely-kirjasto': { file: `${fb}/nayttely-kaupunginkirjasto.jpg`, widths: [480, 720, 1000, 1400] },
    'nayttely-kirjasto-maisemat': { file: `${fb}/nayttely-kaupunginkirjasto-maisemat.jpg`, widths: [480, 720, 1000, 1400] },
    'jasenet-tyotilassa': { file: `${fb}/jasenet-tyotilassa.jpg`, widths: [480, 720, 1000, 1400, 2000] },
    'pikkujoulut-tyotilassa': { file: `${fb}/pikkujoulut-tyotilassa.jpg`, widths: [480, 720, 1000, 1400] },
    'piha-maria-jotunin-koulu': { file: `${fb}/piha-maria-jotunin-koulu.jpg`, widths: [480, 720, 1000] },
    // Members' artworks (titles and artists as credited on the association's own website)
    'teos-laitinen': { file: `${blog}/teos-tapani-laitinen-terveisia-2024.jpg`, widths: [400, 640, 900, 1200], quality: 86 },
    'teos-heiskanen': { file: `${blog}/teos-senja-heiskanen-leuto-talvipaiva-2023.jpg`, widths: [480, 800, 1200, 1700], quality: 86 },
    'teos-sokka': { file: `${blog}/teos-irja-sokka-sakenoivaa-voimaa-2024.jpg`, widths: [400, 640, 900, 1300, 1800], quality: 86 },
    'teos-antikainen': { file: `${blog}/teos-kaarina-antikainen-aamun-valo-2024.jpg`, widths: [480, 800, 1200, 1700], quality: 86 },
    'teos-sotkasiira': { file: `${blog}/teos-mia-sotkasiira-kuopio-kollaasi.jpg`, widths: [400, 640, 1000], quality: 86 },
    'teos-makelainen': { file: `${blog}/teos-susanna-makelainen-kertomuksia-ilmoituksesta.jpg`, widths: [400, 526], quality: 88 },
    'teos-heloaho': { file: `${blog}/teos-arja-heloaho-ikinuoret-ilmoituksesta.jpg`, widths: [480, 800, 1080], quality: 86 },
  },
}
