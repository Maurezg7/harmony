package maurezg7.backend.services;

import maurezg7.backend.models.entity.Album;
import maurezg7.backend.models.entity.Song;
import maurezg7.backend.repositories.AlbumRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AlbumService {
    @Autowired
    private AlbumRepository albumRepository;
    
    @Transactional(readOnly = true)
    public List<Album> findAll() {
        return albumRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Optional<Album> findById(Long id) {
        return albumRepository.findById(id);
    }
    
    @Transactional(readOnly = true)
    public List<Album> findByUserId(Long userId) {
        return albumRepository.findByUserId(userId);
    }
    
    @Transactional
    public Album save(Album album) {
        album.setUpdatedAt(LocalDateTime.now());
        return albumRepository.save(album);
    }
    
    @Transactional
    public Album addSong(Long albumId, Song song) {
        Optional<Album> albumOpt = albumRepository.findById(albumId);
        if (albumOpt.isPresent()) {
            Album album = albumOpt.get();
            album.addSong(song);
            album.setUpdatedAt(LocalDateTime.now());
            return albumRepository.save(album);
        }
        return null;
    }
    
    @Transactional
    public Album removeSong(Long albumId, Song song) {
        Optional<Album> albumOpt = albumRepository.findById(albumId);
        if (albumOpt.isPresent()) {
            Album album = albumOpt.get();
            album.removeSong(song);
            album.setUpdatedAt(LocalDateTime.now());
            return albumRepository.save(album);
        }
        return null;
    }
    
    @Transactional
    public void delete(Long id) {
        albumRepository.deleteById(id);
    }
}