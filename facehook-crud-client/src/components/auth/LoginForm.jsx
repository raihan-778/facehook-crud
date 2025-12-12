import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Field } from "../common/Field";
import { useContext } from "react";
import { AuthContext } from "../../context/authContext";
import { useAuth } from "../../hooks/useAuth";

export const LoginForm = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    setError,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const submitForm = (formData) => {
    const user = { ...formData };
    setAuth({ user });
    console.log(formData);
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      class="border-b border-[#3F3F3F] pb-10 lg:pb-[60px]"
    >
      <Field error={errors.email} label="Email">
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          type="email"
          id="email"
          name="email"
          className={`auth-input  ${
            errors.email ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>
      <Field label="Password" error={errors.password}>
        <input
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
          type="password"
          id="password"
          name="password"
          error={errors}
          className={`auth-input  ${
            errors.password ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>
      <button
        className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90"
        type="submit"
      >
        Login
      </button>
    </form>
  );
};
