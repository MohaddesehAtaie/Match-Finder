import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment.development';
import { RouterLink, RouterModule } from '@angular/router';
import { AccountService } from '../../services/account.service';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule, MatToolbarModule, MatIconModule,
    MatMenuModule, MatDividerModule, MatListModule,
    MatTabsModule
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  accountService = inject(AccountService);
  apiUrl = environment.baseApiUrl;
  linksWithAdmin: string[] = ['members', 'friends', 'messages', 'admin'];  //کسی که ادکین هاست به این قسمت ها دسترسی داره
  links: string[] = ['members', 'friends', 'messages'];  // کاربر عادی فقط به این صفحات دسترسی داره

  logout(): void {
    this.accountService.logout();
  }
}
