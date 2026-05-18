const read = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (_error) {
    return fallback;
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  return value;
};

export const localCollection = {
  list(key, fallback = []) {
    return Promise.resolve(read(key, fallback));
  },
  save(key, fallback, items) {
    return Promise.resolve(write(key, items.length ? items : fallback));
  },
};
