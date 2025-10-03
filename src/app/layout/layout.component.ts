import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  active?: boolean;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Account Verification', icon: 'check-circle', route: '/account-verification' },
    { label: 'Affordability Assessment', icon: 'clipboard', route: '/affordability' },
    { label: 'Anti-Money Laundering', icon: 'safe', route: '/aml' },
    { label: 'Bank Statements', icon: 'file', route: '/bank-statements' },
    { label: 'Batch Identity Verification', icon: 'layers', route: '/batch-identity', active: true },
    { label: 'Card Payments', icon: 'credit-card', route: '/card-payments' },
    { label: 'Company Verification', icon: 'building', route: '/company-verification' },
    { label: 'Contact Verification', icon: 'phone', route: '/contact-verification' },
    { label: 'Credit Score', icon: 'search', route: '/credit-score' },
    { label: 'Deceased Verification', icon: 'death', route: '/deceased-verification' },
    { label: 'Facial Verification', icon: 'maximize', route: '/facial-verification' },
    { label: 'Identity Verification', icon: 'user-check', route: '/identity-verification' },
    { label: 'Lineage Verification', icon: 'users', route: '/lineage-verification' },
    { label: 'Sim Swap Verification', icon: 'simcard', route: '/sim-swap' },
    { label: 'Strike Date Optimisation', icon: 'calendar', route: '/strike-date' },
  ];
}
