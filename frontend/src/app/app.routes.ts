import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { SongsComponent } from './components/songs/songs.component';
import { AlbumsComponent } from './components/albums/albums.component';
import { PlaylistsComponent } from './components/playlists/playlists.component';
import { DownloadComponent } from './components/download/download.component';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'songs', component: SongsComponent },
  { path: 'albums', component: AlbumsComponent },
  { path: 'playlists', component: PlaylistsComponent },
  { path: 'download', component: DownloadComponent }
];