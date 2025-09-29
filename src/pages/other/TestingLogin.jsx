import React from "react";
import { useSelector } from "react-redux";

const TestingLogin = () => {
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);

  return (
    <>
      <div>user email = {user.email}</div>
      <div>user password = {user.password}</div>
      <div>user token = {token}</div>
    </>
  );
};

export default TestingLogin;
