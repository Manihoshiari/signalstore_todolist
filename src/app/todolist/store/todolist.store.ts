import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';

import { computed } from '@angular/core';
import { assignees, newTask } from '../models/todolist.model';
export const taskstore = signalStore(
  { providedIn: 'root' },
  withState({
    tasks: [] as newTask[],
    visible: false,
    search: '',
    flag: false,
    datasource: [
      {
        id: '1',
        value: 'mani',
        img: 'Rectangle 2 (1).svg',
      },
      {
        id: '2',
        value: 'ali',
        img: 'Rectangle 4 (1).svg',
      },
    ] as assignees[],
    taskimg: '' as string,
    profileimg: 'Rectangle 2.svg' as string,
  }),
  //filter search value
  withComputed((store) => ({
    filteredtask: computed(() => {
      return store
        .tasks()
        .filter((v) =>
          v.taskname?.toLocaleLowerCase().includes(store.search().toLocaleLowerCase()),
        );
    }),
  })),
  withMethods((store) => ({
    changevisible(value: boolean) {
      patchState(store, {
        visible: value,
      });
    },
    searchvaluechange(searchvalue: string) {
      patchState(store, {
        search: searchvalue,
      });
    },
    addtask(newtask: newTask) {
      newtask.assignees = store.datasource().find((v) => v.id === newtask.assignees)?.img;
      patchState(store, (state) => ({
        tasks: [newtask, ...state.tasks],
      }));
    },
    deletetask(id: string) {
      patchState(store, (store) => ({
        tasks: store.tasks.filter((v) => v.id !== id),
      }));
    },
    //change flag of tasks
    changeflag(id: string) {
      const taskflag = store.tasks().find((v) => v.id === id);
      if (taskflag) {
        taskflag.flag = !taskflag.flag;
      }
    },
    //set stats of tasks
    setstatus(stats: string, id: string) {
      const taskchanged = store.tasks().find((v) => v.id === id);
      if (taskchanged) {
        taskchanged.taskstats = stats;
      }
    },
  })),
  //  get items from localstorage
  withHooks({
    onInit(store) {
      const gettasks = JSON.parse(localStorage.getItem('tasks')!);

      patchState(store, {
        tasks: gettasks,
      });
    },
  }),
);
