import Header from "@/components/Header";
import InteractiveCanvas from "@/components/InteractiveCanvas";
import CheckoutModal from "@/components/CheckoutModal";

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />
      <InteractiveCanvas />
      <CheckoutModal />
    </div>
  );
}
