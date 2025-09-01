import { useParams } from "react-router-dom";
import products from "../../../../data/products";
import './ProductDetails.css'
import CarouselBar from "../../carousel/Carousel";
import { useCart } from '../../../../context/CartContext';

function ProductDetails() {

    const {dispatch} = useCart()

    const { id } = useParams();
    const product = products.find((prod) => prod.id == id)

    console.log(product);

    const ProdName = product.name
    const ProdPrice = product.price
    
    return (
        <div className="product-info-div">
            <div className="product-detail-div">
                <div className="only-carousel-div">
                    <CarouselBar />
                </div>
                <div className="caption-and-price-div">
                    <h1 style={{color: '#28282c'}}>{ProdName}</h1>
                    <h5 style={{color: '#28282c'}}>{ProdPrice} грн</h5>
                    <button onClick={() => dispatch({ type: "ADD", product })}><i class="bi bi-cart-plus"></i></button>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;