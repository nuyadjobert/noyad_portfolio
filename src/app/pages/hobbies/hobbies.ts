import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BiodataService } from '../../services/biodata.service';

@Component({
  selector: 'app-hobbies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.scss'
})
export class HobbiesComponent implements OnInit {
  private svc = inject(BiodataService);
  hobbies = signal<any[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.svc.getHobbies().subscribe({
      next: d => { this.hobbies.set(Array.isArray(d) ? d : d.hobbies ?? []); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}