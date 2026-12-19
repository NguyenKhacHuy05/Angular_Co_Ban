import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileCard } from './profile-card/profile-card';
import { Counter } from './counter/counter';
import { LiveEdit } from "./live-edit/live-edit";
import { ProductList } from './product-list/product-list';
import { todo } from 'node:test';
import { Todo } from './todo/todo';
import { ProductLists } from './product-lists/product-lists';
import { FilterSearch } from './filter-search/filter-search';
import { AddProduce } from './add-produce/add-produce';
import { EditProduct } from './edit-product/edit-product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProfileCard, Counter, LiveEdit, ProductList, Todo, ProductLists, FilterSearch, AddProduce, EditProduct],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todoapp');
}
