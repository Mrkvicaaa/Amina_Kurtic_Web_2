import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { ChangePassword } from './components/change-password/change-password';
import { NewsDetail } from './components/news-detail/news-detail';
import { AdminRequests } from './components/admin-requests/admin-requests';
import { AdminNews } from './components/admin-news/admin-news';
import { Profile } from './components/profile/profile';

import { authGuard } from './auth.guard';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
  { path: '', component: Home, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'change-password', component: ChangePassword, canActivate: [authGuard] },
  { path: 'news/:id', component: NewsDetail, canActivate: [authGuard] },
  { path: 'admin-requests', component: AdminRequests, canActivate: [adminGuard] },
  { path: 'admin-news', component: AdminNews, canActivate: [adminGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] }
];
