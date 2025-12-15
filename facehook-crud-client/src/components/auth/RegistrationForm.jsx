import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Field } from "../common/Field";

export const RegistrationForm = () => {
  const { setAuth, auth } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    setError,
    handleSubmit,

    formState: { errors },
  } = useForm();

  const submitForm = async (formData) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_BASE_URL}/auth/register`,
        formData
      );
      console.log(response);

      if (response.status === 201) {
        navigate("/login");
      }
    } catch (error) {
      setError("root.random", {
        type: "random",
        message: `Registration Error ${formData.email} `,
      });
      console.log(error);
    }
  };
  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="border-b border-[#3F3F3F] pb-10 lg:pb-[60px]"
    >
      <Field error={errors?.firstName} label="First Name">
        <input
          {...register("firstName", {
            required: "EmailId is required",
            minLength: {
              value: 3,
              message: "Name at least 3 characters",
            },
          })}
          type="firstName  "
          id="firstName"
          name="firstName"
          className={`auth-input  ${
            errors?.firstName ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>
      <Field label="Last Name" error={errors?.Lastname}>
        <input
          {...register("lastName", {})}
          type="lastName"
          id="lastName"
          name="lastName"
          className={`auth-input  ${
            errors?.lastName ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>
      <Field error={errors?.email} label="Email">
        <input
          {...register("email", {
            required: "EmailId is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          type="email"
          id="email"
          name="email"
          className={`auth-input  ${
            errors?.email ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>

      <Field label="Password" error={errors?.password}>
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
          className={`auth-input  ${
            errors?.password ? "border-red-500" : "border-gray-200"
          }`}
        />
      </Field>
      <p className="text-red-600 font-semibold">
        {errors?.root?.random?.message}
      </p>
      <button
        className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90"
        type="submit"
      >
        Register
      </button>
    </form>
  );
};
