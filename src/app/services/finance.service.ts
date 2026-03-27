import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class FinanceService {
  
  private url = "/api"; 

  constructor(private http: HttpClient) {}

  
  getTransactions(userId: number): Observable<any[]> { 
    return this.http.get<any[]>(`${this.url}/transactions/user/${userId}`); 
  }

  getGoals(): Observable<any[]> { 
    return this.http.get<any[]>(`${this.url}/goals`); 
  }

  getCategories(): Observable<any[]> { 
    return this.http.get<any[]>(`${this.url}/categories`); 
  }

  
  addTransaction(data: any): Observable<any> { 
    return this.http.post(`${this.url}/transactions`, data); 
  }

  deleteTransaction(id: number): Observable<any> {
    return this.http.delete(`${this.url}/transactions/${id}`);
  }

  getSummary(): Observable<any> {
    return this.http.get<any>(`${this.url}/transactions/dashboard/summary`);
  }
}