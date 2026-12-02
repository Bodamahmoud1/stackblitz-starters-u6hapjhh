import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Output() userDeleted = new EventEmitter<User>();

  deleteUser(user: User): void {
    this.userDeleted.emit(user);
  }
}
