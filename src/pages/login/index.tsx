import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "@/schemas/auth.schema";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { useLogin } from "./api/useLogin";

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    loginMutation.mutate(values, {
      onSuccess: (data) => {
        console.log(data);
        localStorage.setItem("access_token", data?.data?.token);
        navigate("/dashboard");
      },
      onError: (err: any) => {
        alert(err?.response?.data?.message || "Login failed");
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
      <Card className="w-full max-w-md shadow-xl bg-secondary/10 rounded-2xl">
        <CardHeader className="flex flex-col items-center space-y-2">
          <Logo size={100} />
          <CardTitle className="text-center text-xl font-semibold break-words max-w-45">
            VC тизимига ҳуш келибсиз!
            <br />
            Давом этиш учун аккаунтингизга киринг
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-0">
            {/* Username */}
            <div>
              <Label htmlFor="username">Username</Label>
              <div className="relative my-2">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="username"
                  placeholder="Enter username"
                  {...register("username")}
                  className="pl-10 h-12"
                  autoComplete="off"
                />
              </div>
              <div className="h-5 ">
                {errors.username && (
                  <p className="text-sm text-red-500 ">
                    {errors.username.message}
                  </p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative my-2">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  {...register("password")}
                  className="pl-10 pr-10 h-12"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="h-5">
                {errors.password && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full mt-4 "
              disabled={isSubmitting || loginMutation.isPending}
            >
              {loginMutation.isPending ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
