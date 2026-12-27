import { Link } from "react-router";
import banner from "../../assets/bag.png";
import Logo from "../common/Logo";

function AuthLayout({ title, cardTitle, children }) {
  return (
<div className="relative flex h-dvh overflow-y-auto bg-page p-4 pt-20 text-ink xl:pt-4">
  <Logo className="absolute left-4 top-4" />
      <div className="m-auto w-full max-w-4xl">
        <h1 className="mt-1 text-3xl font-medium">{title}</h1>

        <div className="mt-5 grid items-start gap-8 lg:grid-cols-2">
          <div className="relative hidden h-[min(30rem,calc(100dvh-8rem))] overflow-hidden rounded-2xl lg:block">
            <img
              src={banner}
              alt="Bag of fresh groceries"
              className="h-full w-full object-cover object-bottom"
            />
            <h2 className="absolute left-8 top-6 max-w-64 text-2xl font-medium text-white">
              Fresh food. A warm welcome.
            </h2>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 motion-safe:animate-page-in">
            {" "}
            <h2 className="mb-4 text-xl font-medium">{cardTitle}</h2>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
