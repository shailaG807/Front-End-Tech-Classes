
import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  User,
  Bell,
  Save,
} from "lucide-react";

const defaultSettings = {
  companyName: "EmployeeHub Technologies",
  companyEmail: "info@employeehub.com",
  companyPhone: "9876543210",
  companyAddress: "Bangalore, Karnataka",
  adminName: "Admin User",
  adminEmail: "admin@employeehub.com",
  adminRole: "Administrator",
  emailNotifications: true,
  attendanceAlerts: true,
  employeeUpdates: false,
  weeklyReports: true,
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("appSettings");

    return savedSettings
      ? { ...defaultSettings, ...JSON.parse(savedSettings) }
      : defaultSettings;
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previousSettings) => ({
      ...previousSettings,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem("appSettings", JSON.stringify(settings));
    setMessage("Settings saved successfully!");
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Application Settings</h1>
          <p>Manage your company, admin profile and preferences.</p>
        </div>

        <div className="settings-header-icon">
          <SettingsIcon size={24} />
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon purple">
              <Building2 size={21} />
            </div>

            <div>
              <h2>Company Information</h2>
              <p>Manage your organization details.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Company Email</label>
              <input
                type="email"
                name="companyEmail"
                value={settings.companyEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Company Phone</label>
              <input
                type="tel"
                name="companyPhone"
                value={settings.companyPhone}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Company Address</label>
              <input
                type="text"
                name="companyAddress"
                value={settings.companyAddress}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon blue">
              <User size={21} />
            </div>

            <div>
              <h2>Admin Profile</h2>
              <p>Manage administrator information.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Admin Name</label>
              <input
                type="text"
                name="adminName"
                value={settings.adminName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Admin Email</label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Role</label>
              <input
                type="text"
                name="adminRole"
                value={settings.adminRole}
                onChange={handleChange}
                readOnly
              />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon orange">
              <Bell size={21} />
            </div>

            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to enable.</p>
            </div>
          </div>

          <div className="settings-notification-list">
            <label className="settings-toggle-row">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive general email notifications.</p>
              </div>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Attendance Alerts</strong>
                <p>Receive alerts about employee attendance.</p>
              </div>

              <input
                type="checkbox"
                name="attendanceAlerts"
                checked={settings.attendanceAlerts}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Employee Updates</strong>
                <p>Receive updates when employee details change.</p>
              </div>

              <input
                type="checkbox"
                name="employeeUpdates"
                checked={settings.employeeUpdates}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Weekly Reports</strong>
                <p>Enable weekly employee summary preferences.</p>
              </div>

              <input
                type="checkbox"
                name="weeklyReports"
                checked={settings.weeklyReports}
                onChange={handleChange}
              />
            </label>
          </div>
        </div>

        <div className="settings-save-area">
          {message && (
            <p className="settings-success-message">{message}</p>
          )}

          <button type="submit" className="settings-save-btn">
            <Save size={17} />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
