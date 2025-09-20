import Products from "@/screens/products";
import { getProducts } from "@/actions/productActions";

export default async function ProductManagement() {
    const products = await getProducts();

    return(
        <div>
            <Products products={products} />
        </div>

    )
}