import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeitenService } from '../../services/seiten.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { SeitenTreeNodeComponent } from '../seiten-tree-node/seiten-tree-node.component';

@Component({
  selector: 'app-seiten-list',
  standalone: true,
  imports: [CommonModule, SeitenTreeNodeComponent, RouterLink],
  templateUrl: './seiten-list.component.html',
  styleUrl: './seiten-list.component.less'
})
export class SeitenListComponent {
  private readonly seitenService = inject(SeitenService);

  seitenTitleTree = toSignal(this.seitenService.getSeitenTitles(), { initialValue: [] });
}
