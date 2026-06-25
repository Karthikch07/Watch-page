"use client";

import { useMemo, useState } from "react";

const products = [
  {
    id: "atlas-chrono",
    name: "Atlas Chronograph",
    type: "Watch",
    price: 340,
    finish: "Brushed steel",
    detail: "Tachymeter bezel, sapphire crystal, 42 mm case",
    image: "/watches/atlas-chrono.png",
  },
  {
    id: "nocturne-dress",
    name: "Nocturne Dress",
    type: "Watch",
    price: 270,
    finish: "Black leather",
    detail: "Slim matte dial, polished baton indices, 38 mm case",
    image: "/watches/nocturne-dress.png",
  },
  {
    id: "auric-automatic",
    name: "Auric Automatic",
    type: "Watch",
    price: 460,
    finish: "Warm gold",
    detail: "Open caseback, exhibition rotor, 40 mm case",
    image: "/watches/auric-automatic.png",
  },
  {
    id: "field-green",
    name: "Field Meridian",
    type: "Watch",
    price: 205,
    finish: "Olive canvas",
    detail: "Luminous numerals, screw-down crown, 39 mm case",
    image: "/watches/field-green.png",
  },
  {
    id: "ceramic-diver",
    name: "Ceramic Diver",
    type: "Watch",
    price: 380,
    finish: "Black ceramic",
    detail: "Unidirectional bezel, 200 m rating, 41 mm case",
    image: "/watches/ceramic-diver.png",
  },
  {
    id: "rose-mesh",
    name: "Rose Mesh",
    type: "Watch",
    price: 295,
    finish: "Rose gold mesh",
    detail: "Moonphase-inspired dial, quick-release bracelet, 36 mm case",
    image: "/watches/rose-mesh.png",
  },
  {
    id: "blush-chain",
    name: "Rose Pink",
    type: "Watch",
    price: 315,
    finish: "Pink chain strap",
    detail: "Soft pink dial, polished case, and linked chain bracelet, 36 mm case",
    image: "/watches/rose-pink.webp",
    imageTone: "blend",
  },
  {
    id: "azure-chain",
    name: "Blue Leather",
    type: "Watch",
    price: 325,
    finish: "Blue leather",
    detail: "Matte blue dial, bright case, and leather strap, 36 mm case",
    image: "/watches/royal-blue.webp",
    imageTone: "blend",
  },
];

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [cart, setCart] = useState({});
  const [message, setMessage] = useState("");

  const visibleProducts = useMemo(() => products, []);

  const cartItems = useMemo(
    () =>
      products
        .map((product) => ({
          ...product,
          quantity: cart[product.id] || 0,
        }))
        .filter((product) => product.quantity > 0),
    [cart],
  );

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = Math.round(subtotal * 0.0825);
  const total = subtotal + tax;

  function addToCart(productId) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] || 0) + 1,
    }));
    setMessage("");
  }

  function updateQuantity(productId, delta) {
    setCart((current) => {
      const nextQuantity = Math.max((current[productId] || 0) + delta, 0);
      const nextCart = { ...current };

      if (nextQuantity === 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }

      return nextCart;
    });
    setMessage("");
  }

  function removeItem(productId) {
    setCart((current) => {
      const nextCart = { ...current };
      delete nextCart[productId];
      return nextCart;
    });
    setMessage("");
  }

  function submitPayment() {
    if (itemCount === 0) {
      setMessage("Select a watch before submitting.");
      return;
    }

    setMessage("Payment request submitted. Your MORA selection is reserved.");
  }

  return (
    <main>
      <header className="siteHeader" aria-label="MORA navigation">
        <a className="brand" href="#top" aria-label="MORA home">
          <span className="brandMark" aria-hidden="true" />
          MORA
        </a>
        <nav className="navLinks" aria-label="Main navigation">
          <a href="#store">Store</a>
          <a href="#cart">Cart</a>
        </nav>
        <a className="cartLink" href="#cart" aria-label={`Cart with ${itemCount} items`}>
          Cart
          <span>{itemCount}</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="heroShade" />
        <div className="heroContent">
          <p className="eyebrow">Independent Swiss-inspired watchmaking</p>
          <h1>MORA</h1>
          <p className="heroCopy">
            Mechanical presence, everyday precision, and collectible finishes
            made for people who notice the seconds.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#store">
              Shop watches
            </a>
            <a className="secondaryButton" href="#cart">
              View cart
            </a>
          </div>
          <div className="heroStats" aria-label="MORA highlights">
            <span>8 references</span>
            <span>Free insured shipping</span>
            <span>2-year service plan</span>
          </div>
        </div>
      </section>

      <section className="storeSection" id="store" aria-labelledby="store-title">
        <div className="sectionHeader">
          <p className="eyebrow">Store</p>
          <h2 id="store-title">Select your next watch</h2>
          <p className="sectionCopy">
            Every watch is shown on its own so the image sits cleanly inside the box.
          </p>
        </div>

        <div className="productGrid">
          {visibleProducts.map((product) => (
            <article className="productCard" key={product.id}>
              <div
                className={`productImage ${product.imageTone === "blend" ? "isBlend" : ""}`}
                aria-hidden="true"
              >
                <img src={product.image} alt="" loading="lazy" />
              </div>
              <div className="productBody">
                <div>
                  <div className="productMeta">
                    <span>Watch</span>
                    <strong>{formatMoney(product.price)}</strong>
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.detail}</p>
                </div>
                <div className="productFooter">
                  <span>{product.finish}</span>
                  <button type="button" onClick={() => addToCart(product.id)}>
                    <span aria-hidden="true">+</span>
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cartSection" id="cart" aria-labelledby="cart-title">
        <div className="cartIntro">
          <p className="eyebrow">Cart</p>
          <h2 id="cart-title">Your selection</h2>
          <p>
            Review the watches you want and submit the payment request when the
            set feels right.
          </p>
        </div>

        <div className="cartShell">
          <div className="cartItems" aria-live="polite">
            {cartItems.length === 0 ? (
              <div className="emptyCart">
                <h3>No watches selected yet</h3>
                <p>The collection is ready when you are.</p>
                <a className="secondaryButton" href="#store">
                  Browse store
                </a>
              </div>
            ) : (
              cartItems.map((item) => (
                <article className="cartItem" key={item.id}>
                  <div
                    className={`cartThumb ${item.imageTone === "blend" ? "isBlend" : ""}`}
                    aria-hidden="true"
                  >
                    <img src={item.image} alt="" loading="lazy" />
                  </div>
                  <div className="cartItemCopy">
                    <span>Watch</span>
                    <h3>{item.name}</h3>
                    <p>{formatMoney(item.price)} each</p>
                  </div>
                  <div className="quantityControl" aria-label={`${item.name} quantity`}>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      -
                    </button>
                    <strong>{item.quantity}</strong>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                  <strong className="lineTotal">
                    {formatMoney(item.price * item.quantity)}
                  </strong>
                  <button
                    className="removeButton"
                    type="button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </article>
              ))
            )}
          </div>

          <aside className="summaryPanel" aria-label="Order summary">
            <div className="summaryRow">
              <span>Subtotal</span>
              <strong>{formatMoney(subtotal)}</strong>
            </div>
            <div className="summaryRow">
              <span>Shipping</span>
              <strong>{itemCount > 0 ? "Included" : "$0"}</strong>
            </div>
            <div className="summaryRow">
              <span>Estimated tax</span>
              <strong>{formatMoney(tax)}</strong>
            </div>
            <div className="summaryTotal">
              <span>Total</span>
              <strong>{formatMoney(total)}</strong>
            </div>
            <button className="checkoutButton" type="button" onClick={submitPayment}>
              Submit payment
            </button>
            {message ? <p className="checkoutMessage">{message}</p> : null}
          </aside>
        </div>
      </section>
    </main>
  );
}
