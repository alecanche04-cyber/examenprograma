import { Property } from '@/types/property';
import { User } from '@/types/user';

export const mockUsers: User[] = [
  {
    id: 'USR-2941',
    name: 'Sarah Miller',
    email: 'sarah.miller@luxuryestates.com',
    role: 'Broker',
    status: 'Active',
    avatar: 'https://i.pravatar.cc/150?u=USR-2941',
    properties: 24,
    salesYTD: 4200000,
  },
  {
    id: 'USR-8821',
    name: 'Marcus Chen',
    email: 'marcus.chen@luxuryestates.com',
    role: 'Agent',
    status: 'Pending',
    avatar: 'https://i.pravatar.cc/150?u=USR-8821',
    properties: 8,
    salesYTD: 1800000,
  },
  {
    id: 'USR-1029',
    name: 'Elias Thorne',
    email: 'elias.thorne@luxuryestates.com',
    role: 'Administrator',
    status: 'Active',
    avatar: 'https://i.pravatar.cc/150?u=USR-1029',
    properties: 0,
    accessLevel: 'Level 5',
  },
  {
    id: 'USR-3310',
    name: 'Anna Koval',
    email: 'anna.k@luxuryestates.com',
    role: 'Viewer',
    status: 'Suspended',
    avatar: 'https://i.pravatar.cc/150?u=USR-3310',
    properties: 0,
    lastLogin: '2mo ago',
  },
  {
    id: 'USR-9942',
    name: "David O'Conner",
    email: 'david.o@luxuryestates.com',
    role: 'Agent',
    status: 'Active',
    avatar: 'https://i.pravatar.cc/150?u=USR-9942',
    properties: 14,
    salesYTD: 3100000,
  }
];

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'The Glass Pavilion',
    price: 5250000,
    location: 'Beverly Hills, California',
    address: '123 Luxury Ln, Beverly Hills, CA',
    type: 'Villa',
    status: 'Exclusive',
    bedrooms: 5,
    bathrooms: 4.5,
    area: 4200,
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCra-FKp81t0_OM8bWD55m2o9OOSnR_v7D0UilyExMImxyIcr9tIMZ2Py3HcC0ra_MtSsBkduMcwxUNKI9_iSXFFr_YRON1SF9hNM3fcYy-uG7N7uusL0Z367WINi1V7_GwfNQx-gsbUqLtzVi4ivFyqFQGb4qBs79bALeSFb6i3_ZnJnI1VVrN-VeZYHjfYyQI5C6zy90N3uxWZpwzIBhNoUDKKQjQ8EOEYPoyPTzhnh6b6AS3dkkFJ8t4xSDC6qjhMrQUoUPnAeM'],
    description: 'A modern masterpiece of glass and steel.',
    amenities: ['Swimming Pool', 'Gym', 'Parking', 'AC', 'Wifi', 'Patio'],
    isFeatured: true
  },
  {
    id: '2',
    title: 'Azure Heights Penthouse',
    price: 3800000,
    location: 'Downtown, Vancouver',
    address: '456 Skyline Dr, Vancouver, BC',
    type: 'Penthouse',
    status: 'New Arrival',
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDurAGHzg_fpQxFal-obkFVy1Q3WLPdueAQpz0itcQiRV-WfvulnBEDJbNeV8J06q4mX7PTtXYVJjX4-mHVr_khZLZxQ_s8f6fruGqzeqALyMu8wEHRK1EsOs9f4_jPmS7FxcdzrDkR88Wz0GjaPLXkTZRoJQfur59rxYRLi-WYcW-VU_gKS39CPLOMlftvqGvW0IOk5tXgst5mJ4WQM-ICN4vkdel9ido9YFUQga0OI10i6NSe5W4owt33-2YRi_b_ltdZW2QZC5s'],
    description: 'Luxury living in the clouds.',
    amenities: ['Gym', 'Parking', 'AC', 'Wifi', 'Patio']
  },
  {
    id: '3',
    title: 'Modern Family Home',
    price: 850000,
    location: 'Seattle, Washington',
    address: '123 Pine St, Seattle, WA',
    type: 'House',
    status: 'FOR SALE',
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E'],
    description: 'Perfect for a growing family.',
    amenities: ['Parking', 'AC', 'Wifi', 'Patio']
  }
];

export function getFavorites(): Property[] {
  return [...mockProperties]; // For now, all mock properties are favorites
}
