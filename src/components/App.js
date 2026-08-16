import React, { useState } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import store from '../redux/store';
import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  addToWishlist,
  removeFromWishlist,
  applyCoupon
} from '../redux/actions';
import '../styles/App.css';

const ProductsList = () => {
  const dispatch = useDispatch();
  const products = useSelector((s) => s.products);

  return (
    <div className="products-container" style={{ marginBottom: '30px' }}>
      <h2>Products</h2>
      <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
        {products.map((product) => (
          <div key={product.id} className="product-card" style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '6px', backgroundColor: '#fafafa' }}>
            <h4 style={{ margin: '0 0 5px 0' }}>{product.name}</h4>
            <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', color: '#28a745' }}>${product.price}</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className="add-to-cart-btn button"
                onClick={() => dispatch(addToCart(product))}
                style={{ padding: '6px 12px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9em' }}
              >
                Add to Cart
              </button>
              <button
                className="add-to-wishlist-btn button"
                onClick={() => dispatch(addToWishlist(product))}
                style={{ padding: '6px 12px', backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9em' }}
              >
                Add to Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CartComponent = () => {
  const dispatch = useDispatch();
  const { cart, discount, couponCode, couponError } = useSelector((s) => s);
  const [inputCode, setInputCode] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = (e) => {
    if (e) e.preventDefault();
    dispatch(applyCoupon(inputCode));
  };

  return (
    <div className="cart-container" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '30px', backgroundColor: '#fff' }}>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div>
          <div className="cart-items" style={{ marginBottom: '20px' }}>
            {cart.map((item) => (
              <div
                key={item.id}
                className="cart-item"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '10px 0' }}
              >
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{item.name}</h4>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>
                    ${item.price} x {item.quantity} = ${item.price * item.quantity}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    className="decrease-btn"
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    style={{ padding: '4px 10px', fontWeight: 'bold' }}
                  >
                    -
                  </button>
                  <span className="item-quantity" style={{ fontWeight: 'bold', padding: '0 4px' }}>{item.quantity}</span>
                  <button
                    className="increase-btn"
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    style={{ padding: '4px 10px', fontWeight: 'bold' }}
                  >
                    +
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    style={{ padding: '4px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: '8px' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Input */}
          <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'center' }}>
            <input
              type="text"
              id="coupon-input"
              className="coupon-input"
              placeholder="Enter Coupon Code (e.g. SAVE10)"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              style={{ padding: '8px', width: '220px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <button
              type="submit"
              className="apply-coupon-btn button"
              style={{ padding: '8px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Apply Coupon
            </button>
          </form>

          {couponError && <p className="coupon-error" style={{ color: '#dc3545', fontWeight: 'bold' }}>{couponError}</p>}
          {discount > 0 && <p className="coupon-success" style={{ color: '#28a745', fontWeight: 'bold' }}>Coupon "{couponCode}" Applied! ({discount * 100}% off)</p>}

          {/* Cart Summary */}
          <div className="cart-summary" style={{ borderTop: '2px solid #ddd', paddingTop: '15px', marginTop: '15px' }}>
            <p><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</p>
            {discount > 0 && <p style={{ color: '#28a745' }}><strong>Discount:</strong> -${discountAmount.toFixed(2)}</p>}
            <h3 style={{ margin: '10px 0 0 0', color: '#007bff' }}>Total: ${total.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

const WishlistComponent = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((s) => s.wishlist);

  return (
    <div className="wishlist-container" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h2>Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="empty-wishlist">Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-items">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="wishlist-item"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '10px 0' }}
            >
              <div>
                <h4 style={{ margin: '0 0 4px 0' }}>{item.name}</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>${item.price}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="add-to-cart-btn button"
                  onClick={() => {
                    dispatch(addToCart(item));
                    dispatch(removeFromWishlist(item.id));
                  }}
                  style={{ padding: '6px 12px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85em' }}
                >
                  Move to Cart
                </button>
                <button
                  className="remove-wishlist-btn button"
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85em' }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <div id="main" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Shopping Cart (Redux)</h1>
        <ProductsList />
        <CartComponent />
        <WishlistComponent />
      </div>
    </Provider>
  );
};

export default App;
export { ProductsList, CartComponent, WishlistComponent };
