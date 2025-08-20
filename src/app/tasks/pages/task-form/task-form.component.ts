import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { noSoloEspacios } from '../../../shared/validators/text.validators';
import { TaskService } from '../../services/task.service';

interface TaskForm {
  userId: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule
  ]
})
export class TaskFormComponent implements OnInit {
  isEdit = false;
  taskId?: number;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: TaskService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      userId: [0, [Validators.required, Validators.min(1)]],
      title: ['', [Validators.required, Validators.minLength(3), noSoloEspacios()]],
      completed: [false]
    });

    this.service.load();

    // Prefill userId desde query param (si viene de Projects)
    const userIdQP = +(this.route.snapshot.queryParamMap.get('userId') || 0);
    if (userIdQP) this.form.patchValue({ userId: userIdQP });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.taskId = +idParam;
      this.service.findById(this.taskId).subscribe((t: any) => {
        if (!t) { 
          this.snack.open('Tarea no encontrada', 'Cerrar', { duration: 2500 }); 
          this.back(); 
          return; 
        }
        this.form.patchValue({ 
          userId: t.userId, 
          title: t.title, 
          completed: t.completed 
        });
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.value as TaskForm;
    if (this.isEdit && this.taskId != null) {
      this.service.update(this.taskId, value);
      this.snack.open('Tarea actualizada', 'OK', { duration: 2000 });
    } else {
      this.service.create(value);
      this.snack.open('Tarea creada', 'OK', { duration: 2000 });
    }
    this.back();
  }

  back() {
    const qp = this.route.snapshot.queryParamMap.get('userId');
    this.router.navigate(['/tasks'], { queryParams: qp ? { userId: qp } : {} });
  }
}