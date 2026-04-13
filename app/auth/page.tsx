import Navigation from '@/app/components/Navigation';

export default function AuthPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <iframe
          src="/authentication/code.html"
          className="w-full h-screen border-none"
          title="Authentication"
        />
      </main>
    </>
  );
}
