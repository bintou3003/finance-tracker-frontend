import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

import { AppRoutingModule } from "./app-routing-module";
import { App } from "./app";
import { Layout } from "./layout/layout";
import { Login } from "./pages/login/login";
import { Register } from "./pages/register/register";
import { Dashboard } from "./pages/dashboard/dashboard";
import { Transactions } from "./pages/transactions/transactions";
import { Goals } from "./pages/goals/goals";

@NgModule({
  declarations: [
    App, 
    Layout, 
    Login, 
    Register, 
    Dashboard, 
    Transactions, 
    Goals
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule
  ],
  bootstrap: [App]
})
export class AppModule { }