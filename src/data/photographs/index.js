import { urbanGeometryContent } from './content/urban-geometry';
import { neonNightsContent } from './content/neon-nights';

export const photographs = [
  {
    id: "urban-geometry",
    type: "photographs",
    title: "Urban Geometry",
    subtitle: "Exploring the rigid lines and structural beauty of modern concrete jungles.",
    date: "September 10, 2023",
    author: "Khushal",
    readTime: "Viewing",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: urbanGeometryContent
  },
  {
    id: "neon-nights",
    type: "photographs",
    title: "Neon Nights",
    subtitle: "The vibrant life of a city bathed in artificial light.",
    date: "October 01, 2023",
    author: "Khushal",
    readTime: "Viewing",
    category: "Street",
    image: "https://images.unsplash.com/photo-1514428631868-a400b561ff44?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: neonNightsContent
  }
];
