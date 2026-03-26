import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Song {
  id?: number;
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  filePath: string;
  coverUrl?: string;
  createdAt?: string;
}

export interface Album {
  id?: number;
  title: string;
  artist: string;
  description?: string;
  coverUrl?: string;
  createdAt?: string;
  updatedAt?: string;
  songs?: Song[];
}

export interface Playlist {
  id?: number;
  name: string;
  description?: string;
  coverUrl?: string;
  createdAt?: string;
  updatedAt?: string;
  songs?: Song[];
}

@Injectable({ providedIn: 'root' })
export class MusicService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getSongs(): Observable<Song[]> {
    return this.http.get<Song[]>(`${this.apiUrl}/songs`);
  }

  getSong(id: number): Observable<Song> {
    return this.http.get<Song>(`${this.apiUrl}/songs/${id}`);
  }

  createSong(song: Song): Observable<Song> {
    return this.http.post<Song>(`${this.apiUrl}/songs`, song);
  }

  updateSong(id: number, song: Song): Observable<Song> {
    return this.http.put<Song>(`${this.apiUrl}/songs/${id}`, song);
  }

  deleteSong(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/songs/${id}`);
  }

  getAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(`${this.apiUrl}/albums`);
  }

  getAlbum(id: number): Observable<Album> {
    return this.http.get<Album>(`${this.apiUrl}/albums/${id}`);
  }

  createAlbum(album: Album): Observable<Album> {
    return this.http.post<Album>(`${this.apiUrl}/albums`, album);
  }

  updateAlbum(id: number, album: Album): Observable<Album> {
    return this.http.put<Album>(`${this.apiUrl}/albums/${id}`, album);
  }

  deleteAlbum(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/albums/${id}`);
  }

  getPlaylists(): Observable<Playlist[]> {
    return this.http.get<Playlist[]>(`${this.apiUrl}/playlists`);
  }

  getPlaylist(id: number): Observable<Playlist> {
    return this.http.get<Playlist>(`${this.apiUrl}/playlists/${id}`);
  }

  createPlaylist(playlist: Playlist): Observable<Playlist> {
    return this.http.post<Playlist>(`${this.apiUrl}/playlists`, playlist);
  }

  updatePlaylist(id: number, playlist: Playlist): Observable<Playlist> {
    return this.http.put<Playlist>(`${this.apiUrl}/playlists/${id}`, playlist);
  }

  deletePlaylist(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/playlists/${id}`);
  }

  downloadMusic(url: string, title: string, artist: string, album?: string): Observable<Song> {
    return this.http.post<Song>(`${this.apiUrl}/download`, { url, title, artist, album });
  }
}