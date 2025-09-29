import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import axiosPublic from "../../api/axiosPublic";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { register } from "../../features/Authentication/authSlice";

const initialValues = {
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  gender: "",
};

const validationSchema = Yup.object({
  firstname: Yup.string().required("First name is required!"),
  lastname: Yup.string().required("Last name is required!"),
  email: Yup.string()
    .email("Invalid Email!")
    .required("Email cannot be empty!"),
  password: Yup.string()
    .required("Password is required!")
    .min(6, "Password must be at least 6 characters!"),
  gender: Yup.string().required("Gender is required!"),
});

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (values, { resetForm }) => {
    console.log("vvvvvvvvvvvvvvvvvvv");
    console.log(values);
    try {

      const payload = {
        firstName: values.firstname,
        lastName: values.lastname,
        email: values.email,
        password: values.password,
        gender: values.gender,
      };

      const { data } = await axiosPublic.post("/signup", payload); // send form values

      console.log("dddddddddddddddddddddddddddddd");
      console.log(data);
      const token = data.token;
      const user = { ...data.user, password: null }; // remove password for safety

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      dispatch(register({ user, token }));
      navigate("/");
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      alert(error.response?.data?.message || "Something went wrong!");
      resetForm();
      navigate("/login");
    }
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
            <label htmlFor="firstname" className="text-sm font-medium">
              First Name
            </label>
            <Field
              type="text"
              name="firstname"
              id="firstname"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="John"
            />
            <ErrorMessage
              name="firstname"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label htmlFor="lastname" className="text-sm font-medium">
              Last Name
            </label>
            <Field
              type="text"
              name="lastname"
              id="lastname"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="Doe"
            />
            <ErrorMessage
              name="lastname"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Field
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="you@example.com"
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
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="••••••••"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label htmlFor="gender" className="text-sm font-medium">
              Gender
            </label>
            <Field
              as="select"
              name="gender"
              id="gender"
              className="w-full mt-1 px-4 py-2 bg-[#1C2333] border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" disabled>
                Select your gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Field>
            <ErrorMessage
              name="gender"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300"
          >
            Sign Up
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Register;
