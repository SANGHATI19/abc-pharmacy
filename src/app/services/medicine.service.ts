import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicine } from '../models/medicine';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {

  private baseUrl = 'https://localhost:7010/api/Medicine'; 
  constructor(private http: HttpClient) {}

 getMedicines(): Observable<Medicine[]> {
    return this.http.get<Medicine[]>(`${this.baseUrl}/GetMedicines`);
  }

addMedicine(med: Medicine): Observable<Medicine> {
  const payload = {
    FullName: med.fullName,
    Notes: med.notes,
    ExpiryDate: new Date(med.expiryDate).toISOString().split('T')[0], // "YYYY-MM-DD"
    Quantity: med.quantity,
    Price: Number(med.price.toFixed(2)), // ensures decimal format
    Brand: med.brand
  };
  return this.http.post<Medicine>(`${this.baseUrl}/AddMedicine`, payload);
}

updateMedicine(med: Medicine): Observable<Medicine> {
  return this.http.put<Medicine>(`${this.baseUrl}/UpdateMedicine/${med.id}`, med);
}


 
}
