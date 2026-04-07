import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task.service';
import { Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('should_create_task_service', () => {
    expect(service as any).toBeTruthy();
  });

  fit('should_fetch_all_tasks', () => {
    const mockTasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Description 1', status: 'To Do' },
      { id: 2, title: 'Task 2', description: 'Description 2', status: 'In Progress' }
    ];
    (service as any).getTasks().subscribe(tasks => {
      expect(tasks.length).toBe(2);
      expect(tasks).toEqual(mockTasks);
    });
    const req = httpMock.expectOne((service as any).apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockTasks);
  });

  fit('should_fetch_task_by_id', () => {
    const mockTask: Task = { id: 1, title: 'Task 1', description: 'Description 1', status: 'To Do' };
    (service as any).getTask(mockTask.id).subscribe(task => {
      expect(task).toEqual(mockTask);
    });
    const req = httpMock.expectOne(`${(service as any).apiUrl}/${mockTask.id}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockTask);
  });

  fit('should_add_task_and_return_it', () => {
    const newTask: Task = { id: 3, title: 'Task 3', description: 'Description 3', status: 'To Do' };
    (service as any).addTask(newTask).subscribe(task => {
      expect(task).toEqual(newTask);
    });
    const req = httpMock.expectOne((service as any).apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newTask);
    req.flush(newTask);
  });

  fit('should_update_task_status', () => {
    const updatedTask: Task = { id: 1, title: 'Task 1', description: 'Description 1', status: 'Done' };
    (service as any).updateTaskStatus(updatedTask.id, 'Done').subscribe(task => {
      expect(task.status).toBe('Done');
    });
    const req = httpMock.expectOne(`${(service as any).apiUrl}/${updatedTask.id}`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ status: 'Done' });
    req.flush(updatedTask);
  });

  fit('should_update_task_and_return_it', () => {
    const updatedTask: Task = { id: 1, title: 'Updated Task 1', description: 'Description 1', status: 'To Do' };
    (service as any).updateTask(updatedTask).subscribe(task => {
      expect(task).toEqual(updatedTask);
    });
    const req = httpMock.expectOne(`${(service as any).apiUrl}/${updatedTask.id}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedTask);
    req.flush(updatedTask);
  });
  
});
