export interface Service {
  id: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  icon: string;
  center: string;
  category: string;
}

export const services: Service[] = [
  {
    id: 'urgences',
    nameFr: 'Urgences',
    nameEn: 'Emergency Care',
    descFr: 'Prise en charge rapide des urgences médicales et chirurgicales, disponible 24 heures sur 24 au CHME.',
    descEn: 'Rapid management of medical and surgical emergencies, available 24/7 at CHME.',
    icon: 'Siren',
    center: 'chme-mont-ngafula',
    category: 'urgence',
  },
  {
    id: 'maternite',
    nameFr: 'Maternité & Gynécologie-Obstétrique',
    nameEn: 'Maternity & Obstetrics-Gynecology',
    descFr: 'Suivi de grossesse, accouchement sécurisé et soins gynécologiques complets dans un environnement adapté.',
    descEn: 'Pregnancy follow-up, safe delivery, and comprehensive gynecological care in an adapted environment.',
    icon: 'Baby',
    center: 'chme-mont-ngafula',
    category: 'specialite',
  },
  {
    id: 'pediatrie',
    nameFr: 'Pédiatrie',
    nameEn: 'Pediatrics',
    descFr: 'Soins médicaux spécialisés pour les nourrissons, enfants et adolescents, avec un suivi personnalisé.',
    descEn: 'Specialized medical care for infants, children, and adolescents, with personalized follow-up.',
    icon: 'Heart',
    center: 'chme-mont-ngafula',
    category: 'specialite',
  },
  {
    id: 'laboratoire',
    nameFr: 'Laboratoire d\'analyses',
    nameEn: 'Laboratory',
    descFr: 'Analyses biologiques et examens de laboratoire avec des résultats fiables et rapides.',
    descEn: 'Biological analyses and lab exams with reliable and fast results.',
    icon: 'FlaskConical',
    center: 'chme-mont-ngafula',
    category: 'diagnostic',
  },
  {
    id: 'imagerie',
    nameFr: 'Imagerie Médicale',
    nameEn: 'Medical Imaging',
    descFr: 'Radiographie, échographie et examens d\'imagerie de pointe pour un diagnostic précis.',
    descEn: 'X-ray, ultrasound, and advanced imaging exams for precise diagnostics.',
    icon: 'ScanLine',
    center: 'chme-mont-ngafula',
    category: 'diagnostic',
  },
  {
    id: 'chirurgie',
    nameFr: 'Chirurgie Générale',
    nameEn: 'General Surgery',
    descFr: 'Interventions chirurgicales programmées et d\'urgence réalisées par des chirurgiens expérimentés.',
    descEn: 'Scheduled and emergency surgical procedures performed by experienced surgeons.',
    icon: 'Stethoscope',
    center: 'chme-mont-ngafula',
    category: 'specialite',
  },
  {
    id: 'medecine-interne',
    nameFr: 'Médecine Interne',
    nameEn: 'Internal Medicine',
    descFr: 'Diagnostic et traitement des pathologies complexes de l\'adulte avec une approche globale.',
    descEn: 'Diagnosis and treatment of complex adult diseases with a comprehensive approach.',
    icon: 'Activity',
    center: 'chme-mont-ngafula',
    category: 'specialite',
  },
  {
    id: 'ophtalmologie',
    nameFr: 'Ophtalmologie',
    nameEn: 'Ophthalmology',
    descFr: 'Soins oculaires complets, du dépistage aux interventions chirurgicales spécialisées.',
    descEn: 'Comprehensive eye care, from screening to specialized surgical procedures.',
    icon: 'Eye',
    center: 'centre-medical-gombe',
    category: 'specialite',
  },
  {
    id: 'dentaire',
    nameFr: 'Soins Dentaires',
    nameEn: 'Dental Care',
    descFr: 'Soins dentaires préventifs et curatifs pour toute la famille, dans un cadre moderne.',
    descEn: 'Preventive and curative dental care for the whole family in a modern setting.',
    icon: 'Smile',
    center: 'centre-medical-gombe',
    category: 'specialite',
  },
  {
    id: 'cardiologie',
    nameFr: 'Cardiologie',
    nameEn: 'Cardiology',
    descFr: 'Dépistage, diagnostic et prise en charge des maladies cardiovasculaires.',
    descEn: 'Screening, diagnosis, and management of cardiovascular diseases.',
    icon: 'HeartPulse',
    center: 'centre-medical-gombe',
    category: 'specialite',
  },
];
