
import { Routes, Route } from "react-router";

import Home from "../components/component/home";
import About from "../components/component/about";
import Categories from "../components/component/categories";
import Course from "../components/component/course";
import Contact from "../components/component/contact";
import UserLogin from "../components/Student/Login/login";
import UserSignup from "../components/Student/Registration/Reg";
import AdminLogin from "../components/admin/Login/admin_login";
import AdminDashboard from "../components/admin/DashboardCard/admin_dashboard";
import AdminProtectedRoute from "../components/admin/Admin_protected_route/admin_protected_route";
import AdminCourses from "../components/admin/Course_management/admin_course_manage";
import AdminCategories from "../components/admin/Categories_Management/admin_categories_,manage";
import AdminStudents from "../components/admin/admin_student_management/admin_manage_student";
import AdminReviews from "../components/admin/admin_get_all_review/admin_review";
import AdminLessons from "../components/admin/admin_lesson_management/admin_lesson";
import MyLearning from "../components/component/my_learning";
import StudentProfile from "../components/Student/Profile/student_profile";
function Approute() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/course" element={<Course />} />

      <Route
        path="/courses/category/:categoryId"
        element={<Course />}
      />

      <Route path="/categories" element={<Categories />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/categories/:categoryId" element={<Categories/>} />

      {/* User Authentication */}
      <Route path="/signup" element={<UserSignup/>} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/my-learning/:courseId" element={<MyLearning />} />
      <Route path="/profile" element={<StudentProfile />} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Routes */}
      <Route element={<AdminProtectedRoute />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
<Route path="/admin/courses" element={<AdminCourses/>}/>
<Route path="/admin/categories" element={<AdminCategories/>}/>
<Route path="/admin/users" element={<AdminStudents/>}/>
<Route path="/admin/lessons" element={<AdminLessons/>}/>

<Route path="/admin/reviews" element={<AdminReviews/>}/>


        {/* Add more protected admin pages here */}
      </Route>
    </Routes>
  );
}

export default Approute;
