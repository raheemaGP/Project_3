import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

  private suppliers: Supplier[] = [
    { id: 1, supplierName: 'ABC Corp', location: 'Manila', email: 'abc@mail.com', contactPerson: 'Juan Dela Cruz', phone: '09123456789', productsSupplied: ['Rice', 'Corn'] },
    { id: 2, supplierName: 'XYZ Ltd', location: 'Cebu', email: 'xyz@mail.com', contactPerson: 'Maria Santos', phone: '09987654321', productsSupplied: ['Wheat'] },
    { id: 3, supplierName: 'Global Supply', location: 'Davao', email: 'global@mail.com', contactPerson: 'Pedro Reyes', phone: '09111111111', productsSupplied: ['Sugar'] },
    { id: 4, supplierName: 'Prime Goods', location: 'Baguio', email: 'prime@mail.com', contactPerson: 'Ana Cruz', phone: '09222222222', productsSupplied: ['Salt'] },
    { id: 5, supplierName: 'Best Traders', location: 'Iloilo', email: 'best@mail.com', contactPerson: 'Luis Garcia', phone: '09333333333', productsSupplied: ['Oil'] },
    { id: 6, supplierName: 'Supply Hub', location: 'Laguna', email: 'hub@mail.com', contactPerson: 'Jose Lopez', phone: '09444444444', productsSupplied: ['Flour'] },
    { id: 7, supplierName: 'Mega Supply', location: 'Batangas', email: 'mega@mail.com', contactPerson: 'Carla Gomez', phone: '09555555555', productsSupplied: ['Milk'] },
    { id: 8, supplierName: 'Quick Supply', location: 'Pampanga', email: 'quick@mail.com', contactPerson: 'Mark Tan', phone: '09666666666', productsSupplied: ['Eggs'] },
    { id: 9, supplierName: 'Fresh Goods', location: 'Quezon', email: 'fresh@mail.com', contactPerson: 'Liza Ong', phone: '09777777777', productsSupplied: ['Vegetables'] },
    { id: 10, supplierName: 'Agri Supply', location: 'Tarlac', email: 'agri@mail.com', contactPerson: 'Ramon Lim', phone: '09888888888', productsSupplied: ['Fruits'] }
  ];

  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  updateSupplier(updatedSupplier: Supplier): void {
    const index = this.suppliers.findIndex(s => s.id === updatedSupplier.id);
    if (index !== -1) {
      this.suppliers[index] = updatedSupplier;
    }
  }
}