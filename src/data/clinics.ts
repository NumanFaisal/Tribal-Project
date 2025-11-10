export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
}

export const clinics: Clinic[] = [
  {
    id: '1',
    name: 'Primary Health Center Ranchi',
    address: 'Main Road, Ranchi, Jharkhand',
    phone: '+91-651-2234567',
    distance: '5 km'
  },
  {
    id: '2',
    name: 'Community Health Center Khunti',
    address: 'Khunti Block, Jharkhand',
    phone: '+91-651-3345678',
    distance: '12 km'
  },
  {
    id: '3',
    name: 'District Hospital Gumla',
    address: 'Hospital Road, Gumla, Jharkhand',
    phone: '+91-651-4456789',
    distance: '25 km'
  }
];
