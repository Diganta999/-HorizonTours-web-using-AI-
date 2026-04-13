import Navigation from '@/app/components/Navigation';

export default function ToursPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <iframe
          src="/tours_directory/code.html"
          className="w-full h-screen border-none"
          title="Tours Directory"
        />
      </main>
    </>
  );
}
