import {Component} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

class CartItem extends Component {
  render() {
    const {cartItem} = this.props
    const {title, quantity, id, imageUrl, price} = cartItem

    return (
      <CartContext.Consumer>
        {value => {
          const {
            incrementCartItemQuantity,
            decrementCartItemQuantity,
            removeCartItem,
          } = value

          const onIncrement = () => incrementCartItemQuantity(id)
          const onDecrement = () => decrementCartItemQuantity(id)
          const onRemove = () => removeCartItem(id)

          return (
            <li className="cart-item">
              <img src={imageUrl} alt={title} className="cart-item-image" />
              <div className="cart-item-details">
                <h1>{title}</h1>
                <div className="cart-quantity-controls">
                  <button
                    type="button"
                    data-testid="minus"
                    onClick={onDecrement}
                  >
                    -
                  </button>
                  <p className="cart-quantity" data-testid="quantity">
                    {quantity}
                  </p>
                  <button
                    type="button"
                    data-testid="plus"
                    onClick={onIncrement}
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-price">Rs {price * quantity}/-</p>
                <button type="button" onClick={onRemove}>
                  Remove
                </button>
              </div>
            </li>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartItem
