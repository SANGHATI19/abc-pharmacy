import { Component, OnInit } from '@angular/core';
import { MedicineService } from '../services/medicine.service';
import { Medicine } from '../models/medicine';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';   // <-- import RouterModule
import { FormsModule } from '@angular/forms';   // <-- import FormsModule

@Component({
  selector: 'app-medicines',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './medicines.component.html',
  styleUrl: './medicines.component.css'
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];
  selectedMedicine: Medicine = {} as Medicine;
    searchTerm: string = '';
  constructor(private medicineService: MedicineService) {}

    ngOnInit(): void {
    this.loadMedicines();

      
    this.medicineService.getMedicines().subscribe(data => {
      this.medicines = data;

      

      
    });
    
  }
    loadMedicines() {
    this.medicineService.getMedicines().subscribe(data => {
      this.medicines = data;
    });
  }
  filteredMedicines(): Medicine[] {
    if (!this.searchTerm) return this.medicines;
    return this.medicines.filter(m =>
      m.fullName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
    isExpiringSoon(expiryDate: string | Date): boolean {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = (expiry.getTime() - today.getTime()) / (1000 * 3600 * 24);
    return diffDays < 30;
  }
  editQuantity(med: Medicine) {
  const newQuantity = prompt(
    `Enter new quantity for ${med.fullName}:`,
    med.quantity.toString()
  );

  if (newQuantity !== null) {
    const parsedQuantity = Number(newQuantity);

    if (isNaN(parsedQuantity) || parsedQuantity < 0) {
      alert("Quantity must be a number and cannot be less than 0.");
      return;
    }

    med.quantity = parsedQuantity;

    this.medicineService.updateMedicine(med).subscribe(() => {
      alert("Quantity updated successfully!");
    });
  }
}

}
