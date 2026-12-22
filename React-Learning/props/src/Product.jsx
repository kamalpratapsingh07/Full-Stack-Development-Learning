
const Product = ({product}) => {

    return (
        <div>
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <p>{product.brand}</p>
            <p>{product.inStock ? "Avilable" : "Not-Available"}</p>
        </div>
    )
}

export default Product;