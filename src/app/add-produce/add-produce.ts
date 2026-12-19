import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-add-produce',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-produce.html',
  styleUrl: './add-produce.css',
})
export class AddProduce {
  private productService = inject(ProductService);

  urlImg = '';
  name = '';
  price = 0;
  count = 0;
  status = true;
  addProduct(): void{
    const newID = crypto.randomUUID();
    const newProduct: Product = {
      urlImg: this.urlImg,
      name: this.name,
      id: newID,
      count: this.count,
      price: this.price,
      status: this.status
    };
    this.productService.addProduct(newProduct);
    console.log(newProduct)
    this.resetForm();
  };
  private resetForm(): void {
    this.urlImg = '';
    this.name = '';
    this.price = 0;
    this.count = 0;
    this.status = true;
  }
}
