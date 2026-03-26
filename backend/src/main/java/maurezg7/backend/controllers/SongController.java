package maurezg7.backend.controllers;

import maurezg7.backend.models.entity.Song;
import maurezg7.backend.services.SongService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/songs")
public class SongController {
    @Autowired
    private SongService songService;
    
    @GetMapping
    public List<Song> getAllSongs() {
        return songService.findAll();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Song> getSongById(@PathVariable Long id) {
        return songService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/user/{userId}")
    public List<Song> getSongsByUserId(@PathVariable Long userId) {
        return songService.findByUserId(userId);
    }
    
    @PostMapping
    public Song createSong(@RequestBody Song song) {
        return songService.save(song);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Song> updateSong(@PathVariable Long id, @RequestBody Song songDetails) {
        return songService.findById(id)
                .map(song -> {
                    song.setTitle(songDetails.getTitle());
                    song.setArtist(songDetails.getArtist());
                    song.setAlbum(songDetails.getAlbum());
                    song.setDuration(songDetails.getDuration());
                    song.setFilePath(songDetails.getFilePath());
                    song.setCoverUrl(songDetails.getCoverUrl());
                    return ResponseEntity.ok(songService.save(song));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSong(@PathVariable Long id) {
        if (songService.findById(id).isPresent()) {
            songService.delete(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}