import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Blog, BlogForm } from '../models/blog.model';

@Injectable({ providedIn: 'root' })

  // constructor(private http: HttpClient) {}

export class BlogService {
  private blogs: Blog[] = [
    {
      id: '1',
      title: 'The Birth of the Automobile: From Horseless Carriages to Modern Marvels',
      excerpt: 'Discover how the automobile revolutionized transportation and changed the world forever.',
      content: `The story of the automobile begins in the late 19th century, when inventors across Europe and America began experimenting with self-propelled vehicles. Karl Benz patented the first practical automobile powered by an internal combustion engine in 1886 — the Benz Patent-Motorwagen.

The early days were filled with innovation and competition. Gottlieb Daimler and Wilhelm Maybach were working on their own four-wheeled automobile around the same time. Meanwhile, in America, the Duryea brothers built their first gasoline-powered car in 1893.

By the turn of the 20th century, hundreds of manufacturers had entered the market. The introduction of the assembly line by Ransom Olds in 1901 and later perfected by Henry Ford with the Model T in 1908 brought automobiles to the masses. What was once a luxury for the wealthy became accessible to the middle class.

The evolution from those early horseless carriages to today's sophisticated machines spans just over 130 years — a remarkably short time for such a transformative technology.`,
      author: 'Marcus Steel',
      publishDate: new Date('2024-01-15'),
      status: 'published',
      category: 'History',
      tags: ['vintage', 'innovation', 'benz', 'ford'],
      featuredImage: 'https://plus.unsplash.com/premium_photo-1664303847960-586318f59035?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FyfGVufDB8fDB8fHww',
      readTime: 8,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      title: 'The Golden Era of Muscle Cars: American Power in the 1960s',
      excerpt: 'Explore the raw power and iconic designs that defined American automotive culture.',
      content: `The 1960s marked the golden era of American muscle cars — a time when horsepower was king and every manufacturer was racing to build the most powerful street machine.

It all started with the 1964 Pontiac GTO, widely considered the first true muscle car. Equipped with a 389 cubic inch V8 producing 325 horsepower, it captured the imagination of American youth and sparked a revolution.

Ford responded with the Mustang in 1964, creating an entirely new class — the pony car. Chevrolet followed with the Camaro in 1966, and soon every American manufacturer had their own contender in the muscle car wars.

The Dodge Charger, Plymouth Barracuda, Chevrolet Chevelle SS, and Ford Torino Cobra were just a few of the legends born in this era. With big-block V8s producing upwards of 400 horsepower, these cars defined an era of American excess and automotive passion that continues to influence car culture today.`,
      author: 'Sarah Chen',
      publishDate: new Date('2024-02-20'),
      status: 'published',
      category: 'Classic Cars',
      tags: ['muscle cars', 'ford', 'chevrolet', 'pontiac', '60s'],
      featuredImage: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800',
      readTime: 10,
      createdAt: new Date('2024-02-15'),
      updatedAt: new Date('2024-02-20')
    },
    {
      id: '3',
      title: 'The Electric Revolution: How EVs Are Reshaping the Auto Industry',
      excerpt: 'From Tesla to Rivian, discover how electric vehicles are transforming transportation.',
      content: `The electric vehicle revolution is arguably the most significant shift in the automotive industry since the introduction of the assembly line. What started with experimental prototypes has blossomed into a full-scale transformation of how we think about personal transportation.

Tesla, founded in 2003, proved that electric cars could be desirable, high-performing, and profitable. The Model S, introduced in 2012, shattered the myth that electric cars were slow and boring. With a 0-60 mph time of 2.3 seconds in its Performance variant, it out-accelerated most gasoline sports cars.

Today, every major manufacturer has committed to electrification. General Motors plans to go all-electric by 2035. Volvo aims to sell only electric cars by 2030. The infrastructure is growing too — charging networks are expanding rapidly across the globe.

The environmental benefits are clear, but the performance benefits are equally compelling. Electric motors deliver instant torque, making EVs incredibly responsive. As battery technology improves and costs decrease, the electric revolution shows no signs of slowing down.`,
      author: 'James Rivera',
      publishDate: new Date('2024-03-10'),
      status: 'published',
      category: 'Electric',
      tags: ['electric', 'tesla', 'ev', 'sustainability'],
      featuredImage: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
      readTime: 12,
      createdAt: new Date('2024-03-05'),
      updatedAt: new Date('2024-03-10')
    },
    {
      id: '4',
      title: 'Le Mans: The World\'s Most Grueling Endurance Race',
      excerpt: '24 hours of racing, legendary rivalries, and technological innovation on the track.',
      content: `The 24 Hours of Le Mans is more than just a race — it's a test of endurance, engineering, and human will. Held annually near the town of Le Mans, France, this legendary race has been running since 1923, making it the oldest active endurance race in the world.

The concept is simple yet brutal: teams of three drivers each must cover as much distance as possible in 24 hours. The circuit is a combination of closed public roads and a dedicated race track, featuring the famous Mulsanne Straight where cars can reach speeds over 250 mph.

Le Mans has been the birthplace of countless innovations: disc brakes, ABS, aerodynamic wings, and hybrid powertrains all proved themselves here before reaching production cars. The race has also seen legendary rivalries — Ford vs Ferrari in the 1960s remains one of the greatest stories in motorsport history.

Today, Le Mans continues to push the boundaries with the Hypercar class, featuring hybrid prototypes from Ferrari, Porsche, Toyota, and Peugeot. The race remains the ultimate test of speed, efficiency, and reliability.`,
      author: 'Marcus Steel',
      publishDate: new Date('2024-04-05'),
      status: 'published',
      category: 'Racing',
      tags: ['le mans', 'endurance', 'racing', 'ford', 'ferrari'],
      featuredImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhcnxlbnwwfHwwfHx8MA%3D%3D',
      readTime: 9,
      createdAt: new Date('2024-04-01'),
      updatedAt: new Date('2024-04-05')
    },
    {
      id: '5',
      title: 'Porsche 911: The Icon That Defied Convention',
      excerpt: 'How a rear-engine sports car became the gold standard of performance vehicles.',
      content: `When the Porsche 911 was introduced in 1963, few could have predicted that it would become one of the most enduring sports car designs in history. Against conventional wisdom, Porsche placed the engine behind the rear axle — a configuration that should have made the car unstable and difficult to drive.

Instead, the 911 became legendary. The distinctive silhouette, the air-cooled flat-six engine wailing behind you, and the unique handling characteristics created a cult following that spans generations. Every iteration — from the 911T to the 911 Turbo S — has maintained the essential character while incorporating modern technology.

The 911 has also been remarkably successful in motorsport. From rally stages to road courses, the 911 has won everywhere. The 911 GT3 RS, 911 RSR, and 911 Dakar are just a few examples of how Porsche continues to evolve this icon.

Today, the 911 remains the benchmark against which all sports cars are measured. It's a testament to the power of a singular vision executed with unwavering commitment to excellence.`,
      author: 'Sarah Chen',
      publishDate: new Date('2024-05-12'),
      status: 'published',
      category: 'Brands',
      tags: ['porsche', '911', 'sports car', 'german'],
      featuredImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
      readTime: 11,
      createdAt: new Date('2024-05-08'),
      updatedAt: new Date('2024-05-12')
    },
    {
      id: '6',
      title: 'Draft: The Future of Autonomous Driving',
      excerpt: 'Exploring the technology and challenges behind self-driving cars.',
      content: `Autonomous driving technology promises to revolutionize transportation once again. From sensor suites to AI decision-making, the complexity of building a self-driving car is immense.

This article is a work in progress...`,
      author: 'James Rivera',
      status: 'draft',
      category: 'Technology',
      tags: ['autonomous', 'ai', 'future', 'self-driving'],
      featuredImage: '',
      readTime: 6,
      createdAt: new Date('2024-06-01'),
      updatedAt: new Date('2024-06-01')
    }
  ];


