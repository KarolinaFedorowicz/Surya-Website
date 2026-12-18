import { shippingPolicy } from "@content/policies";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata = {
  title: shippingPolicy.title,
  description: shippingPolicy.metaDescription,
  alternates: { canonical: shippingPolicy.path },
};

export default function Page() {
  return <PolicyPage policy={shippingPolicy} />;
}
