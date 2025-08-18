import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export type Role = 'admin' | 'user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private role: Role | null = null;

  constructor(private router: Router) {}

login(role: Role) {
  this.role = role;
  if (typeof window !== 'undefined' && localStorage) {
    localStorage.setItem('role', role);
  }
  this.router.navigate([role === 'admin' ? '/form/builder' : '/form/list']);
}

logout() {
  this.role = null;
  if (typeof window !== 'undefined' && localStorage) {
    localStorage.removeItem('role');
  }
  this.router.navigate(['/login']);
}

getRole(): Role | null {
  if (typeof window === 'undefined' || !localStorage) {
    return null;
  }
  const role = this.role ?? (localStorage.getItem('role') as Role | null);
  return role ?? null;
}

isLoggedIn(): boolean {
  return this.getRole() !== null;
}


isAdmin(): boolean {
  return this.getRole() === 'admin';
}

isUser(): boolean {
  return this.getRole() === 'user';
}

}
