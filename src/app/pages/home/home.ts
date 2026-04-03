import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BiodataService } from '../../services/biodata.service';
import { EditableDirective } from '../../directives/editable'; // adjust path if needed

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, EditableDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private svc = inject(BiodataService);

  info     = signal<any>(null);
  skills   = signal<any>(null);
  hobbies  = signal<string[]>([]);
  college  = signal<any>(null);
  seniHigh = signal<any>(null);
  elemntry = signal<any>(null);
  gaisano  = signal<any>(null);
  chowking = signal<any>(null);
  burger   = signal<any>(null);
  loading  = signal(true);

  private roles = ['Frontend Developer', 'IT Student', 'Service Crew'];
  private ri = 0;
  private ci = 0;
  private deleting = false;
  private timer: any;

  allChips = [
    { label: 'Flutter', cls: 'chip chip--flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
    { label: 'Dart',    cls: 'chip chip--dart',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
    { label: 'Laravel', cls: 'chip chip--laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
    { label: 'PHP',     cls: 'chip chip--php',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
    { label: 'Angular', cls: 'chip chip--angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
    { label: 'MySQL',   cls: 'chip chip--mysql',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { label: 'Figma',   cls: 'chip chip--figma',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { label: 'UI/UX',   cls: 'chip chip--uiux',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg' },
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  ngOnInit() {
    Promise.all([
      this.svc.getProfile().toPromise(),
      this.svc.getSkills().toPromise(),
      this.svc.getHobbies().toPromise(),
      this.svc.getCollege().toPromise(),
      this.svc.getSeniorHigh().toPromise(),
      this.svc.getElementary().toPromise(),
      this.svc.getGaisano().toPromise(),
      this.svc.getChowking().toPromise(),
      this.svc.getMinuteBurger().toPromise(),
    ]).then(([profile, skills, hobbies, college, seniorHigh, elementary, gaisano, chowking, burger]) => {
      this.info.set(profile.data.personal_information);
      this.skills.set(skills.data.skills);
      this.hobbies.set(hobbies.data.hobbies);
      this.college.set(college.data);
      this.seniHigh.set(seniorHigh.data);
      this.elemntry.set(elementary.data);
      this.gaisano.set(gaisano.data);
      this.chowking.set(chowking.data);
      this.burger.set(burger.data);
      this.loading.set(false);
      setTimeout(() => this.startTyping(), 300);
    }).catch(err => {
      console.error('API Error:', err);
      this.loading.set(false);
    });
  }

  private startTyping() {
    const el = document.getElementById('typed-role');
    if (!el) return;
    const word = this.roles[this.ri];
    if (!this.deleting) {
      el.textContent = word.slice(0, ++this.ci);
      if (this.ci === word.length) {
        this.deleting = true;
        this.timer = setTimeout(() => this.startTyping(), 1800);
        return;
      }
      this.timer = setTimeout(() => this.startTyping(), 80);
    } else {
      el.textContent = word.slice(0, --this.ci);
      if (this.ci === 0) {
        this.deleting = false;
        this.ri = (this.ri + 1) % this.roles.length;
        this.timer = setTimeout(() => this.startTyping(), 300);
        return;
      }
      this.timer = setTimeout(() => this.startTyping(), 40);
    }
  }

  ngOnDestroy() {
    clearTimeout(this.timer);
  }
}