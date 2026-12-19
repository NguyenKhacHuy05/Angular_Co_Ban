import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-edit-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct {

  private productService = inject(ProductService)
  editProduct = linkedSignal(() => ({ ...this.productService.editProductValue() }));

  handleEditProduct(): void{

    const updateProduct: Product = {
      urlImg: this.editProduct().urlImg,
      name: this.editProduct().name,
      id: this.editProduct().id,
      count: this.editProduct().count,
      price: this.editProduct().price,
      status: this.editProduct().status
    }

    this.productService.handleEditProduct(updateProduct);
  }
}
