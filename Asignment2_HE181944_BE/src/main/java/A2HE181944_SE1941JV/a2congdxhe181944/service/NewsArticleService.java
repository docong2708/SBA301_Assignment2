package A2HE181944_SE1941JV.a2congdxhe181944.service;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.NewsArticleRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.NewsArticleResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.NewsArticle;

import java.util.List;

public interface NewsArticleService {
    List<NewsArticleResponse> getAllArticles();
    NewsArticleResponse getArticleById(Integer id) ;
    NewsArticleResponse createArticle(NewsArticleRequest request);
    NewsArticleResponse updateArticle(Integer id, NewsArticleRequest request) ;
    void deleteArticle(Integer id);
}
