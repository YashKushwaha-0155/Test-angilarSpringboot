package com.test.user.Dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.test.user.entity.User;

public interface UserRepository extends JpaRepository<User, String> {
	User findByEmail(String email);
}