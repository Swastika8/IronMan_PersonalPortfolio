/** Set approved=true only after recording permission in docs/asset-manifest.json. */
export const characterAssets: Record<string, { src: string; approved: boolean; alt: string }> = {
  'iron-man': {
    src: '/assets/characters/iron-man/idle.webp',
    approved: false,
    alt: 'Approved Iron Man chibi artwork',
  },
  'spider-man': {
    src: '/assets/characters/spider-man/hanging.webp',
    approved: false,
    alt: 'Approved hanging Spider-Man chibi artwork',
  },
  'all-might': {
    src: '/assets/characters/all-might/idle.webp',
    approved: false,
    alt: 'Approved All Might artwork',
  },
  deku: { src: '/assets/characters/deku/idle.webp', approved: false, alt: 'Approved Deku artwork' },
  bakugo: {
    src: '/assets/characters/bakugo/idle.webp',
    approved: false,
    alt: 'Approved Bakugo artwork',
  },
  gojo: { src: '/assets/characters/gojo/idle.webp', approved: false, alt: 'Approved Gojo artwork' },
};
