import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: PublicLayoutComponent,
        children: [
            {
                path: '',
                loadComponent: () =>
                import('./pages/home/home.component').then((m) => m.HomeComponent),
            },
            {
                path: 'about',
                loadComponent: () =>
                import('./pages/about-us/about-us.component').then((m) => m.AboutUsComponent),
            },
            {
                path: 'sitemap',
                loadComponent: () =>
                import('./pages/sitemap/sitemap.component').then((m) => m.SitemapComponent),
            },
            {
                path: 'halal-process',
                loadComponent: () =>
                import('./pages/halal-process/halal-process.component').then((m) => m.HalalProcessComponent),
            },
            {
                path: 'why-halal',
                loadComponent: () =>
                import('./pages/why-halal/why-halal.component').then((m) => m.WhyHalalComponent),
            },
            {
                path: 'certified-clients',
                loadComponent: () =>
                import('./pages/certified-clients/certified-clients.component').then((m) => m.CertifiedClientsComponent),
            },
            {
                path: 'verify-certificate',
                loadComponent: () =>
                import('./pages/verify-certificate/verify-certificate.component').then((m) => m.VerifyCertificateComponent),
            },
        ],
    },

];


