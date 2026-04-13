import Navigation from '@/app/components/Navigation';

export default function AdminPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <iframe
          src="/admin_dashboard/code.html"
          className="w-full h-screen border-none"
          title="Admin Dashboard"
        />
      </main>
    </>
  );
}
