import { privacyPolicy } from "@content/policies";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.metaDescription,
  alternates: { canonical: privacyPolicy.path },
};

export default function Page() {
  return <PolicyPage policy={privacyPolicy} />;
}
