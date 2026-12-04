import { Component,Input, Output, EventEmitter,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';  // Add this if not present
import { SharedService } from '../services/shared.service'; // Import SharedService
import {Property} from '../property.interface'; // Import property interface
@Component({
  selector: 'app-property-details',
  templateUrl: './property-details.component.html',
  styleUrls: ['./property-details.component.css']
})
export class PropertyDetailsComponent {
  //@Input() globalLandType!: string;
  @Output() changeLandType = new EventEmitter<string>();
  //@Output() changeAcqusitionYear = new EventEmitter<number>();
  propertyDetails: Property = {} as Property;
  landType:{ key: string, value: string}[] = [{key:'B',value:'building'},{key:'M',value:'land+building'},{key:'V',value:'vacant'}];
  roadTypes:{key:string,value:number}[]=[{key:'Primary Road',value:1},{key:'Main Road',value:2},{key:'Other Road',value:3}];
  builtUpArea:number=0;
  totalArea:number=0;
  isShowBuiltUpArea:boolean=true;
  builtUpErrorMsg:string="";
  builtUpError:boolean=false;
  selectedLandType:string='';//global
  acqusitionYear:number=0;
  lastPaidYear:number=0;
  selectedRoadType:number=0;
  constructor(private sharedService: SharedService)
   {  
    
   }
  ngOnInit(){
    this.sharedService.sharedData.subscribe(data => {
      this.acqusitionYear = data;
    });
    this.sharedService.property$.subscribe((data) => (this.propertyDetails = data));
    //console.log(this.propertyDetails);
    this.acqusitionYear=this.propertyDetails.acqYear;
    this.selectedLandType=this.propertyDetails.landType;
    this.lastPaidYear=this.propertyDetails.lastPaidYear;
    this.totalArea=this.propertyDetails.totalArea;
    this.builtUpArea=this.propertyDetails.builtUpArea;
    this.selectedRoadType=this.propertyDetails.roadType;
  }
  onLandTypeChange(event:any){
    //console.log('dfads',event.target.value);
    this.changeLandType.emit(event.target.value);
    if(event.target.value=='V'){
      this.isShowBuiltUpArea=false;
      this.sharedService.updateFloorData([]);//reset floor data
    }
    else{
      this.isShowBuiltUpArea=true;
    }
    this.sharedService.updateProperty({landType:event.target.value});
  }
  onRoadTypeChange(event:any){ 
    this.sharedService.updateProperty({landType:event.target.value});
  }
  checkArea(event:any)
  {
    let b = parseFloat(this.builtUpArea.toString());
    let t = parseFloat(this.totalArea.toString());
    if(b>t)
      {
        this.builtUpError=true;
        this.builtUpErrorMsg="Built up area should be less than total area";        
    }else{
      this.builtUpError=false;
      this.builtUpErrorMsg="";
    }
    this.sharedService.updateProperty({builtUpArea:event.target.value},'BUILT');
  }
  setBuiltUpArea(event:any)
  {
    
  }
  //prevent non numeric input
  onKeyPressCheckNumeric(event: any) {
    const pattern = /[0-9]/;
    let inputChar = String.fromCharCode(event.charCode);
    const charCode = event.charCode;
    if (!(charCode >= 48 && charCode <= 57 || charCode === 8 || charCode === 9 || charCode === 46 || (charCode >= 37 && charCode <= 40))) {
      event.preventDefault(); // Prevent default action (non-numeric characters)
    }
  }
  setAcqYear(event:any){
    this.acqusitionYear = event.target.value;
    // this.sharedService.updateSharedData(this.acqusitionYear);
    // this.sharedService.updateConstYear(this.acqusitionYear);
    this.sharedService.updateProperty({acqYear:event.target.value,constYear:event.target.value});

  }
  setLastPaidYear(event:any)
  {
    this.sharedService.updateProperty({lastPaidYear:this.lastPaidYear});
  }
  
}
