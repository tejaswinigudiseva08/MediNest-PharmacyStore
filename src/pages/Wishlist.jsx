import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import { useStore } from "../context/StoreContext";

export default function Wishlist() {
  const { products, wishlist, toggleWishlist, addToCart, setSelectedProduct } = useStore();
  const saved = products.filter((product) => wishlist.includes(product.id));
  return (
    <main className="container page">
      <PageHeader eyebrow="YOUR SAVED FINDS" title="Your wishlist" subtitle="Things you want to come back to." />
      {saved.length ? (
        <div className="product-grid">
          {saved.map((product) => <ProductCard key={product.id} product={product} wished onWishlist={toggleWishlist} onAdd={addToCart} onDetails={setSelectedProduct} />)}
        </div>
      ) : <EmptyState icon="bi-heart" title="Your wishlist is waiting" text="Tap the heart on a product to save it here." actionLabel="Explore products" />}
    </main>
  );
}
