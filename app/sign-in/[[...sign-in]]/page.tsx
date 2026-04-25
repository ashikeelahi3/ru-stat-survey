"use client";

import { SignIn } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 mb-5">
            <svg
              className="w-7 h-7 text-teal-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
            Admin Sign In
          </h1>
          <p className="text-slate-500 text-xs uppercase tracking-[0.2em]">
            Department of Statistics · Rajshahi University
          </p>
        </div>

        {/* Clerk Sign-In */}
        <div className="flex justify-center">
          <SignIn
            appearance={{
              baseTheme: dark,
              variables: {
                colorPrimary: "#14b8a6",
                colorBackground: "#0f172a",
                colorText: "#f1f5f9",
                colorTextSecondary: "#94a3b8",
                colorTextOnPrimaryBackground: "#ffffff",
                colorInputBackground: "#020617",
                colorInputText: "#f1f5f9",
                colorNeutral: "#94a3b8",
                colorDanger: "#f87171",
                colorSuccess: "#4ade80",
                borderRadius: "0.5rem",
              },
              elements: {
                rootBox: "w-full",

                card: "!bg-slate-900 !shadow-2xl !shadow-black/50 !border !border-slate-700/60 !rounded-xl",

                headerTitle: "!hidden",
                headerSubtitle: "!hidden",
                header: "!hidden",

                // Social buttons
                socialButtonsBlockButton:
                  "!bg-slate-800 !border !border-slate-700 hover:!bg-slate-700 !transition-colors !duration-200",
                socialButtonsBlockButtonText: "!text-slate-200 !font-medium",
                socialButtonsBlockButtonArrow: "!text-slate-400",

                // Divider
                dividerLine: "!bg-slate-700",
                dividerText:
                  "!text-slate-500 !text-xs !uppercase !tracking-widest",

                // Form labels
                formFieldLabel: "!text-slate-300 !text-sm !font-medium !mb-1",

                // Inputs
                formFieldInput:
                  "!bg-slate-950 !border !border-slate-700 !text-slate-100 !placeholder-slate-600 focus:!border-teal-500 focus:!ring-1 focus:!ring-teal-500 !transition-all !duration-200 !rounded-lg",

                // Show password button
                formFieldInputShowPasswordButton: "!text-slate-400",

                // Forgot password
                formFieldAction:
                  "!text-teal-400 hover:!text-teal-300 !text-sm !transition-colors",

                // Primary submit button
                formButtonPrimary:
                  "!bg-teal-600 hover:!bg-teal-500 !text-white !font-semibold !rounded-lg !transition-colors !duration-200 active:!scale-[0.98] !shadow-lg !shadow-teal-900/30",

                // Footer
                footerActionText: "!text-slate-500 !text-sm",
                footerActionLink:
                  "!text-teal-400 hover:!text-teal-300 !font-semibold !transition-colors",
                footer: "!bg-slate-900 !border-t !border-slate-800",

                // Identity preview (after email step)
                identityPreviewText: "!text-slate-100",
                identityPreviewEditButton:
                  "!text-teal-400 hover:!text-teal-300",

                // Error / alert states
                formFieldErrorText: "!text-red-400 !text-xs !mt-1",
                alertText: "!text-red-300",
                alert: "!bg-red-950/50 !border !border-red-800/50 !rounded-lg",

                // OTP / verification inputs
                otpCodeFieldInput:
                  "!bg-slate-950 !border-slate-700 !text-slate-100 focus:!border-teal-500",

                // Back link
                backLink: "!text-teal-400 hover:!text-teal-300",
              },
            }}
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
          />
        </div>
      </div>
    </div>
  );
}
