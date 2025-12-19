import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CertifiedClientsService } from '../../core/services/certified-clients.service';
import { CertifiedClient, CertifiedClientsMeta } from '../../core/model/certified-client.model/certified-client.model.component';

@Component({
  selector: 'app-certified-clients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certified-clients.component.html',
})
export class CertifiedClientsComponent implements OnInit {
  meta: CertifiedClientsMeta | null = null;
  clients: CertifiedClient[] = [];
  loading = true;

  constructor(private certifiedClientsService: CertifiedClientsService) {}

  ngOnInit(): void {
    this.certifiedClientsService.getCertifiedClients().subscribe({
      next: (res) => {
        console.log('Certified clients payload:', res); // <-- add this once
        this.meta = res.meta;
        this.clients = res.clients ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load certified clients:', err); // <-- add this
        this.loading = false;
      },
    });
  }


  badgeClasses(status: string): string {
    switch (status) {
      case 'Active':
        return 'bg-green-50 text-green-700 ring-green-200';
      case 'Expired':
        return 'bg-red-50 text-red-700 ring-red-200';
      case 'Suspended':
        return 'bg-amber-50 text-amber-800 ring-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 ring-slate-200';
    }
  }

  formatProducts(products: string[]): string {
    return products?.length ? products.join(', ') : '—';
  }
}
