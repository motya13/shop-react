import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import Modal from 'react-bootstrap/Modal';
import { useState } from "react";

function ModalBtn(props) {
  const { cart, dispatch } = useCart()
  const [modalShow, setModalShow] = useState(false);

      const groupedCart = cart.reduce((acc, product) => {
          const key = product.id
          if (!acc[key]) {
              acc[key] = { ...product, count: 1 }
          } else {
              acc[key].count += 1
          }
          return acc
      }, {})
      
      const rebuildCart = (product, delta) => {
          const newCart = []
  
          for (const item of Object.values(groupedCart)) {
              if (item.id === product.id) {
                  const newCount = item.count + delta
                  if (newCount > 0) {
                      for (let i = 0; i < newCount; i++) {
                          newCart.push({ ...item })
                      }
                  }
              } else {
                  for (let i = 0; i < item.count; i++) {
                      newCart.push({ ...item })
                  }
              }
          }
  
          dispatch({ type: "UPDATE", products: newCart })
      }
  
      const totalPrice = Object.values(groupedCart).reduce(
          (sum, item) => sum + item.price * item.count,
          0
      )

  
      return (
        <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        >
            <Modal.Body className="cart-container">
                <h2 className="cart-heading">🛒 Кошик</h2>
    
                <div style={{display: cart.length === 0 ? 'flex' : 'none', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
                    <img src="https://xl-static.rozetka.com.ua/assets/img/design/modal-cart-dummy.svg" style={{marginBottom: '60px'}} ></img>
                    <h1>Кошик порожній</h1>
                </div>
    
                {Object.values(groupedCart).map(p => (
                    <div className="cart-row" key={p.id}>
                        <input type="checkbox" className="cart-checkbox" checked readOnly />
    
                        <div className="cart-img">
                            <img src={p.images[0]} alt={p.name} />
                        </div>
    
                        <div className="cart-details">
                            <p className="cart-title">{p.name}</p>
                            <p className="cart-seller">Продавець: DuoShop</p>
                        </div>
    
                        <div className="cart-quantity">
                            <button onClick={() => rebuildCart(p, -1)}>-</button>
                            <span>{p.count}</span>
                            <button onClick={() => rebuildCart(p, 1)}>+</button>
                        </div>
    
                        <div className="cart-price-block">
                            {p.oldPrice && (
                                <p className="cart-old-price">{p.oldPrice} ₴</p>
                            )}
                            <p className="cart-price">{Math.round(p.price * p.count)} грн</p>
                        </div>
                    </div>
                ))}
    
                <div className="cart-footer">
                    <button className="cart-continue" onClick={props.onHide}>Продовжити покупки</button>
                    <div className="cart-summary">
                        <p className="cart-total">{Math.round(totalPrice)} ₴</p>
                        <Link to={'/checkout'}>
                            <button onClick={props.onHide} className="cart-checkout">Оформити замовлення</button>
                        </Link>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
      )
}

function Cart() {
    const { cart, dispatch } = useCart()

    const groupedCart = cart.reduce((acc, product) => {
        const key = product.id
        if (!acc[key]) {
            acc[key] = { ...product, count: 1 }
        } else {
            acc[key].count += 1
        }
        return acc
    }, {})

    const rebuildCart = (product, delta) => {
        const newCart = []

        for (const item of Object.values(groupedCart)) {
            if (item.id === product.id) {
                const newCount = item.count + delta
                if (newCount > 0) {
                    for (let i = 0; i < newCount; i++) {
                        newCart.push({ ...item })
                    }
                }
            } else {
                for (let i = 0; i < item.count; i++) {
                    newCart.push({ ...item })
                }
            }
        }

        dispatch({ type: "UPDATE", products: newCart })
    }

    const totalPrice = Object.values(groupedCart).reduce(
        (sum, item) => sum + item.price * item.count,
        0
    )

    return (
        <div className="cart-container">
            <h2 className="cart-heading">🛒 Кошик</h2>

            <div style={{display: cart.length === 0 ? 'flex' : 'none', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
                <img src="https://xl-static.rozetka.com.ua/assets/img/design/modal-cart-dummy.svg" style={{marginBottom: '60px'}} ></img>
                <h1>Кошик порожній</h1>
            </div>

            {Object.values(groupedCart).map(p => (
                <div className="cart-row" key={p.id}>
                    <input type="checkbox" className="cart-checkbox" checked readOnly />

                    <div className="cart-img">
                        <img src={p.images[0]} alt={p.name} />
                    </div>

                    <div className="cart-details">
                        <p className="cart-title">{p.name}</p>
                        <p className="cart-seller">Продавець: DuoShop</p>
                    </div>

                    <div className="cart-quantity">
                        <button onClick={() => rebuildCart(p, -1)}>-</button>
                        <span>{p.count}</span>
                        <button onClick={() => rebuildCart(p, 1)}>+</button>
                    </div>

                    <div className="cart-price-block">
                        {p.oldPrice && (
                            <p className="cart-old-price">{p.oldPrice} ₴</p>
                        )}
                        <p className="cart-price">{Math.round(p.price * p.count)} грн</p>
                    </div>
                </div>
            ))}

            <div className="cart-footer">
                <Link className="cart-continue" to={`/`}>Продовжити покупки</Link>
                <div className="cart-summary">
                    <p className="cart-total">{Math.round(totalPrice)} ₴</p>
                    <button className="cart-checkout">Оформити замовлення</button>
                </div>
            </div>
        </div>
    )
}

export default ModalBtn