import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { SuggestionsRoutingModule } from './suggestions-routing-module';
import { SuggestionsComponent } from './suggestions';
import { ListSuggestionComponent } from './list-suggestion/list-suggestion';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details';


@NgModule({
  declarations: [
    SuggestionsComponent,
    SuggestionDetailsComponent
  ],
  imports: [
    CommonModule,
    SuggestionsRoutingModule,
    FormsModule
  ]
})
export class SuggestionsModule { }
