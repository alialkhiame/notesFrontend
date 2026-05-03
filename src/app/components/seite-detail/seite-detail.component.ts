import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SeitenService } from '../../services/seiten.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, map } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-seite-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seite-detail.component.html',
  styleUrl: './seite-detail.component.less'
})
export class SeiteDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seitenService = inject(SeitenService);

  seite = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id')),
      switchMap(id => id ? this.seitenService.getSeite(Number(id)) : of(null))
    )
  );
}
