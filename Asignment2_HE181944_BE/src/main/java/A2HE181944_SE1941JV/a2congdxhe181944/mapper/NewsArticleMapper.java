package A2HE181944_SE1941JV.a2congdxhe181944.mapper;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.NewsArticleRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.NewsArticleResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.NewsArticle;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring", uses = {CategoryMapper.class, UserMapper.class, TagMapper.class})
public interface NewsArticleMapper {

    @Mapping(source = "id", target = "newsArticleId")
    @Mapping(source = "title", target = "newsTitle")
    @Mapping(source = "content", target = "newsContent")
    @Mapping(source = "source", target = "newsSource")
    @Mapping(target = "newsStatus", expression = "java(newsArticle.getStatus() != null && newsArticle.getStatus() ? 1 : 0)")
    NewsArticleResponse toResponse(NewsArticle newsArticle);

    List<NewsArticleResponse> toResponseList(List<NewsArticle> entities);

    @Mapping(source = "newsTitle", target = "title")
    @Mapping(source = "newsContent", target = "content")
    @Mapping(source = "newsSource", target = "source")
    @Mapping(target = "status", expression = "java(dto.getNewsStatus() != null && dto.getNewsStatus() == 1)")
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "tags", ignore = true)
    @Mapping(target = "id", ignore = true)
    NewsArticle toEntity(NewsArticleRequest dto);

    @Mapping(source = "newsTitle", target = "title")
    @Mapping(source = "newsContent", target = "content")
    @Mapping(source = "newsSource", target = "source")
    @Mapping(target = "status", expression = "java(request.getNewsStatus() != null && request.getNewsStatus() == 1)")
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "updatedBy", ignore = true)
    @Mapping(target = "tags", ignore = true)
    @Mapping(target = "id", ignore = true)
    void updateEntityFromRequest(NewsArticleRequest request, @MappingTarget NewsArticle entity);
}