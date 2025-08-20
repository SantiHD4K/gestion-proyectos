import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProjectsListComponent } from './pages/projects-list/projects-list.component';
import { ProjectFormComponent } from './pages/project-form/project-form.component';

const routes: Routes = [
  { path: '', component: ProjectsListComponent },
  { path: 'new', component: ProjectFormComponent },
  { path: ':id/edit', component: ProjectFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule {}
