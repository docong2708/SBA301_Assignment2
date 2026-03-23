package A2HE181944_SE1941JV.a2congdxhe181944.mapper;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.CategoryResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(source = "id", target = "categoryId")
    @Mapping(source = "name", target = "categoryName")
    @Mapping(source = "description", target = "categoryDescription")
    CategoryResponse toDto(Category category);
    List<CategoryResponse> toResponseList(List<Category> entities);

}
