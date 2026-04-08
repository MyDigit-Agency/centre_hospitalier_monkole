export interface Center {
  id: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  address: string;
  phone: string;
  email: string;
  hoursFr: string;
  hoursEn: string;
  emergency: boolean;
  image: string;
  labelFr?: string;
  labelEn?: string;
  mapsUrl?: string;
}

export const centers: Center[] = [
  {
    id: 'chme-mont-ngafula',
    nameFr: 'Centre Hospitalier Mère et Enfant (CHME)',
    nameEn: 'Mother and Child Hospital Center (CHME)',
    descFr: 'Le centre hospitalier principal du Centre Hospitalier Monkole, offrant l\'ensemble des services médicaux et chirurgicaux, avec un service d\'urgences disponible 24h/24.',
    descEn: 'The main hospital center of Centre Hospitalier Monkole, offering all medical and surgical services, with a 24/7 emergency department.',
    address: '10, Avenue Monkole, Mont Ngafula, Kinshasa',
    phone: '0890 000 012',
    email: 'info@monkole.cd',
    hoursFr: 'Ouvert 24h/24, 7j/7',
    hoursEn: 'Open 24/7',
    emergency: true,
    image: '',
    labelFr: 'Centre principal',
    labelEn: 'Main Center',
    mapsUrl: 'https://www.google.com/maps/place/C.h.+Monkole/data=!4m2!3m1!1s0x0:0x9b86567f41aa36c5',
  },
  {
    id: 'centre-medical-gombe',
    nameFr: 'Centre Médical Monkole',
    nameEn: 'Monkole Medical Center',
    descFr: 'Centre de soins ambulatoires et de consultations spécialisées situé dans la commune de la Gombe.',
    descEn: 'Outpatient care and specialized consultation center located in the Gombe commune.',
    address: '75, Avenue des Lokele, Gombe, Kinshasa',
    phone: '0890 003 060',
    email: 'gombe@monkole.cd',
    hoursFr: 'Lundi – Vendredi : 08h00 – 18h00\nSamedi : 08h00 – 13h00',
    hoursEn: 'Monday – Friday: 08:00 AM – 06:00 PM\nSaturday: 08:00 AM – 01:00 PM',
    emergency: false,
    image: '',
    labelFr: 'Centre de consultations',
    labelEn: 'Consultation Center',
    mapsUrl: 'https://www.google.com/maps/place/Cente+Medical+Monkole/data=!4m2!3m1!1s0x0:0xa8b60ecf83536bfd',
  },
];
