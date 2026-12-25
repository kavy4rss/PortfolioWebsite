import { Github, Linkedin, Instagram, Mail, Phone } from 'lucide-react';
import { portfolio } from './portfolio';

const { profile } = portfolio;

export const socialLinks = [
  {
    name: 'GitHub',
    href: profile.links.github,
    Icon: Github,
    color: '#f0f0f0',
  },
  {
    name: 'LinkedIn',
    href: profile.links.linkedin,
    Icon: Linkedin,
    color: '#0A66C2',
  },
  {
    name: 'Instagram',
    href: profile.links.instagram,
    Icon: Instagram,
    color: '#E1306C',
  },
  {
    name: 'Email',
    href: '/contact',
    Icon: Mail,
    color: '#F5C518',
  },
  {
    name: 'Phone',
    href: profile.phoneHref,
    Icon: Phone,
    color: '#F5C518',
  },
];

export const contactInfo = {
  email: profile.email,
  phone: profile.phone,
  phoneHref: profile.phoneHref,
  location: profile.location,
  shortLocation: profile.shortLocation,
  hours: profile.hours,
  availability: profile.availability,
};
