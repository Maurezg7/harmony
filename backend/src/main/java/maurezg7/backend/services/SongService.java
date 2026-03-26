package maurezg7.backend.services;

import maurezg7.backend.models.entity.Song;
import maurezg7.backend.repositories.SongRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
public class SongService {
    @Autowired
    private SongRepository songRepository;
    
    @Transactional(readOnly = true)
    public List<Song> findAll() {
        return songRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Optional<Song> findById(Long id) {
        return songRepository.findById(id);
    }
    
    @Transactional(readOnly = true)
    public List<Song> findByUserId(Long userId) {
        return songRepository.findByUserId(userId);
    }
    
    @Transactional
    public Song save(Song song) {
        return songRepository.save(song);
    }
    
    @Transactional
    public void delete(Long id) {
        songRepository.deleteById(id);
    }
}