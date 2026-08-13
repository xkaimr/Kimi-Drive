import { useMemo, useState } from "react";
import "./App.css";

const menu = [
  // =====================================================
  // NOODLES — 5
  // =====================================================
  {
    id: 1,
    name: "Tokyo Fire Ramen",
    category: "Noodles",
    price: 349,
    description: "Rich miso broth, hand-pulled noodles, charred corn, egg and chili oil.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
    tags: ["BESTSELLER", "HOT"],
  },
  {
    id: 2,
    name: "Black Garlic Ramen",
    category: "Noodles",
    price: 389,
    description: "Silky tonkotsu broth, black garlic oil, spring onions and a jammy egg.",
    image: "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?auto=format&fit=crop&w=900&q=85",
    tags: ["SIGNATURE"],
  },
  {
    id: 3,
    name: "Spicy Yuzu Udon",
    category: "Noodles",
    price: 329,
    description: "Thick udon noodles tossed in spicy yuzu sauce with mushrooms and sesame.",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=85",
    tags: ["SPICY"],
  },
  {
    id: 4,
    name: "Midnight Yakisoba",
    category: "Noodles",
    price: 319,
    description: "Wok-fried noodles, cabbage, peppers, spring onion and smoky house sauce.",
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=85",
    tags: ["WOK FIRED"],
  },
  {
    id: 5,
    name: "Chili Beef Noodles",
    category: "Noodles",
    price: 379,
    description: "Tender beef strips, chewy noodles, chili crisp, garlic and toasted sesame.",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=900&q=85",
    tags: ["FIRE"],
  },

  // =====================================================
  // BURGERS — 5
  // =====================================================
  {
    id: 6,
    name: "Midnight Truffle Burger",
    category: "Burgers",
    price: 429,
    description: "Double smash patties, truffle mayo, caramelised onions and aged cheddar.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    tags: ["SIGNATURE"],
  },
  {
    id: 7,
    name: "Tokyo Smash",
    category: "Burgers",
    price: 379,
    description: "Crispy-edged beef patty, American cheese, shoyu onions and house sauce.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    tags: ["BESTSELLER"],
  },
  {
    id: 8,
    name: "Neon Chicken Burger",
    category: "Burgers",
    price: 349,
    description: "Crispy karaage chicken, spicy mayo, cabbage slaw and pickled cucumber.",
    image: "https://res.cloudinary.com/westfielddg/image/upload/w_640/f_auto/q_auto/westfield-media/fr/retailer/fronts/f9uiiklb3652bd1vdpir.png",
    tags: ["CRISPY"],
  },
  {
    id: 9,
    name: "Teriyaki Double",
    category: "Burgers",
    price: 399,
    description: "Two juicy beef patties, teriyaki glaze, melted cheese and sesame onions.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=85",
    tags: ["DOUBLE"],
  },
  {
    id: 10,
    name: "Firecracker Chicken",
    category: "Burgers",
    price: 369,
    description: "Crunchy fried chicken, fiery chili glaze, lettuce and cool sesame mayo.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=85",
    tags: ["HOT"],
  },

  // =====================================================
  // STREET BITES — 5
  // =====================================================
  {
    id: 11,
    name: "Neon Chicken Bao",
    category: "Street Bites",
    price: 289,
    description: "Crispy karaage, Japanese slaw, sesame and spicy yuzu mayo.",
    image: "https://images.unsplash.com/photo-1598001600602-7aaf0b7f5d0e?auto=format&fit=crop&w=900&q=85",
    tags: ["NEW"],
  },
  {
    id: 12,
    name: "Wagyu Gyoza",
    category: "Street Bites",
    price: 319,
    description: "Pan-seared gyoza filled with wagyu beef, garlic and ginger.",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=85",
    tags: ["CHEF'S PICK"],
  },
  {
    id: 13,
    name: "Karaage Popcorn",
    category: "Street Bites",
    price: 269,
    description: "Japanese fried chicken bites with lemon, sesame and spicy house mayo.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",
    tags: ["CRISPY"],
  },
  {
    id: 14,
    name: "Crispy Shrimp Bites",
    category: "Street Bites",
    price: 329,
    description: "Golden fried shrimp, chili dust, lime and creamy yuzu dipping sauce.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85",
    tags: ["SEAFOOD"],
  },
  {
    id: 15,
    name: "Loaded Takoyaki",
    category: "Street Bites",
    price: 249,
    description: "Six crispy takoyaki balls topped with bonito, kewpie and house glaze.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85",
    tags: ["STREET FAV"],
  },

  // =====================================================
  // BOWLS — 5
  // =====================================================
  {
    id: 16,
    name: "Karaage Thunder Bowl",
    category: "Bowls",
    price: 379,
    description: "Crispy chicken, steamed rice, greens, pickles and house teriyaki.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    tags: ["FAVOURITE"],
  },
  {
    id: 17,
    name: "Tokyo Teriyaki Bowl",
    category: "Bowls",
    price: 359,
    description: "Steamed rice, glazed chicken, edamame, cabbage and sesame.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    tags: ["FRESH"],
  },
  {
    id: 18,
    name: "Wagyu Rice Bowl",
    category: "Bowls",
    price: 449,
    description: "Sliced beef, steamed rice, soy egg, scallions and sweet soy glaze.",
    image: "https://topandbeyondfoods.com/cdn/shop/files/2_df816214-549a-474c-b1ca-72d5802092ee.jpg?v=1774639247&width=1445",
    tags: ["PREMIUM"],
  },
  {
    id: 19,
    name: "Spicy Chicken Bowl",
    category: "Bowls",
    price: 339,
    description: "Grilled chicken, spicy gochujang glaze, rice, greens and sesame.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    tags: ["SPICY"],
  },
  {
    id: 20,
    name: "Miso Mushroom Bowl",
    category: "Bowls",
    price: 299,
    description: "Roasted mushrooms, miso glaze, rice, greens, tofu and crispy onions.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    tags: ["VEGGIE"],
  },

  // =====================================================
  // SIDES — 5
  // =====================================================
  {
    id: 21,
    name: "Tokyo Street Fries",
    category: "Sides",
    price: 179,
    description: "Crispy fries tossed in furikake with Japanese mayo and chili crunch.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    tags: ["CRUNCHY"],
  },
  {
    id: 22,
    name: "Miso Butter Corn",
    category: "Sides",
    price: 159,
    description: "Charred sweet corn glazed with miso butter, sesame and chili.",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=85",
    tags: ["UMAMI"],
  },
  {
    id: 23,
    name: "Crispy Edamame",
    category: "Sides",
    price: 149,
    description: "Crunchy edamame tossed with sea salt, garlic and chili flakes.",
    image: "https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=900&q=85",
    tags: ["LIGHT"],
  },
  {
    id: 24,
    name: "Garlic Parmesan Fries",
    category: "Sides",
    price: 199,
    description: "Golden fries coated with roasted garlic, parmesan and black pepper.",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    tags: ["LOADED"],
  },
  {
    id: 25,
    name: "Chili Cheese Fries",
    category: "Sides",
    price: 229,
    description: "Crispy fries, melted cheese sauce, chili beef and spring onions.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=85",
    tags: ["MESSY"],
  },

  // =====================================================
  // DRINKS — 5
  // =====================================================
  {
    id: 26,
    name: "Yuzu Citrus Soda",
    category: "Drinks",
    price: 149,
    description: "Bright yuzu, sparkling water and citrus served ice cold.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    tags: ["COLD"],
  },
  {
    id: 27,
    name: "Tokyo Matcha Fizz",
    category: "Drinks",
    price: 179,
    description: "Ceremonial matcha, citrus, mint and sparkling soda.",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=900&q=85",
    tags: ["FRESH"],
  },
  {
    id: 28,
    name: "Lychee Night Cooler",
    category: "Drinks",
    price: 169,
    description: "Sweet lychee, lime, mint and sparkling water over crushed ice.",
    image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=85",
    tags: ["FRUITY"],
  },
  {
    id: 29,
    name: "Black Lemonade",
    category: "Drinks",
    price: 159,
    description: "Fresh lemon, charcoal syrup, vanilla and sparkling citrus.",
    image: "https://content.instructables.com/FT8/AWQN/J3KFGP1N/FT8AWQNJ3KFGP1N.jpg",
    tags: ["ICONIC"],
  },
  {
    id: 30,
    name: "Ginger Yuzu Cooler",
    category: "Drinks",
    price: 169,
    description: "Fresh ginger, yuzu, lemon and soda with a sharp citrus finish.",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85",
    tags: ["ZESTY"],
  },

  // =====================================================
  // DESSERTS — 5
  // =====================================================
  {
    id: 31,
    name: "Black Sesame Sundae",
    category: "Desserts",
    price: 219,
    description: "Vanilla soft serve, black sesame crunch, chocolate and caramel.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=85",
    tags: ["SWEET"],
  },
  {
    id: 32,
    name: "Mochi Cloud",
    category: "Desserts",
    price: 199,
    description: "Soft mochi filled with vanilla cream, strawberry and toasted sesame.",
    image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=900&q=85",
    tags: ["NEW"],
  },
  {
    id: 33,
    name: "Matcha Tiramisu",
    category: "Desserts",
    price: 249,
    description: "Matcha mascarpone, soft sponge, cocoa dust and white chocolate.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85",
    tags: ["MATCHA"],
  },
  {
    id: 34,
    name: "Tokyo Churros",
    category: "Desserts",
    price: 189,
    description: "Crispy cinnamon churros with matcha sugar and dark chocolate dip.",
    image: "https://tblg.k-img.com/restaurant/images/Rvw/251336/640x640_rect_617ca88769c82c452a066ba05a7582bd.jpg",
    tags: ["CRUNCHY"],
  },
  {
    id: 35,
    name: "Yuzu Cheesecake",
    category: "Desserts",
    price: 229,
    description: "Creamy cheesecake, bright yuzu curd and toasted biscuit crumble.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
    tags: ["SIGNATURE"],
  },
];

