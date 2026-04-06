import { Component, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { WorkerSkill, WORKER_SKILL_LABELS } from '../../../domains/workers/models/worker.model';

@Component({
  selector: 'app-skill-chip',
  imports: [MatChipsModule],
  templateUrl: './skill-chip.html',
  styleUrl: './skill-chip.scss',
})
export class SkillChip {
  readonly skill = input.required<WorkerSkill>();
  protected readonly labels = WORKER_SKILL_LABELS;
}
