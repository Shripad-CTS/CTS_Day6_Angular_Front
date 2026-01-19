import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Employee } from '../models/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/Springmvc_Mongo/auth';

  private loggedIn$ = new BehaviorSubject<boolean>(false);
  private role$ = new BehaviorSubject<string | null>(null);
  private message$ = new BehaviorSubject<string | null>(null);

 constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.checkSession();
  }

  login(username: string, password: string) {
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);

    return this.http.post(
      `${this.baseUrl}/login`,
      body.toString(),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        withCredentials: true
      }
    );
  }

  logout() {
    this.http.post(`${this.baseUrl}/logout`, {}, { withCredentials: true })
      .subscribe(() => {
        this.loggedIn$.next(false);
        this.role$.next(null);
        this.message$.next('You need to login');
        this.router.navigate(['/login']);
      });
  }

  checkSession() {
    this.http.get<any>(`${this.baseUrl}/me`, { withCredentials: true })
      .pipe(catchError(() => of(null)))
      .subscribe(user => {
        if (user) {
          this.loggedIn$.next(true);
          this.role$.next(user.authorities?.[0]?.authority);
        } else {
          this.loggedIn$.next(false);
          this.role$.next(null);
        }
      });
  }

  isLoggedIn() {
    return this.loggedIn$.asObservable();
  }

  getRole() {
    return this.role$.asObservable();
  }

  getMessage() {
    return this.message$.asObservable();
  }
  getProfile() {
  return this.http.get<Employee>('http://localhost:8080/Springmvc_Mongo/auth/profile',
    { withCredentials: true });
}


  register(user: any) {
    return this.http.post(
      `${this.baseUrl}/register`,
      user,
      {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      }
    );
  }
}
