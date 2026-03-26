import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicService, Album, Song } from '../../services/music.service';

@Component({
  selector: 'app-albums',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <h1>Álbumes</h1>
        <p>Organiza tu música por álbumes</p>
      </div>
      <button (click)="showCreateForm = !showCreateForm" class="btn-primary">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        {{ showCreateForm ? 'Cancelar' : 'Crear' }}
      </button>
    </div>

    <div *ngIf="showCreateForm" class="form-card">
      <h3>Nuevo Álbum</h3>
      <form (ngSubmit)="createAlbum()">
        <div class="form-row">
          <input [(ngModel)]="newAlbum.title" name="title" placeholder="Título del álbum" required>
          <input [(ngModel)]="newAlbum.artist" name="artist" placeholder="Artista" required>
        </div>
        <input [(ngModel)]="newAlbum.description" name="description" placeholder="Descripción">
        <input [(ngModel)]="newAlbum.coverUrl" name="coverUrl" placeholder="URL de portada">
        <button type="submit" class="btn-success">Crear</button>
      </form>
    </div>

    <div class="albums-grid">
      <div *ngFor="let album of albums" class="album-card">
        <div class="cover-wrapper" (click)="selectAlbum(album)">
          <img [src]="album.coverUrl || 'https://placehold.co/200x200/1e1e1e/10b981?text=💿'" alt="cover" class="album-cover">
          <div class="play-overlay">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
        <div class="album-info">
          <h4>{{ album.title }}</h4>
          <p class="artist">{{ album.artist }}</p>
          <p *ngIf="album.songs && album.songs.length > 0" class="count">{{ album.songs.length }} canciones</p>
        </div>
        <div class="album-actions">
          <button (click)="selectAlbum(album)" class="btn-icon" title="Ver">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <button (click)="editAlbum(album)" class="btn-icon" title="Editar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button (click)="deleteAlbum(album.id!)" class="btn-icon btn-danger" title="Eliminar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div *ngIf="selectedAlbum" class="modal-overlay" (click)="selectedAlbum = null">
      <div class="modal" (click)="$event.stopPropagation()">
        <button class="modal-close" (click)="selectedAlbum = null">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div class="modal-header">
          <img [src]="selectedAlbum.coverUrl || 'https://placehold.co/200x200/1e1e1e/10b981?text=💿'" alt="cover" class="modal-cover">
          <div class="modal-info">
            <h2>{{ selectedAlbum.title }}</h2>
            <p class="artist">{{ selectedAlbum.artist }}</p>
            <p *ngIf="selectedAlbum.description" class="description">{{ selectedAlbum.description }}</p>
            <p class="count">{{ selectedAlbum.songs?.length || 0 }} canciones</p>
          </div>
        </div>

        <div class="songs-list">
          <div *ngFor="let song of selectedAlbum.songs; let i = index" class="song-item">
            <span class="song-number">{{ i + 1 }}</span>
            <div class="song-details">
              <span class="song-title">{{ song.title }}</span>
              <span class="song-artist">{{ song.artist }}</span>
            </div>
            <button (click)="removeSongFromAlbum(song)" class="btn-remove" title="Quitar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div *ngIf="!selectedAlbum.songs?.length" class="empty-list">
            <p>No hay canciones en este álbum</p>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="!albums.length && !showCreateForm" class="empty-state">
      <div class="empty-icon">💿</div>
      <h3>No hay álbumes</h3>
      <p>Crea tu primer álbum para organizar tu música</p>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }

    .header-content h1 {
      font-size: 32px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .header-content p {
      color: var(--text-muted);
      font-size: 14px;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: var(--accent);
      color: var(--bg-primary);
      font-weight: 600;
      font-size: 14px;
      border-radius: var(--radius-sm);
      transition: all 0.2s ease;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
    }

    .form-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      margin-bottom: 24px;
    }

    .form-card h3 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .form-card input {
      width: 100%;
      padding: 12px 16px;
      background: var(--bg-tertiary);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      color: var(--text-primary);
      font-size: 14px;
      margin-bottom: 12px;
      transition: border-color 0.2s;
    }

    .form-card input:focus {
      outline: none;
      border-color: var(--accent);
    }

    .btn-success {
      padding: 10px 20px;
      background: var(--accent);
      color: var(--bg-primary);
      font-weight: 600;
      border-radius: var(--radius-sm);
    }

    .albums-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 24px;
    }

    .album-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      transition: all 0.2s ease;
    }

    .album-card:hover {
      border-color: var(--text-muted);
      transform: translateY(-2px);
    }

    .cover-wrapper {
      position: relative;
      border-radius: var(--radius-sm);
      overflow: hidden;
      margin-bottom: 12px;
      cursor: pointer;
    }

    .album-cover {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      display: block;
    }

    .play-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.2s;
      color: white;
    }

    .cover-wrapper:hover .play-overlay {
      opacity: 1;
    }

    .album-info h4 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .album-info .artist {
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 2px;
    }

    .album-info .count {
      font-size: 12px;
      color: var(--text-muted);
    }

    .album-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }

    .btn-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      transition: all 0.2s;
    }

    .btn-icon:hover {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    .btn-icon.btn-danger:hover {
      color: #ef4444;
    }

    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
    }

    .modal {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      width: 100%;
      max-width: 500px;
      max-height: 80vh;
      overflow-y: auto;
      position: relative;
    }

    .modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-tertiary);
      border-radius: 50%;
      color: var(--text-secondary);
      z-index: 10;
      transition: all 0.2s;
    }

    .modal-close:hover {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    .modal-header {
      display: flex;
      gap: 20px;
      padding: 24px;
      border-bottom: 1px solid var(--border);
    }

    .modal-cover {
      width: 120px;
      height: 120px;
      object-fit: cover;
      border-radius: var(--radius-sm);
    }

    .modal-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .modal-info h2 {
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .modal-info .artist {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 8px;
    }

    .modal-info .description {
      font-size: 13px;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .modal-info .count {
      font-size: 12px;
      color: var(--accent);
    }

    .songs-list {
      padding: 16px;
    }

    .song-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: var(--radius-sm);
      transition: background 0.2s;
    }

    .song-item:hover {
      background: var(--bg-tertiary);
    }

    .song-number {
      width: 24px;
      font-size: 13px;
      color: var(--text-muted);
      text-align: center;
    }

    .song-details {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .song-title {
      font-size: 14px;
      font-weight: 500;
    }

    .song-artist {
      font-size: 12px;
      color: var(--text-muted);
    }

    .btn-remove {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      color: var(--text-muted);
      border-radius: 4px;
      transition: all 0.2s;
    }

    .btn-remove:hover {
      background: var(--bg-card);
      color: #ef4444;
    }

    .empty-list {
      text-align: center;
      padding: 32px;
      color: var(--text-muted);
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: var(--text-muted);
      font-size: 14px;
    }
  `]
})
export class AlbumsComponent implements OnInit {
  private musicService = inject(MusicService);
  
  albums: Album[] = [];
  showCreateForm = false;
  selectedAlbum: (Album & { songs?: Song[] }) | null = null;
  newAlbum: Album = { title: '', artist: '', description: '', coverUrl: '' };

  ngOnInit() {
    this.loadAlbums();
  }

  loadAlbums() {
    this.musicService.getAlbums().subscribe(data => this.albums = data);
  }

  createAlbum() {
    this.musicService.createAlbum(this.newAlbum).subscribe(() => {
      this.loadAlbums();
      this.showCreateForm = false;
      this.newAlbum = { title: '', artist: '', description: '', coverUrl: '' };
    });
  }

  selectAlbum(album: Album) {
    this.musicService.getAlbum(album.id!).subscribe(data => this.selectedAlbum = data);
  }

  editAlbum(album: Album) {
    const title = prompt('Nuevo título:', album.title);
    if (title) {
      this.musicService.updateAlbum(album.id!, { ...album, title }).subscribe(() => this.loadAlbums());
    }
  }

  deleteAlbum(id: number) {
    if (confirm('¿Eliminar este álbum?')) {
      this.musicService.deleteAlbum(id).subscribe(() => this.loadAlbums());
    }
  }

  removeSongFromAlbum(song: Song) {
    console.log('Remove song:', song);
  }
}
