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
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.TimeZone;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author pneth
 */
@WebServlet(name = "AddNewTasks", urlPatterns = {"/AddNewTasks"})
public class AddNewTasks extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        System.out.println("Ok");

        Gson gson = new Gson();
        JsonObject TaskDatajson = gson.fromJson(request.getReader(), JsonObject.class);
        JsonObject responseObject = new JsonObject();

        String Task = TaskDatajson.get("Tasks").getAsString();
        String Description = TaskDatajson.get("Description").getAsString();
        String TaskDate = TaskDatajson.get("SelectedDate").getAsString();

        //this user name is from signin
        String UserName = TaskDatajson.get("Name").getAsString();

        System.out.println(Task);
        System.out.println(Description);
        System.out.println(TaskDate);
        System.out.println(UserName);

        if (Task.isEmpty()) {

            responseObject.addProperty("message", "Please enter the task name");

        } else if (Description.isEmpty()) {

            responseObject.addProperty("message", "Please enter the task description");

        } else if (TaskDate.isEmpty()) {

            responseObject.addProperty("message", "Please Select a Task Date");

        } else if (UserName.isEmpty()) {

            responseObject.addProperty("message", "Please Sign in beafore add Tasks");

        } else {

            Session s = HibernateUtil.getSessionFactory().openSession();

            //get the user from database where name is equal to the user name
            //checl is the use is already sign in and user data is same as the user data in db
            Criteria c1 = s.createCriteria(User.class);

            c1.add(Restrictions.eq("username", UserName));

            if (c1.list().isEmpty()) {

                responseObject.addProperty("message", "User cant find, Please try again later or contact support for get help");

            } else {

                //get the user from unique resultset
                User user1 = (User) c1.uniqueResult();
                //if uset is in

                Tasks tasks = new Tasks();

                tasks.setName(Task);
                tasks.setDescription(Description);

                //format the date
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
                Date selectedDate = null;

                try {

                    selectedDate = sdf.parse(TaskDate);

                } catch (Exception e) {

                    e.printStackTrace();
                }
                //format the date

                tasks.setDate(selectedDate);
                tasks.setUser(user1);

                s.save(tasks);
                s.beginTransaction().commit();

                responseObject.addProperty("message", "1");

                responseObject.addProperty("status", true);

            }

            s.close();

        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));

    }

}
