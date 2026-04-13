import Navigation from '@/app/components/Navigation';

export default function UserDashboardPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <iframe
          src="/user_dashboard/code.html"
          className="w-full h-screen border-none"
          title="User Dashboard"
        />
      </main>
    </>
  );
}
