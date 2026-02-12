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
import javax.servlet.http.HttpSession;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author pneth
 */
@WebServlet(name = "UserSignIn", urlPatterns = {"/UserSignIn"})
public class UserSignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
        //System.out.println("Ok");
        
        Gson gson = new Gson();
        JsonObject userDataJson = gson.fromJson(request.getReader(), JsonObject.class);
        JsonObject responseObject = new JsonObject();
        
        //set the status falase
        responseObject.addProperty("status", false);
        
        String userName = userDataJson.get("UserName").getAsString();
        String password = userDataJson.get("Password").getAsString();
        
        //System.out.println(userName);
        //System.out.println(password);
        
        if (userName.isEmpty()) {
            
            responseObject.addProperty("message", "Please enter your user name");
            
        }else if (password.isEmpty()){
            
            responseObject.addProperty("message", "Please enter your password");
            
        }else if(!Util.isPasswordValid(password)){
            
            responseObject.addProperty("message", "Invalid Password");
            
        }else{
            
            SessionFactory sf  = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            
            Criteria c1 = s.createCriteria(User.class);
            c1.add(Restrictions.eq("username", userName));
            c1.add(Restrictions.eq("password", password));
            
            if (c1.list().isEmpty()) {
                
                //if the details didn't match
                
                responseObject.addProperty("message", "Invalid Credentials, User can't find, Please try again");
                
            }else{                
                
                responseObject.addProperty("message", "1");
                
                responseObject.addProperty("status", true);
                
            }
            
            s.close();
            
        }
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
        
    }    

}
