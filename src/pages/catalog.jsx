import { useProductQuery } from "../model/products/use-products-query";
import { ProductCard } from "../components/product-card";

export function Catalog() {
  const { products, isLoading } = useProductQuery();

  return (
    <>
      <h1>Catalog</h1>
      <div>
        {(products ?? []).map((item) => (
          <ProductCard key={item.id} loading={isLoading} {...item} />
        ))}
      </div>
    </>
  );
}
