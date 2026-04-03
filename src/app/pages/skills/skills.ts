import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BiodataService } from '../../services/biodata.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent implements OnInit {
  private svc = inject(BiodataService);
  skills = signal<any[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.svc.getSkills().subscribe({
      next: d => { this.skills.set(Array.isArray(d) ? d : d.skills ?? []); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}