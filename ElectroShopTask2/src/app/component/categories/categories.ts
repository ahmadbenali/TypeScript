import { Component , signal} from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  loading = signal(true);
  categories = signal<{ name: string; description: string }[]>([]);

  ngOnInit() {
    
    setTimeout(() => {
      this.categories.set([
        { name: 'Electronics', description: 'Discover the latest electronics.' },
        { name: 'Accessories', description: 'Find accessories for your devices.' },
      ]);
      this.loading.set(false);
    }, 1000);
  }
}
