import { Suspense } from "react";
import ResetPassword from "../../components/ResetPassword";

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ResetPassword />
    </Suspense>
  );
}
