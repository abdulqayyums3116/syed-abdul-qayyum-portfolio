import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import { ClientStrip } from '@/components/home/ClientStrip';
import { SelectedWork } from '@/components/home/SelectedWork';
import { Capabilities } from '@/components/home/Capabilities';
import { CareerSnapshot } from '@/components/home/CareerSnapshot';
import { ContactBand } from '@/components/layout/ContactBand';

export const metadata = pageMetadata({ path: '/' });

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <SelectedWork />
      <Capabilities />
      <CareerSnapshot />
      <ContactBand />
    </>
  );
}
