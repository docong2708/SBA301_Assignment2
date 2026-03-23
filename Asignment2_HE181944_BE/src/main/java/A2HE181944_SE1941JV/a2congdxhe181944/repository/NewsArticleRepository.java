package A2HE181944_SE1941JV.a2congdxhe181944.repository;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.Category;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.NewsArticle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsArticleRepository extends JpaRepository<NewsArticle, Integer> {
    boolean existsByCategoryId(Integer categoryId);
    List<NewsArticle> findByCreatedById (Integer id);
}
