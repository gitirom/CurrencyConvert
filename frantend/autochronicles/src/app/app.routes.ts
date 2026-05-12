import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { BlogManageComponent } from './pages/blog-manage/blog-manage.component';
import { BlogEditorComponent } from './components/blog-editor/blog-editor.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'blog/:id', component: BlogDetailComponent },
  { path: 'manage', component: BlogManageComponent },
  { path: 'manage/new', component: BlogEditorComponent },
  { path: 'manage/edit/:id', component: BlogEditorComponent },
  { path: '**', redirectTo: '' }
];
