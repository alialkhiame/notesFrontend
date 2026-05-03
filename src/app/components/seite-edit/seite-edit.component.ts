import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SeitenService } from '../../services/seiten.service';
import { CreateSeiteRequestDto } from '../../models/seiten.model';

@Component({
  selector: 'app-seite-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seite-edit.component.html',
  styleUrl: './seite-edit.component.less'
})
export class SeiteEditComponent {
  private readonly seitenService = inject(SeitenService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  title = signal('');
  text = signal('');
  parentId = 0;

  constructor() {
    this.route.queryParams.subscribe(params => {
      this.parentId = Number(params['parentId'] || 0);
    });
  }

  save() {
    const request: CreateSeiteRequestDto = {
      title: this.title(),
      text: this.text(),
      parentId: this.parentId
    };

    this.seitenService.createSeite(request).subscribe({
      next: (newTitle) => {
        // Redirect to the newly created page
        this.router.navigate(['/seiten', newTitle.seitenId]);
        // Note: The sidebar might need a refresh. In a real app we'd use a shared service or store.
        // For now, let's assume the user can refresh or we trigger it somehow.
        // Since we are using signals and simple services, maybe we can just reload.
        window.location.reload(); // Simple way to refresh the whole tree
      },
      error: (err) => {
        console.error('Error creating page', err);
        alert('Failed to create page');
      }
    });
  }

  cancel() {
    if (this.parentId > 0) {
      this.router.navigate(['/seiten', this.parentId]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
