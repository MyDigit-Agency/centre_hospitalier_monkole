export interface Doctor {
  id: string;
  nameFr: string;
  nameEn: string;
  specialty: string;
  specialtyEn: string;
  center: string;
  bioFr: string;
  bioEn: string;
  expertiseFr: string[];
  expertiseEn: string[];
  languages: string[];
  qualifications: string[];
  photo: string;
}

export const doctors: Doctor[] = [
  {
    id: 'dr-mukendi',
    nameFr: 'Dr. Jean-Pierre Mukendi',
    nameEn: 'Dr. Jean-Pierre Mukendi',
    specialty: 'Médecine Interne',
    specialtyEn: 'Internal Medicine',
    center: 'chme-mont-ngafula',
    bioFr: 'Plus de 20 ans d\'expérience en médecine interne avec une expertise en maladies tropicales et infectieuses.',
    bioEn: 'Over 20 years of experience in internal medicine with expertise in tropical and infectious diseases.',
    expertiseFr: ['Maladies tropicales', 'Maladies infectieuses', 'Médecine générale'],
    expertiseEn: ['Tropical diseases', 'Infectious diseases', 'General medicine'],
    languages: ['Français', 'Lingala', 'English'],
    qualifications: ['MD — Université de Kinshasa', 'Spécialisation en Médecine Interne'],
    photo: '',
  },
  {
    id: 'dr-kabamba',
    nameFr: 'Dr. Marie Kabamba',
    nameEn: 'Dr. Marie Kabamba',
    specialty: 'Gynécologie-Obstétrique',
    specialtyEn: 'Obstetrics-Gynecology',
    center: 'chme-mont-ngafula',
    bioFr: 'Spécialiste en suivi de grossesse à haut risque et en chirurgie gynécologique.',
    bioEn: 'Specialist in high-risk pregnancy follow-up and gynecological surgery.',
    expertiseFr: ['Grossesse à haut risque', 'Chirurgie gynécologique', 'Échographie obstétricale'],
    expertiseEn: ['High-risk pregnancy', 'Gynecological surgery', 'Obstetric ultrasound'],
    languages: ['Français', 'Lingala'],
    qualifications: ['MD — Université de Lubumbashi', 'Spécialisation en Gynécologie-Obstétrique'],
    photo: '',
  },
  {
    id: 'dr-nzuzi',
    nameFr: 'Dr. Patrick Nzuzi',
    nameEn: 'Dr. Patrick Nzuzi',
    specialty: 'Pédiatrie',
    specialtyEn: 'Pediatrics',
    center: 'chme-mont-ngafula',
    bioFr: 'Pédiatre dévoué avec une attention particulière pour la néonatologie et les soins pédiatriques d\'urgence.',
    bioEn: 'Dedicated pediatrician with special attention to neonatology and emergency pediatric care.',
    expertiseFr: ['Néonatologie', 'Urgences pédiatriques', 'Vaccination'],
    expertiseEn: ['Neonatology', 'Pediatric emergencies', 'Vaccination'],
    languages: ['Français', 'Lingala', 'English'],
    qualifications: ['MD — Université de Kinshasa', 'Fellowship en Pédiatrie'],
    photo: '',
  },
  {
    id: 'dr-mwamba',
    nameFr: 'Dr. Sarah Mwamba',
    nameEn: 'Dr. Sarah Mwamba',
    specialty: 'Chirurgie Générale',
    specialtyEn: 'General Surgery',
    center: 'chme-mont-ngafula',
    bioFr: 'Chirurgien expérimenté spécialisé dans les interventions mini-invasives et la chirurgie digestive.',
    bioEn: 'Experienced surgeon specializing in minimally invasive procedures and digestive surgery.',
    expertiseFr: ['Chirurgie mini-invasive', 'Chirurgie digestive', 'Chirurgie d\'urgence'],
    expertiseEn: ['Minimally invasive surgery', 'Digestive surgery', 'Emergency surgery'],
    languages: ['Français', 'English'],
    qualifications: ['MD — Université Catholique de Louvain', 'Spécialisation en Chirurgie'],
    photo: '',
  },
  {
    id: 'dr-lumumba',
    nameFr: 'Dr. Alice Lumumba',
    nameEn: 'Dr. Alice Lumumba',
    specialty: 'Cardiologie',
    specialtyEn: 'Cardiology',
    center: 'centre-medical-gombe',
    bioFr: 'Cardiologue avec une expertise en échocardiographie et en prévention cardiovasculaire.',
    bioEn: 'Cardiologist with expertise in echocardiography and cardiovascular prevention.',
    expertiseFr: ['Échocardiographie', 'Prévention cardiovasculaire', 'Hypertension artérielle'],
    expertiseEn: ['Echocardiography', 'Cardiovascular prevention', 'Arterial hypertension'],
    languages: ['Français', 'Lingala'],
    qualifications: ['MD — Université de Kinshasa', 'DES Cardiologie'],
    photo: '',
  },
  {
    id: 'dr-tshimanga',
    nameFr: 'Dr. David Tshimanga',
    nameEn: 'Dr. David Tshimanga',
    specialty: 'Ophtalmologie',
    specialtyEn: 'Ophthalmology',
    center: 'centre-medical-gombe',
    bioFr: 'Spécialiste des maladies oculaires avec une expertise en chirurgie de la cataracte.',
    bioEn: 'Eye disease specialist with expertise in cataract surgery.',
    expertiseFr: ['Chirurgie de la cataracte', 'Glaucome', 'Rétinopathie'],
    expertiseEn: ['Cataract surgery', 'Glaucoma', 'Retinopathy'],
    languages: ['Français', 'Tshiluba', 'English'],
    qualifications: ['MD — Université de Kinshasa', 'Spécialisation en Ophtalmologie'],
    photo: '',
  },
];
