package A2HE181944_SE1941JV.a2congdxhe181944.controller;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.NewsArticleRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.ApiResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.NewsArticleResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.UserResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.service.impl.NewsArticleServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/articles")
@RequiredArgsConstructor
public class NewsArticleController {

    private final NewsArticleServiceImpl service;

    @PostMapping
    public ApiResponse<NewsArticleResponse> createArticle(@RequestBody NewsArticleRequest request) {
        NewsArticleResponse data = service.createArticle(request);
        return ApiResponse.<NewsArticleResponse>builder()
                .code(200)
                .message("Created success!")
                .data(data)
                .build();
    }

    @GetMapping
    public ApiResponse<List<NewsArticleResponse>> getAllArticles() {
        List<NewsArticleResponse> data = service.getAllArticles();
        return ApiResponse.<List<NewsArticleResponse>>builder()
                .code(200)
                .message("Get list success!")
                .data(data)
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<NewsArticleResponse> getArticleById(@PathVariable Integer id) {
        NewsArticleResponse data = service.getArticleById(id);
        return ApiResponse.<NewsArticleResponse>builder()
                .code(200)
                .message("Get news article success!")
                .data(data)
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<NewsArticleResponse> updateArticle(@PathVariable Integer id, @RequestBody NewsArticleRequest request) {
        NewsArticleResponse data = service.updateArticle(id, request);
        return ApiResponse.<NewsArticleResponse>builder()
                .code(200)
                .message("Updated success!")
                .data(data)
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteArticle(@PathVariable Integer id) {
        service.deleteArticle(id);
        return ApiResponse.<Void>builder()
                .code(200)
                .message("Deleted success!")
                .build();
    }
}
