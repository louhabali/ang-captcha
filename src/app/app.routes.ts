import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { ResultComponent } from './component/result-component/result-component';
import { CaptchaComponent } from './component/captcha-component/captcha-component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'result', component: ResultComponent },
    { path: 'captcha', component: CaptchaComponent },
    { path: '**', redirectTo: '' },
];
