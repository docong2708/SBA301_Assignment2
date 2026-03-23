package A2HE181944_SE1941JV.a2congdxhe181944.service.impl;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.NewsArticleRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.NewsArticleResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.Category;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.NewsArticle;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.Tag;
import A2HE181944_SE1941JV.a2congdxhe181944.mapper.NewsArticleMapper;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.AccountRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.CategoryRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.NewsArticleRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NewsArticleServiceImpl {

    private final NewsArticleRepository repository;
    private final CategoryRepository categoryRepository;
    private final AccountRepository systemAccountRepository;
    private final TagRepository tagRepository;

    // Inject Mapper
    private final NewsArticleMapper mapper;

    public List<NewsArticleResponse> getAllArticles() {
        List<NewsArticle> articles = repository.findAll();
        return mapper.toResponseList(articles);
    }

    public NewsArticleResponse getArticleById(Integer id) {
        NewsArticle article = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("NewsArticle not found"));
        return mapper.toResponse(article);
    }

    @Transactional
    public NewsArticleResponse createArticle(NewsArticleRequest request) {
        NewsArticle entity = mapper.toEntity(request);
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("NewsArticle not found"));
            entity.setCategory(category);
        }
        if (request.getAccountId() != null) {
            SystemAccount account = systemAccountRepository.findById(request.getAccountId())
                    .orElseThrow(() -> new RuntimeException("NewsArticle not found"));
            entity.setCreatedBy(account);
        }

        if (request.getTagIds() != null && !request.getTagIds().isEmpty()) {
            List<Tag> tags = tagRepository.findAllById(request.getTagIds());
            entity.setTags(tags);
        }

        NewsArticle savedEntity = repository.save(entity);
        return mapper.toResponse(savedEntity);
    }

    @Transactional
    public NewsArticleResponse updateArticle(Integer id, NewsArticleRequest request) {
        NewsArticle existingArticle = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("NewsArticle not found"));

        mapper.updateEntityFromRequest(request, existingArticle);

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("NewsArticle not found"));
            existingArticle.setCategory(category);
        }

        if (request.getAccountId() != null) {
            SystemAccount account = systemAccountRepository.findById(request.getAccountId())
                    .orElseThrow(() -> new RuntimeException("NewsArticle not found"));
            existingArticle.setUpdatedBy(account);
        }

        if (request.getTagIds() != null && !request.getTagIds().isEmpty()) {
            List<Tag> tags = tagRepository.findAllById(request.getTagIds());
            existingArticle.setTags(tags);
        } else {
            existingArticle.getTags().clear();
        }

        NewsArticle updatedEntity = repository.save(existingArticle);
        return mapper.toResponse(updatedEntity);
    }

    @Transactional
    public void deleteArticle(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("NewsArticle not found");
        }
        repository.deleteById(id);
    }
}