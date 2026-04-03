function TopBar({ apiState }) {
  const statusLabel =
    apiState.status === "online" && apiState.database === "live"
      ? "Live API"
      : apiState.status === "online"
        ? "Demo mode"
        : "Offline-safe";

  const statusMessage =
    apiState.status === "online" && apiState.database === "live"
      ? "Inventory and checkout are connected to the backend."
      : apiState.status === "online"
        ? "Storefront is online with demo-safe data while MySQL is unavailable."
        : "Backend is offline, but the storefront still works locally in demo mode.";

  return (
    <div className="topbar">
      <div className="topbar__inner shell">
        <p>{statusMessage}</p>
        <div className="topbar__links">
          <span className="topbar__status">{statusLabel}</span>
          <a href="#featured">Shop now</a>
          <a href="#checkout">Checkout</a>
          <a href="#stories">Member perks</a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
