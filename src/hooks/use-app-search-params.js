import { useSearchParams } from "react-router-dom";

// Единственная точка работы с query-параметрами в приложении.
// Состояние живёт в URL, поэтому фильтры сохраняются при перезагрузке и шаринге.
export function useAppSearchParams() {
  const [params, setParams] = useSearchParams();

  const get = (key) => params.get(key);

  const getNumber = (key) => {
    const value = params.get(key);
    if (value === null || value === "") return undefined;
    const number = Number(value);
    return Number.isFinite(number) ? number : undefined;
  };

  // Меняет сразу несколько параметров одним обновлением URL.
  // null / undefined / "" удаляет параметр.
  const update = (changes) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(changes).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    });
  };

  const set = (key, value) => update({ [key]: value });
  const remove = (key) => update({ [key]: null });

  const reset = (keys) => {
    update(Object.fromEntries(keys.map((key) => [key, null])));
  };

  return { get, getNumber, set, remove, update, reset };
}
