import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/account/register/register.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MemberListComponent } from './components/member/member-list/member-list.component';
// import { MemberCardComponent } from './components/members/member-card/member-card.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { LoginComponent } from './components/account/login/login.component';
import { authGuard } from './guards/auth.guard';
import { authLoggedInGuard } from './guards/auth-logged-in.guard';
import { UserEditComponent } from './components/user/user-edit/user-edit.component';
import { AdminComponent } from './components/admin/admin.component';
import { MemberDetailsComponent } from './components/member/member-details/member-details.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    {
        path: '',
        runGuardsAndResolvers: 'always',
        canActivate: [authGuard],
        children: [
            { path: 'members/member-list', component: MemberListComponent },
            { path: 'user-edit', component: UserEditComponent },
            { path: 'member-details/:userName', component: MemberDetailsComponent }
        ]
    },
    {
        path: '',
        runGuardsAndResolvers: 'always',
        canActivate: [authLoggedInGuard],
        children: [
            { path: 'account/register', component: RegisterComponent },
            { path: 'account/login', component: LoginComponent },
            { path: 'footer', component: FooterComponent },
        ]
    },
    { path: 'admin', component: AdminComponent },
    { path: 'navbar', component: NavbarComponent },
    { path: '**', component: NotFoundComponent }
];
