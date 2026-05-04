import {Component, inject, Signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SeitenService } from '../../services/seiten.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, map } from 'rxjs/operators';
import { of } from 'rxjs';
import {SeiteDto} from '../../models/seiten.model';

@Component({
  selector: 'app-seite-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seite-detail.component.html',
  styleUrl: './seite-detail.component.css'
})
export class SeiteDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seitenService = inject(SeitenService);

  seite:Signal<SeiteDto|null|undefined> = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id')),
      switchMap(id => id ? this.seitenService.getSeite(Number(id)) : of(null))
    )
  );
}
