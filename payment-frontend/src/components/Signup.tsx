import { useState, } from "react";
import type { FormEvent,  ChangeEvent } from "react";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";

interface SignupForm {
  name: string;
  email: string;
  password: string;
}

export default function Signup() {
  const [form, setForm] = useState<SignupForm>({ name: "", email: "", password: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Signup form submitted:", form);
    // 🔹 Call your backend API here
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardContent>
          <Typography variant="h5" className="text-center font-bold mb-6">
            Signup
          </Typography>
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              label="Name"
              name="name"
              fullWidth
              value={form.name}
              onChange={handleChange}
            />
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
              Signup
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
