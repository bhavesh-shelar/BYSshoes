import SectionTitle from "./SectionTitle";

function CategoryStrip({ categories, activeCategory, onSelectCategory }) {
  const filters = [
    {
      name: "All",
      detail: "See the full featured rotation before narrowing by sport."
    },
    ...categories
  ];

  return (
    <section className="shell section-block" id="performance">
      <SectionTitle
        eyebrow="Shop by Sport"
        title="Built around movement patterns"
        copy="Use the sport tiles as live storefront filters, then jump straight into the product grid below."
      />

      <div className="category-strip">
        {filters.map((category, index) => (
          <button
            className={`category-tile ${activeCategory === category.name ? "is-active" : ""}`}
            key={category.name}
            type="button"
            aria-pressed={activeCategory === category.name}
            onClick={() => onSelectCategory(category.name)}
          >
            <span className="category-tile__index">0{index + 1}</span>
            <h3>{category.name}</h3>
            <p>{category.detail}</p>
            <span className="category-tile__action">
              {activeCategory === category.name ? "Showing now" : "Filter products"}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryStrip;
