import { PasswordForm, SettingsForm } from "@/components/admin/settings-forms";
import { AdminHeader, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { getSettings } from "@/lib/content";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const settings = await getSettings();
  return (
    <>
      <AdminHeader title="Settings" description="Contact details shown on the website. Anything left empty is hidden." />
      <Panel className="p-6"><SettingsForm settings={settings} /></Panel>
      <h2 className="mt-10 mb-3 text-lg font-semibold">Your password</h2>
      <Panel className="p-6"><PasswordForm /></Panel>
    </>
  );
}
