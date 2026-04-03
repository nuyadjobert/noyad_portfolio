import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditableDirective } from '../../directives/editable';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, EditableDirective],
  templateUrl: './education.component.html',
})
export class EducationComponent {
  @Input() college: any = null;
  @Input() seniHigh: any = null;
  @Input() elemntry: any = null;
}