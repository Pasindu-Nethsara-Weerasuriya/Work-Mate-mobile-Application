/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author pneth
 */
@WebServlet(name = "UserSignUp", urlPatterns = {"/UserSignUp"})
public class UserSignUp extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
        //System.out.println("Ok");
        
        Gson gson = new Gson();
        JsonObject userDataJson = gson.fromJson(request.getReader(), JsonObject.class);
        JsonObject responseObject = new JsonObject();
        
        //set the status falase
        responseObject.addProperty("status", false);
        
        String fullName = userDataJson.get("FullName").getAsString();
        String userName = userDataJson.get("UserName").getAsString();
        String email = userDataJson.get("Email").getAsString();
        String Password = userDataJson.get("Password").getAsString();      
        
        //System.out.println(fullName);
        //System.out.println(userName);
        //System.out.println(email);
        //System.out.println(Password);
        
        if (fullName.isEmpty()) {
            
            responseObject.addProperty("message", "Full name cannot be empty, Please enter full name");
            
        }else if(fullName.length() > 100 || fullName.length() < 5){
            
            responseObject.addProperty("message", "Full name length invalid, Full name must be between 5 - 100 characters");
            
        }else if(userName.length() > 45 || userName.length() < 5){
            
            responseObject.addProperty("message", "User name length invalid, User name must be between 5 - 45 characters");
            
        }else if(userName.isEmpty()){
            
            responseObject.addProperty("message", "User name cannot be empty, Please enter user name");
            
        }else if(email.isEmpty()){
            
            responseObject.addProperty("message", "Email cannot be empty, Please enter email address");
            
        }else if (!Util.isEmailValid(email)){
            
            responseObject.addProperty("message", "Invalid Email type, Please enter a valid email address");
            
        }else if(email.length()>100 || email.length() < 5){
            
            responseObject.addProperty("message", "Invalid email length, Email must be between 5 - 100 characters");
            
        }else if(Password.isEmpty()){
            
            responseObject.addProperty("message", "Password cannot be empty, Please enter Password");
            
        }else if (!Util.isPasswordValid(Password)){
            
            responseObject.addProperty("message", "The password must contains at atleast uppercase, lowercase,number,special character and to be minimum eight characters long!");
            
        }else if (Password.length() > 8){
            
            responseObject.addProperty("message", "invalid password length, Password length must be 8 characters");
            
        }else{
            
            // get the hibernate session and etc..
            
            SessionFactory sf  = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            
            //check if the user account is already in that email
            
            Criteria c1 = s.createCriteria(User.class);
            
            c1.add(Restrictions.eq("email", email));
            
            if (c1.list().isEmpty()) {
                
                //create new user account
                
                User user = new User();
                
                user.setFullname(fullName);
                user.setUsername(userName);
                user.setEmail(email);
                user.setPassword(Password);
                
                s.save(user);
                s.beginTransaction().commit();
                
                responseObject.addProperty("message", "1");                
                
            }else{
                
                responseObject.addProperty("message", "Already user register under this email address");
                
            }
            
            responseObject.addProperty("status", true);
            
            s.close();
                                    
        }
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
        
    }   

}
