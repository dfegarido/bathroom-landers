import { ShieldCheck, Clock, CheckCircle2, DollarSign, Award, ThumbsUp } from 'lucide-react';

export const BENEFITS = [
  {
    title: "1-Day Installation",
    description: "Experience a full bathroom transformation in as little as one day with our efficient process.",
    icon: Clock
  },
  {
    title: "Lifetime Warranty",
    description: "We stand behind our products and workmanship with a comprehensive lifetime warranty.",
    icon: ShieldCheck
  },
  {
    title: "Mold & Mildew Resistant",
    description: "Our non-porous acrylic surfaces are easy to clean and naturally resist mold growth.",
    icon: CheckCircle2
  },
  {
    title: "Flexible Financing",
    description: "Affordable payment plans starting as low as $99/mo to fit your budget.",
    icon: DollarSign
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    location: "Austin, TX",
    rating: 5,
    text: "Homezies transformed our outdated tub into a beautiful walk-in shower in just one day. The crew was professional and clean!"
  },
  {
    name: "Michael Ross",
    location: "Chicago, IL",
    rating: 5,
    text: "I couldn't believe how easy the process was. From the quote to the final install, everything was seamless. Highly recommend."
  },
  {
    name: "Linda & Tom B.",
    location: "Tampa, FL",
    rating: 5,
    text: "We needed a safer option for my mother. The safety features and low threshold shower are perfect. Thank you Homezies!"
  }
];

export const PROCESS_STEPS = [
  {
    title: "Free Consultation",
    desc: "We visit your home, measure your space, and help you design your dream bathroom."
  },
  {
    title: "Custom Manufacturing",
    desc: "Your new bath or shower is custom-made to fit your exact bathroom dimensions."
  },
  {
    title: "Professional Installation",
    desc: "Our certified factory-trained installers complete the job, usually in just one day."
  },
  {
    title: "Enjoy Your Oasis",
    desc: "Relax in your beautiful, low-maintenance new bathroom backed by a lifetime guarantee."
  }
];

export const TRUST_BADGES = [
  { label: "A+ Rating", icon: Award },
  { label: "Made in USA", icon: ThumbsUp },
  { label: "Licensed & Insured", icon: ShieldCheck },
];