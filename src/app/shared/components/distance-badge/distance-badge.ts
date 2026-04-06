import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DistancePipe } from '../../pipes/distance.pipe';

@Component({
  selector: 'app-distance-badge',
  imports: [MatIconModule, DistancePipe],
  templateUrl: './distance-badge.html',
  styleUrl: './distance-badge.scss',
})
export class DistanceBadge {
  readonly distanceM = input.required<number>();
}
