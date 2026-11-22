import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import HelpWidget from "@/components/shared/HelpWidget";

// Dashboard pages get the sidebar, topbar and the floating AI help button
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <Topbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
          {children}
        </main>
      </div>
      {/* Bottom right: step-by-step help guide */}
      <HelpWidget />
    </div>
  );
}
