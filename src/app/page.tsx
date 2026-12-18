import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import { TechMarquee } from '@/components/home/TechMarquee';
import { AboutTeaser } from '@/components/home/AboutTeaser';
import { FeaturedWork } from '@/components/home/FeaturedWork';
import { Capabilities } from '@/components/home/Capabilities';
import { CareerSnapshot } from '@/components/home/CareerSnapshot';
import { ContactBand } from '@/components/layout/ContactBand';

export const metadata = pageMetadata({ path: '/' });

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <AboutTeaser />
      <FeaturedWork />
      <Capabilities />
      <CareerSnapshot />
      <ContactBand />
    </>
  );
}
