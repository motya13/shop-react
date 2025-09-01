import { useLike } from '../../../../context/LikeContext';
import '../productItem/ProductItem.css'
import { Link } from 'react-router-dom';

function ProductItem({ product }) {
    const { like, dispatch } = useLike();

    const isLike = like.some(l => l.id === product.id);

    const likeIcon = isLike ? "bi bi-heart-fill" : "bi bi-heart";
    const handleLike = () => {
        if (isLike) {
            dispatch({ type: "REMOVE", id: product.id });
        } else {
            dispatch({ type: "ADD", product });
        }
    };

    return (
        <div className="product-card">
            <Link className='link-text' to={`/product/${product.id}`}>
                <a className='title-loop'>{product.name.split(' ')[0]}</a>
                <img src={product.images[0]} alt="" />
                <a>{product.name}</a>
                <p>{product.price} грн</p>
            </Link>
            <div className='like-btn-div'>
                <button className='like-btn' onClick={handleLike}>
                    <i class={likeIcon} style={{ color: isLike ? "red" : "black" }}></i>
                </button>
            </div>
        </div>
    );
}

export default ProductItem;
