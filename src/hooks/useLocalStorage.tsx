import { useState } from "react";

export interface SearchForm {
  lat: string;
  lon: string;
}

export function useLocalStorage<T>(key: string, initialValue: T | null = null) {
  const [value, setValue] = useState<T | null>(() => {
    const item = localStorage.getItem(key);

    return item ? JSON.parse(item) : initialValue;
  });

  const save = (data: T) => {
    localStorage.setItem(key, JSON.stringify(data));
    setValue(data);
  };

  const remove = () => {
    localStorage.removeItem(key);
    setValue(null);
  };

  return {
    value,
    save,
    remove,
  };
}