import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  success: boolean;
  username: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, { username, password }).pipe(
      tap(response => {
        if (response.success) sessionStorage.setItem('opdUser', response.username);
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem('opdUser');
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('opdUser');
  }

  currentUser(): string {
    return sessionStorage.getItem('opdUser') || '';
  }
}
