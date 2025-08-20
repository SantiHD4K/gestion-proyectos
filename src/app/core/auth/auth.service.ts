import { Injectable, signal } from '@angular/core';

const AUTH_KEY = 'auth:isLogged';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isLoggedIn = signal<boolean>(this.getIsLoggedFromStorage());

  private getIsLoggedFromStorage(): boolean {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  }

  login(username: string, password: string): boolean {
    const ok = !!username && !!password;
    if (ok) {
      localStorage.setItem(AUTH_KEY, 'true');
      this.isLoggedIn.set(true);
    }
    return ok;
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    this.isLoggedIn.set(false);
  }

  get authenticated(): boolean {
    return this.isLoggedIn();
  }
}
