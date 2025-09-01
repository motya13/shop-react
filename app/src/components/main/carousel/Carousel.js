import Carousel from 'react-bootstrap/Carousel';
import products from '../../../data/products';
import { useParams } from 'react-router-dom';
import './Carousel.css'

function CarouselBar() {
  const { id } = useParams();

  const product = products.find((prod) => prod.id == id)
  return (
    <div className='container-details'>
      <Carousel variant='dark'>
        {product.images.map((img) => (
            <Carousel.Item>
              <img className='img-c' src={img} alt="" />
            </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default CarouselBar;