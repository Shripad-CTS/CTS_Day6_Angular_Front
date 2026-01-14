import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [];

    private loggedIn = false;

  login(username: string, password: string): boolean {
    const success = this.users.some(
      u => u.username === username && u.password === password
    );
    this.loggedIn = success;
    return success;
  }

  logout() {
    this.loggedIn = false;
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  register(user: any): boolean {
    const exists = this.users.some(u => u.username === user.username);
    if (exists) return false;
    this.users.push(user);
    return true;
  }
  show(){
    return this.users;
  }
}
