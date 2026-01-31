import { Link } from "react-router-dom";
import { ArrowLeft, Trash2, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useState } from "react";

const Cart = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    selectedItems,
    toggleSelectItem,
    selectAll,
    deselectAll,
  } = useCart();
  const [promoCode, setPromoCode] = useState("");

  const relatedProducts = products.slice(0, 4);
  const allSelected = items.length > 0 && selectedItems.length === items.length;

  const handleSelectAll = () => {
    if (allSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const handleRemoveSelected = () => {
    selectedItems.forEach((id) => removeFromCart(id));
  };

  if (items.length === 0) {
    return (
      <div className="container-shop py-16 text-center animate-fade-in">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products" className="btn-primary inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-shop py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground transition-colors flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          Home
        </Link>
        <span>/</span>
        <span className="text-foreground">Cart</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {/* Select All */}
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                className="w-5 h-5 rounded border-border"
              />
              <span className="text-sm">Select All</span>
            </label>
            {selectedItems.length > 0 && (
              <button
                onClick={handleRemoveSelected}
                className="text-sm text-destructive hover:underline"
              >
                Remove
              </button>
            )}
          </div>

          {/* Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex gap-4 p-4 bg-secondary rounded-xl"
              >
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelectItem(item.id)}
                    className="w-5 h-5 rounded border-border"
                  />
                </label>
                <div className="w-24 h-28 bg-muted rounded-lg overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium mb-1 truncate">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    € {item.price.toLocaleString()}
                  </p>
                  {item.selectedSize && (
                    <p className="text-sm text-muted-foreground mb-2">
                      Size: {item.selectedSize}
                    </p>
                  )}
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-background border border-border hover:bg-muted transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-background border border-border hover:bg-muted transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <p className="font-semibold">€ {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary rounded-xl p-6 sticky top-24">
            <h2 className="font-semibold text-lg mb-4">Summary</h2>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-xl">€ {totalPrice.toLocaleString()}</span>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-sm text-muted-foreground">
                Do you have a promotional code?
              </p>
              <p className="text-xs text-muted-foreground">
                To use a gift card, that's the next step.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-background border border-border text-sm"
                />
                <button className="px-4 py-2.5 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Apply
                </button>
              </div>
            </div>

            <Link to="/checkout" className="w-full btn-primary block text-center">
              Checkout
            </Link>
          </div>
        </div>
      </div>

      {/* You might also like */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-8">You might also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Cart;
