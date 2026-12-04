
import { Component } from '@angular/core';
//import { PropertyDetailsComponent } from './property-details/property-details.component'; // Import DragDropModule

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Property Tax Calculator';
  selectedLandType:string='B';  
  constructor(){
    //console.log('from child',this.globalLandType);
  }


}
