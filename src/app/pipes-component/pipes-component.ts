import { Component } from '@angular/core';
import { DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe,  PercentPipe, SlicePipe, DecimalPipe} from '@angular/common';
@Component({
  selector: 'app-pipes-component',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe,  PercentPipe, SlicePipe, DecimalPipe],
  templateUrl: './pipes-component.html',
  styleUrl: './pipes-component.css'
})
export class  PipesComponent{
//declaring variables  where value needs basic transformation
todaysDate: Date = new Date(); //ths way we can give new value to date
productPrice :number =1250.5;
welcomeMessage : string="hello angular learner";
productRating:number =4.5678;
discount : number=0.25;
productName:string='Angular E book';
}
