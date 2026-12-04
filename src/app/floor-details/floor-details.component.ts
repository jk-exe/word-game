import { Component,Input, Output, EventEmitter,OnInit,AfterViewInit } from '@angular/core';
import { SharedService } from '../services/shared.service';
import {Property,Configuration, TaxableArea} from '../property.interface'; // Import property interface

@Component({
  selector: 'app-floor-details',
  templateUrl: './floor-details.component.html',
  styleUrls: ['./floor-details.component.css']
})


export class FloorDetailsComponent  implements AfterViewInit{
  modalElement:HTMLElement | null = null;;
  modal:any;
  ngAfterViewInit() {
    // Ensure that Bootstrap's JS is loaded after the view initialization
    const bootstrap = (window as any).bootstrap;
    if (bootstrap) {
      // Initialize Bootstrap modal element
      this.modalElement = document.getElementById('exampleModal');
      this.modal = new bootstrap.Modal(this.modalElement);
    }
  }
  @Input() selectedLandType!: string;
  //@Input() acqusitionYear!: number;
  floorConstYear:number=0;
  propertyDetails: Property = {} as Property;
  taxConfiguration:Configuration={} as Configuration;
  taxableAreas:any={};
  modalData: { title: string, content: string } | null = null;

  constructor(private sharedService: SharedService){
   // console.log(this.globalLandType,'floor');
  }
  //@Output() dataChange = new EventEmitter<string>();
ngOnInit(){ 
  this.sharedService.sharedData.subscribe(data => {
    this.floorConstYear = data;
  });
  this.sharedService.floorData$.subscribe(data => {
    this.florrRows = data;
  });
  this.sharedService.property$.subscribe((data) => (this.propertyDetails = data));
  this.sharedService.configuration$.subscribe((data)=>(this.taxConfiguration=data));
  this.taxableAreas = this.taxConfiguration.taxableArea;
}
 // florrRows:any[] = [{floorName:'',floorType:'',constYear:'',constType:'',floorArea:this.propertyDetails.builtUpArea,floorTaxableArea:'0',unitRate:'1',useFactor:'1',occFactor:'1',annualTax:'0'}];
 florrRows:any[]=[];
  addMoreFloor(event:any)
  {
    console.log('add more fired');
    let total = this.florrRows.length-1;
    this.florrRows.push(
      {
      floorName:total+1,
      floorType:'pucca',
      constYear:this.propertyDetails.acqYear,
      constType:1,
      floorArea:this.propertyDetails.builtUpArea,
      floorTaxableArea:this.calculateTaxableArea(this.propertyDetails.builtUpArea,1),
      unitRate:'1',
      useFactor:'1',
      occFactor:'1',
      annualTax:'0'
    }
    );
    this.florrRows = this.florrRows.map((row,index)=>{
      row.floorName = index==0?'Ground':index;
      return row;
    });
    this.sharedService.updateFloorData(this.florrRows);
  }
  removeRow(index:number)
  {
    if(confirm('Are you sure ?')){
      this.florrRows.splice(index,1);
    let total = this.florrRows.length-1;
   // this.florrRows.push({floorName:total+1,floorType:'pucca',constYear:'2024',constType:'residential',floorArea:'100',floorTaxableArea:'70',unitRate:'1',useFactor:'1',occFactor:'1',annualTax:'0'});
    this.florrRows = this.florrRows.map((row,index)=>{
      row.floorName = index==0?'Ground':index;
      return row;
    });
    this.sharedService.updateFloorData(this.florrRows);
    }
    
  }
  calculateTaxableArea(area:number,constType:number){
    let constTypeName = constType==1 ? 'residential' : 'commercial';//alert(area);
    let actualarea = (parseFloat(area.toString()) * this.taxableAreas[constTypeName])/100;
    //alert(actualarea);
    return actualarea;
  }
  checkAndUpdateTax(event:any,index:number,inputName:string)
  {
    //console.log(inputName,index);
    // if(1)
    // {
    if(inputName=='floorArea' && Number(event.target.value) > Number(this.propertyDetails.builtUpArea))
      { 
        let temp = this.florrRows[index][inputName];
        //this.florrRows[index][inputName]=event.target.value;
        //console.log(this.florrRows);

        this.florrRows = this.florrRows.map((floor,mapIndex)=> {
          if(index === mapIndex) { 
            return {...floor,floorArea:temp}
          } 
          return floor;
        })

        this.sharedService.updateFloorData(this.florrRows);
        alert('Floor area must be less than or equal to built-up area.');
        //this.florrRows[index][inputName]=temp;
        //console.log(this.florrRows);
        //this.sharedService.updateFloorData(this.florrRows);
        return;
      }else{
        this.florrRows[index][inputName]=event.target.value;
        this.sharedService.updateFloorData(this.florrRows);
      }
    
    
  }
  onKeyPressCheckNumeric(event: any) {
    const pattern = /[0-9]/;
    let inputChar = String.fromCharCode(event.charCode);
    const charCode = event.charCode;
    if (!(charCode >= 48 && charCode <= 57 || charCode === 8 || charCode === 9 || charCode === 46 || (charCode >= 37 && charCode <= 40))) {
      event.preventDefault(); // Prevent default action (non-numeric characters)
    }
  }
  taxCalucation(event:any,index:number) {
    // Dynamic data to be passed to the modal
    //let tcnf = this.taxConfiguration.getValue();
    //console.log(this.taxConfiguration.annualTaxRate.annualTax);
    let antRate = this.taxConfiguration.annualTaxRate.annualTax;
    let {floorName,floorArea,floorTaxableArea,unitRate,useFactor,occFactor,annualTax} = this.florrRows[index];
   let str = `<p><span class="badge bg-primary">Annual Tax</span>
 = (<span class="badge bg-primary">taxableArea</span> * <span class="badge bg-primary">unitRate</span> * <span class="badge bg-primary">useFactor</span> * <span class="badge bg-primary">occupancyFactor</span> * <span class="badge bg-primary">annualTaxRate</span>)/100</p><p>(${floorTaxableArea} * ${unitRate} * ${useFactor} * ${occFactor} * ${antRate})/100 = ${annualTax}</p>`;
   this.modalData = {
    title: 'Calculation',
    content:  str
  };
    this.modal.show();
   // $('#exampleModal').modal('show');  // Shows the modal (using jQuery)

  }
}
