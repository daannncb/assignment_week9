import { Suspense } from "react";
import { SlowComponent } from "@/components/SlowComponent";

export default function SignIn() {
  return (
    <div>
      <h1>Page loads with suspense</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <SlowComponent></SlowComponent>
        <h1>Sign In to my app</h1>
      </Suspense>
    </div>
  );
}
