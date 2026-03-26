import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicService, Playlist, Song } from '../../services/music.service';

@Component({
  selector: 'app-playlists',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <h1>Playlists</h1>
        <p>Crea y organiza tus playlists</p>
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
      <h3>Nueva Playlist</h3>
      <form (ngSubmit)="createPlaylist()">
        <input [(ngModel)]="newPlaylist.name" name="name" placeholder="Nombre de la playlist" required>
        <input [(ngModel)]="newPlaylist.description" name="description" placeholder="Descripción">
        <input [(ngModel)]="newPlaylist.coverUrl" name="coverUrl" placeholder="URL de portada">
        <button type="submit" class="btn-success">Crear</button>
      </form>
    </div>

    <div class="playlists-grid">
      <div *ngFor="let playlist of playlists" class="playlist-card">
        <div class="cover-wrapper" (click)="selectPlaylist(playlist)">
          <img [src]="playlist.coverUrl || 'https://placehold.co/200x200/1e1e1e/10b981?text=📋'" alt="cover" class="playlist-cover">
          <div class="play-overlay">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
        <div class="playlist-info">
          <h4>{{ playlist.name }}</h4>
          <p *ngIf="playlist.description" class="description">{{ playlist.description }}</p>
          <p *ngIf="playlist.songs && playlist.songs.length > 0" class="count">{{ playlist.songs.length }} canciones</p>
          <p *ngIf="!playlist.songs?.length" class="count">Vacía</p>
        </div>
        <div class="playlist-actions">
          <button (click)="selectPlaylist(playlist)" class="btn-icon" title="Ver">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <button (click)="editPlaylist(playlist)" class="btn-icon" title="Editar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button (click)="deletePlaylist(playlist.id!)" class="btn-icon btn-danger" title="Eliminar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div *ngIf="selectedPlaylist" class="modal-overlay" (click)="selectedPlaylist = null">
      <div class="modal" (click)="$event.stopPropagation()">
        <button class="modal-close" (click)="selectedPlaylist = null">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div class="modal-header">
          <img [src]="selectedPlaylist.coverUrl || 'https://placehold.co/200x200/1e1e1e/10b981?text=📋'" alt="cover" class="modal-cover">
          <div class="modal-info">
            <h2>{{ selectedPlaylist.name }}</h2>
            <p *ngIf="selectedPlaylist.description" class="description">{{ selectedPlaylist.description }}</p>
            <p class="count">{{ selectedPlaylist.songs?.length || 0 }} canciones</p>
          </div>
        </div>

        <div class="songs-list">
          <div *ngFor="let song of selectedPlaylist.songs; let i = index" class="song-item">
            <span class="song-number">{{ i + 1 }}</span>
            <div class="song-details">
              <span class="song-title">{{ song.title }}</span>
              <span class="song-artist">{{ song.artist }}</span>
            </div>
            <button (click)="removeSongFromPlaylist(song)" class="btn-remove" title="Quitar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div *ngIf="!selectedPlaylist.songs?.length" class="empty-list">
            <p>No hay canciones en esta playlist</p>
            <span class="hint">Agrega canciones desde la sección de canciones</span>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="!playlists.length && !showCreateForm" class="empty-state">
      <div class="empty-icon">📋</div>
      <h3>No hay playlists</h3>
      <p>Crea tu primera playlist para organizar tu música</p>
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

    .playlists-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 24px;
    }

    .playlist-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      transition: all 0.2s ease;
    }

    .playlist-card:hover {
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

    .playlist-cover {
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

    .playlist-info h4 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .playlist-info .description {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .playlist-info .count {
      font-size: 12px;
      color: var(--accent);
    }

    .playlist-actions {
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

    .empty-list .hint {
      display: block;
      font-size: 12px;
      margin-top: 8px;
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
export class PlaylistsComponent implements OnInit {
  private musicService = inject(MusicService);
  
  playlists: Playlist[] = [];
  showCreateForm = false;
  selectedPlaylist: (Playlist & { songs?: Song[] }) | null = null;
  newPlaylist: Playlist = { name: '', description: '', coverUrl: '' };

  ngOnInit() {
    this.loadPlaylists();
  }

  loadPlaylists() {
    this.musicService.getPlaylists().subscribe(data => this.playlists = data);
  }

  createPlaylist() {
    this.musicService.createPlaylist(this.newPlaylist).subscribe(() => {
      this.loadPlaylists();
      this.showCreateForm = false;
      this.newPlaylist = { name: '', description: '', coverUrl: '' };
    });
  }

  selectPlaylist(playlist: Playlist) {
    this.musicService.getPlaylist(playlist.id!).subscribe(data => this.selectedPlaylist = data);
  }

  editPlaylist(playlist: Playlist) {
    const name = prompt('Nuevo nombre:', playlist.name);
    if (name) {
      this.musicService.updatePlaylist(playlist.id!, { ...playlist, name }).subscribe(() => this.loadPlaylists());
    }
  }

  deletePlaylist(id: number) {
    if (confirm('¿Eliminar esta playlist?')) {
      this.musicService.deletePlaylist(id).subscribe(() => this.loadPlaylists());
    }
  }

  removeSongFromPlaylist(song: Song) {
    console.log('Remove song from playlist:', song);
  }
}
