function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function CheckoutPanel({
  cartItems,
  customer,
  shipping,
  subtotal,
  total,
  orderState,
  receiverUpiId,
  upiLink,
  upiQrCodeUrl,
  upiState,
  onChange,
  onDecrement,
  onIncrement,
  onRemove,
  onSubmit,
  onUpiChange,
  onUpiClose,
  onUpiSubmit
}) {
  return (
    <section className="shell section-block checkout-layout" id="checkout">
      <div className="checkout-copy">
        <p className="eyebrow">Cart + Checkout</p>
        <h2>Test a real storefront flow from product card to order creation.</h2>
        <p className="section-copy">
          Add products from the featured section, enter customer details, and submit an order.
          When the backend is available, the request is sent to Node. If the backend is still
          offline, the UI gracefully creates a local demo confirmation.
        </p>
      </div>

      <div className="checkout-panel">
        <div className="checkout-panel__items">
          <div className="checkout-panel__header">
            <div>
              <h3>Selected products</h3>
              <p>{cartItems.length} item types in your cart</p>
            </div>
            <strong>{formatPrice(total)}</strong>
          </div>

          {cartItems.length === 0 ? (
            <p className="checkout-empty">Your cart is empty. Add a pair to start the flow.</p>
          ) : (
            <div className="checkout-items">
              {cartItems.map((item) => (
                <article className="checkout-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.category}</p>
                  </div>
                  <div className="checkout-item__aside">
                    <div className="checkout-item__controls">
                      <div className="quantity-stepper">
                        <button
                          aria-label={`Decrease quantity for ${item.name}`}
                          type="button"
                          onClick={() => onDecrement(item.id)}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          aria-label={`Increase quantity for ${item.name}`}
                          type="button"
                          onClick={() => onIncrement(item.id)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        aria-label={`Remove ${item.name} from cart`}
                        className="checkout-remove"
                        type="button"
                        onClick={() => onRemove(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="checkout-item__meta">
                      <span>{formatPrice(item.price)} each</span>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <form className="checkout-form" onSubmit={onSubmit}>
          <label>
            Name
            <input
              name="customerName"
              type="text"
              placeholder="Your full name"
              value={customer.customerName}
              onChange={onChange}
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={customer.email}
              onChange={onChange}
              required
            />
          </label>

          <div className="checkout-summary">
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong>{shipping === 0 ? "Free" : formatPrice(shipping)}</strong>
            </div>
            <div className="checkout-summary__total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>

          <button
            className="button button--primary checkout-submit"
            disabled={
              orderState.status === "submitting" ||
              upiState.status === "submitting" ||
              cartItems.length === 0
            }
            type="submit"
          >
            {upiState.status === "submitting" || orderState.status === "submitting"
              ? "Processing..."
              : cartItems.length === 0
                ? "Add products to continue"
                : "Place order"}
          </button>

          {upiState.isOpen ? (
            <div className="upi-panel">
              <div className="upi-panel__header">
                <div>
                  <p className="eyebrow">UPI Payment</p>
                  <h3>Pay {formatPrice(total)} to confirm your order</h3>
                </div>
                <button className="upi-panel__close" type="button" onClick={onUpiClose}>
                  Close
                </button>
              </div>

              <div className="upi-panel__qr">
                <img
                  alt={`UPI QR code to pay ${formatPrice(total)} to BYS Shoes`}
                  className="upi-panel__qr-image"
                  src={upiQrCodeUrl}
                />
                <div className="upi-panel__details">
                  <strong>BYS Shoes UPI</strong>
                  <span>{receiverUpiId}</span>
                  <p>Open any UPI app or enter your UPI ID below to complete the payment.</p>
                </div>
              </div>

              <label>
                UPI ID
                <input
                  name="upiId"
                  type="text"
                  placeholder="yourname@upi"
                  value={upiState.upiId}
                  onChange={onUpiChange}
                />
              </label>

              <div className="upi-panel__actions">
                <a className="button button--ghost" href={upiLink}>
                  Open UPI App
                </a>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={onUpiSubmit}
                >
                  Pay Now
                </button>
              </div>

              {upiState.message ? (
                <p className={`checkout-message checkout-message--${upiState.status}`} role="status">
                  {upiState.message}
                </p>
              ) : null}
            </div>
          ) : null}

          {orderState.message ? (
            <p
              className={`checkout-message checkout-message--${orderState.status}`}
              role="status"
            >
              {orderState.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default CheckoutPanel;
