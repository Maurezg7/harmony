import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicService, Song, Album, Playlist } from '../../services/music.service';

@Component({
  selector: 'app-songs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <h1>Canciones</h1>
        <p>Gestiona tu biblioteca musical</p>
      </div>
      <button (click)="showCreateForm = !showCreateForm" class="btn-primary">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        {{ showCreateForm ? 'Cancelar' : 'Agregar' }}
      </button>
    </div>

    <div *ngIf="showCreateForm" class="form-card">
      <h3>Nueva Canción</h3>
      <form (ngSubmit)="createSong()">
        <div class="form-row">
          <input [(ngModel)]="newSong.title" name="title" placeholder="Título" required>
          <input [(ngModel)]="newSong.artist" name="artist" placeholder="Artista" required>
        </div>
        <div class="form-row">
          <input [(ngModel)]="newSong.album" name="album" placeholder="Álbum">
          <input [(ngModel)]="newSong.filePath" name="filePath" placeholder="Ruta del archivo" required>
        </div>
        <input [(ngModel)]="newSong.coverUrl" name="coverUrl" placeholder="URL de portada">
        <button type="submit" class="btn-success">Guardar</button>
      </form>
    </div>

    <div *ngIf="editingSong" class="form-card">
      <h3>Editar Canción</h3>
      <form (ngSubmit)="updateSong()">
        <div class="form-row">
          <input [(ngModel)]="editingSong.title" name="title" placeholder="Título" required>
          <input [(ngModel)]="editingSong.artist" name="artist" placeholder="Artista" required>
        </div>
        <div class="form-row">
          <input [(ngModel)]="editingSong.album" name="album" placeholder="Álbum">
          <input [(ngModel)]="editingSong.filePath" name="filePath" placeholder="Ruta del archivo">
        </div>
        <input [(ngModel)]="editingSong.coverUrl" name="coverUrl" placeholder="URL de portada">
        <div class="form-actions">
          <button type="button" (click)="editingSong = null" class="btn-secondary">Cancelar</button>
          <button type="submit" class="btn-success">Actualizar</button>
        </div>
      </form>
    </div>

    <div class="songs-grid">
      <div *ngFor="let song of songs" class="song-card">
        <div class="cover-wrapper">
          <img [src]="song.coverUrl || 'https://placehold.co/200x200/1e1e1e/10b981?text=🎵'" alt="cover" class="cover">
          <div class="play-overlay">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
        <div class="song-info">
          <h4>{{ song.title }}</h4>
          <p class="artist">{{ song.artist }}</p>
          <p *ngIf="song.album" class="album">{{ song.album }}</p>
        </div>
        <div class="song-actions">
          <button (click)="editSong(song)" class="btn-icon" title="Editar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button (click)="deleteSong(song.id!)" class="btn-icon btn-danger" title="Eliminar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div *ngIf="!songs.length && !showCreateForm" class="empty-state">
      <div class="empty-icon">🎵</div>
      <h3>No hay canciones</h3>
      <p>Agrega tu primera canción para comenzar</p>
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

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 16px;
    }

    .btn-success {
      padding: 10px 20px;
      background: var(--accent);
      color: var(--bg-primary);
      font-weight: 600;
      border-radius: var(--radius-sm);
    }

    .btn-secondary {
      padding: 10px 20px;
      background: var(--bg-tertiary);
      color: var(--text-primary);
      font-weight: 500;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
    }

    .songs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 24px;
    }

    .song-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      transition: all 0.2s ease;
    }

    .song-card:hover {
      border-color: var(--text-muted);
      transform: translateY(-2px);
    }

    .cover-wrapper {
      position: relative;
      border-radius: var(--radius-sm);
      overflow: hidden;
      margin-bottom: 12px;
    }

    .cover {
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

    .song-info h4 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .song-info .artist {
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 2px;
    }

    .song-info .album {
      font-size: 12px;
      color: var(--text-muted);
    }

    .song-actions {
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
export class SongsComponent implements OnInit {
  private musicService = inject(MusicService);
  
  songs: Song[] = [];
  showCreateForm = false;
  newSong: Song = { title: '', artist: '', album: '', filePath: '', coverUrl: '' };
  editingSong: Song | null = null;

  ngOnInit() {
    this.loadSongs();
  }

  loadSongs() {
    this.musicService.getSongs().subscribe(data => this.songs = data);
  }

  createSong() {
    this.musicService.createSong(this.newSong).subscribe(() => {
      this.loadSongs();
      this.showCreateForm = false;
      this.newSong = { title: '', artist: '', album: '', filePath: '', coverUrl: '' };
    });
  }

  editSong(song: Song) {
    this.editingSong = { ...song };
    this.showCreateForm = false;
  }

  updateSong() {
    if (this.editingSong?.id) {
      this.musicService.updateSong(this.editingSong.id, this.editingSong).subscribe(() => {
        this.loadSongs();
        this.editingSong = null;
      });
    }
  }

  deleteSong(id: number) {
    if (confirm('¿Eliminar esta canción?')) {
      this.musicService.deleteSong(id).subscribe(() => this.loadSongs());
    }
  }
}
