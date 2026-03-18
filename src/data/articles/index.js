import { modernArchitectureContent } from './content/modern-architecture';
import { minimalismInUiContent } from './content/minimalism-in-ui';

export const articles = [
  {
    id: "modern-architecture",
    type: "articles",
    title: "The influence of modern architecture",
    subtitle: "Nibh sed pulvinar proin gravida hendrerit lectus a. Consequat mauris nunc congue nisi vitae suscipit tellus mauris a. Cursus metus aliquam.",
    date: "July 21, 2022",
    author: "Jakob Gronberg",
    readTime: "12 Min",
    category: "Design",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: modernArchitectureContent
  },
  {
    id: "minimalism-in-ui",
    type: "articles",
    title: "Embracing Minimalism in UI Design",
    subtitle: "Why less is often more when it comes to crafting intuitive user experiences.",
    date: "August 05, 2023",
    author: "Khushal",
    readTime: "6 Min",
    category: "Design Theory",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: minimalismInUiContent
  }
];
