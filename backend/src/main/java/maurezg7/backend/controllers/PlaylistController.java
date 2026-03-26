package maurezg7.backend.controllers;

import maurezg7.backend.models.entity.Playlist;
import maurezg7.backend.models.entity.Song;
import maurezg7.backend.services.PlaylistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/playlists")
public class PlaylistController {
    @Autowired
    private PlaylistService playlistService;
    
    @GetMapping
    public List<Playlist> getAllPlaylists() {
        return playlistService.findAll();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Playlist> getPlaylistById(@PathVariable Long id) {
        return playlistService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/user/{userId}")
    public List<Playlist> getPlaylistsByUserId(@PathVariable Long userId) {
        return playlistService.findByUserId(userId);
    }
    
    @PostMapping
    public Playlist createPlaylist(@RequestBody Playlist playlist) {
        return playlistService.save(playlist);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Playlist> updatePlaylist(@PathVariable Long id, @RequestBody Playlist playlistDetails) {
        return playlistService.findById(id)
                .map(playlist -> {
                    playlist.setName(playlistDetails.getName());
                    playlist.setDescription(playlistDetails.getDescription());
                    playlist.setCoverUrl(playlistDetails.getCoverUrl());
                    return ResponseEntity.ok(playlistService.save(playlist));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/{id}/songs")
    public ResponseEntity<Playlist> addSongToPlaylist(@PathVariable Long id, @RequestBody Song song) {
        Playlist playlist = playlistService.addSong(id, song);
        if (playlist != null) {
            return ResponseEntity.ok(playlist);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}/songs/{songId}")
    public ResponseEntity<Playlist> removeSongFromPlaylist(@PathVariable Long id, @PathVariable Long songId) {
        Song song = new Song();
        song.setId(songId);
        Playlist playlist = playlistService.removeSong(id, song);
        if (playlist != null) {
            return ResponseEntity.ok(playlist);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlaylist(@PathVariable Long id) {
        if (playlistService.findById(id).isPresent()) {
            playlistService.delete(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}