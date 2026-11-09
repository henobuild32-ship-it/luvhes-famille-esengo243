// Données et coordonnées officielles de l'ONGD LUVHES FAMILLE ESENGO
export const SITE = {
  name: 'ONGD LUVHES FAMILLE ESENGO',
  shortName: 'LUVHES',
  tagline: 'Ensemble pour la famille, l’espoir et le développement',
  description:
    'Organisation Non Gouvernementale de Développement (ONGD) dédiée à la promotion de la famille, à la protection des personnes vulnérables et au développement communautaire en République Démocratique du Congo.',
  country: 'République Démocratique du Congo',
  email: 'michelineomokoko70@gmail.com',
  representative: 'OMOKOKO KOMBE Micheline',
  representativeRole: 'Représentante',
  whatsapp: ['+243 811 861 032', '+243 999 562 447'],
  bank: {
    name: 'UBA (United Bank for Africa)',
    account: '01502059101O',
    purpose: 'Dons, soutien et virements bancaires',
  },
  facebook:
    'https://www.facebook.com/people/ONGD-LUVHES-FAMILLE-ESENGO/61567805519174/',
  year: '2026',
}

export const waLink = (phone: string) =>
  `https://wa.me/${phone.replace(/[^0-9]/g, '')}`

export function formatDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
