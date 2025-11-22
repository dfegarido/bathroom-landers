import { LucideIcon } from 'lucide-react';

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface Step {
  title: string;
  desc: string;
}

export interface TrustBadge {
  label: string;
  icon: LucideIcon;
}