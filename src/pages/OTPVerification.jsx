
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";
import { verifyOtp, resendOtp } from "../services/authService";

export default function OTPVerification() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [blocked, setBlocked] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);

  const formik = useFormik({
    initialValues: {
      otp: "",
    },

    validate: (values) => {
  const errors = {};

  if (!/^\d{4}$/.test(values.otp)) {
    errors.otp = "OTP must be exactly 4 digits";
  }

  return errors;
},
    onSubmit: async (values) => {
      try {
        setApiError("");
        setSuccessMessage("");

        await verifyOtp({
          email,
          otp: values.otp,
        });

        navigate("/login", {
          replace: true,
          state: { message: "Account verified successfully. Please login." },
        });
      } catch (error) {
        setApiError(error.message);
      }
    },
  });

  const handleResend = async () => {
    try {
      setApiError("");
      setSuccessMessage("");
      setLoadingResend(true);

      const data = await resendOtp({ email });

      setRemainingAttempts(data.remainingAttempts);
      setSuccessMessage(data.message || "A new OTP has been sent.");
    } catch (error) {
      setApiError(error.message);

     if (
  error.message.toLowerCase().includes("too many") ||
  error.message.toLowerCase().includes("60 minute")
) {
  setBlocked(true);
}
    } finally {
      setLoadingResend(false);
    }
  };

  if (!email) {
    return (
      <AuthCard
        title="Email Required"
        subtitle="Please register first to receive your verification code."
      >
        <Link to="/register" className="font-semibold text-primary">
          Go to Register
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Verify Your Account"
      subtitle={`Enter the 4-digit code sent to ${email}`}
    >
      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="otp"
            className="text-sm font-semibold text-secondary"
          >
            Verification Code
          </label>

          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="0000"
            value={formik.values.otp}
            onChange={(event) => {
              const value = event.target.value
                .replace(/\D/g, "")
                .slice(0, 4);

              formik.setFieldValue("otp", value);
            }}
            className="w-full rounded-input border border-border bg-surface px-4 py-4 text-center text-2xl font-bold tracking-widest text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted"
          />
          {formik.touched.otp && formik.errors.otp && (
  <p className="text-sm text-red-500">
    {formik.errors.otp}
  </p>
)}
        </div>

        {apiError && (
          <p className="text-sm text-red-500">{apiError}</p>
        )}

        {successMessage && (
          <p className="text-sm text-green-600">{successMessage}</p>
        )}

        <AuthButton>Verify Code</AuthButton>
      </form>

      <div className="mt-6 text-center text-sm text-muted">
        Didn't receive the code?{" "}

        <button
          type="button"
          disabled={loadingResend || blocked}
          onClick={handleResend}
          className="font-semibold text-primary disabled:opacity-50"
        >
          {loadingResend ? "Sending..." : "Resend Code"}
        </button>

        {remainingAttempts !== null && (
          <p className="mt-2">
            Remaining attempts: {remainingAttempts}
          </p>
        )}
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/register"
          className="text-sm font-semibold text-primary"
        >
          Back to Register
        </Link>
      </div>
    </AuthCard>
  );
}
