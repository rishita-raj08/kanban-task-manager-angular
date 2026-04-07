import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { KanbanBoardComponent } from './kanban-board/kanban-board.component';
import { TaskFormComponent } from './task-form/task-form.component';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { LoginComponent } from './login/login.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { EmployeeDetailComponent } from './employee-detail/employee-detail.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { TaskCardComponent } from './task-card/task-card.component';

const routes: Routes = [
  {path:'',redirectTo:'login',pathMatch:"full"},
  {path:'register',component:RegisterComponent},
  {path:'login',component:LoginComponent},
  {path:'kanban',component:KanbanBoardComponent},
  {path:'task-form/:id',component:TaskFormComponent},
  {path:'task-form',component:TaskFormComponent},
  {path:'employee-form/:id',component:EmployeeFormComponent},
  {path:'users',component:EmployeeListComponent},
  {path:'employee-detail/:id',component:EmployeeDetailComponent},
  {path:'employee-detail',component:EmployeeDetailComponent},
  {path:'profile-detail/:id',component:UserProfileComponent},
  {path:'task-card',component:TaskCardComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
 