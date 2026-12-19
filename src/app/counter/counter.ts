import { NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [NgIf],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count = signal<number>(0);
  increment(): void{
    if(this.count() < 10){
      this.count.update(value => value + 1);
    }
  }
  decrement(): void{
    if(this.count() > 0){
      this.count.update(value => value - 1);
    }
  }
  reset(): void{
    this.count.set(0);
  }
}

