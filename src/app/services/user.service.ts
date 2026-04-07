import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  public apiUrl = "https://kanban-backendd.onrender.com/users"

  constructor(private http:HttpClient) { }

  getUserByUsername(username:string){
    return this.http.get<User>(`${this.apiUrl}?username=${username}`)
  }
  getUserById(id:number){
    return this.http.get<User>(`${this.apiUrl}/${id}`)
  }
  getAllUsers(){
    return this.http.get<User[]>(`${this.apiUrl}`)
  }
  deleteUser(id:number){
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
  verifyLogin(username:string,password:string):Observable<User | null>{
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}`)
    .pipe(
      map(users=>{
        const user = users.find(u=> u.password===password)
        return user? user : null
      })
    )
  }
  registerUser(user:User):Observable<any>{
    return this.http.post<any>(this.apiUrl,user)
  }
  updateUser(id:number,user:User):Observable<User>{
    return this.http.put<User>(`${this.apiUrl}/${id}`,user)
  }
  setLoggedInUser(user:any){
    localStorage.setItem("loggedUser",JSON.stringify(user))
  }
  getLoggedInUser():any{
    const data = localStorage.getItem("loggedUser")
    return data ? JSON.parse(data):null
  }
  logout(){
    localStorage.removeItem("loggedUser")
  }
  isAdmin():boolean{
    return this.getLoggedInUser()?.role ==="admin"
  }
  isEmployee():boolean{
    return this.getLoggedInUser()?.role==="user"

  }
  isLoggedIn():boolean{
    return !!this.getLoggedInUser()
  }






}
