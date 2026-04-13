import Navigation from './components/Navigation';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <iframe
          src="/home_page_premium_landing/code.html"
          className="w-full h-screen border-none"
          title="Home Page - Premium Landing"
        />
      </main>
    </>
  );
}
