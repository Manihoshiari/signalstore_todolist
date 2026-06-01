import { Component, inject, output, signal } from '@angular/core';
import {
  AXFormComponent,
  AXValidationRuleDirective,
  AXFormFieldComponent,
  AXFormModule,
  AXFormValidationEvent,
} from '@acorex/components/form';
import { AXLabelComponent } from '@acorex/components/label';
import { AXTextBoxComponent } from '@acorex/components/text-box';
import { AXTextAreaComponent } from '@acorex/components/text-area';
import { AXSelectBoxComponent } from '@acorex/components/select-box';
import { AXSearchBoxModule } from '@acorex/components/search-box';
import { AXDecoratorClearButtonComponent } from '@acorex/components/decorators';
import { AXDateTimeBoxComponent } from '@acorex/components/datetime-box';
import { AXSelectionList2Module } from '@acorex/components/selection-list-2';
import { AXButtonComponent } from '@acorex/components/button';
import { FormsModule } from '@angular/forms';
import { AXDataSource } from '@acorex/cdk/common';
import { newTask } from '../../models/todolist.model';
import { AXTabsComponent, AXTabStripChangedEvent } from '@acorex/components/tabs';
import { AXTabItemComponent } from '@acorex/components/tabs';
import { taskstore } from '../../store/todolist.store';

@Component({
  selector: 'app-form',
  imports: [
    AXFormComponent,
    AXLabelComponent,
    AXTextBoxComponent,
    AXSearchBoxModule,
    AXTextAreaComponent,
    AXSelectBoxComponent,
    AXValidationRuleDirective,
    AXDecoratorClearButtonComponent,
    AXFormFieldComponent,
    AXDateTimeBoxComponent,
    AXSelectionList2Module,
    AXButtonComponent,
    FormsModule,
    AXFormModule,
    AXTabItemComponent,
    AXTabsComponent,
  ],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  store = inject(taskstore);
  taskName = signal<string>('');
  describtion = signal<string>('');
  submite = signal<boolean>(false);
  assignee = signal<string>('');
  date = signal<string>('');
  priority = signal<string>('');
  formValue = output<newTask>();
  dataSource = new AXDataSource<any>({
    pageSize: 5,
    key: 'id',
    load: async (e) => {
      const items = await this.store.datasource();

      return {
        items,
        total: items.length,
      };
    },
  });
  protected items = [
    {
      id: 1,
      text: 'Low',
    },
    {
      id: 2,
      text: 'Medium',
    },
    {
      id: 3,
      text: 'High',
    },
  ];
  cancel() {
    this.store.changevisible(false);
  }
  tabchanged(activeTab: AXTabStripChangedEvent) {
    this.priority.set(activeTab.tab.text);
  }
  validateform(validation: AXFormValidationEvent) {
    this.submite.set(validation.result.result);
    this.addtask();
  }
  addtask() {
    if (this.submite()) {
      this.store.addtask({
        taskname: this.taskName(),
        describion: this.describtion(),
        assignees: this.assignee(),
        date: this.date(),
        id: new Date().getTime().toString(),
        taskstats: 'In Progress',
        pririty: this.priority(),
        flag: false,
      });
      this.store.changevisible(false);
    }
  }
}
