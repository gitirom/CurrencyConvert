import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-section">
            <h3 class="footer-logo">Auto<span>Chronicles</span></h3>
            <p class="footer-desc">Your ultimate destination for exploring the rich history of automobiles — from the first horseless carriages to the electric revolution.</p>
          </div>
          <div class="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><a routerLink="/" (click)="scrollToTop()">Classic Cars</a></li>
              <li><a routerLink="/" (click)="scrollToTop()">Racing</a></li>
              <li><a routerLink="/" (click)="scrollToTop()">Electric</a></li>
              <li><a routerLink="/" (click)="scrollToTop()">Motorsport</a></li>
              <li><a routerLink="/" (click)="scrollToTop()">Brands</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/manage">Manage Posts</a></li>
              <li><a routerLink="/manage/new">Write a Story</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 AutoChronicles. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a1a;
      color: #9ca3af;
      padding: 3rem 0 1rem;
      margin-top: 4rem;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #333;
    }
    .footer-logo {
      font-family: 'Playfair Display', 'Bebas Neue', serif;
      font-size: 1.5rem;
      color: #f5f0e8;
      margin-bottom: 0.75rem;
    }
    .footer-logo span { color: #c0392b; }
    .footer-desc {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      font-size: 0.95rem;
      line-height: 1.6;
      max-width: 400px;
    }
    h4 {
      font-family: 'Playfair Display', serif;
      color: #f5f0e8;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    ul li { margin-bottom: 0.5rem; }
    ul a {
      color: #9ca3af;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    ul a:hover { color: #f5f0e8; }
    .footer-bottom {
      text-align: center;
      padding-top: 1.5rem;
      font-size: 0.85rem;
    }
    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FooterComponent {
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
