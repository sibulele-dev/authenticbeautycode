import { Sidebar } from "../../components/admin/Sidebar";
import { Header } from "../../components/admin/Header";
import { ReactNode } from "react";

export const metadata = {
  title: "Admin Dashboard",
  description: "Admin panel for managing the store",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen bg-slate-50 font-sans">
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
            * { font-family: 'DM Sans', 'Segoe UI', system-ui, sans-serif; }
            ::-webkit-scrollbar { width: 5px; }
            ::-webkit-scrollbar-track { background: transparent; }
            ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }
          `}</style>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 p-6 overflow-y-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
