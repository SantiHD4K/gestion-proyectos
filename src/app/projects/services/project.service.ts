import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, map, of, tap, throwError } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly USERS_URL = 'https://jsonplaceholder.typicode.com/users';
  private _projects$ = new BehaviorSubject<Project[] | null>(null);
  projects$ = this._projects$.asObservable();

  constructor(private http: HttpClient) {}

  load(): void {
    if (this._projects$.value) return;
    this.http.get<any[]>(this.USERS_URL).pipe(
      map(users => users.map(u => ({
        id: u.id,
        title: u.name,
        description: u.company?.catchPhrase ?? u.email
      }) as Project)),
      catchError(err => {
        console.error('Error loading projects', err);
        return throwError(() => new Error('No se pudieron cargar los proyectos'));
      }),
      tap(list => this._projects$.next(list))
    ).subscribe();
  }

  get snapshot(): Project[] { return this._projects$.value ?? []; }

  create(payload: Omit<Project, 'id'>): Project {
    const list = this.snapshot;
    const newItem: Project = { id: this.newId(list), ...payload };
    this._projects$.next([newItem, ...list]);
    return newItem;
  }

  update(id: number, payload: Omit<Project, 'id'>): boolean {
    const list = this.snapshot.map(p => p.id === id ? { ...p, ...payload, id } : p);
    const changed = JSON.stringify(list) !== JSON.stringify(this.snapshot);
    if (changed) this._projects$.next(list);
    return changed;
  }

  remove(id: number): boolean {
    const before = this.snapshot.length;
    const list = this.snapshot.filter(p => p.id !== id);
    this._projects$.next(list);
    return list.length !== before;
  }

  findById(id: number) {
    const found = this.snapshot.find(p => p.id === id);
    return of(found ?? null);
  }

  private newId(list: Project[]): number {
    return (list.reduce((m, p) => Math.max(m, p.id), 0) || 0) + 1;
  }
}
