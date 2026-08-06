"use client"
import React, { useState } from 'react';

const Settings = () => {
  
  const [settings, setSettings] = useState({
   
    followEmail: true,
    answerEmail: false,
    mentionEmail: true,
    directMessages: true,
    
    
    newLaunches: false,
    productUpdates: false,
    newsletter: true,
    pushNotifications: true,

    
    twoFactor: true,
    publicProfile: false,
  });

  type SettingsState = typeof settings;

const handleToggle = (key: keyof SettingsState) => {
  setSettings((prev) => ({
    ...prev,
    [key]: !prev[key],
  }));
};

  return (
    <div className="w-full min-h-screen  flex justify-center items-start">
      <div className=" w-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 transition-all">
       
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-6">
          Platform Settings
        </h2>

        <div className="space-y-8">
          
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
              Account
            </h3>
            <div className="space-y-4">
              <ToggleItem
                label="Email me when someone follows me"
                enabled={settings.followEmail}
                onChange={() => handleToggle('followEmail')}
              />
              <ToggleItem
                label="Email me when someone answers on my post"
                enabled={settings.answerEmail}
                onChange={() => handleToggle('answerEmail')}
              />
              <ToggleItem
                label="Email me when someone mentions me"
                enabled={settings.mentionEmail}
                onChange={() => handleToggle('mentionEmail')}
              />
              <ToggleItem
                label="Allow direct messages from anyone"
                enabled={settings.directMessages}
                onChange={() => handleToggle('directMessages')}
              />
            </div>
          </div>

          {/* SECTION 2: APPLICATION */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
              Application
            </h3>
            <div className="space-y-4">
              <ToggleItem
                label="New launches and projects"
                enabled={settings.newLaunches}
                onChange={() => handleToggle('newLaunches')}
              />
              <ToggleItem
                label="Monthly product updates"
                enabled={settings.productUpdates}
                onChange={() => handleToggle('productUpdates')}
              />
              <ToggleItem
                label="Subscribe to newsletter"
                enabled={settings.newsletter}
                onChange={() => handleToggle('newsletter')}
              />
              <ToggleItem
                label="Enable browser push notifications"
                enabled={settings.pushNotifications}
                onChange={() => handleToggle('pushNotifications')}
              />
            </div>
          </div>

         
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
              Privacy & Security
            </h3>
            <div className="space-y-4">
              <ToggleItem
                label="Two-factor authentication (2FA)"
                enabled={settings.twoFactor}
                onChange={() => handleToggle('twoFactor')}
              />
              <ToggleItem
                label="Make profile public"
                enabled={settings.publicProfile}
                onChange={() => handleToggle('publicProfile')}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ToggleItemProps {
  label: string;
  enabled: boolean;
  onChange: () => void;
}

const ToggleItem = ({
  label,
  enabled,
  onChange,
}: ToggleItemProps) => {
  return (
    <label className="flex items-center space-x-3.5 cursor-pointer group select-none">
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 ${
          enabled ? 'bg-teal-400' : 'bg-slate-200'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
            enabled ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      <span className="text-sm font-normal text-slate-500 group-hover:text-slate-700 transition-colors">
        {label}
      </span>
    </label>
  );
};

export default Settings;