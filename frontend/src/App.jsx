import { Suspense, lazy, useEffect, useState } from "react";
import CampaignGrid from "./components/CampaignGrid";
import CategoryStrip from "./components/CategoryStrip";
import CheckoutPanel from "./components/CheckoutPanel";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductShowcase from "./components/ProductShowcase";
import StoryPanel from "./components/StoryPanel";
import {
  campaignCards,
  categories,
  fallbackProducts,
  navItems,
  productMetaById,
  storyMoments
} from "./data/store";

const Hero3D = lazy(() => import("./components/Hero3D"));
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const RECEIVER_UPI_ID = "9307569939-2@ybl";

function enrichProducts(list) {
  return list.map((product) => {
    const media = productMetaById[product.id] || {};

    return {
      ...product,
      audience: product.audience || media.audience || "men",
      image: product.image || media.image || "",
      imageAlt: product.imageAlt || media.imageAlt || `${product.name} shoe photo`,
      navKey: product.navKey || media.navKey || "new-featured"
    };
  });
}

function App() {
  const [products, setProducts] = useState(() => enrichProducts(fallbackProducts));
  const [dataSource, setDataSource] = useState("demo");
  const [apiState, setApiState] = useState({
    status: "checking",
    database: "demo"
  });
  const [activeNav, setActiveNav] = useState("new-featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [cartMessage, setCartMessage] = useState("");
  const [customer, setCustomer] = useState({
    customerName: "",
    email: ""
  });
  const [orderState, setOrderState] = useState({
    status: "idle",
    message: ""
  });
  const [upiState, setUpiState] = useState({
    isOpen: false,
    upiId: "",
    status: "idle",
    message: ""
  });
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();

    async function loadStorefront() {
      try {
        const healthResponse = await fetch(`${API_BASE_URL}/api/health`, {
          signal: controller.signal
        });

        if (!healthResponse.ok) {
          throw new Error("Health request failed");
        }

        const healthPayload = await healthResponse.json();

        if (!ignore) {
          setApiState({
            status: "online",
            database: healthPayload.database === "connected" ? "live" : "demo"
          });
        }
      } catch (error) {
        if (!ignore && error.name !== "AbortError") {
          setApiState({
            status: "offline",
            database: "demo"
          });
        }
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/products/featured`, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const payload = await response.json();

        if (!ignore && Array.isArray(payload.products) && payload.products.length > 0) {
          setProducts(enrichProducts(payload.products));
          setDataSource(payload.source === "database" ? "live" : "demo");
        }
      } catch (error) {
        if (!ignore && error.name !== "AbortError") {
          setProducts(enrichProducts(fallbackProducts));
          setDataSource("demo");
        }
      }
    }

    loadStorefront();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!cartMessage) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCartMessage("");
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [cartMessage]);

  useEffect(() => {
    if (!isVideoOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsVideoOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVideoOpen]);

  const filteredProducts = products.filter((product) => {
    const navMatches =
      activeNav === "new-featured"
        ? product.navKey === "new-featured" || product.badge === "New" || product.badge === "Trending"
        : activeNav === "jordan"
          ? product.navKey === "jordan" || product.badge === "Jordan"
          : product.audience === activeNav || product.navKey === activeNav;

    if (!navMatches) {
      return false;
    }

    const categoryMatches = activeCategory === "All" || product.category === activeCategory;

    if (!categoryMatches) {
      return false;
    }

    if (!searchQuery.trim()) {
      return true;
    }

    const searchableText = [
      product.name,
      product.category,
      product.description,
      product.badge,
      product.audience,
      product.navKey
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchQuery.trim().toLowerCase());
  });

  function handleCartFocus() {
    const checkoutSection = document.getElementById("checkout");

    if (checkoutSection) {
      checkoutSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleAddToCart(product) {
    setCartItems((current) => {
      const existingItem = current.find((item) => item.id === product.id);

      if (existingItem) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setCartMessage(`${product.name} added to cart`);
    setOrderState({
      status: "idle",
      message: ""
    });
    setUpiState((current) => ({
      ...current,
      isOpen: false,
      status: "idle",
      message: ""
    }));

    window.setTimeout(() => {
      handleCartFocus();
    }, 120);
  }

  function handleIncrementCartItem(productId) {
    setCartItems((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrementCartItem(productId) {
    setCartItems((current) =>
      current.reduce((items, item) => {
        if (item.id !== productId) {
          items.push(item);
          return items;
        }

        if (item.quantity > 1) {
          items.push({ ...item, quantity: item.quantity - 1 });
        }

        return items;
      }, [])
    );
  }

  function handleRemoveCartItem(productId) {
    setCartItems((current) => current.filter((item) => item.id !== productId));
  }

  function handleCustomerChange(event) {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function handleOrderSubmit(event) {
    event.preventDefault();

    if (cartItems.length === 0) {
      setOrderState({
        status: "error",
        message: "Add at least one product before placing an order."
      });
      return;
    }

    setOrderState({
      status: "idle",
      message: ""
    });
    setUpiState((current) => ({
      ...current,
      isOpen: true,
      status: "ready",
      message: "Complete the UPI payment below to confirm your order."
    }));
  }

  function handleUpiChange(event) {
    const { value } = event.target;

    setUpiState((current) => ({
      ...current,
      upiId: value
    }));
  }

  function handleCloseUpi() {
    setUpiState((current) => ({
      ...current,
      isOpen: false,
      status: "idle",
      message: ""
    }));
  }

  async function handleUpiSubmit() {
    if (!upiState.upiId.trim()) {
      setUpiState((current) => ({
        ...current,
        status: "error",
        message: "Enter your UPI ID before continuing."
      }));
      return;
    }

    setOrderState({
      status: "submitting",
      message: "Creating your order..."
    });
    setUpiState((current) => ({
      ...current,
      status: "submitting",
      message: "Processing your UPI payment..."
    }));

    const payload = {
      ...customer,
      paymentMethod: "UPI",
      upiId: upiState.upiId.trim(),
      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Order request failed");
      }

      const result = await response.json();

      setOrderState({
        status: "success",
        message:
          result.mode === "database"
            ? `Order ${result.orderId} confirmed and paid by UPI.`
            : `Demo order ${result.orderId} created successfully with UPI checkout.`
      });
      setUpiState({
        isOpen: false,
        upiId: "",
        status: "success",
        message: ""
      });
      setCartItems([]);
      setCustomer({ customerName: "", email: "" });
    } catch (error) {
      const localOrderId = `LOCAL-${Date.now()}`;

      setOrderState({
        status: "success",
        message: `Backend offline, local demo order ${localOrderId} created successfully with UPI checkout.`
      });
      setUpiState({
        isOpen: false,
        upiId: "",
        status: "success",
        message: ""
      });
      setCartItems([]);
      setCustomer({ customerName: "", email: "" });
    }
  }

  function handleClearFilters() {
    setSearchQuery("");
    setActiveCategory("All");
    setActiveNav("new-featured");
  }

  function handleCategorySelect(categoryName) {
    setActiveCategory(categoryName);

    const featuredSection = document.getElementById("featured");

    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleNavSelect(navKey) {
    setActiveNav(navKey);
    setActiveCategory("All");

    const featuredSection = document.getElementById("featured");

    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleBrandClick(event) {
    event.preventDefault();
    setActiveNav("new-featured");
    setSearchQuery("");
    setActiveCategory("All");

    const homeSection = document.getElementById("home");

    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSearchFocus() {
    const featuredSection = document.getElementById("featured");

    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 12000 ? 0 : 450;
  const cartTotal = subtotal + shipping;
  const upiPaymentLink = `upi://pay?pa=${encodeURIComponent(RECEIVER_UPI_ID)}&pn=BYS%20Shoes&am=${cartTotal}&cu=INR&tn=BYS%20Shoes%20Order`;
  const upiQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiPaymentLink)}`;

  return (
    <div className="app-shell">
      <Navbar
        activeItem={activeNav}
        items={navItems}
        cartCount={cartCount}
        onBrandClick={handleBrandClick}
        onCartClick={handleCartFocus}
        onNavSelect={handleNavSelect}
        onSearchChange={setSearchQuery}
        onSearchFocus={handleSearchFocus}
        searchQuery={searchQuery}
      />

      <main>
        <Suspense fallback={<div className="hero-skeleton shell">Loading storefront...</div>}>
          <Hero3D onWatch={() => setIsVideoOpen(true)} />
        </Suspense>
        <CampaignGrid cards={campaignCards} />
        <CategoryStrip
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={handleCategorySelect}
        />
        <ProductShowcase
          activeNav={activeNav}
          products={filteredProducts}
          totalProducts={products.length}
          activeCategory={activeCategory}
          apiState={apiState}
          onAddToCart={handleAddToCart}
          onClearFilters={handleClearFilters}
          searchQuery={searchQuery}
          source={dataSource}
        />
        <CheckoutPanel
          cartItems={cartItems}
          customer={customer}
          shipping={shipping}
          subtotal={subtotal}
          total={cartTotal}
          orderState={orderState}
          receiverUpiId={RECEIVER_UPI_ID}
          upiLink={upiPaymentLink}
          upiQrCodeUrl={upiQrCodeUrl}
          upiState={upiState}
          onChange={handleCustomerChange}
          onDecrement={handleDecrementCartItem}
          onIncrement={handleIncrementCartItem}
          onRemove={handleRemoveCartItem}
          onSubmit={handleOrderSubmit}
          onUpiChange={handleUpiChange}
          onUpiClose={handleCloseUpi}
          onUpiSubmit={handleUpiSubmit}
        />
        <StoryPanel stories={storyMoments} />
      </main>

      <Footer />

      {isVideoOpen ? (
        <div
          aria-label="Shoe video modal"
          className="video-modal"
          role="dialog"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="video-modal__panel" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="Close video"
              className="video-modal__close"
              type="button"
              onClick={() => setIsVideoOpen(false)}
            >
              x
            </button>
            <div className="video-modal__frame">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                src="https://www.youtube.com/embed/yy9t7W74XDw?autoplay=1&rel=0"
                title="Nike training shoes video"
              />
            </div>
          </div>
        </div>
      ) : null}

      {cartMessage ? <div className="toast-message">{cartMessage}</div> : null}
    </div>
  );
}

export default App;
