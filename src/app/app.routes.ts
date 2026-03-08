import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { MyOrder } from './pages/my-order/my-order';
import { OrderHistory } from './pages/order-history/order-history';
import { ProductList } from './pages/product-list/product-list';
import { Profile } from './pages/profile/profile';
import { TopSeller } from './pages/top-seller/top-seller';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login,
    },

    {
        path:'',
        component: Layout,
        children:[
            {
                path:'my-order',
                component: MyOrder,
                title: 'My Order'
            },
            {
                path:'order-history',
                component: OrderHistory,
                title: 'Order History'
            },
            {
                path:'product-list',
                component: ProductList,
                title: 'Product List'
            },
            {
                path:'profile',
                component: Profile,
                title: 'Profile'
            },
            {
                path:'top-seller',
                component: TopSeller,
                title: 'Top Seller'
            }
        ]
    }
];
