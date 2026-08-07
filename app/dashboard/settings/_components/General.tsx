"use client";

import { useSettings } from "../_context/SettingsContext";
import InputField from "./InputField";

export default function General({ initialData }: { initialData?: any }) {
  const { formData, setFormData } = useSettings();

  const generalData = formData?.general || {};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      general: {
        ...prev?.general,
        [name]: value,
      },
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-6">
      <div>
        <h3 className="text-base font-semibold text-slate-800">
          General Information
        </h3>
        <p className="text-xs text-slate-500">
          Update your organization details and contact info.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Company Name"
          name="companyName"
          placeholder="e.g. Acme Corp"
          value={generalData.companyName || ""}
          onChange={handleChange}
        />

        <InputField
          label="Company Email"
          name="companyEmail"
          type="email"
          placeholder="company@example.com"
          value={generalData.companyEmail || ""}
          onChange={handleChange}
        />

        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={generalData.phone || ""}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}