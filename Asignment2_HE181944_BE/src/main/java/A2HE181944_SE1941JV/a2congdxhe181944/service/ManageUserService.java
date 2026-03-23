package A2HE181944_SE1941JV.a2congdxhe181944.service;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.UserRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.UserResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import org.springframework.stereotype.Service;
import java.util.List;

public interface ManageUserService {
    UserResponse createUser(UserRequest request);
    List<UserResponse> getAllUsers();
    UserResponse deleteUser(Integer id);
    SystemAccount getUserById(Integer id);
}
