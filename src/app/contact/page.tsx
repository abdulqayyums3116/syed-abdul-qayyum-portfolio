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
        title="Let's talk"
        intro="Hiring for a full stack or AI automation role, or have a project in mind? Send a message here or use any of the details below."
      />
      <section aria-label="Contact form and details" className="py-16 sm:py-20">
        <div className="container grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div className="max-w-2xl">
            <ContactForm />
          </div>
          <aside className="lg:border-l lg:border-line lg:pl-12">
            <ContactDetails />
          </aside>
        </div>
      </section>
    </>
  );
}
