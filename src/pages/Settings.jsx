import PageHeader from '../components/common/PageHeader.jsx';

export default function Settings() {
  return (
    <>
      <PageHeader eyebrow="Platform Admin" title="Settings" description="Manage platform branding, roles, certificate rules, integrations and default preferences." action={<button className="primaryBtn">Save Changes</button>} />
      <div className="settingsGrid"><div className="panel"><h3>General</h3><div className="formStack"><label>Platform Name<input defaultValue="CourseCraft AI" /></label><label>Support Email<input defaultValue="support@coursecraft.ai" /></label><label>Time Zone<select><option>Eastern Time</option><option>Asia/Karachi</option></select></label></div></div><div className="panel"><h3>Branding</h3><div className="formStack"><label>Primary Color<input defaultValue="#2563EB" /></label><label>Certificate Font<select><option>Playfair Display</option><option>Merriweather</option></select></label><label>Logo Upload<input type="file" /></label></div></div><div className="panel"><h3>Certificate Rules</h3><div className="formStack"><label>Default Passing Score<input defaultValue="80%" /></label><label>Auto Issue<select><option>Enabled</option><option>Disabled</option></select></label><label>Verification Page<select><option>Public</option><option>Private</option></select></label></div></div></div>
    </>
  );
}
