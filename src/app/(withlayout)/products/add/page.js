import AddProductScreen from "@/screens/products/add";
import { getProductType } from "@/actions/productTypeActions";

export default async function (){
    const productTypes = await getProductType();

    return(
        <AddProductScreen  productTypes={productTypes} />
    )
}