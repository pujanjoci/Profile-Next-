export interface GalleryPost {
  id: string
  src: string
  title: string
  caption: string
  location: string
  aspect: 'portrait' | 'landscape' | 'square'
  width: number
  height: number
  likes: number
  likedBy: string
  postedAt: string
}

export interface GalleryHighlight {
  id: string
  label: string
  cover: string
  postId: string
}

export const GALLERY_PROFILE = {
  username: 'pujan._.joshi',
  name: 'Pujan Joshi',
  avatar: '/chatgpt-headshot.webp',
  instagramUrl: 'https://www.instagram.com/pujan._.joshi/',
  websiteLabel: 'www.pujan-joshi.com.np',
} as const

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: '10',
    src: '/images/profile-10.webp',
    title: 'Tihar Lights Over the Valley',
    caption: 'Tihar Night',
    location: 'Kathmandu Valley, Nepal',
    aspect: 'landscape',
    width: 1600,
    height: 739,
    likes: 342,
    likedBy: 'pujan._.joshi',
    postedAt: '2d',
  },
  {
    id: '11',
    src: '/images/profile-11.webp',
    title: 'Above the Clouds',
    caption: 'Sailung treating the view right.',
    location: 'Himalayan Range, Nepal',
    aspect: 'portrait',
    width: 2252,
    height: 4000,
    likes: 289,
    likedBy: 'Color.Lights',
    postedAt: '5d',
  },
  {
    id: '12',
    src: '/images/profile-12.webp',
    title: 'Fit Check',
    caption: 'Pov: you\'re the phone.',
    location: 'Bhaktapur, Nepal',
    aspect: 'portrait',
    width: 2296,
    height: 2634,
    likes: 214,
    likedBy: 'Phone.lens',
    postedAt: '1w',
  },
  {
    id: '01',
    src: '/images/profile-1.webp',
    title: 'Mountain View',
    caption: 'View from CCTV, Ghandruk, Nepal',
    location: 'Ghandruk, Nepal',
    aspect: 'landscape',
    width: 400,
    height: 256,
    likes: 276,
    likedBy: 'Sometime.i.wanna.treks',
    postedAt: '2w',
  },
  {
    id: '02',
    src: '/images/profile-2.webp',
    title: 'Party Selfi',
    caption: 'Selfi at a party',
    location: 'Kathmandu, Nepal',
    aspect: 'portrait',
    width: 350,
    height: 400,
    likes: 198,
    likedBy: 'Cool.looking.mirror',
    postedAt: '3w',
  },
  {
    id: '03',
    src: '/images/profile-3.webp',
    title: 'Profile 1',
    caption: 'Portraiture',
    location: 'Bhaktapur, Nepal',
    aspect: 'square',
    width: 400,
    height: 400,
    likes: 231,
    likedBy: 'tea.cup',
    postedAt: '1mo',
  },
  {
    id: '04',
    src: '/images/profile-4.webp',
    title: 'Archery',
    caption: 'Nice to shoot some arrows in a while',
    location: 'Lalitpur, Nepal',
    aspect: 'portrait',
    width: 300,
    height: 400,
    likes: 264,
    likedBy: 'bow',
    postedAt: '1mo',
  },
  {
    id: '05',
    src: '/images/profile-5.webp',
    title: 'Profile 2',
    caption: 'Monochrome',
    location: 'Kathmandu, Nepal',
    aspect: 'portrait',
    width: 300,
    height: 400,
    likes: 187,
    likedBy: 'shades.on.face',
    postedAt: '2mo',
  },
  {
    id: '06',
    src: '/images/profile-6.webp',
    title: 'Profile 3 (small)',
    caption: 'Looked like a child here',
    location: 'Bhaktapur, Nepal',
    aspect: 'portrait',
    width: 300,
    height: 400,
    likes: 205,
    likedBy: 'The.Dog.Toffy',
    postedAt: '2mo',
  },
  {
    id: '07',
    src: '/images/profile-7.webp',
    title: 'Profile 4',
    caption: 'looked clean here',
    location: 'Kathmandu, Nepal',
    aspect: 'portrait',
    width: 354,
    height: 400,
    likes: 253,
    likedBy: 'Samsung.A80',
    postedAt: '3mo',
  },
  {
    id: '08',
    src: '/images/profile-8.webp',
    title: 'Profile 5',
    caption: 'Hve to travel more often tho',
    location: 'Pokhara, Nepal',
    aspect: 'portrait',
    width: 300,
    height: 400,
    likes: 229,
    likedBy: 'Blurry_Lens',
    postedAt: '3mo',
  },
  {
    id: '09',
    src: '/images/profile-9.webp',
    title: 'Profile 6 (B&W)',
    caption: 'This photo has a vibe',
    location: 'Bhaktapur, Nepal',
    aspect: 'square',
    width: 400,
    height: 400,
    likes: 312,
    likedBy: 'Mask_Wearing_Phone',
    postedAt: '4mo',
  },
]

export const GALLERY_HIGHLIGHTS: GalleryHighlight[] = [
  { id: 'h-tihar', label: 'Tihar', cover: '/images/profile-10.webp', postId: '10' },
  { id: 'h-himalayas', label: 'Himalayas', cover: '/images/profile-11.webp', postId: '11' },
  { id: 'h-ghandruk', label: 'Ghandruk', cover: '/images/profile-1.webp', postId: '01' },
  { id: 'h-archery', label: 'Archery', cover: '/images/profile-4.webp', postId: '04' },
  { id: 'h-bw', label: 'B&W', cover: '/images/profile-5.webp', postId: '05' },
  { id: 'h-trips', label: 'Trips', cover: '/images/profile-8.webp', postId: '08' },
]
