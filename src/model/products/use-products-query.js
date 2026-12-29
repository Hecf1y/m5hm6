import { useQuery } from "@tanstack/react-query";
import { productService } from "../../service/product-service";
import { useAppSearchParams } from "../../hooks/use-app-search-params";

export function useProductQuery() {
  const { get, getNumber } = useAppSearchParams();

  const filters = {
    search: get("search"),
    category: get("category"),
    minPrice: getNumber("minPrice"),
    maxPrice: getNumber("maxPrice"),
    sortBy: get("sortBy"),
    order: get("order"),
  };

  const { data, isLoading } = useQuery({
    queryKey: [productService.baseKey, filters],
    queryFn: () => productService.getAll(filters),
  });

  return {
    products: data?.data,
    pagination: data?.pagination,
    isLoading,
  };
}
