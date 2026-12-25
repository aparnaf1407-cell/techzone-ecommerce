
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiConnected, setApiConnected] = useState(false)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('API failed')
        return response.json()
      })
      .then((data) => setApiConnected(data.ok === true))
      .catch(() => setApiConnected(false))
  }, [])

  const products = [
    {
      id: 1,
      name: 'Smartphone',
      description: 'Latest Android Smartphone',
      price: 24999,
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500'
    },
    {
      id: 2,
      name: 'Laptop',
      description: 'Powerful Performance Laptop',
      price: 54999,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      description: 'High Quality Sound',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 4,
      name: 'Bluetooth Speaker',
      description: 'Portable Wireless Speaker',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'
    }
  ]

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeProduct = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    )
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>TechZone</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button>Login</button>
          <button onClick={() => setShowCart(!showCart)}>
            Cart 🛒 ({totalItems})
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <h1>Welcome to TechZone</h1>
        <h3>Upgrade Your World. Shop Smarter.</h3>

        <p>
          Discover the latest mobiles, laptops,
          headphones and electronic accessories.
        </p>

        <button
          className="shop-button"
          onClick={() =>
            document.getElementById('products').scrollIntoView({
              behavior: 'smooth'
            })
          }
        >
          Shop Now
        </button>

        <p className="api-status">
          {apiConnected ? '● API Connected' : '● API Disconnected'}
        </p>
      </section>

      {/* Categories */}
      <section id="categories">
        <h2>Shop by Categories</h2>

        <div className="categories">
          <div>📱 Mobiles</div>
          <div>💻 Laptops</div>
          <div>🎧 Headphones</div>
          <div>🔊 Speakers</div>
          <div>⌚ Accessories</div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products">
        <h2>Featured Products</h2>
        <p>Explore our latest electronics collection.</p>

        <div className="product-container">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />

              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <h3>₹{product.price.toLocaleString('en-IN')}</h3>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping Cart */}
      {showCart && (
        <section className="cart-section">
          <h2>My Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={products.find((product) => product.id === item.id)?.image}
                    alt={item.name}
                    className="cart-image"
                   loading="eager"
                  />

                  <h3>{item.name}</h3>

                  <p>
                    Price: ₹{item.price.toLocaleString('en-IN')}
                  </p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>

                  <p>
                    Subtotal: ₹
                    {(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>

                  <button onClick={() => removeProduct(item.id)}>
                    Remove
                  </button>
                </div>
              ))}

              <h2>
                Total: ₹{totalPrice.toLocaleString('en-IN')}
              </h2>

              <button className="shop-button">
                Proceed to Checkout
              </button>
            </>
          )}
        </section>
      )}

      {/* Footer */}
      <footer id="contact">
        <p>© 2026 TechZone. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
