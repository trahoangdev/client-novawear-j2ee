import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const Index = () => {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(0, 6);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-secondary">
        <div className="container-shop py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Find Clothes That Match Your Style
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-muted-foreground text-lg max-w-md"
              >
                Browse through our diverse range of meticulously crafted garments,
                designed to bring out your individuality.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex gap-8 pt-6"
              >
                <div>
                  <p className="text-2xl md:text-3xl font-bold">200+</p>
                  <p className="text-sm text-muted-foreground">International Brands</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold">2,000+</p>
                  <p className="text-sm text-muted-foreground">High-Quality Products</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold">30,000+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-muted rounded-2xl overflow-hidden">
                <img
                  src={products[0].image}
                  alt="Hero Fashion"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="bg-foreground text-background py-4 overflow-hidden">
        <div className="relative flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee">
            {["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"].map((brand, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold opacity-80 px-8 whitespace-nowrap">
                {brand}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 animate-marquee" aria-hidden="true">
            {["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"].map((brand, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold opacity-80 px-8 whitespace-nowrap">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-shop py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Browse by Category</h2>
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            View All
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="category-pill"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container-shop py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">NEW ARRIVALS</h2>
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Top Selling */}
      <section className="container-shop py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">TOP SELLING</h2>
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container-shop py-12 md:py-16">
        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            STAY UP TO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mt-6">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-full bg-background border border-border focus:outline-none focus:ring-2 focus:ring-foreground"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Index;
