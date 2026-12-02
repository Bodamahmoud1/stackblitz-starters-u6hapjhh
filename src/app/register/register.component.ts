import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  @Input() users: User[] = [];
  @Output() userRegistered = new EventEmitter<User>();

  username = '';
  password = '';
  errorMessage = '';

  register(): void {
    const username = this.username.trim();
    const password = this.password;

    if (!username || !password) {
      this.errorMessage = 'Enter both a username and a password.';
      return;
    }

    const normalizedUsername = username.toLocaleLowerCase();
    const alreadyExists = this.users.some(
      (user) => user.username.toLocaleLowerCase() === normalizedUsername,
    );

    if (alreadyExists) {
      this.errorMessage = 'That username is already registered.';
      return;
    }

    this.userRegistered.emit({ username, password });
    this.username = '';
    this.password = '';
    this.errorMessage = '';
  }
}
