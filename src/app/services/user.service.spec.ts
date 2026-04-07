import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { User } from '../models/user.model';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('should_create_user_service', () => {
    expect(service as any).toBeTruthy();
  });


  fit('should_get_user_by_username', () => {
    const username = 'testuser';
    const users: User[] = [
      { 
        id: 1, 
        username, 
        password: 'testpassword', 
        role: 'admin', 
        fullName: 'Test User', 
        position: 'Developer', 
        department: 'IT', 
        phoneNumber: '123-456-7890'
      }
    ];

    (service as any).getUserByUsername(username).subscribe(response => {
      expect(response).toEqual(users);
    });

    const req = httpMock.expectOne(`${(service as any).apiUrl}?username=${username}`);
    expect(req.request.method).toBe('GET');
    req.flush(users); // Simulate a successful response
  });

  fit('should_get_user_by_id', () => {
    const id = 1;
    const user: User = { 
      id, 
      username: 'testuser', 
      password: 'testpassword', 
      role: 'admin', 
      fullName: 'Test User', 
      position: 'Developer', 
      department: 'IT', 
      phoneNumber: '123-456-7890'
    };

    (service as any).getUserById(id).subscribe(response => {
      expect(response).toEqual(user);
    });

    const req = httpMock.expectOne(`${(service as any).apiUrl}/${id}`);
    expect(req.request.method).toBe('GET');
    req.flush(user); // Simulate a successful response
  });

  fit('should_get_all_users', () => {
    const users: User[] = [
      { 
        id: 1, 
        username: 'testuser1', 
        password: 'testpassword', 
        role: 'admin', 
        fullName: 'Test User 1', 
        position: 'Developer', 
        department: 'IT', 
        phoneNumber: '123-456-7890'
      },
      { 
        id: 2, 
        username: 'testuser2', 
        password: 'testpassword', 
        role: 'user', 
        fullName: 'Test User 2', 
        position: 'Analyst', 
        department: 'Finance', 
        phoneNumber: '098-765-4321'
      }
    ];

    (service as any).getAllUsers().subscribe(response => {
      expect(response).toEqual(users);
    });

    const req = httpMock.expectOne(`${(service as any).apiUrl}`);
    expect(req.request.method).toBe('GET');
    req.flush(users); // Simulate a successful response
  });

});
