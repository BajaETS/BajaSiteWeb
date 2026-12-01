import type { TeamSection } from './types'

/**
 * THE TEAM ROSTER.
 *
 * -- Adding a member -----------------------------------------------------------
 *   1. Put their photo in public/Team/ (a square crop looks best - the site shows a circle).
 *   2. Copy an existing line below, paste it into the right section, edit the values.
 *   3. programKey and roleKeys are LOOKUPS, not text. Each value must already exist under
 *      "team.programs" / "team.roles" in messages/en.json AND messages/fr.json. Always write
 *      the key in full, starting with "team.". If the role
 *      you need is not there yet, add it to both message files first.
 *   4. Run: npm run check
 *      It tells you if a photo path or a key is wrong, before the site breaks.
 *
 * -- Removing a member ---------------------------------------------------------
 *   Delete their line. Delete their photo from public/Team/ too, if nobody else uses it.
 *
 * -- Someone changed role ------------------------------------------------------
 *   Edit their roleKeys. Somebody can hold more than one:
 *     roleKeys: ['team.roles.mechanics', 'team.roles.cvt-lead']
 *
 * The order here is the order shown on the page. "nickname" and "linkedin" are optional:
 * leave the whole property out if the person does not have one.
 *
 * This roster used to be copied into BOTH message files, identically - 171 values in each,
 * none of which changed with language. It lives here once now.
 */
