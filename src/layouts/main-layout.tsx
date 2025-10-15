import { Footer } from "@/components/footer";
import Header from "@/components/header";
import { Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Main content */}
      <div className="flex-grow p-4">
        <main className="flex-grow">
          <Outlet /> {/* This will render Generate or Dashboard */}
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};
