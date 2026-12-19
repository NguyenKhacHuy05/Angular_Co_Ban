import { EditProduct } from './../edit-product/edit-product';
import { ProductService } from './../services/product-service';
import { SearchService } from './../services/search';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-product-lists',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-lists.html',
  styleUrl: './product-lists.css',
})
export class ProductLists {
  private searchService = inject(SearchService)
  private productService = inject(ProductService)
  pages = signal<number>(1);

  products_filter = computed(() => {
    const term = this.searchService.searchTerm().toLowerCase().trim();
    const start = this.searchService.searchStartPrice();
    const to = this.searchService.searchToPrice();
    const st = this.searchService.searchStatus();
    const product = this.productService.products();

    if(term == '' && start == 0 && to == 0){
      return product.filter(item => {
        const matchesStatus = item.status === st;
        return matchesStatus;
      }).slice(0, this.pages() * 5);
    }

    return product.filter(item => {
      // Lọc theo tên
      const matchesName = !term || item.name.toLowerCase().includes(term);

      // Lọc theo giá bắt đầu (nếu start = 0 thì bỏ qua)
      const matchesStartPrice = start === 0 || item.price >= start;

      // Lọc theo giá kết thúc (nếu to = 0 thì bỏ qua)
      const matchesToPrice = to === 0 || item.price <= to;

      // Lọc theo trạng thái
      const matchesStatus = item.status === st;

      return matchesName && matchesStartPrice && matchesToPrice && matchesStatus;
    }).slice(0, this.pages() * 5);
  });
  delProduct(id: string): void{
    this.productService.delProduct(id);
  }
  editProduct(updateProduct: Product): void{
    this.productService.editProduct(updateProduct);
  }
  morePages():void{
    this.pages.set(this.pages() + 1);
  }
}
