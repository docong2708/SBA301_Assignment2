package A2HE181944_SE1941JV.a2congdxhe181944.controller;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.UserRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.ApiResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.UserResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import A2HE181944_SE1941JV.a2congdxhe181944.service.ManageUserService;
import lombok.RequiredArgsConstructor;
import org.apache.catalina.User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class ManageUseController {
    private final ManageUserService manageUserService;

    @GetMapping
    public ApiResponse<List<UserResponse>> getAllUsers(){
        List<UserResponse> data = manageUserService.getAllUsers();
        return ApiResponse.<List<UserResponse>>builder()
                .code(200)
                .message("Get list success!")
                .data(data)
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<UserResponse> deleteUser(@PathVariable Integer id){
        UserResponse data = manageUserService.deleteUser(id);
        String message = null;
        if(data != null){
            message = "Delete success";
        } else {
            message = "Cannot delete this user!";
        }
        return ApiResponse.<UserResponse>builder()
                .code(200)
                .message(message)
                .data(data)
                .build();
    }

    @PostMapping
    public ApiResponse<UserResponse> createUser(@RequestBody UserRequest request){
        UserResponse data = manageUserService.createUser(request);
        return ApiResponse.<UserResponse>builder()
                .code(200)
                .message("Create successfully")
                .data(data)
                .build();
    }
}
