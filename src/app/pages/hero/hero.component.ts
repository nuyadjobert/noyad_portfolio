import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditableDirective } from '../../directives/editable';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, EditableDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  @Input() info: any = null;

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
}