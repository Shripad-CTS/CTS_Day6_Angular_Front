import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [];

  register(user: User): boolean {
    this.users.push(user);
    return true;
  }

  login(username: string, password: string): boolean {
    return this.users.some(
      u => u.username === username && u.password === password
    );
  }
  show(){
    return this.users;
  }
}
