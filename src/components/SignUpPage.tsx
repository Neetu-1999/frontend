import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


// removed prop in favor of router
const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company_name: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


interface RegisterResponse {
  message?: string;
}

const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  const apiUrl = `${import.meta.env.VITE_API_BASE_URL}auth/company/register/`;
  console.log("Attempting signup with URL:", apiUrl);
  console.log("Form data:", formData);

  try {
    const res = await axios.post<RegisterResponse>(
      apiUrl,
      formData
    );

    console.log(res.data, "Signup Response");
    alert("Account Created Successfully ✅");
    setFormData({ company_name: "", first_name: "", last_name: "", email: "", password: "" });
    navigate('/login');

  } catch (error: unknown) {
    console.error("Full error object:", error);
    
    if (axios.isAxiosError(error)) {
      // within this block, `error` is narrowed to AxiosError<any>
      const axiosError = error;
      
      // If we have a response, it's an HTTP error
      if (axiosError.response?.status && axiosError.response?.data) {
        const status = axiosError.response.status;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = axiosError.response.data as Record<string, any>;
        
        console.error("HTTP Error Status:", status);
        console.error("HTTP Error Data:", data);
        
        let errorMessage = "Signup Failed ❌";
        
        if (typeof data.detail === 'string') {
          errorMessage = data.detail;
        } else if (typeof data.error === 'string') {
          errorMessage = data.error;
        } else if (typeof data.message === 'string') {
          errorMessage = data.message;
        } else if (typeof data === 'string') {
          errorMessage = data;
        }
        
        alert(`${errorMessage} (Status: ${status})`);
      } else if (axiosError.code === 'ECONNREFUSED' || axiosError.message === 'Network Error') {
        // Connection refused error
        console.error("Connection Error:", axiosError.message);
        alert(`Server is not connected to ${import.meta.env.VITE_API_BASE_URL}`);
      } else {
        // Other network errors
        console.error("Network Error:", axiosError.message);
        alert(`Network Error: ${axiosError.message}\n\nBackend server run on${import.meta.env.VITE_API_BASE_URL} `);
      }
    } else {
      console.error("Unexpected error:", error);
      alert("Unexpected error occurred ❌");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8">

        <h1 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
          Create Account
        </h1>

        <form onSubmit={handleSignup} className="space-y-5">

          <input
            type="text"
            name="company_name"
            placeholder="Company Name"
            required
            value={formData.company_name}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 dark:bg-slate-800"
          />

          <input
            type="text"
            name="first_name"
            placeholder="First Name"
            required
            value={formData.first_name}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 dark:bg-slate-800"
          />

          <input
            type="text"
            name="last_name"
            placeholder="Last Name"
            required
            value={formData.last_name}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 dark:bg-slate-800"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 dark:bg-slate-800"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 dark:bg-slate-800"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 px-4 py-3 text-white font-semibold hover:bg-violet-500"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <button
            onClick={() => navigate('/login')}
            className="text-violet-600 font-semibold"
          >
            Sign In
          </button>
        </p>

      </div>
    </div>
  );
};

export default SignupPage;