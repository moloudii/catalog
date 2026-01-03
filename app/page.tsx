import { ProductCard } from "@/components/product";
import { Product } from "@/types";

const Catalog = async () => {
  const data = await fetch("http://localhost:3004/products");
  const products: Product[] = await data.json();

  return (
    <main className="px-4 py-6 w-full sm:w-3/4 mx-auto">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 items-stretch">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default Catalog;
