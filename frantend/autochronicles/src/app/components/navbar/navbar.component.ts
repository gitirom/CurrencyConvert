import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="container navbar-inner">
        <a routerLink="/" class="logo">Auto<span>Chronicles</span></a>
        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
          <li><a routerLink="/manage" routerLinkActive="active">Manage</a></li>
        </ul>
        <div class="nav-actions">
          <a routerLink="/manage/new" class="btn-nav">Write a Story</a>
        </div>
        <button class="mobile-toggle" (click)="menuOpen = !menuOpen" [class.open]="menuOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-menu" [class.open]="menuOpen" (click)="menuOpen = false">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="menuOpen = false">Home</a>
        <a routerLink="/manage" routerLinkActive="active" (click)="menuOpen = false">Manage</a>
        <a routerLink="/manage/new" (click)="menuOpen = false">Write a Story</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #1a1a1a;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 0.75rem 0;
    }
    .navbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .logo {
      font-family: 'Playfair Display', 'Bebas Neue', serif;
      font-size: 1.6rem;
      font-weight: 700;
      color: #f5f0e8;
      text-decoration: none;
      letter-spacing: 0.5px;
    }
    .logo span {
      color: #c0392b;
    }
    .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
      margin: 0;
      padding: 0;
    }
    .nav-links a {
      color: #9ca3af;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 0.95rem;
      transition: color 0.2s;
    }
    .nav-links a:hover,
    .nav-links a.active {
      color: #f5f0e8;
    }
    .btn-nav {
      background: #c0392b;
      color: #f5f0e8;
      padding: 0.5rem 1.2rem;
      border-radius: 4px;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 0.9rem;
      transition: background 0.2s;
    }
    .btn-nav:hover {
      background: #a93226;
    }
    .mobile-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
    }
    .mobile-toggle span {
      display: block;
      width: 24px;
      height: 2px;
      background: #f5f0e8;
      transition: 0.3s;
    }
    .mobile-toggle.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
    .mobile-toggle.open span:nth-child(2) { opacity: 0; }
    .mobile-toggle.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
    .mobile-menu {
      display: none;
      flex-direction: column;
      padding: 1rem;
      gap: 1rem;
      background: #1a1a1a;
    }
    .mobile-menu.open {
      display: flex;
    }
    .mobile-menu a {
      color: #9ca3af;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      padding: 0.5rem 0;
    }
    .mobile-menu a:hover {
      color: #f5f0e8;
    }
    @media (max-width: 768px) {
      .nav-links, .nav-actions { display: none; }
      .mobile-toggle { display: flex; }
    }
  `]
})
export class NavbarComponent {
  menuOpen = false;
}
