import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { Blog } from '../../core/models/blog.model';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (blog) {
      <article class="detail-page">
        <div class="container">
          <header class="detail-header">
            <div class="header-meta">
              <span class="category-badge">{{ blog.category }}</span>
              <span class="separator">·</span>
              <span class="date">{{ formatDate(blog.publishDate) }}</span>
              <span class="separator">·</span>
              <span class="read-time">{{ blog.readTime }} min read</span>
            </div>
            <h1 class="detail-title">{{ blog.title }}</h1>
            <div class="author-row">
              <div class="author-avatar">{{ blog.author.charAt(0) }}</div>
              <div class="author-info">
                <h4>{{ blog.author }}</h4>
                <span>Automotive History Writer</span>
              </div>
            </div>
          </header>

          @if (blog.featuredImage) {
            <div class="featured-image" [style.backgroundImage]="'url(' + blog.featuredImage + ')'"></div>
          }

          <div class="detail-content">
            <div class="content-body">
              @for (para of contentParagraphs; track $index) {
                <p>{{ para }}</p>
              }
            </div>

            <div class="content-sidebar">
              <div class="share-box">
                <h4>Share</h4>
                <div class="share-buttons">
                  <button class="share-btn twitter">Twitter</button>
                  <button class="share-btn facebook">Facebook</button>
                  <button class="share-btn linkedin">LinkedIn</button>
                </div>
              </div>
              <div class="tags-box">
                <h4>Tags</h4>
                <div class="tags-list">
                  @for (tag of blog.tags; track tag) {
                    <span class="tag-item">{{ tag }}</span>
                  }
                </div>
              </div>
            </div>
          </div>

          <div class="related-section">
            <h3>Related Articles</h3>
            <div class="related-grid">
              @for (rel of relatedPosts; track rel.id) {
                <div class="related-card">
                  <span class="rel-category">{{ rel.category }}</span>
                  <h4>{{ rel.title }}</h4>
                  <a [routerLink]="['/blog', rel.id]">Read →</a>
                </div>
              }
            </div>
          </div>
        </div>
      </article>
    } @else {
      <div class="not-found">
        <div class="container">
          <h2>Article Not Found</h2>
          <p>Sorry, the article you're looking for doesn't exist.</p>
          <a routerLink="/" class="back-home">← Back to Home</a>
        </div>
      </div>
    }
  `,
  styles: [`
    .detail-page {
      padding-top: 80px;
      background: #f5f0e8;
      min-height: 100vh;
    }
    .container { max-width: 1100px; margin: 0 auto; padding: 0 1rem; }
    .detail-header {
      max-width: 800px;
      margin: 0 auto 2rem;
      padding: 2rem 0;
    }
    .header-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #9ca3af;
      margin-bottom: 1rem;
    }
    .category-badge {
      background: #c0392b;
      color: #f5f0e8;
      padding: 0.25rem 0.75rem;
      border-radius: 3px;
      font-weight: 600;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .separator { color: #ccc; }
    .detail-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.8rem;
      color: #1a1a1a;
      line-height: 1.2;
      margin-bottom: 1.5rem;
    }
    .author-row {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #1a1a1a;
      color: #f5f0e8;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Playfair Display', serif;
      font-size: 1.2rem;
    }
    .author-info h4 {
      margin: 0;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      color: #1a1a1a;
    }
    .author-info span {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.8rem;
      color: #9ca3af;
    }
    .featured-image {
      width: 100%;
      height: 400px;
      background-size: cover;
      background-position: center;
      border-radius: 12px;
      margin-bottom: 2rem;
    }
    .detail-content {
      display: grid;
      grid-template-columns: 1fr 250px;
      gap: 3rem;
      max-width: 800px;
      margin: 0 auto;
    }
    .content-body p {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      font-size: 1.15rem;
      line-height: 1.8;
      color: #333;
      margin-bottom: 1.5rem;
    }
    .content-sidebar { }
    .share-box, .tags-box {
      background: #fff;
      border-radius: 8px;
      padding: 1.25rem;
      margin-bottom: 1rem;
    }
    .share-box h4, .tags-box h4 {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #1a1a1a;
      margin-bottom: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .share-buttons { display: flex; flex-direction: column; gap: 0.5rem; }
    .share-btn {
      border: none;
      padding: 0.5rem;
      border-radius: 4px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      cursor: pointer;
      transition: opacity 0.2s;
      color: #fff;
    }
    .share-btn:hover { opacity: 0.85; }
    .twitter { background: #1da1f2; }
    .facebook { background: #4267b2; }
    .linkedin { background: #0077b5; }
    .tags-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .tag-item {
      background: #f5f0e8;
      padding: 0.3rem 0.8rem;
      border-radius: 3px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.8rem;
      color: #555;
    }
    .related-section {
      max-width: 800px;
      margin: 3rem auto 0;
      padding-top: 3rem;
      border-top: 1px solid #ddd;
    }
    .related-section h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem;
      color: #1a1a1a;
      margin-bottom: 1.5rem;
    }
    .related-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .related-card {
      background: #fff;
      padding: 1.25rem;
      border-radius: 8px;
      border: 1px solid #e0e0e0;
    }
    .rel-category {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.7rem;
      color: #c0392b;
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .related-card h4 {
      font-family: 'Playfair Display', serif;
      font-size: 1rem;
      color: #1a1a1a;
      margin: 0.5rem 0;
      line-height: 1.3;
    }
    .related-card a {
      font-family: 'DM Sans', sans-serif;
      color: #c0392b;
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .not-found {
      padding: 8rem 1rem;
      text-align: center;
    }
    .not-found h2 {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: #1a1a1a;
      margin-bottom: 0.5rem;
    }
    .not-found p {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      color: #9ca3af;
      margin-bottom: 1.5rem;
    }
    .back-home {
      color: #c0392b;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
    }
    @media (max-width: 768px) {
      .detail-title { font-size: 2rem; }
      .detail-content { grid-template-columns: 1fr; }
      .related-grid { grid-template-columns: 1fr; }
      .featured-image { height: 250px; }
    }
  `]
})
export class BlogDetailComponent implements OnInit {
  blog?: Blog;
  contentParagraphs: string[] = [];
  relatedPosts: Blog[] = [];

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.blogService.getBlogById(id).subscribe(b => {
        this.blog = b;
        if (b) {
          this.contentParagraphs = b.content.split('\n').filter(p => p.trim());
          this.blogService.getAllBlogs().subscribe(all => {
            this.relatedPosts = all
              .filter(x => x.id !== b.id && x.status === 'published')
              .slice(0, 3);
          });
        }
      });
    }
  }

  formatDate(date: Date | undefined): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
