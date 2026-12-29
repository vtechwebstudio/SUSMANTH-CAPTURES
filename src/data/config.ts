export const business = {
  brand: 'SUSMANTH CAPTURES',
  photographer: 'Sushmanth',
  whatsappDisplay: '+91 8019229205',
  whatsappNumber: '918019229205',
  email: 'sudhasushmanth22@gmail.com',
  instagramUrl: 'https://www.instagram.com/susmanth_naidu/',
  instagramHandle: '@susmanth_naidu',
  location: 'Angara, Mandapeta Mandal, East Godavari, Andhra Pradesh, India.',
}

export const profilePhoto = '/images/profile/sushmanth-profile.jpg'

export const whatsappUrl = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
