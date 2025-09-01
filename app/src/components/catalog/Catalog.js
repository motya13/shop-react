import { Link } from 'react-router-dom'
import './Catalog.css'

function CatalogBar() {
    return (
        <div className='catalog-bar-div'>
            <Link to={`/smartphones`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/1d66c1f9a5332da037682aefb9472c4d.webp' /><a>Apple</a></div>
            </Link>

            <Link to={`/smartphones`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/49f4bb28717b83a849ac80e50e5bd64b.webp'/><a>Samsung</a></div>
            </Link>

            <Link to={`/smartphones`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/afd3b958a390e1562802dfe3db67ecef.webp'/><a>Смартфони</a></div>
            </Link>

            <Link to={`/laptops`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/562d4b202667cdc00ec871130915547f.webp'/><a>Ноутбуки</a></div>
            </Link>

            <Link to={`/peripherals`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/1149e9be3e69bafaf6f43b6cd1b88813.webp'/><a>Game Zone</a></div>
            </Link>

            <Link to={`/laptops`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/6c2daf957ff3f48ad2a041a427fc584d.webp'/><a>Комплектуючі та ПК</a></div>
            </Link>

            <Link to={`/audio`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/9b27007b8dff6728b02d85edbf91d3d6.webp'/><a>Навушники</a></div>
            </Link>

            <Link to={`/home appliances`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/b42390e07f628602331db3b7b7ea08e9.webp'/><a>Техніка для дому</a></div>
            </Link>

            <Link to={`/kitchen appliances`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/ae2ef718bcf3870f0c26f8137f7660b0.webp'/><a>Техніка для кухні</a></div>
            </Link>

            <Link to={`TVs`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/fc8b9402200f495b9dbe6e8c2e2353ba.webp'/><a>Мережеве обладнання</a></div>
            </Link>

            <Link to={`/outlet`}>
                <div className="catalog-img-txt"><img src='https://ktc.ua/imgd/homepage/c1c88505257e32741178c8ba4e0c4cc3.webp'/><a>Уцінені товари</a></div>
            </Link>

        </div>
    )
}

export default CatalogBar