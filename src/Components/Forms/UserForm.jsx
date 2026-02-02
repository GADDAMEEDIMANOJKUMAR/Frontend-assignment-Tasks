import { useState } from "react";

export default function UserForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let temp = {};

    if (!formData.name.trim())
      temp.name = "Name is required";

    if (!/\S+@\S+\.\S+/.test(formData.email))
      temp.email = "Email is invalid";

    if (!formData.password.trim())
      temp.password = "Password is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert("Form submitted successfully!");
  };

  return (
    <form
      onSubmit={submit}
      className="
        max-w-md
        mx-auto
        bg-white/80
        backdrop-blur
        border border-white/30
        p-6
        rounded-2xl
        shadow-xl
        space-y-5
      "
    >

      <h2 className="text-center text-xl font-bold text-gray-800">
        User Registration Form
      </h2>

      {/* Name */}
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="
            w-full
            border
            border-gray-300
            rounded-lg
            px-3
            py-2
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />

        {errors.name && (
          <p className="text-sm text-red-500">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Email
        </label>

        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="
            w-full
            border
            border-gray-300
            rounded-lg
            px-3
            py-2
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />

        {errors.email && (
          <p className="text-sm text-red-500">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>

        <div className="flex items-center gap-2">

          <input
            type={show ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="
              flex-1
              border
              border-gray-300
              rounded-lg
              px-3
              py-2
              focus:outline-none
              focus:ring-2
              focus:ring-indigo-500
            "
          />

          <button
            type="button"
            onClick={() => setShow(!show)}
            className="
              px-3
              py-2
              text-sm
              rounded-lg
              border
              bg-white
              hover:bg-gray-100
            "
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>

        {errors.password && (
          <p className="text-sm text-red-500">
            {errors.password}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="
          w-full
          py-2.5
          rounded-lg
          font-semibold
          text-white
          bg-gradient-to-r
          from-indigo-500
          via-purple-500
          to-pink-500
          hover:opacity-90
          transition
        "
      >
        Create Account
      </button>

    </form>
  );
}
