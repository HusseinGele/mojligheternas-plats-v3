import type { NavItem } from '@/lib/definitions';
import type { TFunction } from 'i18next';

export const navigationRoutes = (t: TFunction): NavItem[] => [
  { name: t('nav.home'), path: '/' },
  { name: t('nav.about'), path: '/about' },
  {
    name: t('nav.activities'),
    path: '#',
    subItems: [
      { name: t('nav.leadership'), path: '/activities/leadership' },
      { name: t('nav.dreamAcademy'), path: '/activities/dream-academy' },
      { name: t('nav.summerCamp'), path: '/activities/summer-camp' },
      { name: t('nav.autumnCamp'), path: '/activities/autumn-camp' },
      { name: t('nav.eveningOpen'), path: '/activities/evening-open' },
    ],
  },
  {
    name: t('nav.euCollaborations'),
    path: '#',
    subItems: [
      { name: 'Erasmus', path: '/eu/erasmus' },
      { name: 'Erasmus+', path: '/eu/erasmus-plus' },
      { name: t('nav.futureNarrative'), path: '/eu/future-narrative' },
    ],
  },
  { name: t('nav.news'), path: '/news' },
  { name: t('nav.events'), path: '/events' },
  { name: t('nav.projects'), path: '/projects' },
  { name: t('nav.partners'), path: '/partners' },
  { name: t('nav.media'), path: '/media' },
  { name: t('nav.contact'), path: '/contact' },
  { name: t('nav.engage'), path: '/engage' },
];
