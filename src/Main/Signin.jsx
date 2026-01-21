import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  EnvelopeIcon,
  LockClosedIcon,
  ClipboardIcon,
} from "@heroicons/react/24/outline";

export default function Signin() {
  const userCreds = {
    email: "user@nextall.com",
    password: "user123",
  };

  const adminCreds = {
    email: "admin@nextall.com",
    password: "admin123",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center">Signin</h1>
        <p className="text-gray-500 text-center mt-2">
          Sign in to your account to continue
        </p>

        <Formik
          initialValues={{ email: "", password: "", remember: false }}
          validationSchema={Yup.object({
            email: Yup.string()
              .email("Invalid email")
              .required("Email is required"),
            password: Yup.string()
              .min(6, "Minimum 6 characters")
              .required("Password is required"),
          })}
          onSubmit={(values) => {
            console.log("Form Values:", values);
          }}
        >
          {({ setValues }) => (
            <>
              {/* COPY CREDENTIALS */}
              <div className="mt-6 space-y-3">
                <CopyBox
                  title="User Credentials"
                  creds={userCreds}
                  onCopy={() => setValues(userCreds)}
                  bgColor="bg-red-500"
                />

                <CopyBox
                  title="Admin Credentials"
                  creds={adminCreds}
                  onCopy={() => setValues(adminCreds)}
                  bgColor="bg-blue-500"
                />
              </div>

              {/* FORM */}
              <Form className="mt-6 space-y-4">
                
                {/* EMAIL */}
                <div>
                  <div className="flex items-center border rounded-md px-3 py-2">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    <Field
                      name="email"
                      type="email"
                      placeholder="Email"
                      className="ml-2 w-full outline-none"
                    />
                  </div>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <div className="flex items-center border rounded-md px-3 py-2">
                    <LockClosedIcon className="h-5 w-5 text-gray-400" />
                    <Field
                      name="password"
                      type="password"
                      placeholder="Password"
                      className="ml-2 w-full outline-none"
                    />
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* REMEMBER + FORGOT */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <Field type="checkbox" name="remember" />
                    Remember me
                  </label>

                  <span className="text-blue-600 cursor-pointer hover:underline">
                    Forgot Password?
                  </span>
                </div>

                {/* SIGNIN BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
                >
                  Signin
                </button>

                {/* SIGNUP */}
                <p className="text-center text-sm mt-4">
                  Don’t have an account?{" "}
                  <span className="text-blue-600 cursor-pointer hover:underline">
                    Signup
                  </span>
                </p>
              </Form>
            </>
          )}
        </Formik>
      </div>
    </div>
  );
}

/* ---------- Copy Credentials Box ---------- */

function CopyBox({ title, creds, onCopy, bgColor }) {
  return (
    <div className={`flex items-center justify-between border rounded-md px-4 py-2 ${bgColor} text-white`}>
      <div className="text-sm">
        <p className="font-medium">{title}</p>
        <p>{creds.email}</p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="flex items-center gap-1 text-white hover:underline"
      >
        <ClipboardIcon className="h-4 w-4" />
        Copy
      </button>
    </div>
  );
}
