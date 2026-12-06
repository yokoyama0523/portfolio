import { ArrowLeftIcon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { wideImage } from "../assets";
import { Img } from "../components/Img";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { adminPage } from "../content/admin";
import { shop } from "../content/catalog";
import { paths } from "../content/paths";
import { useShop } from "../store/ShopContext";

const text = adminPage.login;

export function AdminLogin() {
  const { admin } = useShop();
  const [id, setId] = useState(text.credentials.id);
  const [password, setPassword] = useState(text.credentials.password);
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id.trim() === text.credentials.id && password === text.credentials.password) {
      admin.signIn();
      return;
    }
    setMessage(text.wrong);
  };
  return (
    <div className="grid min-h-svh grid-cols-login bg-muted max-md:grid-cols-one">
      <div className="relative overflow-hidden bg-primary max-md:hidden">
        <Img className="absolute inset-0 size-full object-cover" image={wideImage(text.image)} />
        <div className="absolute inset-0 bg-linear-to-t from-veil to-veil-soft" />
        <p className="absolute bottom-10 left-10 font-display text-28 leading-none font-medium tracking-20 text-primary-foreground">
          {shop.name}
        </p>
      </div>
      <div className="grid place-items-center px-6 py-12">
        <div className="grid w-login gap-4">
          <Card className="shadow-xs">
            <CardHeader>
              <CardDescription>{adminPage.brand}</CardDescription>
              <CardTitle className="text-lg">{text.title}</CardTitle>
              <CardDescription>{text.lead}</CardDescription>
            </CardHeader>
            <CardContent>
              <form noValidate onSubmit={submit}>
                <FieldGroup className="gap-4">
                  <Field>
                    <FieldLabel htmlFor="admin-id">{text.id}</FieldLabel>
                    <Input
                      id="admin-id"
                      autoComplete="username"
                      value={id}
                      onChange={(event) => setId(event.target.value)}
                    />
                  </Field>
                  <Field data-invalid={message ? true : undefined}>
                    <FieldLabel htmlFor="admin-password">{text.password}</FieldLabel>
                    <Input
                      id="admin-password"
                      type="password"
                      autoComplete="current-password"
                      aria-invalid={message ? true : undefined}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                    <FieldError>{message}</FieldError>
                  </Field>
                  <Button type="submit" className="w-full">
                    {text.submit}
                  </Button>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
          <Button variant="link" asChild className="justify-self-center text-muted-foreground">
            <Link to={paths.home}>
              <ArrowLeftIcon />
              {text.back}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
