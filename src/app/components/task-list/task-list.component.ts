import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];
  filtroEstado: string = 'Todas';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }

  cambiarEstado(id: number, nuevoEstado: Task['estado']) {
    this.taskService.updateStatus(id, nuevoEstado);
  }

  get tareasFiltradas(): Task[] {
    if (this.filtroEstado === 'Todas') {
      return this.tasks;
    }
    return this.tasks.filter(t => t.estado === this.filtroEstado);
  }
}
