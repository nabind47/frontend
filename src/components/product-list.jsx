
import { useEffect, useState } from "react";
import { CommonButton } from "../components/common/common-button";
import api from "../utils/api";



function ProductCard({ product }) {
    return (
        <div>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>${product.price}</p>

            <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover" />
            <CommonButton title="Add to Cart" />
        </div>
    )
}


const ProductList = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState([])
    const [error, setError] = useState("")



    async function fetchProducts() {
        try {
            setIsLoading(true)
            const response = await api.get("/products")
            setData(response.data);
        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])


    if (isLoading) {
        return <div>Loading...</div>
    }

    if (error) {
        return <div className="text-red-400">{error}</div>
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
    );
}

export default ProductList