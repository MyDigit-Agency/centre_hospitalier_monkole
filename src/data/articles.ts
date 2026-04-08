export interface Article {
  id: string;
  titleFr: string;
  titleEn: string;
  excerptFr: string;
  excerptEn: string;
  categoryFr: string;
  categoryEn: string;
  date: string;
  image: string;
  bodyFr: string;
  bodyEn: string;
}

export const articles: Article[] = [
  {
    id: 'prevention-paludisme',
    titleFr: 'Prévention du paludisme : les gestes essentiels',
    titleEn: 'Malaria Prevention: Essential Steps',
    excerptFr: 'Découvrez les mesures de prévention efficaces pour protéger votre famille contre le paludisme.',
    excerptEn: 'Discover effective prevention measures to protect your family from malaria.',
    categoryFr: 'Prévention',
    categoryEn: 'Prevention',
    date: '2026-03-15',
    image: '',
    bodyFr: 'Le paludisme reste une préoccupation majeure de santé publique en République Démocratique du Congo. Voici les mesures essentielles de prévention que chaque famille devrait adopter...',
    bodyEn: 'Malaria remains a major public health concern in the Democratic Republic of Congo. Here are the essential prevention measures every family should adopt...',
  },
  {
    id: 'nouveau-scanner',
    titleFr: 'Monkole se dote d\'un nouveau scanner de dernière génération',
    titleEn: 'Monkole Acquires a New State-of-the-Art CT Scanner',
    excerptFr: 'L\'hôpital renforce son plateau technique avec l\'acquisition d\'un scanner de haute résolution.',
    excerptEn: 'The hospital strengthens its technical platform with the acquisition of a high-resolution CT scanner.',
    categoryFr: 'Innovation',
    categoryEn: 'Innovation',
    date: '2026-03-01',
    image: '',
    bodyFr: 'Dans le cadre de notre engagement continu pour l\'excellence médicale, l\'Hôpital Monkole a récemment acquis un scanner de dernière génération...',
    bodyEn: 'As part of our ongoing commitment to medical excellence, Monkole Hospital recently acquired a state-of-the-art CT scanner...',
  },
  {
    id: 'campagne-vaccination',
    titleFr: 'Campagne de vaccination infantile : calendrier 2026',
    titleEn: 'Childhood Vaccination Campaign: 2026 Schedule',
    excerptFr: 'Consultez le calendrier complet des vaccinations pour protéger vos enfants tout au long de l\'année.',
    excerptEn: 'Check the complete vaccination schedule to protect your children throughout the year.',
    categoryFr: 'Actualité',
    categoryEn: 'Hospital News',
    date: '2026-02-20',
    image: '',
    bodyFr: 'La vaccination est l\'un des moyens les plus efficaces pour protéger la santé de vos enfants. L\'Hôpital Monkole propose un programme complet de vaccination...',
    bodyEn: 'Vaccination is one of the most effective ways to protect your children\'s health. Monkole Hospital offers a comprehensive vaccination program...',
  },
  {
    id: 'sante-maternelle',
    titleFr: 'Santé maternelle : l\'importance du suivi prénatal',
    titleEn: 'Maternal Health: The Importance of Prenatal Care',
    excerptFr: 'Un suivi prénatal régulier est essentiel pour une grossesse en bonne santé.',
    excerptEn: 'Regular prenatal care is essential for a healthy pregnancy.',
    categoryFr: 'Conseils santé',
    categoryEn: 'Health Advice',
    date: '2026-02-10',
    image: '',
    bodyFr: 'Le suivi prénatal est un élément clé pour assurer la santé de la mère et du bébé. À l\'Hôpital Monkole, notre équipe de gynécologie-obstétrique propose un accompagnement personnalisé...',
    bodyEn: 'Prenatal care is a key element in ensuring the health of both mother and baby. At Monkole Hospital, our obstetrics-gynecology team offers personalized support...',
  },
];
