import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RegisterComponent } from './register.component';
import { UserService } from '../services/user.service';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        FormsModule, 
        ReactiveFormsModule,
        HttpClientTestingModule, // Adding HttpClientTestingModule
        RouterTestingModule // Adding RouterTestingModule
      ],
      declarations: [RegisterComponent],
      providers: [UserService] // Providing UserService if needed
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should_create_the_register_component', () => {
    expect((component as any)).toBeTruthy();
  });

  fit('should_have_an_title_User_Registration_text', () => {
    const h2Element = fixture.debugElement.query(By.css('h2')).nativeElement;
    expect(h2Element.textContent).toContain('User Registration');
  });

  fit('should_have_a_form_with_ngForm_directive', () => {
    const formDe = fixture.debugElement.query(By.directive(NgForm));
    expect(formDe).toBeTruthy();
  });

  fit('should_call_register_method_when_form_is_submitted', () => {
    spyOn(component as any, 'register');
    const formEl = fixture.debugElement.query(By.css('form')).nativeElement;
    formEl.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect((component as any).register).toHaveBeenCalled();
  });
  

  fit('should_have_a_button_register', () => {
    const buttonDe = fixture.debugElement.query(By.css('button[type="submit"]'));
    expect(buttonDe.nativeElement.textContent.trim()).toEqual('Register');
  });



  fit('should_have_register_function_defined', () => {
    expect((component as any).register).toBeDefined();
  });
});
