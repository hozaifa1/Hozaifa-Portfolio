// Copy and links for the home page sections.

export const fields = [
  'TCAD + device physics',
  'FeFET synapses',
  'Spiking networks',
  'HLS accelerators',
  'Differentiable ML',
  'Web design + full-stack',
];

export const statement = [
  { text: 'I research semiconductor devices and ' },
  { text: 'brain-inspired hardware.', em: true },
  { text: ' I also build AI systems and design ' },
  { text: 'websites for clients.', em: true },
];

export const credentials = [
  'BSc in EEE, University of Dhaka, 2026',
  'CREST 2027 Research Fellow, Silicon River Bangladesh',
];

export const selectedWork = [
  {
    title: '915× less energy',
    award: '1st place',
    event: 'Siemens EDA HLS Hackathon 2026',
    href: '/research#hls',
    img: '/images/slides/hls-cnn-reference-vs-final.webp',
  },
  {
    title: 'Stressed GAA nanowire',
    award: 'Winner',
    event: 'IEEE EDS TCAD Hackathon 2026',
    href: '/research#nanowire',
    img: '/images/slides/nanowire-cross-section.webp',
  },
  {
    title: 'Gradients through TCAD',
    award: 'Best-in-track',
    event: 'Tesseract Hackathon 2026',
    href: '/portfolio/differentiable-silicon',
    img: '/images/slides/differentiable-silicon-results.webp',
  },
  {
    title: 'Ferroelectric synapse',
    award: 'Thesis',
    event: 'CREST 2027',
    href: '/research#thesis',
    img: '/images/slides/thesis-transfer-curve.webp',
  },
  {
    title: 'AmarCircular',
    award: 'Live product',
    event: 'Bangladesh Bank circulars, summarised',
    href: 'https://amarcircular.com',
    img: '/images/work/amarcircular.webp',
    external: true,
  },
  {
    title: 'rrh.com.bd',
    award: 'Website',
    event: 'Rahman Rahman Huq, Chartered Accountants',
    href: 'https://rrh.com.bd',
    img: '/images/work/rrh.webp',
    external: true,
  },
];

/** The figure shown beside each post in lists. */
export const postFigure: Record<string, string> = {
  'ieee-eds-tcad-hackathon-gaa-nanowire': '/images/slides/nanowire-cross-section.webp',
  'siemens-hls-hackathon-cnn-energy-915x': '/images/slides/hls-cnn-reference-vs-final.webp',
};

/** Short labels for papers in lists, keyed by the publication id in lib/academic.ts. */
export const paperCard: Record<string, { venue: string; k: string; v: string }> = {
  J2: { venue: 'Springer Nature SNAM · 2026', k: 'Paper · Published', v: 'Springer SNAM 2026' },
  C1: { venue: 'IEEE EDTM · 2026 · Accepted', k: 'Paper · Accepted', v: 'IEEE EDTM 2026' },
  J1: { venue: 'IJABC · 2024', k: 'Paper · Published', v: 'IJABC 2024' },
};
