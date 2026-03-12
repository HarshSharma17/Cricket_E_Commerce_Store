import {
  ADD_TO_CART,
  REMOVE_CART_ITEM,
  SAVE_SHIPPING_INFO,
} from "../constants/cartConstant";


export const cartReducer = (
  state = { cartItems: [], shippingInfo: {} },
  action
) => {

  switch (action.type) {

    case ADD_TO_CART:

      const item = action.payload;

      // check if item already exists
      const existItem = state.cartItems.find(
        (i) => i.productId === item.productId
      );

      if (existItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((i) =>
            i.productId === existItem.productId ? item : i
          ),
        };
      }

      return {
        ...state,
        cartItems: [...state.cartItems, item],
      };


    case REMOVE_CART_ITEM:

      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.productId !== action.payload
        ),
      };


    case SAVE_SHIPPING_INFO:

      return {
        ...state,
        shippingInfo: action.payload,
      };


    case "EMPTY_CART":

      return {
        ...state,
        cartItems: [],
      };


    default:
      return state;
  }
};