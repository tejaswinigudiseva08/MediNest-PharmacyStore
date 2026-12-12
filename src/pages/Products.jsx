import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import { categories } from "../data/products";
import { useStore } from "../context/StoreContext";

const SORTS = {
  popular: { label: "Popularity", fn: (a, b) => b.reviews - a.reviews },
  low: { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
};

export default function Products() {
  const { products, wishlist, toggleWishlist, addToCart, setSelectedProduct, isAdmin } = useStore();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const search = params.get("search") || "";
  const [sort, setSort] = useState("popular");
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    const text = search.toLowerCase();
    return products
      .filter((product) => category === "All" || product.category === category)
      .filter((product) => !inStockOnly || product.stock > 0)
      .filter((product) => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(text))
      .sort(SORTS[sort].fn);
  }, [products, category, search, sort, inStockOnly]);

  function update(next) {
    const merged = { ...(category !== "All" && { category }), ...(search && { search }), ...next };
    Object.keys(merged).forEach((key) => !merged[key] && delete merged[key]);
    setParams(merged);
  }

  return (
    <main className="container page">
      <PageHeader eyebrow="THE MEDINEST COLLECTION" title="Find your essentials" subtitle={`${filtered.length} products · ${category === "All" ? "All categories" : category}`} />
      <div className="catalog">
        <aside className="filters card">
          <h3 className="display">Filters</h3>
          <fieldset>
            <legend>Category</legend>
            {["All", ...categories.map((item) => item.name)].map((name) => (
              <label key={name} className="check"><input type="radio" name="category" checked={category === name} onChange={() => update({ category: name === "All" ? "" : name })} />{name}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Availability</legend>
            <label className="check"><input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} />In stock only</label>
          </fieldset>
          <div className="field">
            <label htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {Object.entries(SORTS).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
            </select>
          </div>
          {search && <button className="btn btn-light btn-block" onClick={() => update({ search: "" })}>Clear search “{search}”</button>}
        </aside>
        <section>
          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} wished={wishlist.includes(product.id)} onWishlist={toggleWishlist} onAdd={addToCart} onDetails={setSelectedProduct} readOnly={isAdmin} />
              ))}
            </div>
          ) : <EmptyState icon="bi-search-heart" title="No products found" text="Try another search or category." />}
        </section>
      </div>
    </main>
  );
}
