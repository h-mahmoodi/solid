export const saveToLocalStorage = <T>(key: string, value: T) => {
  try {
    const stringifiedValue =
      value !== undefined ? JSON.stringify(value) : undefined;
    if (stringifiedValue !== undefined) {
      localStorage.setItem(key, stringifiedValue);
    }
  } catch {
    console.error("Error on set item in localstorage");
  }
};

export const loadFromLocalStorage = (key: string) => {
  const value = localStorage.getItem(key);
  const parsedValue = value !== null ? JSON.parse(value) : null;
  return parsedValue;
};

export const removeFromLocalStorage = (key: string) => {
  localStorage.removeItem(key);
};
