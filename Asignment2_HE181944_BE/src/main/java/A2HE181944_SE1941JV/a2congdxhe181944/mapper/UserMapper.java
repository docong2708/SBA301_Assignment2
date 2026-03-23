package A2HE181944_SE1941JV.a2congdxhe181944.mapper;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.UserResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {
    @Mapping(source = "id", target = "accountId")
    @Mapping(source = "name", target = "accountName")
    @Mapping(source = "email", target = "accountEmail")
    @Mapping(source = "role", target = "accountRole")
    UserResponse toDto(SystemAccount systemAccount);
    List<UserResponse> toListDto(List<SystemAccount> systemAccounts);
}
