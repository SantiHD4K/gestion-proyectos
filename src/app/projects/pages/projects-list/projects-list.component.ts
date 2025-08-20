import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';
import { ConfirmDialogComponent } from '../../../shared/dialogs/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-projects-list',
  templateUrl: './projects-list.component.html',
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class ProjectsListComponent implements OnInit {
  displayedColumns = ['id', 'title', 'description', 'actions'];
  projects: Project[] = [];
  loading = true;

  constructor(
    private service: ProjectService,
    private router: Router,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.service.load();
    this.service.projects$.subscribe({
      next: list => { this.projects = list ?? []; this.loading = false; },
      error: () => { this.loading = false; this.snack.open('Error cargando proyectos', 'Cerrar', { duration: 3000 }); }
    });
  }

  create() { this.router.navigate(['/projects/new']); }
  edit(p: Project) { this.router.navigate(['/projects', p.id, 'edit']); }

  delete(p: Project) {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Eliminar proyecto', message: `¿Eliminar "${p.title}"?` }
    });
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.service.remove(p.id);
        this.snack.open('Proyecto eliminado', 'OK', { duration: 2000 });
      }
    });
  }
}