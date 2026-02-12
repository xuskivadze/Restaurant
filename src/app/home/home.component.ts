import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor( public service: ApiService ){
   this.allcategori()
   this.allproduct()
  }
  public gamotana:  any;
  public prod: any;
  public filtcat: any;
  public categori: number = 0;

  public cartMessage: string | null = null;


  spiciness: number = 0;
  noNuts: boolean = false;
  vegeterian: boolean = false;



  allcategori(){
    
    this.service.categoris().subscribe( (data: any) => {
      this.gamotana = data

    })

  }
  
  allproduct(){
    this.categori = 0 ;
    this.service.product().subscribe( (data: any) => {
      this.prod = data
    })
  }

  filtercategori (gamotanaa: any){
    this.categori = gamotanaa.id;
    this.service.Idcategori(gamotanaa.id).subscribe((data: any) => {
      this.prod = data.products
    } )
  }


  appFilter() {
  const queryParams = {
    spiciness: this.spiciness,
    nuts: this.noNuts,
    vegeterian: this.vegeterian
    
  };

  this.service.homefilter(queryParams).subscribe((data: any) => {
    this.prod = data;
    
  });
}

resetFilters(){
  this.spiciness = 0;
  this.noNuts = false;
  this.vegeterian = false;
  this.allproduct();

}

addtoCart(item: any){
  let cardata = 
    {
      "quantity": 1,
      "price": item.price,
      "productId": item.id,

    }
    this.service.addcart(cardata).subscribe((data: any) =>{
      this.cartMessage = 'დაემატა კალათში ✅';

      setTimeout(() => {
        this.cartMessage = null;
      }, 2000);

    } )
  

}


}
