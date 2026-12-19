import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from "@angular/forms";

interface Product{
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}
@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products = signal<Product[]>([
    {id: 1, name: "Điện thoại", price: 7900000, inStock: true},
    {id: 2, name: "Máy tính", price: 24000000, inStock: false},
    {id: 3, name: "Tủ lạnh", price: 8400000, inStock: false},
    {id: 4, name: "Máy lọc nước", price: 3100000, inStock: true}
  ]);
  productName: string = "";
  productPrice: number = 0;
  addProduct(): void{
    const newID = Date.now();
    const newProduct: Product = {
      id: newID,
      name: this.productName,
      price: this.productPrice,
      inStock: true
    };
    this.products.update(currencyList => [...currencyList, newProduct]);
  }
  delProduct(id: number): void{
    this.products.update(currencyList => currencyList.filter(p => p.id != id));
  }
  editProduct(id: number): void{
    this.products.update(currencyList =>
      currencyList.map(p =>
        p.id === id ?
        {...p, name: this.productName, price: this.productPrice} :
        p
      )
    );
  }
  delAll(): void{
    this.products.set([]);
  }
}
