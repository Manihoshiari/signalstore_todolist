import { Component, inject, OnInit } from '@angular/core';
import { debounceTime, Subject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { AXTextBoxComponent } from '@acorex/components/text-box';
import { AXButtonComponent } from '@acorex/components/button';
import { AXValueChangedEvent } from '@acorex/cdk/common';
import { taskstore } from '../../store/todolist.store';
import { AXFormFieldComponent } from "@acorex/components/form";

@Component({
  selector: 'app-header',
  imports: [FormsModule, AXTextBoxComponent, AXButtonComponent, AXFormFieldComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  store = inject(taskstore);

  searchSub = new Subject<string>();
  openform() {
    this.store.changevisible(true);
  }

  ngOnInit(): void {
    this.searchSub.pipe(debounceTime(300)).subscribe((v) => {
      this.store.searchvaluechange(v);
    });
  }

  onSeachValueChanged(searchValue: AXValueChangedEvent) {
    this.searchSub.next(searchValue.value);
  }
}
