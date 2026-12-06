import { type FormEvent, useState } from "react";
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
import { clinic } from "../content/clinic";
import { clinicActions } from "../store/clinic";

const text = adminPage.login;

export function AdminLogin() {
  const [id, setId] = useState(text.credentials.id);
  const [password, setPassword] = useState(text.credentials.password);
  const [wrong, setWrong] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id.trim() === text.credentials.id && password === text.credentials.password) {
      clinicActions.signIn();
      return;
    }
    setWrong(true);
  };

  return (
    <main className="grid min-h-svh place-items-center bg-mist p-5 text-sm leading-normal tracking-normal">
      <Card className="w-login gap-5 shadow-sm">
        <CardHeader className="gap-3">
          <Logo />
          <CardTitle className="mt-2 font-min text-lg tracking-8">
            <h1>{text.title}</h1>
          </CardTitle>
          <CardDescription>{text.lead}</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="admin-login" noValidate onSubmit={submit}>
            <FieldGroup className="gap-4">
              <p className="rounded-md bg-mist px-3 py-2 text-xs text-muted-foreground">
                {text.demo}
              </p>
              <Field data-invalid={wrong || undefined}>
                <FieldLabel htmlFor="adm-id">{text.id}</FieldLabel>
                <Input
                  id="adm-id"
                  autoComplete="username"
                  value={id}
                  aria-invalid={wrong || undefined}
                  onChange={(event) => setId(event.target.value)}
                />
              </Field>
              <Field data-invalid={wrong || undefined}>
                <FieldLabel htmlFor="adm-pw">{text.password}</FieldLabel>
                <Input
                  id="adm-pw"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  aria-invalid={wrong || undefined}
                  aria-describedby={wrong ? "adm-error" : undefined}
                  onChange={(event) => setPassword(event.target.value)}
                />
                {wrong && <FieldError id="adm-error">{text.wrong}</FieldError>}
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="grid gap-4">
          <Button type="submit" form="admin-login" className="w-full">
            {text.submit}
          </Button>
          <Link className="text-sm underline underline-offset-4" to={clinic.paths.home}>
            {text.back}
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
