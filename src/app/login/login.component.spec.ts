import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { LoginComponent } from './login.component';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let userService: jasmine.SpyObj<UserService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', ['verifyLogin']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, 
        ReactiveFormsModule,
        HttpClientTestingModule,
        RouterTestingModule],
      declarations: [LoginComponent],
      providers: [
        { provide: UserService, useValue: userServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  fit('should_create_login_component', () => {
    expect(component as any).toBeTruthy();
  });

  fit('should_call_verifyLogin_and_navigate_on_successful_login', () => {
    const mockUser: User = { username: 'test', password: 'password', role: 'admin' };
    (userService as any).verifyLogin.and.returnValue(of(mockUser));

    (component as any).username = 'test';
    (component as any).password = 'password';
    (component as any).login();

    expect((userService as any).verifyLogin).toHaveBeenCalledWith('test', 'password');
    expect(router.navigate).toHaveBeenCalledWith(['/kanban']);
  });

  fit('should_handle_login_failure_and_set_error_message', () => {
    (userService as any).verifyLogin.and.returnValue(throwError(() => new Error('Invalid credentials')));

    (component as any).username = 'test';
    (component as any).password = 'password';
    (component as any).login();

    expect((userService as any).verifyLogin).toHaveBeenCalledWith('test', 'password');
    expect((component as any).errorMessage).toBe('Invalid username or password');
  });

  fit('should_navigate_to_register_page_on_goToRegister_call', () => {
    (component as any).goToRegister();
    expect(router.navigate).toHaveBeenCalledWith(['/register']);
  });
});
