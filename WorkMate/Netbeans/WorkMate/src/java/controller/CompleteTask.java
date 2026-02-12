/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Tasks;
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
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author pneth
 */
@WebServlet(name = "CompleteTask", urlPatterns = {"/CompleteTask"})
public class CompleteTask extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
        System.out.println("Ok");
        
        Gson gson = new Gson();
        
        JsonObject completeDataObject = gson.fromJson(request.getReader(), JsonObject.class);
        
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        
        String taskId = completeDataObject.get("taskId").getAsString();
        String userName = completeDataObject.get("userName").getAsString();
        
        System.out.println(taskId);
        System.out.println(userName);
        
        if (taskId.isEmpty()) {
            
            responseObject.addProperty("message", "Please select a task to complete");
            
        }else if(!Util.isInteger(taskId)){
            
            responseObject.addProperty("message", "Invalid Task, Please try again late or contact support for more details");
            
        }else if(userName.isEmpty()){
            
            responseObject.addProperty("message", "Plese Sign In befor complete tasks");
            
        }else{
            
            Session s = hibernate.HibernateUtil.getSessionFactory().openSession();
            
            //criteriea search for user
            
            Criteria c1 = s.createCriteria(User.class);
            c1.add(Restrictions.eq("username", userName)); //check if the user name is equal to the user name in here
            
            if (c1.list().isEmpty()) {
                
                responseObject.addProperty("message", "User cant find, Pelase try again or contact support for more details");
                
            }else{
                
                //get the unique result set from user
                User user = (User) c1.uniqueResult();
                
                //search the task under the user abd task id
                
                Criteria c2 = s.createCriteria(Tasks.class);
                c2.add(Restrictions.eq("user", user));
                c2.add(Restrictions.eq("id", Integer.valueOf(taskId)));
                
                if (c2.list().isEmpty()) {
                    
                    responseObject.addProperty("message", "Cant find task under your user name"+" "+userName);
                    
                }else{
                    
                    //primary key search for task table and get the task equal to teh task id

                    Tasks tasks = (Tasks) s.get(Tasks.class, Integer.parseInt(taskId));


                    if (tasks == null) {

                        responseObject.addProperty("message", "Task cant find, please try again later or contact support for more details");

                    }else{

                        s.delete(tasks);
                        s.beginTransaction().commit();
                        
                        responseObject.addProperty("message", "1");
                        responseObject.addProperty("status", true);
                        
                        //get the tasks and delete the tasks

                    }                                       
                    
                }                
                
            }
            
            //close the session
            
            s.close();
            
        }
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
        
    }        

}
