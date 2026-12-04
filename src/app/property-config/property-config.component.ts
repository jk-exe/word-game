import { Component,Input, Output, EventEmitter,OnInit } from '@angular/core';
import { TaxableArea,OccFactor, TaxSetting, Configuration,Arrear } from '../property.interface';
import { SharedService } from '../services/shared.service';
@Component({
  selector: 'app-property-config',
  templateUrl: './property-config.component.html',
  styleUrls: ['./property-config.component.css']
})
export class PropertyConfigComponent  {

 configurationInput: Configuration = { 
  taxableArea: { residential: 0, commercial: 0 }, 
  occFactor: { owner: 0, rented: 0 },
  annualTaxRate:{annualTax:9}
}; 
 
 
 constructor(private sharedService: SharedService)
 {
  this.sharedService.configuration$.subscribe(data => {
    this.configurationInput = data;
  });
 }
 ngOnInt(){ 
 
 }
 updateConfiguration(){
  this.sharedService.updateConfiguration(this.configurationInput);
 // this.sharedService.updateFloorData()
 }
 onKeyPressCheckNumeric(event: any) {
  const pattern = /[0-9]/;
  let inputChar = String.fromCharCode(event.charCode);
  const charCode = event.charCode;
  if (!(charCode >= 48 && charCode <= 57 || charCode === 8 || charCode === 9 || charCode === 46 || (charCode >= 37 && charCode <= 40))) {
    event.preventDefault(); // Prevent default action (non-numeric characters)
  }
}
}
