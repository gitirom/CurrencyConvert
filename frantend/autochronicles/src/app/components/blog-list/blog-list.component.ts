import { Component, Input } from '@angular/core';
import { Blog } from '../../core/models/blog.model';
import { BlogCardComponent } from '../blog-card/blog-card.component';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [BlogCardComponent],
  template: `
    <div class="blog-list">
      @for (blog of blogs; track blog.id) {
        <app-blog-card [blog]="blog"></app-blog-card>
      } @empty {
        <div class="empty-state">
          <p>No articles found.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .blog-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 2rem;
    }
    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 4rem 1rem;
      font-family: 'Crimson Pro', 'DM Sans', sans-serif;
      color: #9ca3af;
      font-size: 1.2rem;
    }
    @media (max-width: 768px) {
      .blog-list {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class BlogListComponent {
  @Input() blogs: Blog[] = [];
}
