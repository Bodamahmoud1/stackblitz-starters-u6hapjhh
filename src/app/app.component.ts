import { Component } from '@angular/core';
import { User } from './user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users: User[] = [];

  addUser(user: User): void {
    this.users = [...this.users, user];
  }

  removeUser(userToRemove: User): void {
    this.users = this.users.filter((user) => user !== userToRemove);
  }
}
