import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import { ApiService } from './api.service';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser = this.currentUserSubject.asObservable().pipe(distinctUntilChanged());

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated = this.isAuthenticatedSubject.asObservable();

  constructor(private apiService: ApiService, private router: Router) {
    this.populate();
  }

  populate() {
    const token = this.getToken();
    const user = this.getUser();
    if (token) {
      this.isAuthenticatedSubject.next(true);
      if (user) {
        this.currentUserSubject.next(user);
      } else {
        // Token exists but no user data - user needs to re-login
        console.warn('Token found but no user data. User should re-login.');
        this.currentUserSubject.next({ token }); // Fallback for backward compatibility
      }
    } else {
      this.purgeAuth();
    }
  }

  setAuth(data: any) {
    console.log('setAuth called with data:', data);
    if (!data.token || !data.user) {
      console.error('Invalid auth data received:', data);
      return;
    }
    this.saveToken(data.token);
    this.saveUser(data.user);
    console.log('User saved:', data.user);
    this.currentUserSubject.next(data.user);
    this.isAuthenticatedSubject.next(true);
  }

  purgeAuth() {
    this.destroyToken();
    this.destroyUser();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  login(credentials: any): Observable<{ user: User, token: string }> {
    return this.apiService.post('/auth/login', credentials).pipe(map(data => {
      this.setAuth(data);
      return data;
    }));
  }

  register(credentials: any): Observable<{ user: User, token: string }> {
    return this.apiService.post('/auth/register', credentials).pipe(map(data => {
      this.setAuth(data);
      return data;
    }));
  }

  logout() {
    this.purgeAuth();
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return window.localStorage.getItem('jwtToken');
  }

  saveToken(token: string) {
    window.localStorage.setItem('jwtToken', token);
  }

  destroyToken() {
    window.localStorage.removeItem('jwtToken');
  }

  getUser(): any {
    const userStr = window.localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  saveUser(user: any) {
    window.localStorage.setItem('currentUser', JSON.stringify(user));
  }

  destroyUser() {
    window.localStorage.removeItem('currentUser');
  }

  getCurrentUserId(): string | null {
    const user = this.getUser();
    console.log('getCurrentUserId - user from storage:', user);
    return user ? user.id : null;
  }

  getCurrentUser(): any {
    return this.getUser();
  }
}
