import { Component, inject, OnInit } from '@angular/core';
import { Member } from '../../../models/member.model';
import { MemberService } from '../../../services/member.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { IntlModule } from "angular-ecmascript-intl";

@Component({
  selector: 'app-member-details',
  standalone: true,
  imports: [
    MatIconModule, MatTabsModule, IntlModule
  ],
  templateUrl: './member-details.component.html',
  styleUrl: './member-details.component.scss'
})
export class MemberDetailsComponent {
  private _route = inject(ActivatedRoute);
  private _memberService = inject(MemberService);

  member: Member | undefined;
  apiUrl = environment.baseApiUrl;
  // در کل قراه وقتی یوزر روی اطلاعت کسی کلیک کرد با اسنپ شات و اینا مقدار یوزر نیم رو پیدا میکنیم و مقدار رو از بک اند میگیریم و داخل ممبر ذخیره میکنیم
  ngOnInit(): void {
    const userName: string | null = this._route.snapshot.paramMap.get('userName');  // اینجا یک شات ازصفحه فعلی یوزر میگیریم و با پرم مپ مقدار یوزر نیم رو میگیریم
    if (userName) {
      this._memberService.getByUserName(userName).subscribe({  // اینجا میگیم مقدار رو از بک بگیر و منتظر بمونه
        next: (res: Member) => { // حالا وقتی مقدار اومد با نکست میریزیم داخل وریبل ریس از تایپ ممبر یعنی یم اطلاعات ممبر میگیریم
          this.member = res;   // حالا اطلاعات رو داخلش ذخیره کن

          console.log(this.member);  // اینجا هم میگیم طلاعات رو در کنسول لاگ بگیره
        }
      });
    }
  }

}
