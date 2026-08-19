import { ProductSearchService } from "../services/ProductSearchService";
import { Product } from "../../domain/entities/Product";

export class SearchProductsUseCase {
  constructor(private readonly searchService: ProductSearchService) {}

  async execute(query: string): Promise<Product[]> {
    if (query.trim().length === 0) {
      return this.searchService.getAll();
    }
    return this.searchService.search(query);
  }
}