import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TaskCardComponent } from './task-card.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Task } from '../models/task.model';
import { UserService } from '../services/user.service';
import { of } from 'rxjs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;
  let mockUserService: UserService;

  beforeEach(async () => {
    mockUserService = jasmine.createSpyObj('UserService', ['getCurrentUser']);
    (mockUserService as any).getCurrentUser.and.returnValue({
      role: 'admin',
      username: 'aaaaa',
      password: 'bbbbb'
    }); // Mocking current user

    await TestBed.configureTestingModule({
      imports: [FormsModule, 
        ReactiveFormsModule,
        HttpClientTestingModule,
        RouterTestingModule],
      declarations: [TaskCardComponent],
      providers: [
        { provide: UserService, useValue: mockUserService }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    
    // Provide a mock task object
    (component as any).task = {
      id: 1,
      title: 'Test Task',
      description: 'Test Description',
      deadline: new Date('2024-12-31'),
      status: 'In Progress'
    } as Task;

    fixture.detectChanges();
  });

  fit('should_create_task_card_component', () => {
    expect(component).toBeTruthy();
  });

});
