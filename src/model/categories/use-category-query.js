import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../../service/category-service";

export function useCategoriesQuery() {
  const { data, isLoading } = useQuery({
    queryKey: [categoryService.baseKey],
    queryFn: categoryService.getAll,
    // select: (data)=>
  });

  return {
    categories: data,

    isLoading,
  };
}
