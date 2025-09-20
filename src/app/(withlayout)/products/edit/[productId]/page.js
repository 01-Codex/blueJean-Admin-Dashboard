import EditProduct from "@/screens/products/edit";
import { getUniqueProduct } from "@/actions/productActions";
import { getProductType } from "@/actions/productTypeActions";

export default async function EditProductPage({ params }) {
  const productId = Number(params.productId);
  const [product, productTypes] = await Promise.all([
    getUniqueProduct(productId),
    getProductType(),
  ]);

  return <EditProduct product={product} productTypes={productTypes} />;
}