  private baseUrl = 'http://localhost:8080/api/users';


  // getUsers(): Observable<string[]> {
  //   return this.get<string[]>(this.baseUrl);
  // }


  getAllBlogs(): Observable<Blog[]> {
    return of([...this.blogs]).pipe(delay(100));
  }

  getBlogById(id: string): Observable<Blog | undefined> {
    const blog = this.blogs.find(b => b.id === id);
    return of(blog ? { ...blog } : undefined).pipe(delay(100));
  }

  createBlog(form: BlogForm): Observable<Blog> {
    const newBlog: Blog = {
      ...form,
      id: (Date.now()).toString(),
      publishDate: form.status === 'published' ? new Date() : undefined,
      readTime: Math.max(1, Math.ceil(form.content.split(/\s+/).length / 200)),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.blogs.push(newBlog);
    return of({ ...newBlog }).pipe(delay(100));
  }

  updateBlog(id: string, form: BlogForm): Observable<Blog> {
    const index = this.blogs.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Blog not found');
    this.blogs[index] = {
      ...this.blogs[index],
      ...form,
      id,
      publishDate: form.status === 'published' && !this.blogs[index].publishDate
        ? new Date() : this.blogs[index].publishDate,
      readTime: Math.max(1, Math.ceil(form.content.split(/\s+/).length / 200)),
      updatedAt: new Date()
    };
    return of({ ...this.blogs[index] }).pipe(delay(100));
  }

  deleteBlog(id: string): Observable<void> {
    const index = this.blogs.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Blog not found');
    this.blogs.splice(index, 1);
    return of(undefined).pipe(delay(100));
  }
}
