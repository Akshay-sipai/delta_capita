import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { FormbuilderComponent } from './components/formbuilder/formbuilder.component';
import { FormlistComponent } from './components/formlist/formlist.component';
import { FormPreviewComponent } from './components/form-preview/form-preview.component';
import { AdminGuard } from './services/admin-guard';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },
  { path: 'form/builder', component: FormbuilderComponent,  canActivate: [AdminGuard]  }, 
  { path: 'form/list', component: FormlistComponent },
  { path: 'form/preview/:id', component: FormPreviewComponent },
{ path: 'form/builder/:id', component: FormbuilderComponent ,  canActivate: [AdminGuard] },
{ path: '', redirectTo: '/login', pathMatch: 'full' }
  
];
