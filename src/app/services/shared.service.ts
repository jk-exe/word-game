import { Injectable } from '@angular/core';
import{BehaviorSubject} from 'rxjs';
import { Property,TaxableArea,OccFactor,Configuration,Arrear } from '../property.interface';
@Injectable({
  providedIn: 'root'
})
export class SharedService {
  property:Property = {
    constYear: 2022,
    acqYear :2022,
    lastPaidYear: 2023,
    landType: 'B',
    totalArea: 1000,
    builtUpArea: 1000,
    roadType:1
  };
  configurationInput:Configuration={
    taxableArea: {
      residential: 70,
      commercial: 80,
    },
    occFactor: {
      owner: 1,
      rented: 1.5,
    },
    annualTaxRate:{annualTax:9}
  };
  arrearInput:Arrear={
    year:0,
    annualTax:0,
    fine:0,
    fineRate:0,
    total:0,
    duration:0
  };
  totalArrear:number=0;
  totalAnnualTax:number=0;
  totalCurrentFine:number=0;
  taxSummary:any=[];

  
  private sharedDataSource = new BehaviorSubject<any>(''); // Initial value
  private floorAry = new BehaviorSubject<any[]>([]);
  private taxConfiguration = new BehaviorSubject<Configuration>(this.configurationInput);
  private propertySubject = new BehaviorSubject<Property>(this.property);
  private arrearInfo= new BehaviorSubject<Arrear[]>([]);
  private summary=new BehaviorSubject<any[]>([]);
  sharedData = this.sharedDataSource.asObservable();
  constYear = this.sharedDataSource.asObservable();//construction year;
  floorData$ = this.floorAry.asObservable();
  property$ = this.propertySubject.asObservable();
  configuration$=this.taxConfiguration.asObservable();
  arrearData$=this.arrearInfo.asObservable();
  summaryInfo$=this.summary.asObservable();
  constructor() {
    //this.floorAry.next([{floorName:'Ground',floorType:'pucca',constYear:'2024',constType:'residential',floorArea:'100',floorTaxableArea:'70',unitRate:'1',useFactor:'1',occFactor:'1',annualTax:'0',roadType:0}]);
   }

