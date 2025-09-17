import { Routes } from '@angular/router';
import { RouterModule, RouterOutlet} from '@angular/router'
import { ProductListComponent } from './product-list/product-list'
import { Cart } from './cart/cart'

export const routes: Routes = [
    {path: "product-list", component: ProductListComponent },
    {path: "cart", component: Cart}
];