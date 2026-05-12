import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { Blog } from '../../core/models/blog.model';

@Component({
  selector: 'app-blog-manage',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="manage-page">
      <div class="container">
        <div class="manage-header">
          <div>
            <h1>Blog Management</h1>
            <p class="subtitle">{{ blogs.length }} total posts</p>
          </div>
          <a routerLink="/manage/new" class="btn-primary">
            + New Post
          </a>
        </div>

        <div class="filter-bar">
          <button
            class="tab-btn"
            [class.active]="statusFilter === ''"
            (click)="statusFilter = ''; filterBlogs()"
          >All ({{ blogs.length }})</button>
          <button
            class="tab-btn"
            [class.active]="statusFilter === 'published'"
            (click)="statusFilter = 'published'; filterBlogs()"
          >Published ({{ publishedCount }})</button>
          <button
            class="tab-btn"
            [class.active]="statusFilter === 'draft'"
            (click)="statusFilter = 'draft'; filterBlogs()"
          >Drafts ({{ draftCount }})</button>
          <button
            class="tab-btn"
            [class.active]="statusFilter === 'archived'"
            (click)="statusFilter = 'archived'; filterBlogs()"
          >Archived ({{ archivedCount }})</button>
        </div>

        <div class="table-wrapper">
          <table class="blog-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (blog of filteredBlogs; track blog.id) {
                <tr>
                  <td class="title-cell">
                    <a [routerLink]="['/blog', blog.id]" class="title-link">{{ blog.title }}</a>
                    <span class="desc-preview">{{ blog.excerpt }}</span>
                  </td>
                  <td>{{ blog.author }}</td>
                  <td><span class="cat-badge">{{ blog.category }}</span></td>
                  <td><span class="status-badge" [class]="blog.status">{{ blog.status }}</span></td>
                  <td class="date-cell">{{ formatDate(blog.updatedAt) }}</td>
                  <td class="actions-cell">
                    <a [routerLink]="['/manage/edit', blog.id]" class="action-btn edit" title="Edit">✎</a>
                    <button (click)="deleteBlog(blog)" class="action-btn delete" title="Delete">✕</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
          @if (filteredBlogs.length === 0) {
            <div class="empty-table">
              <p>No posts found. <a routerLink="/manage/new">Create one now →</a></p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .manage-page {
      padding: 6rem 1rem 4rem;
      min-height: 100vh;
      background: #f5f0e8;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    .manage-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    h1 {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: #1a1a1a;
      margin: 0;
    }
    .subtitle {
      font-family: 'DM Sans', sans-serif;
      color: #9ca3af;
      font-size: 0.9rem;
      margin-top: 0.25rem;
    }
    .btn-primary {
      background: #c0392b;
      color: #f5f0e8;
      padding: 0.7rem 1.5rem;
      border-radius: 6px;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.9rem;
      transition: background 0.2s;
    }
    .btn-primary:hover { background: #a93226; }
    .filter-bar {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }
    .tab-btn {
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 6px;
      padding: 0.5rem 1rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #555;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn:hover { border-color: #c0392b; color: #c0392b; }
    .tab-btn.active { background: #1a1a1a; color: #f5f0e8; border-color: #1a1a1a; }
    .table-wrapper {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      overflow: hidden;
    }
    .blog-table {
      width: 100%;
      border-collapse: collapse;
    }
    thead {
      background: #1a1a1a;
    }
    th {
      padding: 1rem;
      text-align: left;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.8rem;
      color: #9ca3af;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    td {
      padding: 1rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem;
      color: #333;
      border-top: 1px solid #f0f0f0;
    }
    .title-cell { max-width: 350px; }
    .title-link {
      display: block;
      font-weight: 600;
      color: #1a1a1a;
      text-decoration: none;
      margin-bottom: 0.25rem;
    }
    .title-link:hover { color: #c0392b; }
    .desc-preview {
      display: block;
      font-size: 0.8rem;
      color: #9ca3af;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cat-badge {
      background: #f0f0f0;
      padding: 0.25rem 0.6rem;
      border-radius: 3px;
      font-size: 0.8rem;
      color: #555;
    }
    .status-badge {
      padding: 0.25rem 0.7rem;
      border-radius: 3px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    .status-badge.published { background: #e8f8f0; color: #27ae60; }
    .status-badge.draft { background: #fef5e7; color: #f39c12; }
    .status-badge.archived { background: #f0f0f0; color: #7f8c8d; }
    .date-cell { color: #9ca3af; font-size: 0.85rem; }
    .actions-cell { display: flex; gap: 0.5rem; }
    .action-btn {
      width: 32px;
      height: 32px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
      text-decoration: none;
    }
    .action-btn.edit {
      background: #e8f4fd;
      color: #2980b9;
    }
    .action-btn.edit:hover { background: #d4eaf7; }
    .action-btn.delete {
      background: #fde8e8;
      color: #c0392b;
    }
    .action-btn.delete:hover { background: #f5d0d0; }
    .empty-table {
      padding: 3rem;
      text-align: center;
      font-family: 'DM Sans', sans-serif;
      color: #9ca3af;
    }
    .empty-table a {
      color: #c0392b;
      text-decoration: none;
      font-weight: 600;
    }
    @media (max-width: 768px) {
      .manage-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
      .blog-table { font-size: 0.8rem; }
      th, td { padding: 0.5rem; }
      .desc-preview { display: none; }
    }
  `]
})
export class BlogManageComponent implements OnInit {
  blogs: Blog[] = [];
  filteredBlogs: Blog[] = [];
  statusFilter = '';
  publishedCount = 0;
  draftCount = 0;
  archivedCount = 0;

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  private loadBlogs(): void {
    this.blogService.getAllBlogs().subscribe(b => {
      this.blogs = b.sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
      this.publishedCount = b.filter(x => x.status === 'published').length;
      this.draftCount = b.filter(x => x.status === 'draft').length;
      this.archivedCount = b.filter(x => x.status === 'archived').length;
      this.filterBlogs();
    });
  }

  filterBlogs(): void {
    if (!this.statusFilter) {
      this.filteredBlogs = [...this.blogs];
    } else {
      this.filteredBlogs = this.blogs.filter(b => b.status === this.statusFilter);
    }
  }

  deleteBlog(blog: Blog): void {
    if (confirm(`Are you sure you want to delete "${blog.title}"?`)) {
      this.blogService.deleteBlog(blog.id).subscribe(() => {
        this.loadBlogs();
      });
    }
  }

  formatDate(date: Date | undefined): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
