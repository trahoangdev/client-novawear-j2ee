import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, ChevronDown, X, Sparkles, Flame, Tag } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [showFilters, setShowFilters] = useState(false);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  // Get filter params from URL
  const categoryFilter = searchParams.get("category") || "";
  const sortBy = searchParams.get("sort") || "newest";
  const discountOnly = searchParams.get("discount") === "true";
  const featuredOnly = searchParams.get("featured") === "true";

  // Sync search query from URL
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    if (urlSearch !== searchQuery) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);

  const activeFiltersCount = [
    categoryFilter,
    discountOnly,
    featuredOnly,
    priceMin,
    priceMax,
  ].filter(Boolean).length;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (categoryFilter) {
      result = result.filter((p) => p.categorySlug === categoryFilter);
    }

    // Filter by search
    if (searchQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by discount
    if (discountOnly) {
      result = result.filter((p) => p.discount && p.discount > 0);
    }

    // Filter by featured (high rating)
    if (featuredOnly) {
      result = result.filter((p) => p.rating >= 4.5);
    }

    // Filter by price range
    if (priceMin) {
      result = result.filter((p) => p.price >= parseFloat(priceMin));
    }
    if (priceMax) {
      result = result.filter((p) => p.price <= parseFloat(priceMax));
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "bestseller":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
      default:
        // Keep original order for newest
        break;
    }

    return result;
  }, [categoryFilter, searchQuery, sortBy, discountOnly, featuredOnly, priceMin, priceMax]);

  const handleCategoryChange = (slug: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (slug === categoryFilter) {
      newParams.delete("category");
    } else {
      newParams.set("category", slug);
    }
    setSearchParams(newParams);
  };

  const handleSortChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === "newest") {
      newParams.delete("sort");
    } else {
      newParams.set("sort", value);
    }
    setSearchParams(newParams);
  };

  const toggleDiscount = () => {
    const newParams = new URLSearchParams(searchParams);
    if (discountOnly) {
      newParams.delete("discount");
    } else {
      newParams.set("discount", "true");
    }
    setSearchParams(newParams);
  };

  const toggleFeatured = () => {
    const newParams = new URLSearchParams(searchParams);
    if (featuredOnly) {
      newParams.delete("featured");
    } else {
      newParams.set("featured", "true");
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setSearchQuery("");
    setPriceMin("");
    setPriceMax("");
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set("search", value);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  return (
    <div className="container-shop py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <span>Home</span>
        <span>/</span>
        <span className="text-foreground">Products</span>
        {categoryFilter && (
          <>
            <span>/</span>
            <span className="text-foreground capitalize">{categoryFilter}</span>
          </>
        )}
      </div>

      {/* Active Filters Bar */}
      {(activeFiltersCount > 0 || searchQuery) && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Bộ lọc đang áp dụng:</span>
          
          {searchQuery && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm">
              Tìm: "{searchQuery}"
              <button onClick={() => handleSearch("")} className="hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {categoryFilter && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm">
              {categories.find(c => c.slug === categoryFilter)?.name}
              <button onClick={() => handleCategoryChange(categoryFilter)} className="hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {discountOnly && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm">
              <Tag className="w-3 h-3" />
              Đang giảm giá
              <button onClick={toggleDiscount} className="hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {featuredOnly && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm">
              <Sparkles className="w-3 h-3" />
              Nổi bật
              <button onClick={toggleFeatured} className="hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {sortBy !== "newest" && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm">
              Sắp xếp: {sortBy === "price-low" ? "Giá tăng" : sortBy === "price-high" ? "Giá giảm" : sortBy === "rating" ? "Đánh giá" : "Bán chạy"}
              <button onClick={() => handleSortChange("newest")} className="hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          <button
            onClick={clearAllFilters}
            className="text-sm text-destructive hover:underline ml-2"
          >
            Xóa tất cả
          </button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:w-64 shrink-0 ${showFilters ? "block" : "hidden lg:block"}`}>
          <div className="bg-secondary rounded-xl p-6 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Bộ lọc</h3>
              {activeFiltersCount > 0 && (
                <span className="text-xs bg-foreground text-background px-2 py-0.5 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-background border border-border input-search text-sm"
              />
            </div>

            {/* Quick Filters */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3">Lọc nhanh</h4>
              <div className="space-y-2">
                <button
                  onClick={toggleDiscount}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    discountOnly
                      ? "bg-foreground text-background"
                      : "bg-background hover:bg-muted"
                  }`}
                >
                  <Tag className="w-4 h-4" />
                  Đang giảm giá
                </button>
                <button
                  onClick={toggleFeatured}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    featuredOnly
                      ? "bg-foreground text-background"
                      : "bg-background hover:bg-muted"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Sản phẩm nổi bật
                </button>
                <button
                  onClick={() => handleSortChange(sortBy === "bestseller" ? "newest" : "bestseller")}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    sortBy === "bestseller"
                      ? "bg-foreground text-background"
                      : "bg-background hover:bg-muted"
                  }`}
                >
                  <Flame className="w-4 h-4" />
                  Bán chạy nhất
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3">Danh mục</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      categoryFilter === cat.slug
                        ? "bg-foreground text-background"
                        : "hover:bg-background"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3">Khoảng giá (€)</h4>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Từ"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm"
                />
                <input
                  type="number"
                  placeholder="Đến"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm"
                />
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="w-full py-2.5 border border-border rounded-lg text-sm hover:bg-background transition-colors"
              >
                Xóa bộ lọc
              </button>
            )}
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 text-sm"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <p className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} products
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground hidden sm:inline">Sắp xếp:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="appearance-none bg-secondary rounded-lg px-4 py-2 pr-8 text-sm cursor-pointer"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="bestseller">Bán chạy</option>
                  <option value="price-low">Giá: Thấp → Cao</option>
                  <option value="price-high">Giá: Cao → Thấp</option>
                  <option value="rating">Đánh giá cao</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Products */}
          {filteredProducts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
