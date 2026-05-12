import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Blog } from '../../core/models/blog.model';

@Component({
  selector: 'app-blog-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="blog-card" [class.draft]="blog.status === 'draft'">
      <div class="card-image" [style.backgroundImage]="blog.featuredImage ? 'url(' + blog.featuredImage + ')' : 'linear-gradient(135deg, #2c2c2c, #1a1a1a)'">
        <span class="card-category">{{ blog.category }}</span>
        <span class="card-status" [class]="blog.status">{{ blog.status }}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">{{ blog.title }}</h3>
        <p class="card-excerpt">{{ blog.excerpt }}</p>
        <div class="card-meta">
          <span class="meta-author">{{ blog.author }}</span>
          <span class="meta-separator">·</span>
          <span class="meta-read">{{ blog.readTime }} min read</span>
        </div>
        <a [routerLink]="['/blog', blog.id]" class="card-link">Read More →</a>
      </div>
    </article>
  `,
  styles: [`
    .blog-card {
      background: #f5f0e8;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    .blog-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 32px rgba(0,0,0,0.15);
    }
    .card-image {
      height: 200px;
      background-size: cover;
      background-position: center;
      position: relative;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 0.75rem;
    }
    .card-category {
      background: #c0392b;
      color: #f5f0e8;
      padding: 0.25rem 0.75rem;
      border-radius: 3px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .card-status {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.25rem 0.6rem;
      border-radius: 3px;
      text-transform: uppercase;
    }
    .card-status.published { background: #27ae60; color: #fff; }
    .card-status.draft { background: #f39c12; color: #fff; }
    .card-status.archived { background: #7f8c8d; color: #fff; }
    .card-body {
      padding: 1.25rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .card-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      color: #1a1a1a;
      line-height: 1.3;
      margin-bottom: 0.75rem;
    }
    .card-excerpt {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      color: #555;
      font-size: 0.95rem;
      line-height: 1.6;
      margin-bottom: 1rem;
      flex: 1;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .card-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #9ca3af;
      margin-bottom: 1rem;
    }
    .meta-separator { color: #ccc; }
    .card-link {
      font-family: 'DM Sans', sans-serif;
      color: #c0392b;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      transition: gap 0.2s;
    }
    .card-link:hover { gap: 0.5rem; }
  `]
})
export class BlogCardComponent {
  @Input() blog!: Blog;
}
