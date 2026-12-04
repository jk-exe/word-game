import { Component ,OnInit} from '@angular/core';
import { SharedService } from '../services/shared.service';
import { Arrear } from '../property.interface';

@Component({
  selector: 'app-arrear-details',
  templateUrl: './arrear-details.component.html',
  styleUrls: ['./arrear-details.component.css']
})
export class ArrearDetailsComponent {

  arrearRows:any[]=[];
  constructor(private sharedService: SharedService){
   }
   ngOnInit()
   {
    this.sharedService.arrearData$.subscribe((data)=>{this.arrearRows=data});
   }
}
