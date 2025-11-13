import ProductCard from "../components/ProductCard"

const products = [
    {
        id: 1,
        name: 'Laptop', 
        price: '$800'  
    },
    {
        id: 2,
        name: 'Laptop 2', 
        price: '$400'  
    },
    {
        id: 3,
        name: 'Laptop 3', 
        price: '$300'  
    },
    {
        id: 4,
        name: 'Laptop 4', 
        price: '$900'  
    }

]

export default function Home() {
    return (
        <div>
            <div className="container mt-4">
                <h1 className="mb-4">Shop Products</h1>
                <div className="row">
                    {products.map(product => (
                        <div className="col-md-3 mb-4" key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                    
                </div>
            </div>
        </div>
    )
}