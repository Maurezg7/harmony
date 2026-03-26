package maurezg7.backend.services;

import maurezg7.backend.models.entity.Playlist;
import maurezg7.backend.models.entity.Song;
import maurezg7.backend.repositories.PlaylistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PlaylistService {
    @Autowired
    private PlaylistRepository playlistRepository;
    
    @Transactional(readOnly = true)
    public List<Playlist> findAll() {
        return playlistRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Optional<Playlist> findById(Long id) {
        return playlistRepository.findById(id);
    }
    
    @Transactional(readOnly = true)
    public List<Playlist> findByUserId(Long userId) {
        return playlistRepository.findByUserId(userId);
    }
    
    @Transactional
    public Playlist save(Playlist playlist) {
        playlist.setUpdatedAt(LocalDateTime.now());
        return playlistRepository.save(playlist);
    }
    
    @Transactional
    public Playlist addSong(Long playlistId, Song song) {
        Optional<Playlist> playlistOpt = playlistRepository.findById(playlistId);
        if (playlistOpt.isPresent()) {
            Playlist playlist = playlistOpt.get();
            playlist.addSong(song);
            playlist.setUpdatedAt(LocalDateTime.now());
            return playlistRepository.save(playlist);
        }
        return null;
    }
    
    @Transactional
    public Playlist removeSong(Long playlistId, Song song) {
        Optional<Playlist> playlistOpt = playlistRepository.findById(playlistId);
        if (playlistOpt.isPresent()) {
            Playlist playlist = playlistOpt.get();
            playlist.removeSong(song);
            playlist.setUpdatedAt(LocalDateTime.now());
            return playlistRepository.save(playlist);
        }
        return null;
    }
    
    @Transactional
    public void delete(Long id) {
        playlistRepository.deleteById(id);
    }
}