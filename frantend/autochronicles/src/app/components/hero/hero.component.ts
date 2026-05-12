import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="container hero-content">
        <p class="hero-tag">Automotive History Blog</p>
        <h1 class="hero-title">Explore the <span>Stories</span></h1>
        <h2 class="hero-subtitle">Behind Every Great Automobile</h2>
        <p class="hero-desc">
          From horseless carriages to electric supercars — discover the machines,
          the legends, and the milestones that shaped our world.
        </p>
        <div class="hero-actions">
          <a routerLink="/manage/new" class="btn-primary">Write Your Story</a>
          <a routerLink="/" fragment="featured" class="btn-secondary">Explore Articles</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">100+</span>
            <span class="stat-label">Articles</span>
          </div>
          <div class="stat">
            <span class="stat-num">50+</span>
            <span class="stat-label">Car Models</span>
          </div>
          <div class="stat">
            <span class="stat-num">130+</span>
            <span class="stat-label">Years of History</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      background: #1a1a1a;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(135deg, rgba(26,26,26,0.95) 0%, rgba(26,26,26,0.7) 100%),
        url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600') center/cover no-repeat;
      z-index: 0;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .hero-content {
      position: relative;
      z-index: 1;
      padding: 8rem 1rem 4rem;
      max-width: 800px;
    }
    .hero-tag {
      font-family: 'DM Sans', sans-serif;
      color: #c0392b;
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .hero-title {
      font-family: 'Playfair Display', 'Bebas Neue', serif;
      font-size: 4rem;
      color: #f5f0e8;
      line-height: 1.1;
      margin-bottom: 0.5rem;
    }
    .hero-title span {
      color: #c0392b;
    }
    .hero-subtitle {
      font-family: 'Playfair Display', 'Bebas Neue', serif;
      font-size: 2.5rem;
      color: #9ca3af;
      font-weight: 400;
      margin-bottom: 1.5rem;
    }
    .hero-desc {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      color: #9ca3af;
      font-size: 1.2rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      max-width: 600px;
    }
    .hero-actions {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
    }
    .btn-primary {
      background: #c0392b;
      color: #f5f0e8;
      padding: 0.8rem 2rem;
      border-radius: 4px;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      transition: background 0.2s, transform 0.2s;
    }
    .btn-primary:hover {
      background: #a93226;
      transform: translateY(-2px);
    }
    .btn-secondary {
      background: transparent;
      color: #f5f0e8;
      padding: 0.8rem 2rem;
      border: 1px solid #9ca3af;
      border-radius: 4px;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      transition: border-color 0.2s, color 0.2s;
    }
    .btn-secondary:hover {
      border-color: #f5f0e8;
      color: #f5f0e8;
    }
    .hero-stats {
      display: flex;
      gap: 3rem;
    }
    .stat {
      display: flex;
      flex-direction: column;
    }
    .stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: #f5f0e8;
      font-weight: 700;
    }
    .stat-label {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #9ca3af;
    }
    @media (max-width: 768px) {
      .hero-title { font-size: 2.5rem; }
      .hero-subtitle { font-size: 1.8rem; }
      .hero-desc { font-size: 1rem; }
      .hero-stats { gap: 1.5rem; }
      .stat-num { font-size: 1.5rem; }
      .hero-actions { flex-direction: column; }
    }
  `]
})
export class HeroComponent {}
