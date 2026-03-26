package maurezg7.backend.controllers;

import maurezg7.backend.models.entity.Song;
import maurezg7.backend.services.DownloadService;
import maurezg7.backend.services.SongService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.File;
import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/api/download")
public class DownloadController {
    @Autowired
    private DownloadService downloadService;
    
    @Autowired
    private SongService songService;
    
    @PostMapping
    public ResponseEntity<Song> downloadMusic(@RequestBody DownloadRequest request) {
        try {
            String filename = request.getTitle().replaceAll("[^a-zA-Z0-9]", "_") + "_" + UUID.randomUUID().toString().substring(0, 8);
            File downloadedFile = downloadService.downloadAudio(request.getUrl(), filename);
            
            Song song = new Song();
            song.setTitle(request.getTitle());
            song.setArtist(request.getArtist());
            song.setAlbum(request.getAlbum());
            song.setFilePath(downloadedFile.getAbsolutePath());
            song.setCoverUrl(request.getCoverUrl());
            song.setCreatedAt(LocalDateTime.now());
            
            return ResponseEntity.ok(songService.save(song));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}

class DownloadRequest {
    private String url;
    private String title;
    private String artist;
    private String album;
    private String coverUrl;
    
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getArtist() { return artist; }
    public void setArtist(String artist) { this.artist = artist; }
    public String getAlbum() { return album; }
    public void setAlbum(String album) { this.album = album; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
}