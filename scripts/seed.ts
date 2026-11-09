// ============================================================
// Seed : compte super administrateur, paramètres, domaines
// d'intervention, équipe et galerie (photos réelles fournies).
// Aucune fausse donnée statistique n'est créée : les projets,
// activités, dons... partiront de zéro et seront saisis par
// l'administration.
// Usage : bun scripts/seed.ts  (idempotent)
// ============================================================
import { PrismaClient } from '@prisma/client'
import crypto from 'crypto'

const db = new PrismaClient()

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.scryptSync(password, salt, 64).toString('hex')
  return `scrypt$${salt}$${hash}`
}

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@luvhes.org'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'sourire2026'

const DOMAINS = [
  {
    title: 'Éducation & encadrement',
    description:
      'Soutien scolaire, kits scolaires, frais d’école pour les orphelins et enfants défavorisés, alphabétisation et suivi des apprenants.',
    icon: 'GraduationCap',
    color: '#1e4fa3',
    order: 1,
  },
  {
    title: 'Santé communautaire',
    description:
      'Sensibilisation à l’hygiène, accompagnement des malades vers les centres de santé, campagnes de prévention et dons de médicaments essentiels.',
    icon: 'HeartPulse',
    color: '#c8102e',
    order: 2,
  },
  {
    title: 'Sécurité alimentaire & nutrition',
    description:
      'Distributions alimentaires aux familles en détresse, promotion du maraîchage familial et lutte contre la malnutrition infantile.',
    icon: 'Utensils',
    color: '#b98200',
    order: 3,
  },
  {
    title: 'Autonomisation femmes & jeunes',
    description:
      'Formations professionnelles, activités génératrices de revenus (AGR), micro-crédits solidaires et mentorat pour l’entrepreneuriat local.',
    icon: 'Sparkles',
    color: '#9333ea',
    order: 4,
  },
  {
    title: 'Aide d’urgence & solidarité',
    description:
      'Assistance aux sinistrés (inondations, déplacements), soutien aux veuves, aux personnes âgées et aux personnes vivant avec un handicap.',
    icon: 'HandHeart',
    color: '#0f766e',
    order: 5,
  },
  {
    title: 'Famille & cohésion sociale',
    description:
      'Sensibilisation au vivre-ensemble, médiation familiale, protection de l’enfant et promotion de la paix dans les communautés.',
    icon: 'Users2',
    color: '#c2410c',
    order: 6,
  },
]

const GALLERY = [
  {
    title: 'Foire communautaire — stand de l’organisation',
    caption:
      'Échanges avec les familles, artisanat local et sensibilisation lors d’une foire communautaire organisée sous chapiteau.',
    album: 'Foire communautaire',
    url: '/images/terrain/foire-communautaire.jpg',
    order: 1,
  },
  {
    title: 'Promotion de l’agriculture familiale',
    caption:
      'Présentation de produits agricoles locaux ( légumes, tubercules et récoltes des champs) lors d’une journée de promotion de l’agriculture familiale.',
    album: 'Agriculture',
    url: '/images/terrain/agriculture-familiale.png',
    order: 2,
  },
  {
    title: 'Séance de formation communautaire',
    caption:
      'Séance d’apprentissage et de renforcement des capacités animée par l’équipe au sein de notre salle communautaire.',
    album: 'Éducation',
    url: '/images/terrain/education-communautaire.png',
    order: 3,
  },
  {
    title: 'Visite à domicile — soutien aux vulnérables',
    caption:
      'Visite à domicile : écoute, accompagnement et remise d’un appui matériel à des personnes vulnérables.',
    album: 'Assistance',
    url: '/images/terrain/visite-vulnerables-1.png',
    order: 4,
  },
]

async function main() {
  console.log('→ Seed ONGD LUVHES FAMILLE ESENGO')

  // 1. Super administrateur
  const existing = await db.user.findUnique({ where: { email: ADMIN_EMAIL } })
  if (!existing) {
    await db.user.create({
      data: {
        email: ADMIN_EMAIL,
        name: 'Administrateur LUVHES',
        passwordHash: hashPassword(ADMIN_PASSWORD),
        role: 'SUPER_ADMIN',
      },
    })
    console.log(`  ✔ Super admin créé : ${ADMIN_EMAIL}`)
  } else {
    console.log(`  • Super admin déjà présent : ${ADMIN_EMAIL}`)
  }

  // 2. Paramètres par défaut
  const settings = await db.settings.findUnique({ where: { id: 'main' } })
  if (!settings) {
    await db.settings.create({
      data: {
        id: 'main',
        donationGoal: 10000,
        donationCurrency: 'USD',
        donationMessage:
          'Vos contributions permettent de financer la scolarisation des orphelins, les distributions alimentaires d’urgence, les campagnes de santé communautaire et l’autonomisation des femmes. Chaque don est enregistré et vérifié avec transparence.',
        mapEmbedUrl:
          'https://www.openstreetmap.org/export/embed.html?bbox=11.0%2C-14.0%2C32.0%2C6.0&layer=mapnik',
      },
    })
    console.log('  ✔ Paramètres créés (objectif de dons modifiable dans l’admin)')
  } else {
    console.log('  • Paramètres déjà présents')
  }

  // 3. Domaines d'intervention
  for (const d of DOMAINS) {
    const found = await db.domain.findFirst({ where: { title: d.title } })
    if (!found) {
      await db.domain.create({ data: d })
      console.log(`  ✔ Domaine : ${d.title}`)
    }
  }

  // 4. Équipe (représentante officielle)
  const rep = await db.teamMember.findFirst({ where: { name: 'OMOKOKO KOMBE Micheline' } })
  if (!rep) {
    await db.teamMember.create({
      data: {
        name: 'OMOKOKO KOMBE Micheline',
        role: 'Représentante de l’organisation',
        level: 1,
        order: 1,
        bio: 'Représentante légale de l’ONGD LUVHES FAMILLE ESENGO en République Démocratique du Congo.',
      },
    })
    console.log('  ✔ Membre de l’équipe : OMOKOKO KOMBE Micheline')
  }

  // 5. Galerie : les 4 photographies réelles du terrain
  for (const g of GALLERY) {
    const found = await db.galleryItem.findFirst({ where: { url: g.url } })
    if (!found) {
      await db.galleryItem.create({ data: { ...g, mediaType: 'IMAGE', published: true } })
      console.log(`  ✔ Photo galerie : ${g.title}`)
    }
  }

  const counts = {
    users: await db.user.count(),
    domains: await db.domain.count(),
    team: await db.teamMember.count(),
    gallery: await db.galleryItem.count(),
    projects: await db.project.count(),
    activities: await db.activity.count(),
    publications: await db.publication.count(),
    partners: await db.partner.count(),
    donations: await db.donation.count(),
    volunteers: await db.volunteer.count(),
    beneficiaries: await db.beneficiary.count(),
    messages: await db.contactMessage.count(),
    events: await db.event.count(),
    documents: await db.document.count(),
    fbPosts: await db.facebookPost.count(),
  }
  console.log('→ Comptage final :', counts)
  console.log('✔ Seed terminé.')
}

main()
  .catch((e) => {
    console.error('✘ Erreur seed :', e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())
