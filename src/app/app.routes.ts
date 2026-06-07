import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { CourseComponent } from './course/course';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: HomeComponent },
  { path: 'courses', component: CourseComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent }
];