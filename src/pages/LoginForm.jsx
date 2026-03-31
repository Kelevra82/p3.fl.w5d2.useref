import React, { useEffect, useRef } from "react";

export const LoginForm = () => {
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  return (
    <>
      <form className="mt-5 w-50 mx-auto">
        <h2 className="text-center">Login</h2>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            ref={emailRef}
            type="email"
            className="form-control"
            placeholder="Email address"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Sign In
        </button>
      </form>
    </>
  );
};
