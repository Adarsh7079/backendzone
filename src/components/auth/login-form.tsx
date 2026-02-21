"use client"

import * as z from "zod";
import { useForm } from "react-hook-form";
import { LoginSchema } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { FormError } from "./form-error";
import { FormSucess } from "./form-sucess";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
// IMPORT the hook you are trying to use
import { useRoleRedirect } from "@/hooks/useRoleRedirect"; 

const LoginForm = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleRedirect = useRoleRedirect(); // Ensure this hook is correctly exported from your hooks folder

  const emailParam = searchParams.get("email") || "";
  const passwordParam = searchParams.get("password") || "";

  // Destructure isPending (or isLoading) from your auth hook to prevent double submissions
  const { error, success, login, isPending } = useAuth();

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: emailParam,
      password: passwordParam,
    },
  });

  const urlError =
    searchParams.get("error") === "OAuthAccountNotLinked"
      ? "Email already in use with different provider"
      : "";

  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    try {
      await login(values);
      // If your useAuth doesn't automatically redirect, 
      // you would call roleRedirect() here if success is confirmed.
    } catch (err) {
      console.error("Login submission error", err);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    disabled={isPending} // Disable during loading
                    type="email"
                    placeholder="adarsh@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    disabled={isPending} // Disable during loading
                    type="password"
                    placeholder="******"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormError message={error || urlError} />
        <FormSucess message={success} />

        <Button disabled={isPending} type="submit" className="w-full">
  {isPending ? "Processing..." : "Login"}
</Button>
      </form>
    </Form>
  );
};

export default LoginForm;