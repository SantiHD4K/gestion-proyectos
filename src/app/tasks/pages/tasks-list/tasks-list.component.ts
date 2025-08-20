import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Subject, combineLatest, map, takeUntil } from 'rxjs';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { ConfirmDialogComponent } from '../../../shared/dialogs/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-tasks-list',
  templateUrl: './tasks-list.component.html',
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule
  ]
})
export class TasksListComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  displayedColumns = ['id', 'title', 'completed', 'actions'];
  tasks: Task[] = [];
  loading = true;
  currentUserId?: number;

  constructor(
    private service: TaskService,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.service.load();

    combineLatest([
      this.service.tasks$,
      this.route.queryParamMap
    ]).pipe(
      map(([list, params]) => {
        this.currentUserId = +(params.get('userId') || 0) || undefined;
        const all = list ?? [];
        return this.currentUserId ? all.filter(t => t.userId === this.currentUserId) : all;
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: filtered => { this.tasks = filtered; this.loading = false; },
      error: () => { this.loading = false; this.snack.open('Error cargando tareas', 'Cerrar', { duration: 3000 }); }
    });
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  create() {
    const qp = this.currentUserId ? { userId: this.currentUserId } : {};
    this.router.navigate(['/tasks/new'], { queryParams: qp });
  }

  edit(t: Task) {
    const qp = this.currentUserId ? { userId: this.currentUserId } : {};
    this.router.navigate(['/tasks', t.id, 'edit'], { queryParams: qp });
  }

  delete(t: Task) {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Eliminar tarea', message: `¿Eliminar "${t.title}"?` }
    });
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.service.remove(t.id);
        this.snack.open('Tarea eliminada', 'OK', { duration: 2000 });
      }
    });
  }

  toggle(t: Task) {
    this.service.toggle(t.id);
  }
}
