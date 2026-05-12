import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BlogService } from '../../core/services/blog.service';
import { Blog } from '../../core/models/blog.model';
import { BlogListComponent } from '../../components/blog-list/blog-list.component';
import { HeroComponent } from '../../components/hero/hero.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [FormsModule, BlogListComponent, HeroComponent],
  template: `
    <app-hero></app-hero>

    <section class="featured-section" id="featured">
      <div class="container">
        <div class="section-header">
          <h2>Featured Stories</h2>
          <p>Handpicked automotive tales from our editors</p>
        </div>
        <app-blog-list [blogs]="featuredBlogs"></app-blog-list>
      </div>
    </section>

    <section class="all-posts-section">
      <div class="container">
        <div class="section-header">
          <h2>All Articles</h2>
          <div class="filters">
            <button
              class="filter-btn"
              [class.active]="activeFilter === ''"
              (click)="setFilter('')"
            >All</button>
            @for (cat of categories; track cat) {
              <button
                class="filter-btn"
                [class.active]="activeFilter === cat"
                (click)="setFilter(cat)"
              >{{ cat }}</button>
            }
          </div>
        </div>
        <div class="search-row">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            placeholder="Search articles..."
            class="search-input"
          />
        </div>
        <app-blog-list [blogs]="filteredBlogs"></app-blog-list>
      </div>
    </section>

    <section class="tags-section">
      <div class="container">
        <div class="section-header">
          <h2>Trending Tags</h2>
        </div>
        <div class="tags-cloud">
          @for (t of allTags; track t) {
            <a
              class="tag-pill"
              [class.active]="activeFilter === t"
              (click)="setFilter(t)"
            >{{ t }}</a>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
    section { padding: 4rem 0; }
    .featured-section { background: #f5f0e8; }
    .all-posts-section { background: #fff; }
    .tags-section { background: #f5f0e8; }
    .section-header {
      margin-bottom: 2rem;
    }
    .section-header h2 {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: #1a1a1a;
      margin-bottom: 0.5rem;
    }
    .section-header p {
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      color: #9ca3af;
      font-size: 1.05rem;
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    .filter-btn {
      background: transparent;
      border: 1px solid #ddd;
      border-radius: 20px;
      padding: 0.4rem 1rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #555;
      cursor: pointer;
      transition: all 0.2s;
    }
    .filter-btn:hover, .filter-btn.active {
      background: #c0392b;
      border-color: #c0392b;
      color: #f5f0e8;
    }
    .search-row { margin-bottom: 2rem; }
    .search-input {
      width: 100%;
      max-width: 500px;
      padding: 0.75rem 1rem;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s;
    }
    .search-input:focus { border-color: #c0392b; }
    .tags-cloud {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .tag-pill {
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 20px;
      padding: 0.5rem 1.2rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #555;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
    }
    .tag-pill:hover, .tag-pill.active {
      background: #1a1a1a;
      border-color: #1a1a1a;
      color: #f5f0e8;
    }
    @media (max-width: 768px) {
      section { padding: 2.5rem 0; }
      .section-header h2 { font-size: 1.5rem; }
    }
  `]
})
export class LandingComponent implements OnInit {
  allBlogs: Blog[] = [];
  featuredBlogs: Blog[] = [];
  filteredBlogs: Blog[] = [];
  categories: string[] = [];
  allTags: string[] = [];
  activeFilter = '';
  searchQuery = '';

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getAllBlogs().subscribe(blogs => {
      this.allBlogs = blogs.filter(b => b.status === 'published');
      this.featuredBlogs = this.allBlogs.slice(0, 3);
      this.filteredBlogs = [...this.allBlogs];
      this.categories = [...new Set(blogs.map(b => b.category))];
      this.allTags = [...new Set(blogs.flatMap(b => b.tags))];
    });
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  private applyFilters(): void {
    let blogs = [...this.allBlogs];
    if (this.activeFilter) {
      blogs = blogs.filter(b =>
        b.category === this.activeFilter ||
        b.tags.includes(this.activeFilter)
      );
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      blogs = blogs.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    this.filteredBlogs = blogs;
  }
}
