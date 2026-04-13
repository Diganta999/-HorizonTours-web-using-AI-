import Navigation from '@/app/components/Navigation';

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <iframe
          src="/contact_page/code.html"
          className="w-full h-screen border-none"
          title="Contact Page"
        />
      </main>
    </>
  );
}
