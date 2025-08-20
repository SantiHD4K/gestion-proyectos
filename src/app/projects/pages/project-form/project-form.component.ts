import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-form',
  templateUrl: './project-form.component.html',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class ProjectFormComponent implements OnInit {
  isEdit = false;
  projectId?: number;

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ProjectService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.service.load();
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.projectId = Number(idParam);
      this.isEdit = true;
      this.service.findById(this.projectId).subscribe((p: any) => {
        if (!p) {
          this.snack.open('Proyecto no encontrado', 'Cerrar', { duration: 2500 });
          this.router.navigate(['/projects']);
          return;
        }
        this.form.patchValue({ title: p.title, description: p.description });
      });
    }
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { title, description } = this.form.value as { title: string; description: string };

    if (this.isEdit && this.projectId != null) {
      this.service.update(this.projectId, { title, description });
      this.snack.open('Proyecto actualizado', 'OK', { duration: 2000 });
    } else {
      this.service.create({ title, description });
      this.snack.open('Proyecto creado', 'OK', { duration: 2000 });
    }
    this.router.navigate(['/projects']);
  }

  cancel() { this.router.navigate(['/projects']); }
}