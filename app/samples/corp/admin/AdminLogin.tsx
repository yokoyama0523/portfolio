import { Link } from "react-router";
import { Logo } from "../components/Logo";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { adminPage } from "../content/admin";
import { paths } from "../content/paths";
import { useLogin } from "./useLogin";

const text = adminPage.login;

export function AdminLogin() {
  const login = useLogin();
  return (
    <main className="grid min-h-svh place-items-center bg-steel p-5 font-got text-sm leading-normal tracking-normal text-ink">
      <Card className="w-full max-w-login gap-5 shadow-sm">
        <CardHeader className="gap-3">
          <Logo size="sm" />
          <CardTitle className="mt-3 text-lg leading-snug font-bold">
            <h1>{text.title}</h1>
          </CardTitle>
          <CardDescription>{text.lead}</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="admin-login" noValidate onSubmit={login.submit}>
            <FieldGroup className="gap-4">
              <p className="bg-steel px-3 py-2 text-xs text-muted-foreground">{text.demo}</p>
              <Field data-invalid={login.wrong || undefined}>
                <FieldLabel htmlFor="admin-id">{text.id}</FieldLabel>
                <Input
                  id="admin-id"
                  autoComplete="username"
                  value={login.id}
                  aria-invalid={login.wrong || undefined}
                  onChange={(event) => login.setId(event.target.value)}
                />
              </Field>
              <Field data-invalid={login.wrong || undefined}>
                <FieldLabel htmlFor="admin-password">{text.password}</FieldLabel>
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={login.password}
                  aria-invalid={login.wrong || undefined}
                  aria-describedby={login.wrong ? "admin-error" : undefined}
                  onChange={(event) => login.setPassword(event.target.value)}
                />
                {login.wrong && <FieldError id="admin-error">{text.wrong}</FieldError>}
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="grid gap-4">
          <Button type="submit" form="admin-login" className="w-full">
            {text.submit}
          </Button>
          <Link className="text-center text-sm underline underline-offset-4" to={paths.home}>
            {text.back}
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
