package com.test.user.service;
import com.test.user.entity.User;

public interface UserService {
	
	 	User registerUser(User user);

	    String loginUser(String email, String password);

}
