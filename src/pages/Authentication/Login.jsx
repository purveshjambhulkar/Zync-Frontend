import { ErrorMessage, Field, Form, Formik } from "formik";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { login } from "../../features/Authentication/authSlice";
import { useNavigate } from "react-router-dom";
import axiosPublic from "../../api/axiosPublic";

const initialValues = {
  email: "",
  password: "",
};

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid Email!")
    .required("Email cannot be empty!"),
  password: Yup.string()
    .required("Password is required!")
    .min(6, "Password must be at least 6 characters!"),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (values, { resetForm }) => {
   
    try {
      const { data } = await axiosPublic.post("/signin", values);
      console.log("login")
      console.log(data);
      const token = data.token;
      const user = data.user; 

      dispatch(login({ user, token }));
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
       navigate("/");
    } catch (error) {
      console.log(error.response.data.message);
      alert(error.response.data.message);
      resetForm();
      navigate("/login");
    }

    console.log("Login form submitted:", values);
  };

  return (
    <div className="bg-[#0A1124] text-white w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-blue-500">Zync⚡</h1>
        <p className="text-sm text-gray-400 mt-1">Where Vibes Get Synced.</p>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-5">
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Field
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Field
              type="password"
              name="password"
              id="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300"
          >
            Log In
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;
