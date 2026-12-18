import { returnsPolicy } from "@content/policies";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata = {
  title: returnsPolicy.title,
  description: returnsPolicy.metaDescription,
  alternates: { canonical: returnsPolicy.path },
};

export default function Page() {
  return <PolicyPage policy={returnsPolicy} />;
}