const categories = [
  "All",
  "Noodles",
  "Burgers",
  "Street Bites",
  "Bowls",
  "Sides",
  "Drinks",
  "Desserts",
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [custom, setCustom] = useState({
    size: "Regular",
    extras: [],
  });
  const [showCart, setShowCart] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [pickup, setPickup] = useState("10:30 PM");
  const [ordered, setOrdered] = useState(false);

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const openCustomizer = (food) => {
    setSelectedFood(food);
    setCustom({
      size: "Regular",
      extras: [],
    });
  };

  const toggleExtra = (extra) => {
    setCustom((current) => ({
      ...current,
      extras: current.extras.includes(extra)
        ? current.extras.filter((item) => item !== extra)
        : [...current.extras, extra],
    }));
  };

  const addToCart = () => {
    if (!selectedFood) return;

    const sizePrice = custom.size === "Large" ? 50 : 0;

    const extrasMap = {
      "Extra Cheese": 40,
      "Extra Egg": 35,
      "Extra Chicken": 80,
      "Chili Oil": 20,
    };

    const extraPrice = custom.extras.reduce(
      (sum, extra) => sum + extrasMap[extra],
      0
    );

    const finalPrice =
      selectedFood.price + sizePrice + extraPrice;

    const cartItem = {
      cartId: `${selectedFood.id}-${custom.size}-${custom.extras.join("-")}`,
      id: selectedFood.id,
      name: selectedFood.name,
      image: selectedFood.image,
      price: finalPrice,
      quantity: 1,
      customization: `${custom.size}${
        custom.extras.length
          ? ` • ${custom.extras.join(", ")}`
          : ""
      }`,
    };

    setCart((current) => {
      const existing = current.find(
        (item) => item.cartId === cartItem.cartId
      );

      if (existing) {
        return current.map((item) =>
          item.cartId === cartItem.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, cartItem];
    });

    setSelectedFood(null);
    setShowCart(true);
  };

  const updateQuantity = (cartId, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.cartId === cartId
            ? {
                ...item,
                quantity: item.quantity + amount,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const placeOrder = () => {
    setCheckout(false);
    setOrdered(true);
    setCart([]);
  };

  return (
    <div className="restaurant-app">

      {/* Ambient atmosphere */}
      <div className="noise"></div>
      <div className="neon-orb orb-red"></div>
      <div className="neon-orb orb-orange"></div>

      {/* NAV */}
      <nav className="nav">
        <div className="brand">
          <span className="brand-symbol">卍</span>
          <div>
            <strong>YŌRU</strong>
            <small>STREET KITCHEN</small>
          </div>
        </div>

        <div className="nav-center">
          <a href="#menu">MENU</a>
          <a href="#story">OUR STORY</a>
          <span className="open-badge">
            ● OPEN UNTIL 2AM
          </span>
        </div>

        <button
          className="cart-button"
          onClick={() => setShowCart(true)}
        >
          CART
          <span>{cartCount}</span>
        </button>
      </nav>

      {/* HERO */}
      <header className="hero">

        <div className="hero-copy">
          <div className="eyebrow">
            <span>NYC</span>
            <i>×</i>
            <span>TOKYO</span>
            <i>×</i>
            <span>AFTER DARK</span>
          </div>

          <h1>
            <span>EAT</span>
            <span className="outline">LOUD.</span>
            <span>EAT</span>
            <span className="red">LATE.</span>
          </h1>

          <p>
            Tokyo street food energy.
            <br />
            Five-star kitchen obsession.
          </p>

          <a href="#menu" className="hero-button">
            ORDER NOW <span>↓</span>
          </a>
        </div>

        <div className="hero-food">
          <div className="hero-sticker sticker-one">
            最高
            <small>UMAMI</small>
          </div>

          <div className="hero-sticker sticker-two">
            OPEN
            <small>UNTIL 2AM</small>
          </div>

          <img
            src={menu[0].image}
            alt="Tokyo Fire Ramen"
          />

          <div className="hero-food-label">
            <span>01 / 08</span>
            <strong>TOKYO FIRE RAMEN</strong>
          </div>
        </div>

        <div className="hero-side-text">
          <span>24° 36' 12"</span>
          <span>SHINJUKU</span>
          <span>NEW YORK</span>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="marquee">
        <div>
          HOT NOODLES <b>✦</b>
          COLD DRINKS <b>✦</b>
          LOUD FLAVOURS <b>✦</b>
          OPEN LATE <b>✦</b>
          ZERO BORING FOOD <b>✦</b>
          HOT NOODLES <b>✦</b>
        </div>
      </div>

      {/* MENU */}
      <main id="menu">

        <section className="menu-section">

          <div className="section-header">
            <div>
              <span className="section-number">01 / MENU</span>
              <h2>THE <em>LINEUP.</em></h2>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search the kitchen..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="category-bar">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "active" : ""
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredMenu.map((food, index) => (
              <article
                className={`food-card ${
                  index === 0 ? "featured" : ""
                }`}
                key={food.id}
              >
                <div className="food-image">
                  <img
                    src={food.image}
                    alt={food.name}
                  />

                  <div className="food-tags">
                    {food.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <button
                    className="quick-add"
                    onClick={() => openCustomizer(food)}
                  >
                    +
                  </button>
                </div>

                <div className="food-info">
                  <div className="food-title-row">
                    <div>
                      <small>{food.category}</small>
                      <h3>{food.name}</h3>
                    </div>

                    <strong>₹{food.price}</strong>
                  </div>

                  <p>{food.description}</p>

                  <button
                    className="add-button"
                    onClick={() => openCustomizer(food)}
                  >
                    CUSTOMIZE & ADD
                    <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section id="story" className="story-section">

          <div className="story-number">02</div>

          <div className="story-copy">
            <span className="section-number">
              02 / THE KITCHEN
            </span>

            <h2>
              STREET FOOD.
              <br />
              <em>HOTEL SERVICE.</em>
            </h2>

            <p>
              YŌRU was born somewhere between a Tokyo
              alleyway and a Manhattan midnight kitchen.
              We take the chaos, colour and soul of street
              food and plate it with five-star obsession.
            </p>

            <div className="story-stats">
              <div>
                <strong>02</strong>
                <span>AM CLOSE</span>
              </div>

              <div>
                <strong>08</strong>
                <span>SIGNATURES</span>
              </div>

              <div>
                <strong>∞</strong>
                <span>CRAVINGS</span>
              </div>
            </div>
          </div>

          <div className="story-image">
            <img
              src={menu[7].image}
              alt="Gyoza"
            />

            <div className="vertical-label">
              夜 — NIGHT
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <div>
          <strong>YŌRU</strong>
          <span>STREET KITCHEN</span>
        </div>

        <p>
          GOOD FOOD DOESN'T NEED A CURFEW.
        </p>

        <span>© 2026 YŌRU</span>
      </footer>

      {/* CUSTOMIZATION MODAL */}
      {selectedFood && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedFood(null)}
        >
          <div
            className="custom-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedFood(null)}
            >
              ×
            </button>

            <img
              src={selectedFood.image}
              alt={selectedFood.name}
            />

            <div className="modal-content">
              <span>{selectedFood.category}</span>

              <h2>{selectedFood.name}</h2>

              <p>{selectedFood.description}</p>

              <div className="custom-group">
                <label>SIZE</label>

                <div className="option-row">
                  {["Regular", "Large"].map((size) => (
                    <button
                      key={size}
                      className={
                        custom.size === size
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        setCustom((current) => ({
                          ...current,
                          size,
                        }))
                      }
                    >
                      {size}
                      {size === "Large" && " +₹50"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="custom-group">
                <label>EXTRAS</label>

                <div className="option-row wrap">
                  {[
                    ["Extra Cheese", 40],
                    ["Extra Egg", 35],
                    ["Extra Chicken", 80],
                    ["Chili Oil", 20],
                  ].map(([extra, price]) => (
                    <button
                      key={extra}
                      className={
                        custom.extras.includes(extra)
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        toggleExtra(extra)
                      }
                    >
                      {extra} +₹{price}
                    </button>
                  ))}
                </div>
              </div>

              <button
                className="modal-add"
                onClick={addToCart}
              >
                ADD TO ORDER — ₹
                {selectedFood.price +
                  (custom.size === "Large" ? 50 : 0) +
                  custom.extras.reduce(
                    (sum, extra) =>
                      sum +
                      {
                        "Extra Cheese": 40,
                        "Extra Egg": 35,
                        "Extra Chicken": 80,
                        "Chili Oil": 20,
                      }[extra],
                    0
                  )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {showCart && (
        <div
          className="cart-backdrop"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <span>YOUR ORDER</span>
                <h2>THE BAG.</h2>
              </div>

              <button
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>◌</div>
                <h3>Your bag is empty.</h3>
                <p>Go cause some trouble in the kitchen.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.cartId}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>

                        <small>
                          {item.customization}
                        </small>

                        <strong>
                          ₹{item.price}
                        </strong>

                        <div className="quantity">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.cartId,
                                -1
                              )
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.cartId,
                                1
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-bottom">
                  <div className="total-row">
                    <span>SUBTOTAL</span>
                    <strong>₹{cartTotal}</strong>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={() => {
                      setShowCart(false);
                      setCheckout(true);
                    }}
                  >
                    CHECKOUT →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* CHECKOUT */}
      {checkout && (
        <div className="modal-backdrop">
          <div className="checkout-modal">

            <button
              className="close-modal"
              onClick={() => setCheckout(false)}
            >
              ×
            </button>

            <span className="section-number">
              FINAL STEP
            </span>

            <h2>
              READY TO
              <br />
              <em>ROLL?</em>
            </h2>

            <div className="pickup-section">
              <label>PICKUP TIME</label>

              <div className="pickup-grid">
                {[
                  "10:15 PM",
                  "10:30 PM",
                  "10:45 PM",
                  "11:00 PM",
                ].map((time) => (
                  <button
                    key={time}
                    className={
                      pickup === time
                        ? "selected"
                        : ""
                    }
                    onClick={() => setPickup(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="checkout-total">
              <span>TOTAL</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <button
              className="modal-add"
              onClick={placeOrder}
            >
              PLACE ORDER — {pickup} →
            </button>
          </div>
        </div>
      )}

      {/* ORDER CONFIRMATION */}
      {ordered && (
        <div className="success-screen">
          <div className="success-card">

            <div className="success-icon">
              ✓
            </div>

            <span>ORDER CONFIRMED</span>

            <h2>
              SEE YOU
              <br />
              <em>SOON.</em>
            </h2>

            <p>
              Your order is being prepared.
              <br />
              Pickup window: <strong>{pickup}</strong>
            </p>

            <div className="order-progress">
              <div className="progress-step active">
                <span>✓</span>
                <small>RECEIVED</small>
              </div>

              <div className="progress-line"></div>

              <div className="progress-step active">
                <span>●</span>
                <small>PREPARING</small>
              </div>

              <div className="progress-line"></div>

              <div className="progress-step">
                <span>○</span>
                <small>READY</small>
              </div>
            </div>

            <button
              onClick={() => setOrdered(false)}
            >
              BACK TO MENU →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;