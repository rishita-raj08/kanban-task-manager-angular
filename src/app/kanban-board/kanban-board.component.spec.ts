import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { KanbanBoardComponent } from './kanban-board.component';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('KanbanBoardComponent', () => {
  let fixture: ComponentFixture<any>;
  let taskService: jasmine.SpyObj<any>;
  let component: any;

  beforeEach(async () => {
    // Create a spy object for TaskService with any method signature
    const taskServiceSpy = jasmine.createSpyObj('TaskService', {
      getTasks: of([]),
      updateTaskStatus: of({} as Task)
    });
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [KanbanBoardComponent],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy },
        { provide: Router, useValue: routerSpy }
      ],
      imports: [HttpClientTestingModule,ReactiveFormsModule,
        FormsModule,],
      schemas: [NO_ERRORS_SCHEMA] 
    })
    .compileComponents();

    // Inject the spy object
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<any>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KanbanBoardComponent);
    component = fixture.componentInstance as any; // Cast component to any
    fixture.detectChanges();
  });

  fit('should_create_kanban_board_component', () => {
    expect(component as any).toBeTruthy();
  });

  fit('should_load_tasks_on_init', () => {
    // Arrange
    const tasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Description 1', deadline: new Date(), status: 'To Do' },
      { id: 2, title: 'Task 2', description: 'Description 2', deadline: new Date(), status: 'In Progress' }
    ];
    ((taskService as any).getTasks as jasmine.Spy).and.returnValue(of(tasks));

    // Act
    ((component as any).ngOnInit as any)(); // Call ngOnInit as any
    fixture.detectChanges();

    // Assert
    expect((component as any).tasks).toEqual(tasks);
  });

  fit('should_filter_tasks_based_on_stage', () => {
    // Arrange
    const tasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Description 1', deadline: new Date(), status: 'To Do' },
      { id: 2, title: 'Task 2', description: 'Description 2', deadline: new Date(), status: 'In Progress' }
    ];
    (component as any).tasks = tasks;

    // Act
    const toDoTasks = ((component as any).getTasksForStage as any)('To Do'); // Call getTasksForStage as any

    // Assert
    expect(toDoTasks.length).toBe(1);
    expect(toDoTasks[0].status).toBe('To Do');
  });

});
