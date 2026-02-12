import { Component } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  constructor(public service: ApiService) {
    this.cardss()
  }
  public olcart: any;

  public total: any
  public allPrice: any;


  cardss() {
    this.service.allcart().subscribe((data: any) => {
      this.olcart = data;
      let total = data.map( (item:any) => item.quantity * item.price).reduce( (x:number, y:number) => x + y , 0)

      this.allPrice = total

    })
  }

  decrease(item: any) {

    item.quantity++

    let cartObject = {

      "quantity": item.quantity,
      "price": item.price,
      "productId": item.product.id
    }
    this.service.producput(cartObject).subscribe(() => {
      this.cardss()
    }


    )


  }


  increase(item: any) {

    item.quantity--

    let cartObject = {

      "quantity": item.quantity,
      "price": item.price,
      "productId": item.product.id
    }

    this.service.producput(cartObject).subscribe(() => {
      this.cardss()
    })

  }


  procdelet(id: any) {
    this.service.productdell(id.product.id).subscribe(() => {
      this.cardss()
    })

  }


}
