import EditProductType from "@/screens/product-type/edit";
import { getUniqueProductType } from "@/actions/productTypeActions";

const EditProductTypePage = async ({params}) => {
    const productTypeData = await getUniqueProductType(params.productTypeId);

    return(
        <>
            <EditProductType productTypes={productTypeData}/>
        </>

    )
}

export default EditProductTypePage;