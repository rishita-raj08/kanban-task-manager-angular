import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TaskFormComponent } from './task-form.component';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;
  let taskService: jasmine.SpyObj<TaskService>;
  let router: jasmine.SpyObj<Router>;
  let route: jasmine.SpyObj<ActivatedRoute>;

  beforeEach(async () => {
    // Create spy objects with specific return values
    taskService = jasmine.createSpyObj('TaskService', {
      getTask: of({
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        deadline: new Date('2024-12-31'),
        status: 'In Progress'
      } as Task),
      addTask: of({} as Task),
      updateTask: of({} as Task)
    });

    router = jasmine.createSpyObj('Router', ['navigate']);
    route = jasmine.createSpyObj('ActivatedRoute', ['paramMap'], {
      paramMap: of({ get: () => '1' })
    });

    await TestBed.configureTestingModule({
      imports: [FormsModule, 
        ReactiveFormsModule,
        HttpClientTestingModule,
        RouterTestingModule],
      declarations: [TaskFormComponent],
      providers: [
        FormBuilder,
        { provide: TaskService, useValue: taskService },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: route }
      ],
      schemas: [NO_ERRORS_SCHEMA] // Avoid errors related to missing child components
    })
    .compileComponents();

    // Inject the spy objects
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute) as jasmine.SpyObj<ActivatedRoute>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should_create_the_task_form_component', () => {
    expect(component).toBeTruthy();
  });

  fit('should_fetch_task_details_and_populate_the_form_on_initialization', () => {
    // Arrange
    const task: Task = {
      id: 1,
      title: 'Test Task',
      description: 'Test Description',
      deadline: new Date('2024-12-31'),
      status: 'In Progress'
    };
    (taskService as any).getTask.and.returnValue(of(task));

    // Act
    (component as any).ngOnInit();
    fixture.detectChanges();

    // Assert
    expect((taskService as any).getTask).toHaveBeenCalledWith(1);
    expect((component as any).taskForm.value).toEqual({
      title: 'Test Task',
      description: 'Test Description',
      deadline: new Date('2024-12-31'),
      status: 'In Progress'
    });
  });

  fit('should_navigate_to_home_on_successful_task_update', () => {

    (component as any).taskId = 1;
    (taskService as any).updateTask.and.returnValue(of({
      id: 1,
      title: 'Updated Task',
      description: 'Updated Description',
      deadline: new Date('2024-12-31'),
      status: 'In Progress'
    } as Task));

    // Act
    (component as any).onSubmit();
    fixture.detectChanges();

    // Assert
    expect((taskService as any).updateTask).toHaveBeenCalledWith({
      ...(component as any).taskForm.value,
      deadline: (component as any).taskForm.value.deadline ? new Date((component as any).taskForm.value.deadline) : null
    });
    expect(router.navigate).toHaveBeenCalledWith(['/kanban']);
  });

  fit('should_navigate_to_kanban_on_successful_task_addition', () => {
    // Arrange
    (component as any).taskId = null;
    (taskService as any).addTask.and.returnValue(of({
      id: 2,
      title: 'New Task',
      description: 'New Description',
      deadline: new Date('2024-12-31'),
      status: 'To Do'
    } as Task));

    // Act
    (component as any).onSubmit();
    fixture.detectChanges();

    // Assert
    expect((taskService as any).addTask).toHaveBeenCalledWith({
      ...(component as any).taskForm.value,
      deadline: (component as any).taskForm.value.deadline ? new Date((component as any).taskForm.value.deadline) : null
    });
    expect(router.navigate).toHaveBeenCalledWith(['/kanban']);
  });

});
