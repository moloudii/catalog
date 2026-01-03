export type ProductCategory = "electronics" | "clothing" | "books";

export type Product = {
  id: number;
  title: string;
  price: number;
  category: ProductCategory;
  image: string;
};

export type ProductCardProps = Readonly<{
  product: Product;
}>;
