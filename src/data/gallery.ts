export type GalleryCategory =
  | 'Wedding Photography'
  | 'Pre-Wedding Photography'
  | 'Event Photography'
  | 'Birthday Photography'
  | 'Portrait Photography'
  | 'Fashion Photography'
  | 'Product Photography'
  | 'Maternity Photography'
  | 'Cinematic Photography'
  | 'Mobile Photography'
  | 'Other Creative Work'

export interface GalleryImage {
  id: number
  src: string
  category: GalleryCategory
  title: string
  description: string
  featured: boolean
  alt: string
}

// TEMPORARY DEVELOPMENT PLACEHOLDERS — replace src values with Sushmanth's original photographs.
// Keep image paths in this file so gallery, filters, lightbox and Instagram preview stay synchronized.
// Recommended: add originals to public/images/<category>/ and replace the remote URL with /images/<category>/<file>.
// No photographs are included until Sushmanth supplies his original work.
// Add each original image as an object with its local /images path and category.
export const gallery: GalleryImage[] = []

export const categories: Array<'All' | GalleryCategory> = [
  'All', 'Wedding Photography', 'Pre-Wedding Photography', 'Event Photography',
  'Birthday Photography', 'Portrait Photography', 'Fashion Photography',
  'Product Photography', 'Maternity Photography', 'Cinematic Photography',
  'Mobile Photography', 'Other Creative Work',
]
