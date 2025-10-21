import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees: Employee[] = [
    { id: 1, nombre: 'Ana López', puesto: 'Gerente', salario: 2500 },
    { id: 2, nombre: 'Carlos Pérez', puesto: 'Desarrollador', salario: 1800 },
  ];
  getEmployees() {
    return this.employees;
  }
  getEmployeeById(id: number) {
    return this.employees.find(e => e.id === id);
  }
  addEmployee(employee: Employee) {
    employee.id = this.employees.length + 1;
    this.employees.push(employee);
  }
  updateEmployee(updated: Employee) {
    const index = this.employees.findIndex(e => e.id === updated.id);
    if (index !== -1) this.employees[index] = updated;
   }
  deleteEmployee(id: number) {
    this.employees = this.employees.filter(e => e.id !== id);
  }
}
