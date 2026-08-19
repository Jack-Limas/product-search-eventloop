import { Product } from "../../domain/entities/Product";
import { ISearchRepository } from "../../domain/interfaces/ISearchRepository";

const CATEGORIES = ["Electronics", "Clothing", "Books", "Home", "Sports", "Toys"];

function generateCatalog(size: number): Product[] {
  const catalog: Product[] = [];
  for (let i = 0; i < size; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    catalog.push(
      new Product({
        id: `p-${i}`,
        name: `${category} Item ${i}`,
        category,
        price: Math.round((Math.random() * 200 + 5) * 100) / 100,
      })
    );
  }
  return catalog;
}

export class InMemoryProductRepository implements ISearchRepository {
  private readonly catalog: Product[];
  private readonly simulatedNetworkDelayMs: number;

  constructor(catalogSize = 500, simulatedNetworkDelayMs = 150) {
    this.catalog = generateCatalog(catalogSize);
    this.simulatedNetworkDelayMs = simulatedNetworkDelayMs;
  }

  findAll(): Product[] {
    return this.catalog;
  }

  /**
   * Simulates an async API call: the delay is a macrotask (setTimeout),
   * and its resolution runs as a microtask (Promise).
   */
  search(query: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = this.catalog.filter((product) => product.matches(query));
        resolve(results);
      }, this.simulatedNetworkDelayMs);
    });
  }
}