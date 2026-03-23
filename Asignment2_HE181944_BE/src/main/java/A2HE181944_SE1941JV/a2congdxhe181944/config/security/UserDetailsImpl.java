package A2HE181944_SE1941JV.a2congdxhe181944.config.security;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;


@Getter
@AllArgsConstructor
public class UserDetailsImpl implements UserDetails {
    private Integer id;
    private String email;

    private static final int ROLE_ADMIN = 1;
    private static final int ROLE_STAFF = 2;


    @JsonIgnore
    private String password;

    private Collection<? extends GrantedAuthority> authorities;

    public static UserDetailsImpl build(SystemAccount account) {
        List<GrantedAuthority> authorities = new ArrayList<>();
        if (account.getRole() != null) {
            if (account.getRole() == 1) {
                authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
            } else if (account.getRole() == 2) {
                authorities.add(new SimpleGrantedAuthority("ROLE_STAFF"));
            }
        }

        return new UserDetailsImpl(
                account.getId(),
                account.getEmail(),
                account.getPassword(),
                authorities);
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() { return authorities; }

    @Override
    public String getPassword() { return password; }

    @Override
    public String getUsername() { return email; }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return true; }
}
