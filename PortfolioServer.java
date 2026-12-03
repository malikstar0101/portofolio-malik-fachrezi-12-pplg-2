import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

/**
 * PortfolioServer.java
 * Server HTTP lokal sederhana berbasis Java murni (tanpa framework tambahan / zero dependency).
 * Menggunakan com.sun.net.httpserver bawaan Java SE.
 * 
 * Cara Menjalankan:
 * 1. Buka terminal di folder ini
 * 2. Jalankan perintah: java PortfolioServer.java
 *    (Atau: javac PortfolioServer.java && java PortfolioServer)
 * 3. Buka browser di: http://localhost:8080
 */
public class PortfolioServer {

    private static final int PORT = 8080;

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        
        // Static File Handler untuk index.html, style.css, script.js, dll.
        server.createContext("/", new StaticFileHandler());
        
        // Contoh API Endpoint JSON berbasis Java
        server.createContext("/api/biodata", new BiodataApiHandler());

        server.setExecutor(null); // default executor
        System.out.println("==================================================");
        System.out.println("🚀 PORTFOLIO JAVA SERVER BERHASIL BERJALAN!");
        System.out.println("📍 Akses website di: http://localhost:" + PORT);
        System.out.println("💡 Tekan Ctrl + C di terminal untuk menghentikan server");
        System.out.println("==================================================");
        server.start();
    }

    /**
     * Handler untuk menyajikan berkas HTML, CSS, JS, dan Gambar statis
     */
    static class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            if (path == null || path.equals("/")) {
                path = "/index.html";
            }

            File file = new File("." + path);
            if (!file.exists() || file.isDirectory()) {
                String notFoundMsg = "<h1>404 - Berkas Tidak Ditemukan</h1>";
                byte[] responseBytes = notFoundMsg.getBytes(StandardCharsets.UTF_8);
                exchange.getResponseHeaders().set("Content-Type", "text/html; charset=UTF-8");
                exchange.sendResponseHeaders(404, responseBytes.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(responseBytes);
                }
                return;
            }

            // Tentukan MIME type
            String contentType = "text/plain";
            if (path.endsWith(".html")) contentType = "text/html; charset=UTF-8";
            else if (path.endsWith(".css")) contentType = "text/css; charset=UTF-8";
            else if (path.endsWith(".js")) contentType = "application/javascript; charset=UTF-8";
            else if (path.endsWith(".json")) contentType = "application/json; charset=UTF-8";
            else if (path.endsWith(".png")) contentType = "image/png";
            else if (path.endsWith(".jpg") || path.endsWith(".jpeg")) contentType = "image/jpeg";
            else if (path.endsWith(".webp")) contentType = "image/webp";
            else if (path.endsWith(".gif")) contentType = "image/gif";
            else if (path.endsWith(".svg")) contentType = "image/svg+xml";
            else if (path.endsWith(".ico")) contentType = "image/x-icon";

            exchange.getResponseHeaders().set("Content-Type", contentType);
            exchange.sendResponseHeaders(200, file.length());

            try (FileInputStream fis = new FileInputStream(file);
                 OutputStream os = exchange.getResponseBody()) {
                byte[] buffer = new byte[8192];
                int bytesRead;
                while ((bytesRead = fis.read(buffer)) != -1) {
                    os.write(buffer, 0, bytesRead);
                }
            }
        }
    }

    /**
     * Handler API JSON sederhana untuk data profil biodata
     */
    static class BiodataApiHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String jsonResponse = "{\n" +
                    "  \"nama\": \"Arya Pratama, S.Kom\",\n" +
                    "  \"status\": \"Tersedia untuk projek & kolaborasi\",\n" +
                    "  \"spesialisasi\": [\"Frontend\", \"UI/UX Design\", \"Java Backend\"],\n" +
                    "  \"pesan\": \"Halo dari Java Backend API!\"\n" +
                    "}";

            byte[] responseBytes = jsonResponse.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
            exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
            exchange.sendResponseHeaders(200, responseBytes.length);

            try (OutputStream os = exchange.getResponseBody()) {
                os.write(responseBytes);
            }
        }
    }
}
