package A2HE181944_SE1941JV.a2congdxhe181944.service.impl;

import A2HE181944_SE1941JV.a2congdxhe181944.dto.request.UserRequest;
import A2HE181944_SE1941JV.a2congdxhe181944.dto.response.UserResponse;
import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import A2HE181944_SE1941JV.a2congdxhe181944.mapper.UserMapper;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.AccountRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.repository.NewsArticleRepository;
import A2HE181944_SE1941JV.a2congdxhe181944.service.ManageUserService;
import lombok.RequiredArgsConstructor;
import org.apache.catalina.User;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Base64;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ManageUserServiceImpl implements ManageUserService {
    private final AccountRepository accountRepository;
    private final UserMapper userMapper;
    private final NewsArticleRepository newsArticleRepository;
    @Override
    public UserResponse createUser(UserRequest request) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String hash = encoder.encode("123456");
        SystemAccount systemAccount = new SystemAccount();
        systemAccount.setEmail(request.getAccountEmail());
        systemAccount.setName(request.getAccountName());
        systemAccount.setRole(2);
        systemAccount.setPassword(hash);
        accountRepository.save(systemAccount);
        return userMapper.toDto(systemAccount);
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userMapper.toListDto(accountRepository.findAll());
    }

    @Override
    public UserResponse deleteUser(Integer id) {
        SystemAccount systemAccount = accountRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        if(newsArticleRepository.findByCreatedById(id).isEmpty()){
            accountRepository.delete(systemAccount);
            return userMapper.toDto(systemAccount);
        }
        return null;
    }

    @Override
    public SystemAccount getUserById(Integer id) {
        return accountRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }
}
