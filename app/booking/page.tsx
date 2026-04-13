import Navigation from '@/app/components/Navigation';

export default function BookingPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <iframe
          src="/booking_flow/code.html"
          className="w-full h-screen border-none"
          title="Booking Flow"
        />
      </main>
    </>
  );
}
