import SectionTitle from "./SectionTitle";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function ProductShowcase({
  activeNav,
  products,
  totalProducts,
  activeCategory,
  apiState,
  onAddToCart,
  onClearFilters,
  searchQuery,
  source
}) {
  const statusTone =
    source === "live" && apiState.status === "online" && apiState.database === "live"
      ? "live"
      : "demo";

  const resultLabel =
    products.length === totalProducts && !searchQuery && activeCategory === "All"
      ? `${products.length} pairs ready to shop`
      : `${products.length} of ${totalProducts} pairs match your current filters`;

  const sectionTitles = {
    "new-featured": {
      eyebrow: "New & Featured",
      title: "Fresh launches ready to shop now"
    },
    men: {
      eyebrow: "Men's Shoes",
      title: "Performance and everyday styles for men"
    },
    women: {
      eyebrow: "Women's Shoes",
      title: "Women's running, training, and lifestyle picks"
    },
    kids: {
      eyebrow: "Kids' Shoes",
      title: "Comfort-first picks built for fast-moving kids"
    },
    jordan: {
      eyebrow: "Jordan",
      title: "Jordan icons and court-inspired silhouettes"
    }
  };

  const currentSection = sectionTitles[activeNav] || sectionTitles["new-featured"];

  return (
    <section className="shell section-block" id="featured">
      <SectionTitle
        eyebrow={currentSection.eyebrow}
        title={currentSection.title}
        copy="Search, filter, and add straight to cart from the same grid. The storefront stays resilient whether the backend is fully live or still in demo-safe mode."
      />

      <div className="section-meta section-meta--split">
        <span className={`status-pill status-pill--${statusTone}`}>
          {statusTone === "live" ? "Live API data" : "Demo-ready fallback"}
        </span>
        <p className="results-copy">{resultLabel}</p>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p className="eyebrow">No results</p>
          <h3>No shoes match that search just yet.</h3>
          <p>
            Try a broader term, or clear the current {activeCategory !== "All" ? "category" : ""}
            {activeCategory !== "All" && searchQuery ? " and " : ""}
            {searchQuery ? "search" : ""} filter.
          </p>
          <button className="button button--ghost" type="button" onClick={onClearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-card__visual" style={{ background: product.accent }}>
                <div className="product-card__labels">
                  <span>{product.badge}</span>
                  <strong>{product.category}</strong>
                </div>

                {product.image ? (
                  <img
                    alt={product.imageAlt || `${product.name} shoe`}
                    loading="lazy"
                    src={product.image}
                  />
                ) : (
                  <div className="product-card__placeholder">{product.name}</div>
                )}
              </div>

              <div className="product-card__body">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>

                <div className="product-card__footer">
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    aria-label={`Add ${product.name} to cart`}
                    type="button"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductShowcase;
