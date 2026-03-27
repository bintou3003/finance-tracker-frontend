// basé sur la BDD 

export interface User {
  id?: number;
  email: string;
  full_name: string; // 
  password?: string;
}

export interface Category {
  id: number;    
  name: string;    
}

export interface Transaction {
  id?: number;
  user_id: number;
  category_id?: number;
  amount: number;      
  date: string;       
  description: string; 
  type: 'income' | 'expense'; 
}

export interface Goal {
  id?: number;
  user_id: number;
  name: string;
  target_amount: number; 
  current_amount: number;  
}