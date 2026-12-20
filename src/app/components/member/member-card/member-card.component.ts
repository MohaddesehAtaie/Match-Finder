import { Component, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Member } from '../../../models/member.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-member-card',
  standalone: true,
  imports: [
    RouterModule,
    MatCardModule, MatIconModule
  ],
  templateUrl: './member-card.component.html',
  styleUrl: './member-card.component.scss'
})
export class MemberCardComponent {
  @Input('memberIn') member: Member | undefined;  // این کامئوننت فرزنده که داره از کامپوننت والد که ممبر این هست استفاده میکنه
}
