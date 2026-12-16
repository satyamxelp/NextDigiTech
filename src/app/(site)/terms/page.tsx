import { LegalPage } from "@/components/sections/legal-page";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Terms & Conditions", "The terms that apply to using the NEXT DIGITECH website and services.", "/terms");

export default async function TermsPage() {
  const { contact_email } = await getSettings();
  return (
    <LegalPage title="Terms & Conditions" description="The terms that apply when you use this website or engage our services." updated="16 December 2026" email={contact_email}>
      <h2>Using this website</h2>
      <p>You may browse this site and contact us through it. Do not misuse it, attempt unauthorised access or submit false or unlawful content.</p>
      <h2>Proposals and agreements</h2>
      <p>Information and prices on this website are not a binding offer. The scope, fees, timelines and payment terms of any engagement are set out in a written proposal or agreement, which takes priority over these terms.</p>
      <h2>Fees and advertising budgets</h2>
      <p>Monthly fees cover our services. Advertising spend, third-party software, domains and hosting are separate unless a proposal says otherwise. Applicable taxes are additional.</p>
      <h2>Results</h2>
      <p>We work to improve your marketing performance, but we do not guarantee particular rankings, lead volumes or revenue. Results depend on factors including your market, offer, budget and the policies of platforms we do not control. Sample projects and demo dashboard figures on this site are illustrative only.</p>
      <h2>Your responsibilities</h2>
      <p>Clients provide accurate information, timely approvals and the rights to any material they supply, and remain responsible for the legality of their products and claims.</p>
      <h2>Intellectual property</h2>
      <p>Website content belongs to NEXT DIGITECH or its licensors. Ownership of client deliverables is set out in the client agreement. Product names such as Google, Meta and WhatsApp are trademarks of their owners; mentioning them does not imply partnership or endorsement.</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, we are not liable for indirect or consequential loss arising from use of this website. Nothing limits liability that cannot legally be limited.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, without affecting mandatory consumer protections where you live.</p>
    </LegalPage>
  );
}
