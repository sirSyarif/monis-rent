import Header from "@/components/layout/Header";
import InteractiveCanvas from "@/components/builder/InteractiveCanvas";
import CheckoutModal from "@/components/checkout/CheckoutModal";

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />
      <InteractiveCanvas />
      <CheckoutModal />
    </div>
  );
}
