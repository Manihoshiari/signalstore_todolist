import { Component, inject, output } from '@angular/core';
import { AXButtonComponent } from '@acorex/components/button';
import { AXUploaderZoneDirective } from '@acorex/cdk/uploader';
import { AXUploaderBrowseDirective } from '@acorex/cdk/uploader';
import { taskstore } from '../../store/todolist.store';


@Component({
  selector: 'app-addnewtask',
  imports: [AXButtonComponent, AXUploaderBrowseDirective, AXUploaderZoneDirective],
  templateUrl: './addnewtask.html',
  styleUrl: './addnewtask.css',
})
export class Addnewtask {
  store = inject(taskstore);
  create() {
    this.store.changevisible(true);
  }
}
