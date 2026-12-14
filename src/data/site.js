import cases from './cases.json';
import jobs from './jobs.json';

export const GROUP_ORDER = [
  'AI', 'Offentlig sektor', 'Finans og forsikring', 'Helse', 'Maritim', 'Handel',
  'Transport og logistikk', 'Media', 'Spill og læring', 'Telekom', 'Industri og energi', 'Startups og scaleups',
];

export const slugify = (s) =>
  s.toLowerCase()
    .replace(/å/g, 'a').replace(/æ/g, 'ae').replace(/ø/g, 'o')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const groups = GROUP_ORDER
  .map((name) => ({ name, slug: slugify(name), count: cases.filter((c) => c.group === name).length }))
  .filter((g) => g.count > 0);

export const jobId = (j) => `stilling-${slugify(j.role[0])}-${slugify(j.location[0])}`;
export { cases, jobs };

export const BOOK_URL = 'https://calendar.app.google/Uz6wXHcCDvZTKbBs8';

export const people = {
  thomasH: { name: 'Thomas Halmø', role: 'Daglig leder, Oslo', email: 'thomas@fink.no', tel: '472 43 000', img: '/img/photos/thomas-halmo.webp' },
  christianN: { name: 'Christian Nordvik', role: 'COO, Oslo', email: 'christian.nordvik@fink.no', tel: '911 51 066', img: '/img/photos/christian-nordvik.webp' },
  kjell: { name: 'Kjell Stokke', role: 'Daglig leder, Trondheim', email: 'kjell@fink.no', tel: '452 12 123', img: '/img/photos/kjell-stokke.webp' },
  hilde: { name: 'Hilde Reindal', role: 'COO, Trondheim', email: 'hilde@fink.no', tel: '934 08 660', img: '/img/photos/hilde-reindal.webp' },
  nora: { name: 'Nora Svarverud Aasen', role: 'Leder for produkt og design', email: 'nora@fink.no', tel: '900 85 391', img: '/img/photos/nora-svarverud-aasen.webp' },
  audun: { name: 'Audun Fjellvang Karlsrud', role: 'Leder for produkt og design', email: 'audun@fink.no', tel: '400 59 628', img: '/img/photos/audun-fjellvang-karlsrud.webp' },
  martine: { name: 'Martine Rolid Leonardsen', role: 'Leder for teknologi', email: 'martine@fink.no', tel: '482 83 241', img: '/img/photos/martine-rolid-leonardsen.webp' },
  mats: { name: 'Mats Klevar', role: 'Salg', email: 'mats@fink.no', tel: '+47 988 52 149', img: '/img/photos/sales_mats.webp' },
  thomasR: { name: 'Thomas Rostad', role: 'Salg', email: 'thomas.rostad@fink.no', tel: '+47 469 65 910', img: '/img/photos/sales_thomas.webp' },
  christianV: { name: 'Christian Vinterly', role: 'CFO/Styreleder, Oslo', email: 'christian@fink.no', tel: '997 77 255', img: '/img/photos/christian-vinterly.webp' },
};
export const telHref = (t) => 'tel:' + (t.startsWith('+') ? t : '+47' + t).replace(/\s/g, '');
