import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
@Component({
  selector: 'app-employee-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-4">
    <h2>Nuevo Empleado</h2>
    <form (ngSubmit)="save()">
      <div class="mb-3">
	        <label>Nombre</label>
	        <input [(ngModel)]="nombre" name="nombre" class="form-control" required>
	      </div>
	      <div class="mb-3">
	        <label>Puesto</label>
	        <input [(ngModel)]="puesto" name="puesto" class="form-control" required>
	      </div>
	      <div class="mb-3">
	        <label>Salario</label>
	        <input [(ngModel)]="salario" name="salario" type="number" class="form-control" required>
	      </div>
	      <button class="btn btn-success">Guardar</button>
	    </form>
	  </div>
	  `
	})
	export class EmployeeCreateComponent {
	  nombre = '';
	  puesto = '';
	  salario!: number;
	  constructor(private service: EmployeeService, private router: Router) {}
	  save() {
	    this.service.addEmployee({ id: 0, nombre: this.nombre, puesto: this.puesto, salario: this.salario });
	    this.router.navigateByUrl('/');
	  }
	}
