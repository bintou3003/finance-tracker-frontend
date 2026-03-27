import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { Observable, tap } from "rxjs";

@Injectable({ providedIn: "root" })
export class AuthService {
  // On utilise l'URL relative (le proxy proxy.conf.json fera le reste)
  private url = "/api/auth"; 

  constructor(private http: HttpClient, private router: Router) {}

  // Connexion de l'utilisateur
  login(creds: any): Observable<any> {
    return this.http.post<any>(`${this.url}/login`, creds).pipe(
      tap(res => {
        console.log("Réponse du serveur :", res); // Utile pour le débug
        if (res.token) {
          localStorage.setItem("token", res.token);
          localStorage.setItem("userId", res.id.toString());
          localStorage.setItem("fullName", res.fullName || "Utilisateur");
        }
      })
    );
  }

  // Inscription
  register(user: any): Observable<any> {
    return this.http.post(`${this.url}/register`, user);
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!localStorage.getItem("token");
  }

  // Récupérer l'ID (format nombre)
  getUserId(): number { 
    return Number(localStorage.getItem("userId")) || 0; 
  }

  // Récupérer le nom complet
  getFullName(): string {
    const name = localStorage.getItem("fullName");
    return (name && name !== "undefined") ? name : "Utilisateur"; 
  }

  /**
   * ✅ RÉPARATION : Méthode ajoutée pour corriger l'erreur 
   * dans Dashboard et Transactions
   */
  getUser() {
    const id = this.getUserId();
    const fullName = this.getFullName();
    
    if (id !== 0) {
      return { id, fullName };
    }
    return null;
  }

  // Déconnexion
  logout() { 
    localStorage.clear(); 
    this.router.navigate(["/login"]); 
  }
}