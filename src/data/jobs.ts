export interface Job {
  id: string;
  titleFr: string;
  titleEn: string;
  departmentFr: string;
  departmentEn: string;
  typeFr: string;
  typeEn: string;
  descFr: string;
  descEn: string;
  date: string;
}

export const jobs: Job[] = [
  {
    id: 'infirmier-urgences',
    titleFr: 'Infirmier(ère) — Service des Urgences',
    titleEn: 'Nurse — Emergency Department',
    departmentFr: 'Urgences',
    departmentEn: 'Emergency',
    typeFr: 'Temps plein',
    typeEn: 'Full-time',
    descFr: 'Nous recherchons un(e) infirmier(ère) expérimenté(e) pour rejoindre notre équipe des urgences.',
    descEn: 'We are looking for an experienced nurse to join our emergency team.',
    date: '2026-03-20',
  },
  {
    id: 'medecin-generaliste',
    titleFr: 'Médecin Généraliste',
    titleEn: 'General Practitioner',
    departmentFr: 'Médecine Générale',
    departmentEn: 'General Medicine',
    typeFr: 'Temps plein',
    typeEn: 'Full-time',
    descFr: 'Rejoignez notre équipe médicale en tant que médecin généraliste au sein de notre centre de santé.',
    descEn: 'Join our medical team as a general practitioner at our health center.',
    date: '2026-03-10',
  },
];
