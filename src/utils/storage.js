
export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Error saving data:", error);
    return false;
  }
}

export function getData(key, fallback = null) {
  try {
    const storedData = localStorage.getItem(key);

    if (storedData === null) {
      return fallback;
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Error retrieving data:", error);
    return fallback;
  }
}

export function removeData(key) {
  localStorage.removeItem(key);
}
