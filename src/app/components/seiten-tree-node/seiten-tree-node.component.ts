import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SeitenTitleDto } from '../../models/seiten.model';

@Component({
  selector: 'app-seiten-tree-node',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './seiten-tree-node.component.html',
  styleUrl: './seiten-tree-node.component.less'
})
export class SeitenTreeNodeComponent {
  @Input({ required: true }) node!: SeitenTitleDto;
  expanded = signal(false);

  toggle() {
    this.expanded.update(v => !v);
  }
}
