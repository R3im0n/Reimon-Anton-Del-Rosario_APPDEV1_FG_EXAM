import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { RouterOutlet, RouterModule } from '@angular/router'

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterModule, RouterOutlet, CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {
  product = [
    {id: 1, name: 'Laptop', price: 50000},
    {id: 2, name: 'Phone', price: 25000},
    {id: 3, name: 'Headphones', price: 2000},
    {id: 4, name: 'Camera', price: 10000},
    {id: 5, name: 'Controller', price: 2500},
  ]
}
