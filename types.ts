export interface NavItem {
  label: string;
  path: string;
}

export interface Pillar {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Program {
  id: string;
  title: string;
  duration: string;
  description: string;
  price: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  story: string;
  image: string;
}