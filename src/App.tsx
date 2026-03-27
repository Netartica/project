// 1. All Imports must be at the top
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Categories from './components/Categories';
import NewArrivals from './components/NewArrival'; // Fixed: using the NewArrival.tsx filename
import FeaturedProducts from './components/FeaturedProducts'; 
import ProductGrid from './components/ProductGrid';
import Features from './components/Features';
import WhatsAppButton from './components/WhatsAppButton';

// 2. Only ONE App function
function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Full-width Hero */}
        <Hero />
        
        {/* Categories Section */}
        <div className="container mx-auto px-4 py-12">
          <Categories />
        </div>

        {/* New Arrivals Section (7-column Grid) */}
        <NewArrivals />

        {/* Featured Products Section (Bento Grid) */}
        <FeaturedProducts />

        {/* Features / Trust Badges */}
        <Features />

        {/* Main Product Catalog */}
        <div className="container mx-auto px-4 py-12">
          <ProductGrid />
        </div>
      </main>

      <Footer />

      {/* Floating Elements */}
      <WhatsAppButton />
    </div>
  );
}

// 3. One Export at the bottom
export default App;