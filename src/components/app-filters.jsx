import { useState } from "react";
import { Button, Input, InputNumber, Select } from "antd";
import { useCategoriesQuery } from "../model/categories/use-category-query.js";
import { useAppSearchParams } from "../hooks/use-app-search-params.js";
import styles from "./app-filters.module.css";

const FILTER_KEYS = ["search", "category", "minPrice", "maxPrice", "sortBy", "order"];

const SORT_OPTIONS = [
  { value: "none", label: "Без сортировки" },
  { value: "price_asc", label: "Цена: по возрастанию" },
  { value: "price_desc", label: "Цена: по убыванию" },
];

export function AppFilters() {
  const { categories } = useCategoriesQuery();
  const { get, getNumber, update, reset } = useAppSearchParams();

  // Поиск применяется по Enter или кнопке, а не на каждый символ
  const [searchText, setSearchText] = useState(get("search") ?? "");

  const categoryOptions = (categories ?? []).map((item) => ({
    value: item._id,
    label: item.name,
  }));

  const sortValue =
    get("sortBy") === "price" ? `price_${get("order") === "desc" ? "desc" : "asc"}` : "none";

  const handleSort = (value) => {
    if (value === "none") {
      update({ sortBy: null, order: null });
      return;
    }
    const [, order] = value.split("_");
    update({ sortBy: "price", order });
  };

  const handleSearch = (value) => {
    update({ search: value.trim() });
  };

  const handleReset = () => {
    setSearchText("");
    reset(FILTER_KEYS);
  };

  return (
    <div className={styles.bar}>
      <Input.Search
        className={styles.search}
        placeholder="Поиск товаров"
        allowClear
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        onSearch={handleSearch}
      />

      <Select
        className={styles.category}
        placeholder="Все категории"
        allowClear
        value={get("category") ?? undefined}
        onChange={(value) => update({ category: value ?? null })}
        options={categoryOptions}
      />

      <InputNumber
        className={styles.price}
        placeholder="Цена от"
        min={0}
        value={getNumber("minPrice") ?? null}
        onChange={(value) => update({ minPrice: value })}
      />

      <InputNumber
        className={styles.price}
        placeholder="Цена до"
        min={0}
        value={getNumber("maxPrice") ?? null}
        onChange={(value) => update({ maxPrice: value })}
      />

      <Select
        className={styles.sort}
        value={sortValue}
        onChange={handleSort}
        options={SORT_OPTIONS}
      />

      <Button onClick={handleReset}>Сбросить</Button>
    </div>
  );
}
