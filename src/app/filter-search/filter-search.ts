import { SearchService } from './../services/search';
import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-search.html',
  styleUrl: './filter-search.css',
})
export class FilterSearch {
  private searchService = inject(SearchService)
  search = '';
  startPrice = 0;
  toPrice = 0;
  status = true;

  onSearch(){
    console.log(this.search)
    this.searchService.setSearchTerm(this.search);
  }

  onStartPrice(){
    console.log(this.startPrice)
    this.searchService.setSearchStartPrice(this.startPrice);
  }

  onToPrice(){
    console.log(this.toPrice)
    this.searchService.setSearchToPrice(this.toPrice);
  }

  onStatus(){
    console.log(this.status);
    this.searchService.setSearchStatus(this.status);
  }
}
