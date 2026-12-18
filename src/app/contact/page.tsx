import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactDetails } from '@/components/contact/ContactDetails';

export const metadata = pageMetadata({
  title: 'Contact',
  path: '/contact',
  description: 'Contact Syed Abdul Qayyum about full stack, AI automation or team lead roles, or a project.',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Usually replies within a day"
        title={
          <>
            Let&apos;s <span className="text-gradient">talk</span>
          </>
        }
        intro="Hiring for a full stack or AI automation role, or have a project in mind? Send a message here or use any of the details below."
      />
      <section aria-label="Contact form and details" className="pb-20 pt-4 sm:pb-24">
        <div className="container grid gap-8 lg:grid-cols-[1fr_24rem] lg:gap-10">
          <div className="card relative overflow-hidden p-6 sm:p-10">
            <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-brand" />
            <h2 className="font-display text-2xl font-bold">Send a message</h2>
            <p className="mb-8 mt-2 text-slate">It goes straight to my inbox.</p>
            <ContactForm />
          </div>
          <aside>
            <ContactDetails />
          </aside>
        </div>
      </section>
    </>
  );
}
