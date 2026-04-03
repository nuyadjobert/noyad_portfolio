import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditableDirective } from '../../directives/editable';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule, EditableDirective],
  templateUrl: './work.component.html',
})
export class WorkComponent {
  @Input() gaisano: any = null;
  @Input() chowking: any = null;
  @Input() burger: any = null;

  get jobs() {
    return [this.gaisano, this.chowking, this.burger];
  }
}