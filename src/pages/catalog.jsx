import { Empty } from "antd";
import { useProductQuery } from "../model/products/use-products-query";
import { ProductCard } from "../components/product-card";
import styles from "./catalog.module.css";

export function Catalog() {
  const { products, isLoading } = useProductQuery();

  const isEmpty = !isLoading && products?.length === 0;

  return (
    <>
      <h1>Catalog</h1>

      {isEmpty ? (
        <Empty description="Товары не найдены" />
      ) : (
        <div className={styles.grid}>
          {(products ?? []).map((item) => (
            <ProductCard key={item._id} loading={isLoading} {...item} />
          ))}
        </div>
      )}
    </>
  );
}
