import { Component, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import {
  AXDecoratorIconComponent,
  AXDecoratorGenericComponent,
} from '@acorex/components/decorators';
import { AXDropdownPanelComponent } from '@acorex/components/dropdown';
import {
  AXButtonComponent,
  AXButtonItemListComponent,
  AXButtonItemComponent,
} from '@acorex/components/button';
import { taskstore } from '../../store/todolist.store';

@Component({
  selector: 'app-task',
  imports: [
    DatePipe,
    AXDecoratorIconComponent,
    AXButtonComponent,
    AXDropdownPanelComponent,
    AXButtonItemListComponent,
    AXButtonItemComponent,
    AXDecoratorGenericComponent,
    NgClass
],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  store = inject(taskstore);

  setstatus(dropdownitem: any, id: string) {
    this.store.setstatus(dropdownitem.item.text, id);
  }
  deletetask(id: string) {
    this.store.deletetask(id);
  }

  changeflag(id: string) {
    this.store.changeflag(id);
  }
  getstatus(taskstats:string){
    switch(taskstats){
      case 'Canceled':
        return 'text-red-500 bg-red-100'
        case 'Complete':
          return 'text-green-500 bg-green-100'
          case 'Backlog':
          return 'text-neutral-700 bg-neutral-100'
          default :
          return 'text-blue-500 bg-blue-100'
      
    }
  }
  getpririty(pririty:string){
    switch(pririty){
      case 'High':
        return 'text-red-700 bg-red-100'
        case 'Medium':
          return 'text-yellow-700 bg-yellow-100'
          default:
            return 'text-green-700 bg-green-100'
    }

  }
}
