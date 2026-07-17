import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { User } from "../../../core/models/user.model";

@Injectable({
providedIn:'root'
})
export class UserService{

 private users =
 new BehaviorSubject<User[]>([]);

 getUsers(){

   return this.users.asObservable();

 }

 addUser(user:User){

   const data =
   this.users.value;

   data.push(user);

   this.users.next(data);

 }

}