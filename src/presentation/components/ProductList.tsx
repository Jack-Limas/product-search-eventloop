import { Product } from "../../domain/entities/Product";

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return <p style={{ color: "#888" }}>No products found.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0, maxHeight: "300px", overflowY: "auto" }}>
      {products.slice(0, 50).map((product) => (
        <li
          key={product.getId()}
          style={{
            padding: "0.5rem",
            borderBottom: "1px solid #eee",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{product.getName()}</span>
          <span style={{ color: "#888" }}>${product.getPrice().toFixed(2)}</span>
        </li>
      ))}
    </ul>
  );
}