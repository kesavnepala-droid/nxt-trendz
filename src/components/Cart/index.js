import {Component} from 'react'
import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import './index.css'

class Cart extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          const isCartEmpty = cartList.length === 0

          return isCartEmpty ? (
            <div className="empty-cart">
              <h1>Your Cart is Empty</h1>
            </div>
          ) : (
            <ul className="cart-items-container">
              {cartList.map(item => (
                <CartItem key={item.id} cartItem={item} />
              ))}
            </ul>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart
