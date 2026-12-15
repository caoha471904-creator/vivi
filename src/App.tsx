import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ArticleModal } from './components/ArticleModal';
import { CareBlogSection } from './components/CareBlogSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BLOG_POSTS } from './data/blogPosts';
import { PRODUCTS } from './data/products';
import { BlogPost, CartItem, LeatherColor, Product } from './types';

const CART_STORAGE_KEY = 'vanda_cart_v1';
const SAVED_POSTS_STORAGE_KEY = 'vanda_saved_posts_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedPostIds, setSavedPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_POSTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    color: LeatherColor;
  } | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SAVED_POSTS_STORAGE_KEY,
        JSON.stringify(savedPostIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPostIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleAddToCart = (
    product: Product,
    color: LeatherColor,
    quantity = 1,
    monogram?: string
  ) => {
    const itemKey = `${product.id}__${color.name}__${monogram || ''}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === itemKey);
      if (existing) {
        return prev.map((i) =>
          i.id === itemKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          id: itemKey,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          selectedColor: color,
          monogram,
          quantity,
        },
      ];
    });

    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleSavePost = (postId: string) => {
    setSavedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const handleAddCareKit = () => {
    const careKit = PRODUCTS.find((p) => p.id === 'care-kit-balm');
    if (careKit) {
      handleAddToCart(careKit, careKit.colors[0], 1);
      setIsCartOpen(true);
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const relatedProduct = activePost?.relatedProductId
    ? PRODUCTS.find((p) => p.id === activePost.relatedProductId)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1C1917]">
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        showPromoBanner={showPromoBanner}
        onDismissPromoBanner={() => setShowPromoBanner(false)}
      />

      <main className="flex-1">
        <Hero />

        <ProductCatalog
          products={PRODUCTS}
          onSelectProduct={(product, color) =>
            setSelectedProduct({ product, color })
          }
          onQuickAdd={(product, color) => handleAddToCart(product, color, 1)}
        />

        <CareBlogSection
          posts={BLOG_POSTS}
          savedPostIds={savedPostIds}
          onToggleSavePost={handleToggleSavePost}
          onSelectPost={(post) => setActivePost(post)}
          onAddCareKit={handleAddCareKit}
        />
      </main>

      <Footer />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct?.product || null}
        initialColor={selectedProduct?.color || null}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Blog Article Reader Modal */}
      <ArticleModal
        post={activePost}
        isSaved={activePost ? savedPostIds.includes(activePost.id) : false}
        relatedProduct={relatedProduct}
        onClose={() => setActivePost(null)}
        onToggleSave={handleToggleSavePost}
        onAddRelatedProduct={(product) => {
          handleAddToCart(product, product.colors[0], 1);
          setIsCartOpen(true);
        }}
      />

      {/* Cart & Checkout Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-intrusive Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#1C1917] text-[#F9F8F6] text-xs sm:text-sm rounded-lg shadow-lg border border-[#332E2A]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#8FC1A1] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 underline underline-offset-4 text-[#E7E3DC] hover:text-white font-medium whitespace-nowrap cursor-pointer"
          >
            Xem giỏ
          </button>
        </div>
      )}
    </div>
  );
}
