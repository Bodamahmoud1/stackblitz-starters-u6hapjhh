import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { RegisterComponent } from './register/register.component';
import { UserListComponent } from './user-list/user-list.component';

describe('User registration app', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [AppComponent, RegisterComponent, UserListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('registers a new user and rejects a duplicate username regardless of case', () => {
    const register = fixture.debugElement.query(By.directive(RegisterComponent)).componentInstance as RegisterComponent;
    register.username = 'Ahmed';
    register.password = '123';
    register.register();
    fixture.detectChanges();

    expect(fixture.componentInstance.users).toEqual([{ username: 'Ahmed', password: '123' }]);

    register.username = 'ahmed';
    register.password = 'another-password';
    register.register();

    expect(register.errorMessage).toBe('That username is already registered.');
    expect(fixture.componentInstance.users.length).toBe(1);
  });

  it('marks usernames red when their password is shorter than five characters', () => {
    fixture.componentInstance.addUser({ username: 'Ahmed', password: '1234' });
    fixture.detectChanges();

    const username = fixture.nativeElement.querySelector('.username') as HTMLButtonElement;
    expect(username.classList).toContain('short-password');
  });

  it('deletes a user when their username is clicked', () => {
    fixture.componentInstance.addUser({ username: 'Mona', password: 'long-password' });
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.username') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.users).toEqual([]);
    expect(fixture.nativeElement.textContent).toContain('No users yet.');
  });
});

