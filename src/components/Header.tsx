import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, ChevronDown, X, User, LogOut } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

interface UserData {
  name: string;
  email: string;
}

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [newProductOpen, setNewProductOpen] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  const closeAllDropdowns = () => {
    setCategoriesOpen(false);
    setNewProductOpen(false);
    setUserMenuOpen(false);
  };

  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };
    checkUser();
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setUserMenuOpen(false);
    navigate("/");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container-shop">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
              <span className="text-background font-bold text-sm">N</span>
            </div>
            <span className="font-semibold text-lg hidden sm:block">Novawear</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setCategoriesOpen(!categoriesOpen);
                  setNewProductOpen(false);
                }}
                className="flex items-center gap-2 py-2 hover:opacity-70 transition-opacity"
              >
                <span className="text-sm">Categories</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {categoriesOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setCategoriesOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 top-full mt-2 w-48 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                    >
                      <div className="p-1">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.slug}`}
                            onClick={() => setCategoriesOpen(false)}
                            className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors"
                          >
                            {cat.name}
                          </Link>
                        ))}
                        <div className="border-t border-border mt-1 pt-1">
                          <Link
                            to="/products"
                            onClick={() => setCategoriesOpen(false)}
                            className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors font-medium"
                          >
                            Xem tất cả
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* New Product Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setNewProductOpen(!newProductOpen);
                  setCategoriesOpen(false);
                }}
                className="flex items-center gap-2 py-2 hover:opacity-70 transition-opacity"
              >
                <span className="text-sm">New Product</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${newProductOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {newProductOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setNewProductOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 top-full mt-2 w-56 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                    >
                      <div className="p-1">
                        <Link
                          to="/products?sort=newest"
                          onClick={() => setNewProductOpen(false)}
                          className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors"
                        >
                          🆕 Hàng mới về
                        </Link>
                        <Link
                          to="/products?sort=bestseller"
                          onClick={() => setNewProductOpen(false)}
                          className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors"
                        >
                          🔥 Bán chạy nhất
                        </Link>
                        <Link
                          to="/products?discount=true"
                          onClick={() => setNewProductOpen(false)}
                          className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors"
                        >
                          💰 Đang giảm giá
                        </Link>
                        <Link
                          to="/products?featured=true"
                          onClick={() => setNewProductOpen(false)}
                          className="block px-4 py-2.5 text-sm rounded-lg hover:bg-secondary transition-colors"
                        >
                          ⭐ Sản phẩm nổi bật
                        </Link>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4 border-l border-border pl-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
            {categories.slice(0, 3).map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="category-pill"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-2 hover:bg-secondary rounded-full transition-colors"
                >
                  <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
                    <span className="text-background text-sm font-medium">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>
                </button>
                
                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setUserMenuOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                      >
                        <div className="p-3 border-b border-border">
                          <p className="font-medium text-sm truncate">{user.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                        </div>
                        <div className="p-1">
                          <Link
                            to="/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-secondary transition-colors"
                          >
                            <User className="w-4 h-4" />
                            Tài khoản
                          </Link>
                          <Link
                            to="/orders"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-secondary transition-colors"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            Đơn hàng
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Đăng xuất
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Đăng nhập
              </Link>
            )}
            
            <Link to="/cart" className="relative p-2">
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border"
            >
              <form onSubmit={handleSearch} className="py-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-secondary rounded-full input-search"
                    autoFocus
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/20 z-50 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-background z-50 p-6 md:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
                    <span className="text-background font-bold text-sm">N</span>
                  </div>
                  <span className="font-semibold text-lg">Novawear</span>
                </Link>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="space-y-4">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products?category=${cat.slug}`}
                    className="block py-2 text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
                <hr className="my-4" />
                <Link to="/about" className="block py-2 text-lg" onClick={() => setMobileMenuOpen(false)}>
                  About
                </Link>
                <Link to="/faq" className="block py-2 text-lg" onClick={() => setMobileMenuOpen(false)}>
                  FAQs
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
