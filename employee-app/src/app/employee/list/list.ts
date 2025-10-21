import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
	  <div class="container mt-4">
	    <h2>Lista de Empleados</h2>
	    <a routerLink="/create" class="btn btn-primary mb-3">Nuevo Empleado</a>
	    <table class="table table-bordered">
	      <thead>
	        <tr>
	          <th>ID</th><th>Nombre</th><th>Puesto</th><th>Salario</th><th>Acciones</th>
	        </tr>
	      </thead>
	      <tbody>
	        <tr *ngFor="let e of employees">
	          <td>{{ e.id }}</td>
	          <td>{{ e.nombre }}</td>
	          <td>{{ e.puesto }}</td>
	          <td>{{ e.salario | currency }}</td>
	          <td>
	            <a [routerLink]="['/edit', e.id]" class="btn btn-warning btn-sm">Editar</a>
	            <a [routerLink]="['/delete', e.id]" class="btn btn-danger btn-sm ms-2">Eliminar</a>
	          </td>
	        </tr>
	      </tbody>
	    </table>
	  </div>
	 `})
	export class EmployeeListComponent {  
	employees: Employee[] = [];
	constructor(private employeeService: EmployeeService) {
    	this.employees = this.employeeService.getEmployees();
	}
  }
