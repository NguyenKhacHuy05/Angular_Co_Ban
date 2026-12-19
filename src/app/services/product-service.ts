
import { EditProduct } from './../edit-product/edit-product';
import { Injectable, signal } from '@angular/core';

export interface Product {
  id: string;
  name: string;
  urlImg: string;
  count: number;
  price: number;
  status: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSignal = signal<Product[]>([
    { id: '1', name: "iPhone 15 Pro", urlImg: "https://picsum.photos/id/1/200/200", count: 25, price: 999, status: true },
    { id: '2', name: "Samsung Galaxy S24", urlImg: "https://picsum.photos/id/2/200/200", count: 12, price: 799, status: true },
    { id: '3', name: "MacBook Pro M3", urlImg: "https://picsum.photos/id/3/200/200", count: 8, price: 1599, status: true },
    { id: '4', name: "Sony WH-1000XM5", urlImg: "https://picsum.photos/id/4/200/200", count: 0, price: 399, status: false },
    { id: '5', name: "iPad Air M2", urlImg: "https://picsum.photos/id/5/200/200", count: 18, price: 599, status: true },
    { id: '6', name: "Apple Watch Series 9", urlImg: "https://picsum.photos/id/6/200/200", count: 30, price: 399, status: true },
    { id: '7', name: "Dell XPS 15", urlImg: "https://picsum.photos/id/7/200/200", count: 5, price: 1899, status: true },
    { id: '8', name: "Logitech MX Master 3S", urlImg: "https://picsum.photos/id/8/200/200", count: 42, price: 99, status: true },
    { id: '9', name: "LG UltraGear 27 inch", urlImg: "https://picsum.photos/id/9/200/200", count: 0, price: 349, status: false },
    { id: '10', name: "Keychron K2 Mechanical Keyboard", urlImg: "https://picsum.photos/id/10/200/200", count: 15, price: 89, status: true },
    { id: '11', name: "AirPods Pro 2", urlImg: "https://picsum.photos/id/11/200/200", count: 50, price: 249, status: true },
    { id: '12', name: "Samsung T7 Portable SSD 1TB", urlImg: "https://picsum.photos/id/12/200/200", count: 22, price: 119, status: true },
    { id: '13', name: "Asus ROG Zephyrus G14", urlImg: "https://picsum.photos/id/13/200/200", count: 3, price: 1499, status: true },
    { id: '14', name: "Kindle Paperwhite", urlImg: "https://picsum.photos/id/14/200/200", count: 0, price: 139, status: false },
    { id: '15', name: "Nintendo Switch OLED", urlImg: "https://picsum.photos/id/15/200/200", count: 11, price: 349, status: true },
    { id: '16', name: "PlayStation 5 Digital Edition", urlImg: "https://picsum.photos/id/16/200/200", count: 7, price: 449, status: true },
    { id: '17', name: "Canon EOS R6 Mark II", urlImg: "https://picsum.photos/id/17/200/200", count: 2, price: 2499, status: true },
    { id: '18', name: "Bose QuietComfort Ultra", urlImg: "https://picsum.photos/id/18/200/200", count: 14, price: 429, status: true },
    { id: '19', name: "Anker Power Bank 20000mAh", urlImg: "https://picsum.photos/id/19/200/200", count: 60, price: 49, status: true },
    { id: '20', name: "Razer DeathAdder V3 Pro", urlImg: "https://picsum.photos/id/20/200/200", count: 0, price: 149, status: false }
  ]);
  products = this.productsSignal.asReadonly();
  editProductValue = signal<Product>({
    id: '',
    name: '',
    urlImg:'',
    price: 0,
    count: 0,
    status: true
  })
  addProduct(newProduct: Product) {
    this.productsSignal.update(list => [newProduct, ...list]);
  }
  delProduct(id: string) {
    this.productsSignal.update((list: Product[]) => {
      return list.filter(item => item.id != id);
    });
  }
  editProduct(updateProduct: Product) {
    this.editProductValue.set(updateProduct)
  }
  handleEditProduct(data: Product) {
    this.productsSignal.update((list: Product[]) =>
     list.map(item => (item.id === data.id ? { ...data } : item))
    )
  }
}