  // Method to update shared data
  updateSharedData(data: any): void {
    this.sharedDataSource.next(data);
  }
  calculateTaxableArea(area:number,constType:number){
    let {residential,commercial} = this.taxConfiguration.getValue().taxableArea;
    let discount = constType==1 ? residential : commercial;
    //console.log(discount);
    let actualarea = (parseFloat(area.toString()) * discount)/100;
    return actualarea;
  }
  updateFloorData(data: any[],inputName:string=''): void { 
    const normalizedData = Array.isArray(data) ? data : [data];
    let tempArea = this.property.builtUpArea;
    normalizedData.forEach(r => {
      if(inputName=='BUILT'){
        r.floorArea = tempArea;
      }
     // r.
      r.floorTaxableArea=this.calculateTaxableArea(r.floorArea,r.constType);
      r.annualTax = this.calculateTax(r); // Assign annualTax to each row (r), not the array
    });
    this.floorAry.next(normalizedData);
    this.calculateArrear();
    this.getCurrentFine();
    this.getTaxSummary();
   }
   updateConstYear(data: any): void {
    let frow = this.floorAry.getValue();
     frow = frow.map((row,index)=>{
      row.constYear = data;
      return row;
    });
    frow[0].annualTax = this.calculateTax(data)
    this.floorAry.next(frow);
    this.calculateArrear();
   } 
   updateProperty(updatedProperty: Partial<Property>,inputName:string='') {
    this.property = { ...this.property, ...updatedProperty };
    this.propertySubject.next(this.property);
    const currentArray = this.floorAry.getValue();
//console.log(this.property,event?.target); 
    this.updateFloorData(currentArray,inputName);

  }
  calculateTax(floorData:any[])
  {
    //console.log(floorData,'from calculation functions');
    const normalizedFloorData = Array.isArray(floorData) ? floorData : [floorData];
    const taxCnfg = this.taxConfiguration.getValue(); //console.log(taxCnfg);
    let bldTaxRate = Number(taxCnfg.annualTaxRate.annualTax);
    let {annualTax,useFactor,unitRate,occFactor,floorTaxableArea} = normalizedFloorData[0];
    annualTax = (useFactor*unitRate*occFactor*floorTaxableArea)*bldTaxRate/100;
    return annualTax;
     }
  updateConfiguration(updateConfig:Partial<Configuration>)
  {
    this.configurationInput = {...this.configurationInput, ...updateConfig};
    this.taxConfiguration.next(this.configurationInput);
    const currentArray = this.floorAry.getValue();
    console.log(this.taxConfiguration,currentArray);
    this.updateFloorData(currentArray,'');
  }
  calculateArrear()
  {
    const tcnfg = this.propertySubject.getValue();
    //let fyear = this.financialYear(tcnfg);
    const currentArray = this.floorAry.getValue();
    let{constYear,acqYear,lastPaidYear}=tcnfg;
    lastPaidYear=+lastPaidYear;
    let arrearAry = [];
    let arrearStartMonth = 8;
    const subAry = currentArray.map((c,i)=>{return {constYear:c.constYear,annualTax:Number(c.annualTax)}});
    const total = subAry.reduce((sum,c)=>{ return sum + c.annualTax;},0);
    this.totalAnnualTax=total;
    let d = new Date();
    let year = d.getFullYear();
    let month = d.getMonth();
    let currentFinancialYear = year;
    let totalArearYear = 0;
    let arrearSum=0;

    if(month<=3)
    {
      currentFinancialYear=year-1;
    }
    if(lastPaidYear<currentFinancialYear)
    {
      totalArearYear = (currentFinancialYear - lastPaidYear)-1;
      console.log('total arrar year',totalArearYear);
    }
    if(totalArearYear > 0 )
    {
        let startDate =new Date('2024-09-01');//starting of arrear
        let endDate = d; 
        let monthDiff=0;
        let fine = 0;
        let loop=1;
        let finePercent=1.5;
        let totalAmt = 0;
        //console.log(currentFinancialYear,lastPaidYear);
        for(let i=currentFinancialYear-1;i>=lastPaidYear+1;i--)
        {
          totalAmt = 0;
          if(loop==1)
            {
            let startMonth = startDate.getFullYear() * 12 + startDate.getMonth();
            let endMonth = endDate.getFullYear() * 12 + endDate.getMonth();
            monthDiff=Math.abs(startMonth-endMonth);
           }else
           {
            monthDiff=monthDiff+12;
           }
          fine = (Number(monthDiff) * Number(total) * Number(finePercent))/100;
          if(loop==1){
            //this.totalCurrentFine = fine;
          }
          loop++;
          totalAmt = Number(total) + Number(fine); 
          arrearSum=Number(arrearSum)+Number(totalAmt);
          arrearAry.push({'year':i,'annualTax':total,'fine':fine,'fineRate':finePercent,'total':totalAmt,'duration':monthDiff});
        }
  }
  this.arrearInfo.next(arrearAry);
  this.totalArrear = arrearSum;
}

getCurrentFine()
{
  const tcnfg = this.propertySubject.getValue();
  let{constYear,acqYear,lastPaidYear}=tcnfg;
  let d = new Date();
  let year = d.getFullYear();
  let month = d.getMonth();
  let currentFinancialYear = year;
  let startDate =new Date('2024-09-01');//starting of arrear
  let endDate = d; 
  if(month<=3)
  {
    currentFinancialYear=year-1;
  }
  if(month<12){
    month = Number(month)+12;
  }
  let monthDiff = Number(month) - 9;
  if(monthDiff>0){
    this.totalCurrentFine = (Number(this.totalAnnualTax) * 1.5 * Number(monthDiff))/100;
  }
  
}
getTaxSummary()
{
  this.taxSummary={
    'totalAnnualTax':this.totalAnnualTax,
    'totalArrear':this.totalArrear,
    'currentFine':this.totalCurrentFine,
    'totalTax':Number(this.totalAnnualTax)+Number(this.totalArrear)
  };
  return this.summary.next(this.taxSummary);
}
  
}
