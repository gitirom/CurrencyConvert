import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { Blog, BlogForm } from '../../core/models/blog.model';

@Component({
  selector: 'app-blog-editor',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="editor-page">
      <div class="container">
        <div class="editor-header">
          <h1>{{ isNew ? 'New Blog Post' : 'Edit Blog Post' }}</h1>
          <a routerLink="/manage" class="back-link">← Back to Manage</a>
        </div>

        <form (ngSubmit)="onSubmit()" class="editor-form">
          <div class="form-row">
            <div class="form-group">
              <label for="title">Title</label>
              <input type="text" id="title" [(ngModel)]="blog.title" name="title" placeholder="Enter an engaging title..." required />
            </div>
            <div class="form-group">
              <label for="author">Author</label>
              <input type="text" id="author" [(ngModel)]="blog.author" name="author" placeholder="Author name" required />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="category">Category</label>
              <select id="category" [(ngModel)]="blog.category" name="category" required>
                <option value="">Select category...</option>
                <option value="History">History</option>
                <option value="Classic Cars">Classic Cars</option>
                <option value="Racing">Racing</option>
                <option value="Electric">Electric</option>
                <option value="Motorsport">Motorsport</option>
                <option value="Brands">Brands</option>
                <option value="Technology">Technology</option>
              </select>
            </div>
            <div class="form-group">
              <label for="status">Status</label>
              <select id="status" [(ngModel)]="blog.status" name="status" required>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label for="excerpt">Excerpt</label>
            <textarea id="excerpt" [(ngModel)]="blog.excerpt" name="excerpt" rows="2" placeholder="A brief summary of the article..." required></textarea>
          </div>

          <div class="form-group">
            <label for="tags">Tags <span class="hint">(comma-separated)</span></label>
            <input type="text" id="tags" [(ngModel)]="tagsInput" name="tags" placeholder="e.g. vintage, classic, racing" />
          </div>

          <div class="form-group">
            <label for="featuredImage">Featured Image URL</label>
            <input type="text" id="featuredImage" [(ngModel)]="blog.featuredImage" name="featuredImage" placeholder="https://images.unsplash.com/..." />
          </div>

          <div class="form-group">
            <label for="content">Content</label>
            <textarea id="content" [(ngModel)]="blog.content" name="content" rows="16" placeholder="Write your article content here..." required></textarea>
            <span class="char-count">{{ blog.content.length }} characters · ~{{ readTime }} min read</span>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn-primary">{{ isNew ? 'Publish Post' : 'Update Post' }}</button>
            <button type="button" class="btn-secondary" (click)="saveDraft()" *ngIf="blog.status !== 'draft'">Save as Draft</button>
            <a routerLink="/manage" class="btn-cancel">Cancel</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .editor-page {
      padding: 6rem 1rem 4rem;
      min-height: 100vh;
      background: #f5f0e8;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .editor-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
    }
    h1 {
      font-family: 'Playfair Display', serif;
      color: #1a1a1a;
      font-size: 2rem;
      margin: 0;
    }
    .back-link {
      font-family: 'DM Sans', sans-serif;
      color: #c0392b;
      text-decoration: none;
      font-size: 0.9rem;
    }
    .back-link:hover { text-decoration: underline; }
    .editor-form {
      background: #fff;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.85rem;
      color: #1a1a1a;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .hint {
      font-weight: 400;
      text-transform: none;
      color: #9ca3af;
      letter-spacing: 0;
    }
    input, select, textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      font-size: 1rem;
      color: #1a1a1a;
      transition: border-color 0.2s;
      background: #fff;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #c0392b;
    }
    textarea { resize: vertical; font-size: 1.05rem; line-height: 1.7; }
    .char-count {
      display: block;
      text-align: right;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.8rem;
      color: #9ca3af;
      margin-top: 0.5rem;
    }
    .form-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-top: 1rem;
    }
    .btn-primary {
      background: #c0392b;
      color: #f5f0e8;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 6px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn-primary:hover { background: #a93226; }
    .btn-secondary {
      background: transparent;
      color: #c0392b;
      border: 1px solid #c0392b;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.2s, color 0.2s;
    }
    .btn-secondary:hover { background: #c0392b; color: #f5f0e8; }
    .btn-cancel {
      color: #9ca3af;
      text-decoration: none;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem;
    }
    .btn-cancel:hover { color: #1a1a1a; }
    @media (max-width: 768px) {
      .form-row { grid-template-columns: 1fr; gap: 0; }
      .editor-form { padding: 1.25rem; }
    }
  `]
})
export class BlogEditorComponent implements OnInit {
  blog: BlogForm = {
    title: '',
    content: '',
    excerpt: '',
    author: '',
    status: 'draft',
    category: '',
    tags: [],
    featuredImage: ''
  };
  tagsInput = '';
  isNew = true;
  readTime = 0;

  private blogId?: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isNew = false;
      this.blogId = id;
      this.blogService.getBlogById(id).subscribe(b => {
        if (b) {
          this.blog = {
            title: b.title,
            content: b.content,
            excerpt: b.excerpt,
            author: b.author,
            status: b.status,
            category: b.category,
            tags: b.tags,
            featuredImage: b.featuredImage || ''
          };
          this.tagsInput = b.tags.join(', ');
          this.readTime = b.readTime;
        }
      });
    }
  }

  onSubmit(): void {
    this.prepareBlog();
    if (this.isNew) {
      this.blogService.createBlog(this.blog).subscribe(() => {
        this.router.navigate(['/manage']);
      });
    } else if (this.blogId) {
      this.blogService.updateBlog(this.blogId, this.blog).subscribe(() => {
        this.router.navigate(['/manage']);
      });
    }
  }

  saveDraft(): void {
    this.blog.status = 'draft';
    this.prepareBlog();
    if (this.isNew) {
      this.blogService.createBlog(this.blog).subscribe(() => {
        this.router.navigate(['/manage']);
      });
    } else if (this.blogId) {
      this.blogService.updateBlog(this.blogId, this.blog).subscribe(() => {
        this.router.navigate(['/manage']);
      });
    }
  }

  private prepareBlog(): void {
    this.blog.tags = this.tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);
    this.readTime = Math.max(1, Math.ceil(this.blog.content.split(/\s+/).length / 200));
  }
}
