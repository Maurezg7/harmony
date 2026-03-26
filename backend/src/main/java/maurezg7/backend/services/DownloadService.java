package maurezg7.backend.services;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.concurrent.TimeUnit;

@Service
public class DownloadService {
    
    @Value("${app.music.directory:./music}")
    private String musicDirectory;
    
    public File downloadAudio(String url, String filename) throws IOException, InterruptedException {
        Path musicPath = Paths.get(musicDirectory);
        if (!Files.exists(musicPath)) {
            Files.createDirectories(musicPath);
        }
        
        String outputPath = musicDirectory + "/" + filename + ".%(ext)s";
        
        ProcessBuilder pb = new ProcessBuilder(
            "yt-dlp",
            "-x", "--audio-format", "mp3",
            "--output", outputPath,
            url
        );
        pb.directory(new File(musicDirectory));
        pb.redirectErrorStream(true);
        
        Process process = pb.start();
        boolean completed = process.waitFor(5, TimeUnit.MINUTES);
        
        if (!completed) {
            process.destroyForcibly();
            throw new IOException("Download timed out");
        }
        
        if (process.exitValue() != 0) {
            throw new IOException("Download failed with exit code: " + process.exitValue());
        }
        
        String[] extensions = {"mp3", "m4a", "ogg", "flac"};
        for (String ext : extensions) {
            File downloaded = new File(musicDirectory + "/" + filename + "." + ext);
            if (downloaded.exists()) {
                return downloaded;
            }
        }
        
        throw new IOException("Downloaded file not found");
    }
    
    public String getMusicDirectory() {
        return musicDirectory;
    }
}