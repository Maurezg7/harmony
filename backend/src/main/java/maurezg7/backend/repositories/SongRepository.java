package maurezg7.backend.repositories;

import maurezg7.backend.models.entity.Song;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SongRepository extends JpaRepository<Song, Long> {
    List<Song> findByUserId(Long userId);
    List<Song> findByAlbum(String album);
}