export const TEAM_SECTIONS: TeamSection[] = [
  {
    titleKey: 'team.title.management',
    members: [
      {
        name: 'Annabelle Gagnon',
        image: '/Team/Annabelle2.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.team-captain'],
        nickname: 'Annacool',
        linkedin: 'https://www.linkedin.com/in/annabelle-gagnon-ab8313311/',
      },
      {
        name: 'Charles Grenier',
        image: '/Team/berp2.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.technical-director'],
        nickname: 'Berp',
        linkedin: 'https://www.linkedin.com/in/charles-grenier-b45627292/',
      },
      {
        name: 'Élie Bazinet',
        image: '/Team/Elie Bazinet.JPG',
        programKey: 'team.programs.construction-engineering',
        roleKeys: ['team.roles.treasurer'],
        nickname: 'Élie-coptère',
        linkedin: 'https://www.linkedin.com/in/%C3%A9lie-bazinet-ab2777368/',
      },
    ],
  },
  {
    titleKey: 'team.title.team-leads',
    members: [
      {
        name: 'Pierre-Alexis Lachance',
        image: '/Team/Pierre-Alexis Lachance.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.clutch-lead'],
        nickname: 'PA-Lau',
        linkedin: 'https://www.linkedin.com/in/pierre-alexis-lachance-360a51314/',
      },
      {
        name: 'Justin Desbois',
        image: '/Team/Justin Desbois.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.driveline-lead'],
        nickname: 'Kantin',
        linkedin: 'https://www.linkedin.com/in/justin-desbois-043bb9293/',
      },
      {
        name: 'Aymeric Bellon',
        image: '/Team/Aymerick2.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.ergonomics-lead'],
        linkedin: 'https://www.linkedin.com/in/aymeric-bellon-855b77259/',
      },
      {
        name: 'Philippe Johnston',
        image: '/Team/PhilippeJohnston.jpg',
        programKey: 'team.programs.automated-production-engineering',
        roleKeys: ['team.roles.electronics-lead'],
        linkedin: 'www.linkedin.com/in/philippe-johnston-53214b25b',
      },
      {
        name: 'Jacob Dôme',
        image: '/Team/Jacob Dome.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.driveline-lead'],
        nickname: 'J D O M E',
        linkedin: 'https://www.linkedin.com/company/baja-ets/',
      },
      {
        name: 'Samuel Viens',
        image: '/Team/samViens2.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.cvt-lead'],
        nickname: 'Sam',
        linkedin: 'https://www.linkedin.com/in/samuel-viens-6ba976309/',
      },
    ],
  },
  {
    titleKey: 'team.title.mechanics',
    members: [
      {
        name: 'Léo Bazinet',
        image: '/Team/Leo.JPEG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.suspension-lead'],
        nickname: 'Le Roux',
        linkedin: 'https://www.linkedin.com/in/léo-bazinet-78165a232/',
      },
      {
        name: 'Mika Loiselle',
        image: '/Team/MIKA2.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.brakes-lead'],
        linkedin: 'https://www.linkedin.com/in/mika-loiselle-ba010b231/',
      },
      {
        name: 'Antoine Proulx',
        image: '/Team/Antoine.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Tony (BDT)',
        linkedin: 'https://www.linkedin.com/in/antoine-proulx-884480231/',
      },
      {
        name: 'Adrean Domenko',
        image: '/Team/Adrean Domenko.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'AD Laurent',
        linkedin: 'https://www.linkedin.com/in/adrean-domenko-aa63562b3/',
      },
      {
        name: 'Léo Tremblay',
        image: '/Team/leotremblay.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        linkedin: 'https://www.linkedin.com/in/l%C3%A9o-tremblay-aa88703a7/',
      },
      {
        name: 'Julien Rhéaume',
        image: '/Team/JulienRheaume.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
      },
      {
        name: 'Christophe Labrecque',
        image: '/Team/ChristopheLabrecque.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Chrisss',
        linkedin: 'https://www.linkedin.com/in/christophe-labrecque-8bb7b238b/',
      },
      {
        name: 'Fabrice Kwey-Du Sablon',
        image: '/Team/FabriceKwey-DuSablon.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Ki-wey',
        linkedin: 'https://www.linkedin.com/in/fabrice-kwey-du-sablon-aa8363273/',
      },
      {
        name: 'Kimi Sabourin',
        image: '/Team/Kimi Sabourin.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname:'Kinkimi',
        linkedin: 'https://www.linkedin.com/in/kimi-sabourin-222a3b220/',
      },
      {
        name: 'Gabriel Houle',
        image: '/Team/Gabriel Houle.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Gaboule',
        linkedin: 'https://www.linkedin.com/in/gabriel-houle2/',
      },
      {
        name: 'Marcelo Costa',
        image: '/Team/MarceloCosta.jpg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        linkedin: 'https://www.linkedin.com/in/marcelo-costa-377657247/',
      },
      {
        name: 'Laurent Vanier',
        image: '/Team/Laurent_Vanier.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        linkedin: 'https://www.linkedin.com/in/laurent-vanier-490766329/',
      },
      {
        name: 'Thomas Lusignan',
        image: '/Team/Thomas Lusignan.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Tousignant',
      },
      {
        name: 'Médéric Diotte',
        image: '/Team/Mederic Diotte.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Médé',
      },
      {
        name: 'Olivier Lachance',
        image: '/Team/Olivier Lachance.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'O to the L',
        linkedin :'https://www.linkedin.com/in/olivier-lachance',
      },
      {
        name: 'Danick Rouillier',
        image: '/Team/Danick Rouillier.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
      },
      {
        name: 'Joe-Charbel Sabbagh',
        image: '/Team/Joe-Charbel Sabbagh.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Jonathan',
      },
      {
        name: 'Vincent Dubé',
        image: '/Team/Vincent Dube.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        linkedin: 'https://www.linkedin.com/in/vincent-dubé-95797b156',
      },
      {
        name: 'Daniil Polotovski',
        image: '/Team/Daniil Polotovski.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        linkedin: 'https://www.linkedin.com/in/daniil-polotovski-756976190/',
      },
      {
        name: 'Tristan Létourneau',
        image: '/Team/Tristan Letourneau.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
      },
      {
        name: 'Antoine Audet',
        image: '/Team/Antoine Audet.JPG',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
        nickname: 'Mini Blaxes',
        linkedin:'www.linkedin.com/in/antoine-audet-854710443',
      },
      {
        name: 'Matis Girouard',
        image: '/Team/default1.jpeg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.mechanics'],
      },
    ],
  },
  {
    titleKey: 'team.title.electronics',
    members: [
      {
        name: 'Alex Maheu',
        image: '/Team/Alex Maheu.JPG',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
        nickname : 'El Bo-frére',
        linkedin: 'https://www.linkedin.com/in/alex-maheu-6382752b5/',
      },
      {
        name: 'Maxence Lafond',
        image: '/Team/Maxwell2.jpg',
        programKey: 'team.programs.software-engineering',
        roleKeys: ['team.roles.electronics'],
        nickname: 'Maxwell',
        linkedin: 'https://www.linkedin.com/in/maxence-lafond-b211a5218/',
      },
      {
        name: 'Maxime Poitras Cardinal',
        image: '/Team/Maxime Poitras Cardinal.JPG',
        programKey: 'team.programs.automated-production-engineering',
        roleKeys: ['team.roles.electronics'],
        linkedin: 'https://www.linkedin.com/in/maxime-poitras-cardinal-67b49530b/',
      },
      {
        name: 'Jean-Nicolas de Broeck',
        image: '/Team/Jean-Nicolas de Broeck.JPG',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
        nickname: 'Jean-Nic',
        linkedin: 'https://www.linkedin.com/in/jean-nicolas-de-broeck-189975256/',
      },
      {
        name: 'Rico Sabourin',
        image: '/Team/Rico Sabourin.JPG',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
        linkedin: 'https://www.linkedin.com/in/rico-sabourin-270348385/',
      },
      {
        name: 'Ayao Parfait Agbeto',
        image: '/Team/default1.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Mathis Vossaert',
        image: '/Team/default4.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Hubert Audrey Omgba Effa',
        image: '/Team/default3.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Steve Lionel Bouesseu Tchouabi',
        image: '/Team/default1.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Julien Collet',
        image: '/Team/default4.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Sarah Moutier',
        image: '/Team/default1.jpeg',
        programKey: 'team.programs.mechanical-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Anass Ben Salah',
        image: '/Team/default3.jpeg',
        programKey: 'team.programs.electrical-engineering',
        roleKeys: ['team.roles.electronics'], 
      },
      {
        name: 'Henri Bost',
        image: '/Team/default4.jpeg',
        programKey: 'team.programs.software-engineering',
        roleKeys: ['team.roles.electronics'],
      },
      {
        name: 'Matei Pelletier',
        image: '/Team/default3.jpeg',
        programKey: 'team.programs.automated-production-engineering',
        roleKeys: ['team.roles.electronics'],
      },
    ],
  },
]
