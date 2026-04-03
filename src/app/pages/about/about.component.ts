import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditableDirective } from '../../directives/editable';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, EditableDirective],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  @Input() info: any = null;
}