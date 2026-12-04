export interface Property{
    constYear: number,
    acqYear :number,
    lastPaidYear: number,
    landType: string,
    totalArea: number,
    builtUpArea: number,
    roadType:number
}
export interface TaxSetting{
    annualTax:number,
}
export interface TaxableArea{
    residential:number,
    commercial:number
}
export interface OccFactor{
    owner:number,
    rented:number
}
export interface Configuration{
    taxableArea:TaxableArea,
    occFactor:OccFactor,
    annualTaxRate:TaxSetting
   
}
export interface Arrear{
    year:number,
    annualTax:number,
    fine:number,
    fineRate:number,
    total:number,
    duration:number
}

