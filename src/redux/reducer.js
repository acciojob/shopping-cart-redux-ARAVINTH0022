import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  ADD_TO_WISHLIST,
  REMOVE_FROM_WISHLIST,
  APPLY_COUPON
} from './actions';

const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Laptop', price: 1000, category: 'Electronics' },
  { id: 2, name: 'Smartphone', price: 500, category: 'Electronics' },
  { id: 3, name: 'Headphones', price: 100, category: 'Audio' },
  { id: 4, name: 'Smartwatch', price: 200, category: 'Wearables' }
];

const initialState = {
  products: SAMPLE_PRODUCTS,
  cart: [],
  wishlist: [],
  discount: 0,
  couponCode: '',
  couponError: ''
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;
      const existingItem = state.cart.find((item) => item.id === product.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...product, quantity: 1 }]
      };
    }

    case REMOVE_FROM_CART: {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== id)
      };
    }

    case INCREASE_QUANTITY: {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    }

    case DECREASE_QUANTITY: {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0)
      };
    }

    case ADD_TO_WISHLIST: {
      const product = action.payload;
      const exists = state.wishlist.some((item) => item.id === product.id);
      if (exists) return state;
      return {
        ...state,
        wishlist: [...state.wishlist, product]
      };
    }

    case REMOVE_FROM_WISHLIST: {
      const id = action.payload;
      return {
        ...state,
        wishlist: state.wishlist.filter((item) => item.id !== id)
      };
    }

    case APPLY_COUPON: {
      const code = (action.payload || '').trim().toUpperCase();
      let discountVal = 0;
      let errorMsg = '';

      if (code === 'SAVE10' || code === 'DISCOUNT10') {
        discountVal = 0.1;
      } else if (code === 'SAVE20') {
        discountVal = 0.2;
      } else if (code === 'HALF' || code === 'SAVE50') {
        discountVal = 0.5;
      } else if (code) {
        errorMsg = 'Invalid coupon code';
      }

      return {
        ...state,
        discount: discountVal,
        couponCode: code,
        couponError: errorMsg
      };
    }

    default:
      return state;
  }
};

export default reducer;
