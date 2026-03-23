package A2HE181944_SE1941JV.a2congdxhe181944.service;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.CategoryResponse;

import java.util.List;

public interface CategoryService {
    void deleteCategory(Integer id);
    List<CategoryResponse> getAllCategory();
}
