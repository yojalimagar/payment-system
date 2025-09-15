import { useState } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import Login from "../components/Login";
import Signup from "../components/Signup";

export default function HomePage() {
  const [activeForm, setActiveForm] = useState<"login" | "signup" | null>(null);

  const handleShowForm = (form: "login" | "signup") => {
    setActiveForm(form);
  };

  const handleBack = () => {
    setActiveForm(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      {!activeForm && (
        <Card className="w-full max-w-sm shadow-lg rounded-2xl text-center p-6">
          <CardContent>
            <Typography variant="h4" className="mb-6 font-bold">
              Welcome
            </Typography>
            <div className="flex flex-col gap-4">
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleShowForm("login")}
              >
                Login
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => handleShowForm("signup")}
              >
                Signup
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeForm === "login" && (
        <div className="w-full max-w-md">
          <Login onSwitchToSignup={() => setActiveForm("signup")} />
          <Button className="mt-4" onClick={handleBack}>
            Back
          </Button>
        </div>
      )}

      {activeForm === "signup" && (
        <div className="w-full max-w-md">
          <Signup />
          <Button className="mt-4" onClick={handleBack}>
            Back
          </Button>
        </div>
      )}
    </div>
  );
}
