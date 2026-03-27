import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class FinanceService {
  private url = "http://localhost:8080/api";
  constructor(private http: HttpClient) {}

  getTransactions(): Observable<any[]> { return this.http.get<any[]>(`${this.url}/transactions`); }
  addTransaction(data: any): Observable<any> { return this.http.post(`${this.url}/transactions`, data); }
  getGoals(): Observable<any[]> { return this.http.get<any[]>(`${this.url}/goals`); }
  getCategories(): Observable<any[]> { return this.http.get<any[]>(`${this.url}/categories`); }
}