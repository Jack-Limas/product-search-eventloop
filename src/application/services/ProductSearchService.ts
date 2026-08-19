import { Product } from "../../domain/entities/Product";
import { ISearchRepository } from "../../domain/interfaces/ISearchRepository";

export class ProductSearchService {
  constructor(private readonly repository: ISearchRepository) {}

  async search(query: string): Promise<Product[]> {
    return this.repository.search(query);
  }

  getAll(): Product[] {
    return this.repository.findAll();
  }

  /**
   * Intentionally blocks the main thread to simulate an expensive
   * synchronous computation. Used to demonstrate how a long task
   * delays INP beyond the 200ms budget.
   */
  runHeavyComputation(iterations: number = 5_000_000): number {
    let acc = 0;
    for (let i = 0; i < iterations; i++) {
      acc += Math.sqrt(i) % 7;
    }
    return acc;
  }
}