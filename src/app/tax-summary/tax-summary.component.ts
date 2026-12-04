import { Component ,OnInit} from '@angular/core';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-tax-summary',
  templateUrl: './tax-summary.component.html',
  styleUrls: ['./tax-summary.component.css']
})
export class TaxSummaryComponent {
  taxSummary:any=[];
constructor(private sharedService:SharedService){}
ngOnInit(){
  this.sharedService.summaryInfo$.subscribe((data)=>{this.taxSummary=data});
  console.log(this.taxSummary);
  }

}

