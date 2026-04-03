import { useState } from "react";

function Navbar({
  activeItem,
  items,
  cartCount,
  searchQuery,
  onBrandClick,
  onCartClick,
  onNavSelect,
  onSearchChange,
  onSearchFocus
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner shell">
        <a
          className="brandmark brandmark--nike"
          href="#home"
          aria-label="BYS Shoes home"
          onClick={onBrandClick}
        >
          <svg viewBox="0 0 120 45" aria-hidden="true">
            <path d="M12 27c15-14 43-21 94-25-13 8-26 15-38 20-21 9-35 15-45 15-7 0-10-4-11-10z" />
          </svg>
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
        >
          Menu
        </button>

        <nav
          aria-label="Primary navigation"
          className={`navbar__menu ${menuOpen ? "is-open" : ""}`}
        >
          {items.map((item) => (
            <a
              key={item.label}
              className={activeItem === item.key ? "is-active" : ""}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                setMenuOpen(false);
                onNavSelect(item.key);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <label className="search-shell search-shell--header" htmlFor="storefront-search">
            <svg className="search-shell__icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l5 5" />
            </svg>
            <input
              id="storefront-search"
              name="storefront-search"
              placeholder="Search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              onFocus={onSearchFocus}
            />
          </label>

          <a className="icon-button" href="#stories" aria-label="Favorites">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.65-7 10-7 10z" />
            </svg>
          </a>

          <button className="icon-button icon-button--bag" type="button" onClick={onCartClick}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 9V7a5 5 0 0 1 10 0v2" />
              <path d="M5 9h14l-1 11H6L5 9z" />
            </svg>
            {cartCount > 0 ? <span className="icon-button__count">{cartCount}</span> : null}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
