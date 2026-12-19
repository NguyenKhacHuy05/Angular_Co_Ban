import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  imports: [],
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css',
})
export class ProfileCard {
  protected readonly name = 'Nguyễn Khắc Huy';
  protected readonly age = signal('20');
  protected readonly email = signal('23T1020238@husc.edu.vn');
  protected readonly avatarUrl = signal('https://cdn2.fptshop.com.vn/small/avatar_trang_2_1cb55c7db0.jpg');
  protected readonly isActive = signal('False');
}
