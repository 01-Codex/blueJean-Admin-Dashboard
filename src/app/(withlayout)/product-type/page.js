import ProductTypes from "@/screens/product-type";
import { getProductType } from "@/actions/productTypeActions";

export default async function ProductTypeManagement() {
    const productTypes = await getProductType();

    return(
        <div>
            <ProductTypes productTypes={productTypes} />
        </div>

    )
}