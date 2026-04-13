import Navigation from '@/app/components/Navigation';

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <iframe
          src="/about_us/code.html"
          className="w-full h-screen border-none"
          title="About Us Page"
        />
      </main>
    </>
  );
}
