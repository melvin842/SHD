import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent {

  titulo = '';
  descripcion = '';
  estado: 'Pendiente' | 'En progreso' | 'Completada' = 'Pendiente';

  constructor(private taskService: TaskService) {}

  agregarTarea() {
    if (!this.titulo.trim()) return;

    this.taskService.addTask({
      titulo: this.titulo,
      descripcion: this.descripcion,
      estado: this.estado
    });

    this.titulo = '';
    this.descripcion = '';
    this.estado = 'Pendiente';
  }
}
