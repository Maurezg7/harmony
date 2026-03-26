import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicService } from '../../services/music.service';

@Component({
  selector: 'app-download',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <h1>Descargar Música</h1>
        <p>Descarga música desde YouTube, SoundCloud y más</p>
      </div>
    </div>

    <div class="download-container">
      <div class="download-form">
        <form (ngSubmit)="download()">
          <div class="form-group">
            <label for="url">URL</label>
            <input 
              id="url"
              [(ngModel)]="url" 
              name="url" 
              placeholder="https://youtube.com/watch?v=..." 
              required 
              class="input-url"
            >
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="title">Título</label>
              <input 
                id="title"
                [(ngModel)]="title" 
                name="title" 
                placeholder="Nombre de la canción" 
                required
              >
            </div>
            <div class="form-group">
              <label for="artist">Artista</label>
              <input 
                id="artist"
                [(ngModel)]="artist" 
                name="artist" 
                placeholder="Nombre del artista" 
                required
              >
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="album">Álbum (opcional)</label>
              <input 
                id="album"
                [(ngModel)]="album" 
                name="album" 
                placeholder="Nombre del álbum"
              >
            </div>
            <div class="form-group">
              <label for="coverUrl">Portada (opcional)</label>
              <input 
                id="coverUrl"
                [(ngModel)]="coverUrl" 
                name="coverUrl" 
                placeholder="URL de la portada"
              >
            </div>
          </div>
          
          <button type="submit" class="btn-download" [disabled]="loading">
            <svg *ngIf="!loading" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span *ngIf="loading" class="spinner"></span>
            {{ loading ? 'Descargando...' : 'Descargar' }}
          </button>
        </form>

        <div *ngIf="message" class="message" [class.success]="messageType === 'success'" [class.error]="messageType === 'error'">
          <svg *ngIf="messageType === 'success'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <svg *ngIf="messageType === 'error'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          {{ message }}
        </div>
      </div>

      <div class="info-card">
        <h3>Cómo usar</h3>
        <div class="steps">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-content">
              <span class="step-title">Copia la URL</span>
              <span class="step-desc">Desde YouTube, SoundCloud, Spotify (via URL), etc.</span>
            </div>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <div class="step-content">
              <span class="step-title">Pega la URL</span>
              <span class="step-desc">En el campo de arriba</span>
            </div>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <div class="step-content">
              <span class="step-title">Completa los datos</span>
              <span class="step-desc">Título y artista son obligatorios</span>
            </div>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <div class="step-content">
              <span class="step-title">Descarga</span>
              <span class="step-desc">La canción se guardará en tu biblioteca</span>
            </div>
          </div>
        </div>

        <div class="supported">
          <span class="supported-label">Plataformas soportadas:</span>
          <div class="platforms">
            <span class="platform">YouTube</span>
            <span class="platform">SoundCloud</span>
            <span class="platform">Spotify</span>
            <span class="platform">Bandcamp</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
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

    .download-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      max-width: 1000px;
    }

    @media (max-width: 768px) {
      .download-container {
        grid-template-columns: 1fr;
      }
    }

    .download-form {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
    }

    .form-group {
      margin-bottom: 16px;
    }

    .form-group label {
      display: block;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 8px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .download-form input {
      width: 100%;
      padding: 12px 16px;
      background: var(--bg-tertiary);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      color: var(--text-primary);
      font-size: 14px;
      transition: border-color 0.2s;
    }

    .download-form input:focus {
      outline: none;
      border-color: var(--accent);
    }

    .download-form input::placeholder {
      color: var(--text-muted);
    }

    .btn-download {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 24px;
      background: var(--accent);
      color: var(--bg-primary);
      font-weight: 600;
      font-size: 15px;
      border-radius: var(--radius-sm);
      margin-top: 8px;
      transition: all 0.2s ease;
    }

    .btn-download:hover:not(:disabled) {
      background: var(--accent-hover);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
    }

    .btn-download:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .spinner {
      width: 20px;
      height: 20px;
      border: 2px solid transparent;
      border-top-color: currentColor;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .message {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 20px;
      padding: 14px 16px;
      border-radius: var(--radius-sm);
      font-size: 14px;
    }

    .message.success {
      background: rgba(16, 185, 129, 0.1);
      color: var(--accent);
      border: 1px solid rgba(16, 185, 129, 0.2);
    }

    .message.error {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }

    .info-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
    }

    .info-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .steps {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 24px;
    }

    .step {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .step-number {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      background: var(--bg-tertiary);
      color: var(--accent);
      font-size: 13px;
      font-weight: 600;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .step-content {
      display: flex;
      flex-direction: column;
    }

    .step-title {
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 2px;
    }

    .step-desc {
      font-size: 13px;
      color: var(--text-muted);
    }

    .supported {
      padding-top: 20px;
      border-top: 1px solid var(--border);
    }

    .supported-label {
      display: block;
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 12px;
    }

    .platforms {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .platform {
      padding: 6px 12px;
      background: var(--bg-tertiary);
      color: var(--text-secondary);
      font-size: 12px;
      font-weight: 500;
      border-radius: 6px;
    }
  `]
})
export class DownloadComponent {
  private musicService = inject(MusicService);
  
  url = '';
  title = '';
  artist = '';
  album = '';
  coverUrl = '';
  loading = false;
  message = '';
  messageType = '';

  download() {
    this.loading = true;
    this.message = '';
    
    this.musicService.downloadMusic(this.url, this.title, this.artist, this.album).subscribe({
      next: (song) => {
        this.loading = false;
        this.message = '¡Descarga completada! La canción ha sido guardada en tu biblioteca.';
        this.messageType = 'success';
        this.clearForm();
      },
      error: (err) => {
        this.loading = false;
        this.message = 'Error al descargar: ' + (err.message || 'Intenta de nuevo');
        this.messageType = 'error';
      }
    });
  }

  clearForm() {
    this.url = '';
    this.title = '';
    this.artist = '';
    this.album = '';
    this.coverUrl = '';
  }
}
