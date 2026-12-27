import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { categories } from './app/catalogue';
import { Storefront } from './app/storefront';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
class App {}

const routes: Routes = [
  { path: '', component: Storefront, title: 'Dessert Trail • Bakery' },
  ...categories.map(category => ({
    path: category.slug, component: Storefront, data: { category },
    title: category.name + ' • Dessert Trail'
  })),
  { path: 'menu', component: Storefront, data: { page: 'menu' }, title: 'All Bakes • Dessert Trail' },
  { path: 'custom-cakes', component: Storefront, data: { page: 'custom-cakes' }, title: 'Custom Cakes • Dessert Trail' },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(App, {
  providers: [provideRouter(routes, withHashLocation(), withInMemoryScrolling({
    scrollPositionRestoration: 'enabled'
  }))]
}).catch(error => console.error(error));
