import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, map, of, tap, throwError } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';
  private _tasks$ = new BehaviorSubject<Task[] | null>(null);
  tasks$ = this._tasks$.asObservable();

  constructor(private http: HttpClient) {}

  load(): void {
    if (this._tasks$.value) return;
    this.http.get<any[]>(this.TODOS_URL).pipe(
      map(todos => todos.map(t => ({
        id: t.id,
        userId: t.userId,
        title: t.title,
        completed: !!t.completed
      }) as Task)),
      catchError(err => {
        console.error('Error loading tasks', err);
        return throwError(() => new Error('No se pudieron cargar las tareas'));
      }),
      tap(list => this._tasks$.next(list))
    ).subscribe();
  }

  get snapshot(): Task[] { return this._tasks$.value ?? []; }

  create(payload: Omit<Task,'id'>): Task {
    const list = this.snapshot;
    const newItem: Task = { id: this.newId(list), ...payload };
    this._tasks$.next([newItem, ...list]);
    return newItem;
  }

  update(id: number, payload: Omit<Task,'id'>): boolean {
    const updated = this.snapshot.map(t => t.id === id ? { ...payload, id } : t);
    const changed = JSON.stringify(updated) !== JSON.stringify(this.snapshot);
    if (changed) this._tasks$.next(updated);
    return changed;
  }

  remove(id: number): boolean {
    const before = this.snapshot.length;
    const list = this.snapshot.filter(t => t.id !== id);
    this._tasks$.next(list);
    return list.length !== before;
  }

  toggle(id: number): void {
    const list = this.snapshot.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    this._tasks$.next(list);
  }

  findById(id: number) {
    const found = this.snapshot.find(t => t.id === id);
    return of(found ?? null);
  }

  private newId(list: Task[]): number {
    return (list.reduce((m, t) => Math.max(m, t.id), 0) || 0) + 1;
  }
}
