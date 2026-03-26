package maurezg7.backend.controllers;

import maurezg7.backend.models.entity.Album;
import maurezg7.backend.models.entity.Song;
import maurezg7.backend.services.AlbumService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/albums")
public class AlbumController {
    @Autowired
    private AlbumService albumService;
    
    @GetMapping
    public List<Album> getAllAlbums() {
        return albumService.findAll();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Album> getAlbumById(@PathVariable Long id) {
        return albumService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/user/{userId}")
    public List<Album> getAlbumsByUserId(@PathVariable Long userId) {
        return albumService.findByUserId(userId);
    }
    
    @PostMapping
    public Album createAlbum(@RequestBody Album album) {
        return albumService.save(album);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Album> updateAlbum(@PathVariable Long id, @RequestBody Album albumDetails) {
        return albumService.findById(id)
                .map(album -> {
                    album.setTitle(albumDetails.getTitle());
                    album.setArtist(albumDetails.getArtist());
                    album.setDescription(albumDetails.getDescription());
                    album.setCoverUrl(albumDetails.getCoverUrl());
                    return ResponseEntity.ok(albumService.save(album));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/{id}/songs")
    public ResponseEntity<Album> addSongToAlbum(@PathVariable Long id, @RequestBody Song song) {
        Album album = albumService.addSong(id, song);
        if (album != null) {
            return ResponseEntity.ok(album);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAlbum(@PathVariable Long id) {
        if (albumService.findById(id).isPresent()) {
            albumService.delete(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}