import { Header } from '@/components/header';
import { AdminGuard } from '@/components/auth/admin-guard';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
        <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        </div>
    </AdminGuard>
  );
}
