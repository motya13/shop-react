import { useLocation, useParams, useNavigate } from "react-router-dom";
import products from "../../../../data/products"
import ProductItem from "../productItem/ProductItem";
import Row from "react-bootstrap/Row";
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './ProductList.css'
import { useEffect, useState } from "react";
import Pagination from 'react-bootstrap/Pagination';
import NavbarToggle from "react-bootstrap/esm/NavbarToggle";

function useQuery() {
    return new URLSearchParams(useLocation().search)
}

const PRODUCTS_ON_PAGE = 5

function ProductList() {

    const namePrev = {
        themostexpensiv: "Найдорожчі",
        thecheapest: "Найдешевші",
        popular: "Найпопулярніші",
        new: "Новинки"
    }

    const navigate = useNavigate()

    const {categoryname} = useParams()

    const query = useQuery()
    const sortQuery = query.get("sort") || ""

    const [sortVariant, setSortVariant] = useState(sortQuery)

    const search = query.get("search")?.toLocaleLowerCase() || ""

    
    const filteredProduct = products.filter((prod) => (
        prod.name.toLowerCase().includes(search) && (categoryname ? prod.category?.toLowerCase() === categoryname?.toLowerCase() : true)
    ))
    
    const sortedProducts = filteredProduct.sort((a, b) => {
        switch (sortVariant) {
            case "themostexpensiv":
                return b.price - a.price
                case "thecheapest":
                return a.price - b.price
            case "popular":
                return
                case "new":
                return
                
                default:
                    break;
                }
            })
            
    const queryPage = query.get("page") || "1"
    const [currentPage, setCurrentPage] = useState(Number(queryPage))

    const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_ON_PAGE)
            
    const lastIndex = currentPage * PRODUCTS_ON_PAGE
    const firstIndex = lastIndex - PRODUCTS_ON_PAGE
    const currentProduct = sortedProducts.slice(firstIndex, lastIndex)
            
    let active = currentPage;
    let items = [];
    for (let number = 1; number <= totalPages; number++) {
        items.push(
            <Pagination.Item key={number} active={number === active} onClick={() => setCurrentPage(number)}>
                {number}
            </Pagination.Item>,
    )}

    useEffect(() => {
        const params = new URLSearchParams()
        if (currentPage !== 1) params.set("page", currentPage)
        if (sortVariant) params.set("sort", sortVariant)
        if (search) params.set("search", search)
        
        navigate({
            search: params.toString()
        })

    }, [sortVariant, currentPage])
    return (
        <div className="prd-container">
                <div className="sort-menu">
                    <a>sort</a>
                    <Nav>
                        <NavDropdown
                            id="nav-dropdown-dark-example"
                            title={namePrev[sortVariant]}
                            menuVariant="dark"
                            >
                                <NavDropdown.Item onClick={() => setSortVariant("themostexpensiv")}>Найдорожчі</NavDropdown.Item>
                                <NavDropdown.Item onClick={() => setSortVariant("thecheapest")}>Найдешевші</NavDropdown.Item>
                                <NavDropdown.Item onClick={() => setSortVariant("popular")}>Найпопулярніші</NavDropdown.Item>
                                <NavDropdown.Item onClick={() => setSortVariant("new")}>Новинки</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </div>
                <Row className="Product-list">
                    {currentProduct.map((product) => (
                        <ProductItem key={product.id} product={product} />
                    ))}
                </Row>
                <div className="pagination-div-main-css">
                    <Pagination>
                        <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1}/>
                        <Pagination.Prev onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}/>
                        {items}
                        <Pagination.Next onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages}/>
                        <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}/>
                    </Pagination>
                </div>
            </div>
        )
}

export default ProductList;