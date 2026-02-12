/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.Tasks;
import hibernate.User;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author pneth
 */
@WebServlet(name = "LoadTasks", urlPatterns = {"/LoadTasks"})
public class LoadTasks extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        //System.out.println("Ok");

        Gson gson = new Gson();

        JsonObject responseObject = new JsonObject();

        //get the user name from request
        String userName = request.getParameter("userName");

        //System.out.println(userName);

        if (userName.isEmpty()) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

        } else {

            //is the user is sign in
            //create the session factory
            Session s = HibernateUtil.getSessionFactory().openSession();

            //criteria searc for user
            Criteria c1 = s.createCriteria(User.class);

            c1.add(Restrictions.eq("username", userName)); //get the users equal to the user name sending from get

            if (c1.list().isEmpty()) {

                //if the user list is empty
                responseObject.addProperty("message", "User can't find pelase sign in or contact support for more details");

            } else {

                //get the unique resultset from user and assign it to the user
                User user = (User) c1.uniqueResult();

                //System.out.println(user.getFullname());
                //criteria search for tasks where user equal to the user
                Criteria c2 = s.createCriteria(Tasks.class);
                c2.addOrder(Order.asc("date"));

                c2.add(Restrictions.eq("user", user)); //get the details where user eq to the user

                if (c2.list().isEmpty()) {                                        

                    responseObject.addProperty("message", "2");//you didn't addd tasks yet, Pelase add tasks to view

                } else {

                    List<Tasks> taskseList = c2.list();

                    for (Tasks tasks : taskseList) {

                        tasks.setUser(null);

                    }
                    
                    //System.out.println(taskseList);

                    //send tasks list as the list
                    responseObject.add("tasksList", gson.toJsonTree(taskseList));

                    responseObject.addProperty("status", true);

                }

            }

            s.close();

        }
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));

    }

}
