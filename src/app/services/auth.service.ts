import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { Observable, tap } from "rxjs";

@Injectable({ providedIn: "root" })
export class AuthService {
  private url = "/api/auth"; 

  constructor(private http: HttpClient, private router: Router) {}

  login(creds: any): Observable<any> {
    return this.http.post<any>(`${this.url}/login`, creds).pipe(
      tap(res => {
        localStorage.setItem("token", res.token);
        localStorage.setItem("userId", res.id);
        localStorage.setItem("fullName", res.full_name);
      })
    );
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem("token"); // Renvoie true si le token existe
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.url}/register`, user);
  }

  getUserId(): number { 
    return Number(localStorage.getItem("userId")) || 0; 
  }

  getFullName(): string { 
    return localStorage.getItem("fullName") || ""; 
  }

  logout() { 
    localStorage.clear(); 
    this.router.navigate(["/login"]); 
  }
}