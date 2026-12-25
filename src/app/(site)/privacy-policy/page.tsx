import { LegalPage } from "@/components/sections/legal-page";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Privacy Policy", "How NEXT DIGITECH collects, uses and protects your information.", "/privacy-policy");

export default async function PrivacyPage() {
  const { contact_email } = await getSettings();
  return (
    <LegalPage title="Privacy Policy" description="What we collect when you use this website, why, and the choices you have." updated="25 December 2026" email={contact_email}>
      <p>NEXT DIGITECH (“we”, “us”) provides digital marketing and technology services. This policy covers this website and the enquiries you send through it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Details you give us:</strong> name, business name, email, phone or WhatsApp number, website, the service and budget you select, your preferred call time and your message.</li>
        <li><strong>WhatsApp messages:</strong> if you message us on WhatsApp, an automated assistant may ask a few questions. We keep your number and your answers so we can reply. WhatsApp is a service of Meta, which handles messages under its own terms.</li>
        <li><strong>How you found us:</strong> the page you arrived on, the referring website and any campaign or ad click identifiers in the address (such as UTM tags or Google’s click ID). These are saved with your enquiry so we know which advertising works. They are remembered in your browser for the visit, or for up to 90 days if you accept cookies.</li>
        <li><strong>Technical data:</strong> a scrambled (hashed) form of your IP address and email, used only to limit abuse of our forms, and your browser’s time zone for scheduling calls.</li>
        <li><strong>Analytics and advertising data:</strong> only if you accept cookies, usage information collected through Google Analytics, Google Tag Manager or the Meta Pixel. Meta uses Pixel information to measure our ads and may use it to show ads, under its own terms.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and arrange consultations.</li>
        <li>To prepare proposals and, if you become a client, deliver our services.</li>
        <li>To protect the website from spam and misuse, and to improve it.</li>
      </ul>
      <p>We rely on your consent and on our legitimate interest in responding to business enquiries. We do not sell your personal information.</p>
      <h2>Who we share it with</h2>
      <p>Service providers that host this website, deliver our email and WhatsApp alerts and, with your consent, provide analytics. They process data on our behalf. We may also disclose information where the law requires it.</p>
      <p>With your cookie consent, we may tell Google that an enquiry resulted from an ad, including a one-way scrambled (hashed) form of your phone number or email so it can be matched. We may also report to Google that an ad click later became a qualified enquiry or a customer. We never send your name or message.</p>
      <h2>International transfers</h2>
      <p>We work with businesses in several countries, and our providers may process data outside yours. We take reasonable steps to make sure it remains protected.</p>
      <h2>How long we keep it</h2>
      <p>Enquiry records are kept for up to 24 months after our last contact, unless you become a client or the law requires longer. You can ask us to delete them sooner.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live (including under India’s Digital Personal Data Protection Act, the UK and EU GDPR, California privacy law and the Australian Privacy Act), you may have the right to access, correct or delete your information, object to or restrict its use, or withdraw consent. Contact us and we will respond within the legal time limit. You may also complain to your local data protection authority.</p>
      <h2>Cookies</h2>
      <p>Analytics and advertising cookies are set only after you accept them, and you can change your choice from the footer. Essential cookies are used only to keep our staff signed in to the site’s administration area.</p>
      <h2>Security</h2>
      <p>We use encrypted connections, access controls and reputable providers. No method of transmission or storage is completely secure.</p>
      <h2>Changes</h2>
      <p>We will post any changes on this page and update the date above.</p>
    </LegalPage>
  );
}
