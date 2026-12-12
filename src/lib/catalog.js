import { initialProducts } from "../data/products";
import { read, write } from "./storage";

const BUILT_IN_IMAGE = "__builtin__";
const STORAGE_KEY = "medinest-products";

export const PLACEHOLDER_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700"><rect width="700" height="700" fill="#e8f3ed"/><text x="350" y="360" text-anchor="middle" font-family="Arial" font-size="40" font-weight="700" fill="#0b6e5e">MediNest</text></svg>'
)}`;

export function loadProducts() {
  const saved = read(STORAGE_KEY, null);
  if (!Array.isArray(saved)) return initialProducts;

  return saved.map((item) => {
    const base = initialProducts.find((product) => product.id === item.id);
    if (!base) {
      return {
        ...item,
        fallbackImage: item.fallbackImage && item.fallbackImage !== BUILT_IN_IMAGE ? item.fallbackImage : PLACEHOLDER_IMAGE,
      };
    }
    const useBuiltIn = item.image === BUILT_IN_IMAGE || !item.image || item.image.startsWith("data:image/svg+xml");
    return { ...item, image: useBuiltIn ? base.image : item.image, fallbackImage: base.fallbackImage };
  });
}

// Built-in artwork is not duplicated in storage, which keeps the quota free for uploads.
export function saveProducts(products) {
  const slim = products.map((product) => {
    const base = initialProducts.find((item) => item.id === product.id);
    return base && product.image === base.image ? { ...product, image: BUILT_IN_IMAGE, fallbackImage: BUILT_IN_IMAGE } : product;
  });
  return write(STORAGE_KEY, slim);
}
