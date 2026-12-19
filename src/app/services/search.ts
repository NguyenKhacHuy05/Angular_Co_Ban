import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root' // Service tồn tại ở cấp toàn ứng dụng
})
export class SearchService {
  // Tạo Writable Signal lưu từ khóa tìm kiếm
  private searchTermSignal = signal<string>('');
  private searchStartPriceSignal = signal<number>(0);
  private searchToPriceSignal = signal<number>(0);
  private searchStatusProduce = signal<boolean>(true);

  // Expose Readonly Signal để các component khác chỉ đọc được, không tự ý sửa đổi trực tiếp
  searchTerm = this.searchTermSignal.asReadonly();
  searchStartPrice = this.searchStartPriceSignal.asReadonly();
  searchToPrice = this.searchToPriceSignal.asReadonly();
  searchStatus = this.searchStatusProduce.asReadonly();

  // Hàm cập nhật từ khóa
  setSearchTerm(term: string) {
    this.searchTermSignal.set(term);
  }

  setSearchStartPrice(term: number) {
    this.searchStartPriceSignal.set(term);
  }

  setSearchToPrice(term: number) {
    this.searchToPriceSignal.set(term);
  }

  setSearchStatus(term: boolean){
    this.searchStatusProduce.set(term);
  }
}
