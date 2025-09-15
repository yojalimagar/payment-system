import { useState, type ChangeEvent, type FormEvent } from "react";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";

interface Login {
  email: string;
  password: string;
}

// 🔹 Add a prop to notify parent to switch to Signup
interface LoginProps {
  onSwitchToSignup: () => void;
}

export default function Login({ onSwitchToSignup }: LoginProps) {
  const [form, setForm] = useState<Login>({ email: "", password: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Login form submitted:", form);
    // 🔹 Call your backend API here
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardContent>
          <Typography variant="h5" className="text-center font-bold mb-6">
            Login
          </Typography>
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              value={form.email}
              onChange={handleChange}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              value={form.password}
              onChange={handleChange}
            />
            <Button type="submit" variant="contained" fullWidth>
              Login
            </Button>
          </form>

          {/* 🔹 Signup link button */}
          <div className="text-center mt-4">
            <Typography variant="body2">
              Don't have an account?{" "}
              <Button color="primary" onClick={onSwitchToSignup}>
                Signup
              </Button>
            </Typography>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
