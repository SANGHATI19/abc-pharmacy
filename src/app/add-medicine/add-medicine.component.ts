import { Component } from '@angular/core';
import { MedicineService } from '../services/medicine.service';
import { Medicine } from '../models/medicine';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';  // <-- import RouterModule
@Component({
  selector: 'app-add-medicine',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-medicine.component.html',
  styleUrls: ['./add-medicine.component.css']
})
export class AddMedicineComponent {
    medicine: Medicine = {} as Medicine;
      constructor(private medicineService: MedicineService, private router: Router) {}
  addMedicine() {
    this.medicineService.addMedicine(this.medicine).subscribe(() => {
      alert('Medicine added successfully!');
      this.router.navigate(['/medicines']); // navigate back to list
    });
  }
}
