import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

type Props = {
  onDone: () => void;
  emailRef?: (element: HTMLInputElement | null) => void;
};

export function AuthForms({ onDone, emailRef }: Props) {
  return (
    <div className="mt-3 grid max-w-auth grid-cols-two gap-lay-wide max-md:grid-cols-one">
      <LoginForm onDone={onDone} />
      <RegisterForm onDone={onDone} emailRef={emailRef} />
    </div>
  );
}
