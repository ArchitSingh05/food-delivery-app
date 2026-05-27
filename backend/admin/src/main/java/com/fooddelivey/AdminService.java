package com.fooddelivey;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    public Admin getAdminById(Long id) {
        return adminRepository.findById(id).orElse(null);
    }
    public Admin createAdmin(Admin admin) {
        return adminRepository.save(admin);
    }
    public void deleteAdmin(Long id) {
        adminRepository.deleteById(id);
    }
    
    public Admin updateAdmin(Long id, Admin admin) {
    Admin existing = adminRepository.findById(id).orElse(null);
    existing.setName(admin.getName());
    existing.setEmail(admin.getEmail());
    existing.setPassword(admin.getPassword());
    return adminRepository.save(existing);
}

}
