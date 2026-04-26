import { Routes } from '@angular/router';
import { MedicinesComponent } from './medicines/medicines.component';
import { AddMedicineComponent } from './add-medicine/add-medicine.component';

export const routes: Routes = [
    { path: '', component: MedicinesComponent },
    { path: 'medicines', component: MedicinesComponent },
      { path: 'add-medicine', component: AddMedicineComponent },
];
