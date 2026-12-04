import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { PropertyDetailsComponent } from './property-details/property-details.component';
import { FloorDetailsComponent } from './floor-details/floor-details.component';
import { PropertyConfigComponent } from './property-config/property-config.component';
import { ArrearDetailsComponent } from './arrear-details/arrear-details.component';
import { TaxSummaryComponent } from './tax-summary/tax-summary.component'; // Import DragDropModule

@NgModule({
  declarations: [
    AppComponent,
    PropertyDetailsComponent,
    FloorDetailsComponent,
    PropertyConfigComponent,
    ArrearDetailsComponent,
    TaxSummaryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DragDropModule,FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
