
/*import { useNavigate } from "react-router-dom";
import { registerschema } from "../compenents/formschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerschema)
  });

  function onSubmit1(data) {
    console.log(data);
    alert("Register successful!");

    navigate("/", {
      state: data
    });
  }

  return (
    <div>
      <h1>Register Page</h1>
      
      <form onSubmit={handleSubmit(onSubmit1)}>
        <div>
          <input
            type="text"
            placeholder="Enter your name"
            {...register("name")}
          />
          <p>{errors.name?.message}</p>
        </div>

        <div>
          <input type="email" placeholder="Enter your email"
            {...register("email")}
          />
          <p>{errors.email?.message}</p>
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
          <p>{errors.password?.message}</p>
        </div>

        <div>
          <input
            type="number"
            placeholder="Enter your age"
            {...register("age", { valueAsNumber: true })}
          />
          <p>{errors.age?.message}</p>
        </div>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}*/


import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/formschema/registerschema.js";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api.js";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    // REGISTER USER
    const onsubmit = async (data) => {
        console.log("Sending data:", data);

        try {
            const response = await API.post(
                "/api/users/register",
                data
            );

            console.log("Backend response:", response.data);

            if (response.data.success === true) {
                alert("Registration successful!");
                navigate("/tasks");
            } else {
                alert(response.data.message || "Registration failed");
            }

        } catch (error) {
            console.log("Full error:", error);
            console.log("Status:", error.response?.status);

            console.log(
                "Backend message:",
                error.response?.data?.message
            );

            alert(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        }
    };

    // VALIDATION ERRORS
    const onerror = (errors) => {
        console.log("Validation Errors:", errors);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F2CDBB] to-[#E8B6A1] px-4 py-10">

            <form
                onSubmit={handleSubmit(onsubmit, onerror)}
                className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-4xl p-8 space-y-5 flex flex-col items-center"
            >

                <h1 className="font-bold text-3xl py-4">
                    REGISTER
                </h1>

                {/* NAME */}
                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                    className="w-72 px-4 py-3 bg-white/20 border border-white/40 rounded-3xl outline-none focus:ring-2 focus:ring-white"
                />

                <p className="text-red-600 text-sm">
                    {errors.name?.message}
                </p>

                {/* EMAIL */}
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className="w-72 px-4 py-3 bg-white/20 border border-white/40 rounded-3xl outline-none focus:ring-2 focus:ring-white"
                />

                <p className="text-red-600 text-sm">
                    {errors.email?.message}
                </p>

                {/* PASSWORD */}
                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password")}
                    className="w-72 px-4 py-3 bg-white/20 border border-white/40 rounded-3xl outline-none focus:ring-2 focus:ring-white"
                />

                <p className="text-red-600 text-sm">
                    {errors.password?.message}
                </p>

                {/* AGE */}
                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age", {
                        valueAsNumber: true
                    })}
                    className="w-72 px-4 py-3 bg-white/20 border border-white/40 rounded-3xl outline-none focus:ring-2 focus:ring-white"
                />

                <p className="text-red-600 text-sm">
                    {errors.age?.message}
                </p>

                {/* SUBMIT */}
                <button
                    type="submit"
                    className="w-32 py-3 bg-white/30 border border-white/50 rounded-3xl font-semibold shadow-lg transition hover:bg-white/50"
                >
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Register;

