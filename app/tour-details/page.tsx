import Navigation from '@/app/components/Navigation';

export default function TourDetailsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <iframe
          src="/tour_details/code.html"
          className="w-full h-screen border-none"
          title="Tour Details"
        />
      </main>
    </>
  );
}
