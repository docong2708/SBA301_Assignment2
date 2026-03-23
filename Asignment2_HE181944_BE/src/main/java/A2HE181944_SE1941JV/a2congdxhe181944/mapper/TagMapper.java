package A2HE181944_SE1941JV.a2congdxhe181944.mapper;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.TagResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.Tag;
import org.mapstruct.Mapper;

import java.util.List;
import java.util.Set;

@Mapper(componentModel = "spring")
public interface TagMapper {

    TagResponse toResponse(Tag tag);
    Set<TagResponse> toResponseSet(List<Tag> tags);
}