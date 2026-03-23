package A2HE181944_SE1941JV.a2congdxhe181944.controller;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.ApiResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.CategoryResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user/categories")
@RequiredArgsConstructor
public class CategoryController {
    private final CategoryService categoryService;

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteCategory(@PathVariable Integer id){
        categoryService.deleteCategory(id);
        return ApiResponse.<Void>builder()
                .code(200)
                .message("Delete successfully!")
                .build();
    }

    @GetMapping
    public ApiResponse<List<CategoryResponse>> getAllCategory(){
        List<CategoryResponse> data = categoryService.getAllCategory();
        return ApiResponse.<List<CategoryResponse>>builder()
                .code(200)
                .message("successfully!")
                .data(data)
                .build();
    }
}
