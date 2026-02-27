import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>
      <div className="prose prose-lg mx-auto text-gray-600">
        <p className="mb-6">
          Welcome to Authentic Beauty Code, where we believe that true beauty is found in authenticity. Our mission is to provide high-quality products that help you express your unique self.
        </p>
        <p className="mb-6">
          Founded in 2026, we have been dedicated to sourcing the finest ingredients and materials for our products, ensuring that every item we offer meets our rigorous standards of quality and ethics.
        </p>
        <p>
          Thank you for choosing us as your partner in your beauty journey.
        </p>
      </div>
    </div>
  );
}
