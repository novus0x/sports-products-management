import { Routes } from "@angular/router";
import { Home } from "./home/home.component";
import { Products } from "./products/products.component";

export const routes: Routes = [
    { path: "", component: Home },
    { path: "products", component: Products },
]
