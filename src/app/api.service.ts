import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor( public http: HttpClient, private cookie: CookieService ) { 

  }

  categoris(){
    return this.http.get('https://restaurant.stepprojects.ge/api/Categories/GetAll')
  }

  product () {
    return this.http.get('https://restaurant.stepprojects.ge/api/Products/GetAll')
  }

  Idcategori(id: number) {
    return this.http.get(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
  }

 
  homefilter(params: any): Observable<any> {
    return this.http.get('https://restaurant.stepprojects.ge/api/Products/GetFiltered', {params
    });
  }

  addcart(body: any){
    return this.http.post('https://restaurant.stepprojects.ge/api/Baskets/AddToBasket', body)
  }  

  allcart(){
    return this.http.get('https://restaurant.stepprojects.ge/api/Baskets/GetAll')
  }

  producput(body: any){
    return this.http.put('https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket',body)
  }

  productdell(id: any){
    return this.http.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`)
  }

  signUp(formObject: any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_up", formObject)
  }

  signIn(loginFormObject:any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_in", loginFormObject)
  }
}
