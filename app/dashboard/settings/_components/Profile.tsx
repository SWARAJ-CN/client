"use client";

import { useSettings } from "../_context/SettingsContext";
import InputField from "./InputField";

export default function Profile() {
  const { formData, setFormData } = useSettings();

  const profileData = formData?.profile || {};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: typeof formData) => ({
      ...prev,
      profile: {
        ...prev?.profile,
        [name]: value,
      },
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-6">
      <div>
        <h3 className="text-base font-semibold text-slate-800">
          Profile Information
        </h3>
        <p className="text-xs text-slate-500">
          Update your personal details and contact information.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="First Name"
          name="firstName"
          placeholder="John"
          value={profileData.firstName || ""}
          onChange={handleChange}
        />

        <InputField
          label="Last Name"
          name="lastName"
          placeholder="Doe"
          value={profileData.lastName || ""}
          onChange={handleChange}
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="john.doe@example.com"
          value={profileData.email || ""}
          onChange={handleChange}
        />

        <InputField
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={profileData.phone || ""}
          onChange={handleChange}
        />

        <div className="md:col-span-2">
          <InputField
            label="Address"
            name="address"
            placeholder="123 Main St, City, Country"
            value={profileData.address || ""}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}