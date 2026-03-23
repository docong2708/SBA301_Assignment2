package A2HE181944_SE1941JV.a2congdxhe181944.service.impl;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.CategoryResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.Category;
import A2HE181944_SE1941JV.a2congdxhe181944.mapper.CategoryMapper;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.CategoryRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.NewsArticleRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    private final NewsArticleRepository newsArticleRepository;

    private final CategoryMapper categoryMapper;

    @Override
    @Transactional
    public void deleteCategory(Integer id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with ID: " + id));

        boolean isUsed = newsArticleRepository.existsByCategoryId(id);

        if (isUsed) {
            throw new RuntimeException("Cannot delete this category because it is already stored in a news article.");
        }
        categoryRepository.delete(category);
    }

    @Override
    public List<CategoryResponse> getAllCategory() {
        return categoryMapper.toResponseList(categoryRepository.findAll());
    }
}