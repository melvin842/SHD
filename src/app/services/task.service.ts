import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  titulo: string;
  descripcion: string;
  estado: 'Pendiente' | 'En progreso' | 'Completada';
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      titulo: 'Estudiar Angular',
      descripcion: 'Repasar componentes y servicios',
      estado: 'Pendiente'
    }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = {
      id: this.tasks.length + 1,
      ...task
    };
    this.tasks.push(newTask);
  }

  updateStatus(id: number, nuevoEstado: Task['estado']): void {
    const tarea = this.tasks.find(t => t.id === id);
    if (tarea) {
      tarea.estado = nuevoEstado;
    }
  }
}

