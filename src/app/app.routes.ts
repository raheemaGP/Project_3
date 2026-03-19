import { Routes } from '@angular/router';
import { SuppliersListComponent } from './comps/suppliers-list/suppliers-list.component';
import { SupplierDetailsComponent } from './comps/supplier-details/supplier-details.component';

export const routes: Routes = [
  { path: 'suppliers', component: SuppliersListComponent },
  { path: 'suppliers/:id', component: SupplierDetailsComponent },
  { path: '', redirectTo: '/suppliers', pathMatch: 'full' }
];