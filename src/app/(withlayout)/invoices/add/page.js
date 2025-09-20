import AddInvoice from "@/screens/invoices/add";
import { getProducts } from "@/actions/productActions";

const AddInvoiceScreen = async ({searchParams}) => {
    const products = await getProducts();

    return(
        <AddInvoice products={products} searchParams={searchParams}/>
    )
}

export default AddInvoiceScreen;