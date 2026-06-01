import { Component, effect, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { Form } from '../../components/form/form';
import { Task } from '../../components/task/task';
import { Addnewtask } from '../addnewtask/addnewtask';
import { taskstore } from '../../store/todolist.store';

@Component({
  selector: 'app-main',
  imports: [Header, Addnewtask, Form, Task],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  store = inject(taskstore);

  openForm() {
    this.store.changevisible(true);
  }

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.store.tasks()));
    });
  }
}
