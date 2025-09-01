import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import { useLike } from "../../context/LikeContext"
import './Like.css'

function Like() {
    const { like, dispatch: likeDispatch } = useLike()
    const { dispatch: cartDispatch } = useCart()

    const groupedLike = like.reduce((acc, product) => {
        const key = product.id
        if (!acc[key]) {
            acc[key] = { ...product, count: 1 }
        } else {
            acc[key].count += 1
        }
        return acc
    }, {})

    return (
        <div className="like-container">
            <h2 className="like-heading">Списки бажань</h2>

            <div style={{ display: like.length === 0 ? 'flex' : 'none', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <img src="https://xl-static.rozetka.com.ua/assets/img/design/cabinet/cabinet-wishlist-empty.svg" style={{ marginBottom: '60px' }}></img>
                <h1>Списків бажань немає</h1>
            </div>

            {Object.values(groupedLike).map(p => (
                <div className="like-row" key={p.id}>
                    <div className="like-img-details">
                        <div className="like-img">
                            <img src={p.images[0]} alt={p.name} />
                        </div>

                        <div className="like-details">
                            <p className="like-title">{p.name}</p>
                            <p className="like-seller">Продавець: DuoShop</p>
                        </div>
                    </div>

                    <div className="like-quantity-price-block">
                        <div className="like-quantity">
                            <button onClick={() => likeDispatch({ type: "REMOVE", id: p.id })}>
                                <i className="bi bi-patch-minus"></i>
                            </button>
                            <button onClick={() => cartDispatch({ type: "ADD", product: p })}>
                                <i className="bi bi-cart-plus"></i>
                            </button>
                        </div>

                        <div className="like-price-block">
                            {p.oldPrice && (
                                <p className="like-old-price">{p.oldPrice} ₴</p>
                            )}
                            <p className="like-price">{Math.round(p.price * p.count)} грн</p>
                        </div>
                    </div>

                </div>
            ))}

            <div className="like-footer">
                <Link className="like-continue" to={`/`}>Продовжити покупки</Link>
            </div>
        </div>
    )
}

export default Like