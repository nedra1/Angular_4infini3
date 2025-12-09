import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderComponent } from './core/header/header';
import { FooterComponent } from './core/footer/footer';
import { ListSuggestionComponent } from './features/suggestions/list-suggestion/list-suggestion';
import { HomeComponent } from './core/home/home';
import { NotfoundComponent } from './core/notfound/notfound';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    FooterComponent,
    ListSuggestionComponent,
    HomeComponent,
    NotfoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    
  ],
  bootstrap: [App]
})
export class AppModule { }
