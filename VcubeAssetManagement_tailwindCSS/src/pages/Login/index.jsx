import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { login } from '../../services/authApi';
import { useGlobalContext } from '../../context/GlobalProvider'; 
import logo  from '../../assets/images/logo.png';
import { generateUniqueNumber, getYupSchema } from '../../utils/commonfunctions';
import { formConfig } from '../../components/forms/formConfig';
import { FiEye ,FiEyeOff } from "react-icons/fi";

export default function Login() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false); 
  const { setUserDetails } = useGlobalContext();
  
  useEffect(() => {
    let timer;
    if (loginError) {
      timer = setTimeout(() => setLoginError(''), 5000);
    }
    return () => clearTimeout(timer);
  }, [loginError]);

  const schema = getYupSchema(formConfig.login.fields);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const handleRoleLogin = (role) => {
  const users = {
    admin: { email: "admin@gmail.com", password: "admin123", name: "Admin User", role: "Administrator" },
    manager: { email: "manager@gmail.com", password: "manager123", name: "Manager User", role: "Manager" },
    employee: { email: "employee@gmail.com", password: "employee123", name: "Employee User", role: "Employee" },
  };

  const selectedUser = users[role];

  onSubmit({
    email: selectedUser.email,
    password: selectedUser.password,
    name: selectedUser.name,
    role: selectedUser.role,
  });
};
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const fakeAuthToken = "dummyToken123";
      localStorage.setItem("authToken", fakeAuthToken);
      setUserDetails({
      id: 1,
      name: data.name,
      role: data.role
      });
      navigate("/dashboard");
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoading(false);
    }
  };
 const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md rounded-xl shadow-md bg-[linear-gradient(45deg,#1A5CFB,#4C3EF6)]">

        {/* Header */}
        <div className="p-6 ">        
          <div className="flex gap-2">
            <div className="flex-col-6">
             <img src={logo} alt="Logo" className="w-15" />
            </div>
            <div className='flex-col-6'>
              <h2 className="text-2xl font-semibold text-white">Asset Pro</h2>
              <p className="text-white text-sm">Management System</p>
            </div>
          </div>
          <div className="text-left mt-4 pl-2"> 
            <p className="text-white text-sm">Welcome back! Please login to your account.</p>
          </div>
        
        {/* Error */}
        {loginError && (
          <div className="mt-4 bg-red-100 text-red-700 px-4 py-2 rounded text-sm">
            {loginError}
          </div>
        )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6">
          {formConfig.login.fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>

              <Controller
                name={field.name}
                control={control}
                
                render={({ field: controllerField }) => {
                  const isPassword = field.name === "password";
                  const Icon = field.icon;
                  return(
                  
                 <div className="relative"> 
                   {/* Icon */}
                    {Icon && (
                      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                    )}
                  <input
                    {...controllerField}
                     type={
                        isPassword
                          ? showPassword
                            ? "text"
                            : "password"
                          : field.type
                      }
                    placeholder={field.placeholder}
                    className={`w-full pl-9 px-5 py-2 border rounded-md focus:outline-none focus:ring-2 
                      ${
                        errors[field.name]
                          ? 'border-red-500 focus:ring-red-300'
                          : 'border-gray-300 focus:ring-blue-300'
                      }`}
                  />
                  {/* Right Eye Icon (only for password) */}
                  {isPassword && (
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </span>
                  )}
                  </div>
                )}}
              />

              {errors[field.name] && (
                <p className="mt-1 text-xs text-red-500">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}

          {/* Actions */}
          <div className="flex items-center justify-between">
           {/* <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>*/}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center  bg-[linear-gradient(45deg,#1A5CFB,#4C3EF6)] text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading && (
                <span className="h-4 w-full border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              Login
            </button>
          </div>
        </form>

        {/* Footer */}
        <footer className="text-center text-gray-700 text-sm rounded-b-xl bg-white p-6 pt-0">
          <p className="border-t border-t-gray-300 pt-5 ">Demo Account &#40;For Testing&#41; </p>
          <div className="flex gap-2 pt-4">
              <button
                type="button"
                 onClick={() => handleRoleLogin("admin")}
                className="w-full flex-col border border-purple-600 bg-purple-100 text-purple-700 py-2 rounded-md hover:bg-white hover:text-blue-600 transition"
              >
              Admin
              </button>
              <button
                type="button"
                 onClick={() => handleRoleLogin("manager")}
                className="w-full flex-col border border-blue-600 bg-blue-100 text-blue-700 py-2 rounded-md hover:bg-white hover:text-blue-600 transition"
              >
              Manager
              </button>
              <button
                type="button"
                 onClick={() => handleRoleLogin("employee")}
                className="w-full flex-col border border-green-600 bg-green-100 text-green-700 py-2 rounded-md hover:bg-white hover:text-blue-600 transition"
              >
              Employee
              </button>

          </div>
        </footer>
      </div>
    </div>
  );
}
