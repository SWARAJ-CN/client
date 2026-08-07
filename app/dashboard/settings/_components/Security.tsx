"use client";

import { useSettings } from "../_context/SettingsContext";
import InputField from "./InputField";

export default function Security() {
  const { formData, setFormData } = useSettings();

  const securityData = formData?.security || {};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: typeof formData) => ({
      ...prev,
      security: {
        ...prev?.security,
        [name]: value,
      },
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-6">
      <div>
        <h3 className="text-base font-semibold text-slate-800">
          Security Settings
        </h3>
        <p className="text-xs text-slate-500">
          Manage your account password and account recovery details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <InputField
            label="Current Password"
            name="currentPassword"
            type="password"
            placeholder="••••••••"
            value={securityData.currentPassword || ""}
            onChange={handleChange}
          />
        </div>

        <InputField
          label="New Password"
          name="newPassword"
          type="password"
          placeholder="••••••••"
          value={securityData.newPassword || ""}
          onChange={handleChange}
        />

        <InputField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
          value={securityData.confirmPassword || ""}
          onChange={handleChange}
        />

        <InputField
          label="Recovery Email"
          name="recoveryEmail"
          type="email"
          placeholder="recovery@example.com"
          value={securityData.recoveryEmail || ""}
          onChange={handleChange}
        />

        <InputField
          label="Recovery Phone"
          name="recoveryPhone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={securityData.recoveryPhone || ""}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}