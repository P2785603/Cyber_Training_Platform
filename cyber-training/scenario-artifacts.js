function buildScenarioArtifactHTML(department, moduleId, moduleData){
let title = (moduleData.title || moduleData.caseTitle || "").toLowerCase();
let id = moduleId.toLowerCase();

if(department === "hr" && id.includes("incident_reporting")){
return buildPayrollArtifact();
}

if(department === "hr" && id.includes("social_engineering")){
return buildPayrollArtifact();
}

if(department === "hr" && id === "gdpr"){
return buildHRDataBreachArtifact();
}

if(department === "hr" && id === "employee_data"){
return buildHRWrongManagerArtifact();
}

if(department === "hr" && id === "remote_working"){
return buildHRPublicScreenArtifact();
}

if(department === "hr" && id === "ransomware"){
return buildHRRansomwareArtifact();
}

if(department === "hr" && id === "software"){
return buildHRCloudStorageArtifact();
}

if(department === "finance" && id === "financial_data_gdpr"){
return buildFinanceSpreadsheetShareArtifact();
}

if(department === "finance" && id === "ransomware"){
return buildWannaCryArtifact();
}

if(department === "finance" && id === "insider_threats"){
return buildFinanceAccessArtifact();
}

if(department === "it" && id === "ransomware_response"){
return buildWannaCryArtifact();
}

if(department === "it" && id === "insider_access"){
return buildITAccessArtifact();
}

if(department === "operations" && id === "ransomware_continuity"){
return buildColonialPipelineArtifact();
}

if(department === "operations" && id === "operational_systems"){
return buildOperationsCloudFolderArtifact();
}

if(department === "operations" && id === "supply_chain"){
return buildSolarWindsArtifact();
}

if(department === "operations" && id === "incident_reporting"){
return buildDelayedIncidentArtifact();
}

if(department === "operations" && id.includes("social_engineering")){
return buildContractorAccessArtifact();
}

if(id.includes("invoice") || title.includes("invoice")){
return buildInvoiceArtifact();
}

if(id.includes("bec") || title.includes("business email") || title.includes("phishing") || id.includes("social_engineering") || id.includes("privileged_phishing") || id.includes("supplier_fraud")){
return buildEmailArtifact(department, moduleId);
}

if(id.includes("network") || title.includes("network")){
return buildSIEMArtifact();
}

if(id.includes("patch") || title.includes("vulnerability")){
return buildVulnerabilityArtifact();
}

if(id.includes("ransomware")){
return buildRansomwareArtifact();
}

if(id.includes("cloud")){
return buildCloudArtifact();
}

if(id.includes("malware") || title.includes("endpoint")){
return buildMalwareArtifact();
}

if(id.includes("insider") || id.includes("access_abuse") || id.includes("insider_access")){
return buildAccessArtifact();
}

if(id.includes("password") || id.includes("pam")){
return buildLoginArtifact(department, moduleId);
}

if(id.includes("backup") || id.includes("continuity") || title.includes("recovery")){
return buildRecoveryArtifact();
}

if(id.includes("supply_chain")){
return buildSupplyChainArtifact();
}

if(id.includes("payroll") || id.includes("employee_data")){
return buildPayrollArtifact();
}

if(id.includes("remote")){
return buildRemoteAccessArtifact(department);
}

if(id.includes("gdpr") || id.includes("financial_data") || id.includes("operational_systems")){
return buildFileShareArtifact();
}

return buildIncidentArtifact(department);
}

function artifactShell(label, tag, description, body){
return '<div class="scenario-artifact"><div class="artifact-header"><span>' + label + '</span><span class="artifact-tag">' + tag + '</span></div><div class="artifact-body"><p class="artifact-description">' + description + '</p>' + body + '</div></div>';
}

function buildEmailArtifact(department, moduleId){
let subject = "Urgent action required";
let sender = "support-alerts@company-secure-login.com";
let message = "Please review the attached request and complete the action before 3:00 PM today. This has been approved by senior management.";
let button = "Open Secure Portal";

if(moduleId.includes("bec")){
subject = "CONFIDENTIAL: Acquisition project transfer";
sender = "ceo.office@company-payments.co";
message = "I need you to process this acquisition-project transfer urgently before the board call. Keep this confidential and do not delay it with normal approval checks.";
button = "View Payment Details";
}
else if(moduleId.includes("privileged")){
subject = "Admin mailbox verification required";
sender = "it-security@company-sso-alerts.com";
message = "Your administrator account will be restricted unless you re-authenticate and approve the MFA prompt now.";
button = "Verify Admin Account";
}
else if(moduleId.includes("supplier")){
subject = department === "operations" ? "Urgent delivery address change" : "Updated supplier account details";
sender = department === "operations" ? "deliveries@supp1ier-logistics.com" : "accounts@supp1ier-payments.com";
message = department === "operations"
? "Please redirect the next delivery to our new address immediately. The usual contact is unavailable, so do not delay the shipment."
: "Our payment account has changed. Please update the supplier record before the next payment run.";
button = department === "operations" ? "View New Delivery Address" : "Download New Details";
}
else if(moduleId.includes("phishing_attachments")){
subject = "Urgent tax document requires review";
sender = "tax-document@revenue-files.com";
message = "Please open the attached spreadsheet and enable content to view the updated tax calculation before today's deadline.";
button = "Download Tax Spreadsheet";
}
else if(moduleId.includes("phishing_disruption")){
subject = "Delivery schedule changed";
sender = "operations-update@supp1ier-portal.com";
message = "The delivery schedule has changed. Use the link below to log in and confirm the new operational timetable immediately.";
button = "Confirm Delivery Schedule";
}
else if(department === "hr" && moduleId.includes("phishing")){
subject = "Updated workplace policy";
sender = "hr-policy@company-peopleportal.com";
message = "All employees must read the updated workplace policy today. Sign in using the link below to confirm that you have reviewed it.";
button = "Read Updated Policy";
}

return artifactShell("Scenario: Suspicious Email", "Email Evidence", "This is a fake email example. Look for warning signs such as pressure, unusual wording, suspicious links or a sender address that does not look right.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>From</strong><span>' + sender + '</span></div>'
+'<div class="email-row"><strong>To</strong><span>' + department.toUpperCase() + ' employee</span></div>'
+'<div class="email-row"><strong>Subject</strong><span>' + subject + '</span></div>'
+'<div class="email-message">' + message + '<br><span class="email-action">' + button + '</span></div>'
+'<div class="warning-line">Warning signs: urgency, unusual sender domain, request to bypass normal checks.</div>'
+'</div></div>');
}

function buildInvoiceArtifact(){
return artifactShell("Scenario: Supplier Invoice", "Payment Fraud", "This is a fake supplier invoice example. Check whether the payment details, amount, sender and urgency match the normal process.",
'<div class="invoice-paper"><div class="invoice-top"><div><div class="invoice-title">INVOICE</div><p>Northbridge Office Supplies Ltd</p></div><div><strong>Invoice:</strong> INV-2048<br><strong>Due:</strong> Today<br><strong>Total:</strong> GBP 18,420.00</div></div>'
+'<table class="invoice-table"><tr><th>Description</th><th>Amount</th></tr><tr><td>Quarterly service and equipment supply</td><td>GBP 18,420.00</td></tr></table>'
+'<p><strong>Payment details:</strong> New bank account ending 7741</p>'
+'<div class="warning-line">Red flag: supplier bank details changed by email without approved verification.</div></div>');
}

function buildSIEMArtifact(){
return artifactShell("Scenario: SIEM Alert", "High Severity", "This is a fake security monitoring alert. It shows suspicious network activity that IT staff would need to investigate.",
'<div class="siem-panel"><div class="siem-grid"><div class="siem-stat"><strong>ALERT ID</strong>SIEM-4472</div><div class="siem-stat"><strong>SOURCE</strong>10.20.14.23</div><div class="siem-stat"><strong>DESTINATION</strong>185.199.110.44</div></div>'
+'<div class="siem-alert">Potential command-and-control traffic detected. Repeated outbound connections from internal workstation to suspicious external host.</div></div>'
+'<div class="severity-strip"><span class="severity">Severity: High</span><span class="severity">Action: Investigate</span><span class="severity">Source: Endpoint + Firewall</span></div>');
}

function buildVulnerabilityArtifact(){
return artifactShell("Scenario: Vulnerability Scan", "Critical CVE", "This is a fake vulnerability scan result. It highlights a serious software weakness that should be patched quickly.",
'<div class="terminal-box">'
+'<div class="bad">CRITICAL  CVE-2017-5638  Apache Struts remote code execution</div>'
+'<div>Asset: public-web-02.company.local</div>'
+'<div>Exposure: Internet facing</div>'
+'<div class="warn">Patch status: Missing security update</div>'
+'<div>Risk priority: Immediate remediation required</div>'
+'</div>');
}

function buildRansomwareArtifact(){
return artifactShell("Scenario: Ransomware Screen", "Incident Response", "This is a fake ransomware warning screen. It shows what staff might see if files or systems were locked by an attack.",
'<div class="ransom-screen"><h3>FILES ENCRYPTED</h3><p>Your business files are no longer accessible. Payment is required to restore access.</p><p>Do not restart affected machines. Report immediately to IT/security.</p><div class="ransom-timer">Time Remaining: 23:59:41</div></div>');
}

function buildCloudArtifact(){
return artifactShell("Scenario: Cloud Storage Permissions", "Misconfiguration", "This is a fake cloud sharing screen. It shows how sensitive files can be exposed if permissions are too open.",
'<div class="file-share"><div class="file-row"><strong>company-data/</strong><span class="permission-badge">Public Internet</span></div><div class="file-row"><strong>confidential-records.csv</strong><span class="permission-badge">Anyone with link</span></div><div class="file-row"><strong>backup-export.zip</strong><span class="permission-badge">External access enabled</span></div></div>'
+'<div class="warning-line">Risk: sensitive data exposed by overly broad cloud permissions.</div>');
}

function buildMalwareArtifact(){
return artifactShell("Scenario: Endpoint Detection", "EDR Alert", "This is a fake endpoint security alert. It shows suspicious behaviour from a file on a workstation.",
'<div class="terminal-box">'
+'<div class="bad">EDR ALERT: suspicious executable detected</div>'
+'<div>Host: LAPTOP-4471</div>'
+'<div>File: update_helper.exe</div>'
+'<div>Behaviour: credential dumping pattern, persistence attempt</div>'
+'<div class="warn">Recommended action: isolate endpoint and preserve evidence</div>'
+'</div>');
}

function buildAccessArtifact(){
return artifactShell("Scenario: Privileged Access Log", "Access Abuse", "This is a fake access log. It shows unusual use of a privileged account that should be reviewed.",
'<div class="terminal-box">'
+'<div>22:14 admin account opened payroll database</div>'
+'<div>22:16 bulk export: confidential_records.csv</div>'
+'<div class="bad">22:18 access outside normal working pattern</div>'
+'<div class="warn">Control triggered: privileged user review required</div>'
+'</div>');
}

function buildLoginArtifact(department, moduleId){
let system = department === "finance" ? "Finance system" : department === "operations" ? "Operational scheduling system" : "HR system";
let account = department + ".user@company.local";
let control = "No MFA enforced";
let risk = "Unauthorised access suspected";
let action = "Required action: secure the account, investigate the sign-in and use strong, unique passwords with MFA.";

if(department === "it" || moduleId.includes("pam")){
system = "Admin portal";
account = "it.admin@company.local";
}
else if(department === "operations" && moduleId.includes("passwords_access")){
account = "shared.operations@company.local";
control = "Shared credentials accepted";
risk = "Account compromise confirmed";
action = "Required action: replace shared access with individual accounts, strong passwords and MFA.";
}
else if(department === "finance"){
control = "MFA challenge triggered";
risk = "Compromised password suspected";
action = "Required action: deny unexpected prompts, report the alert and change the exposed password.";
}

return artifactShell("Scenario: Login Security Alert", "Account Protection", "This is a fake login warning. It shows signs that an account may be at risk because of an unusual sign-in attempt.",
'<div class="login-alert"><div class="login-card"><strong>Unusual sign-in attempt</strong><span>' + system + '</span></div><div class="login-row"><span>Account</span><strong>' + account + '</strong></div><div class="login-row"><span>Location</span><strong>Unknown external network</strong></div><div class="login-row"><span>Control</span><strong>' + control + '</strong></div><div class="login-row"><span>Risk</span><strong class="bad-text">' + risk + '</strong></div></div>'
+'<div class="warning-line">' + action + '</div>');
}

function buildRecoveryArtifact(){
return artifactShell("Scenario: Recovery Status", "Business Continuity", "This is a fake recovery status panel. It shows the information teams may need when systems are unavailable after an incident.",
'<div class="siem-panel"><div class="siem-grid"><div class="siem-stat"><strong>CORE SYSTEMS</strong>Offline</div><div class="siem-stat"><strong>LAST BACKUP</strong>18 hours ago</div><div class="siem-stat"><strong>RTO TARGET</strong>4 hours</div></div><div class="siem-alert">Recovery plan activated. Backup integrity check required before restoration.</div></div>');
}

function buildSupplyChainArtifact(){
return artifactShell("Scenario: Supplier Software Alert", "Supply Chain Risk", "This is a fake supplier software warning. It shows a software update that should be checked before anyone installs it.",
'<div class="supply-chain"><div class="supply-row"><strong>Update package</strong><span>supplier_portal_patch_4.8.exe</span></div><div class="supply-row"><strong>Source</strong><span>Third-party vendor portal</span></div><div class="supply-row"><strong>Status</strong><span class="permission-badge">Unverified signature</span></div><div class="supply-row"><strong>Risk note</strong><span>Unexpected update requests admin access</span></div></div>'
+'<div class="warning-line">Red flag: third-party software should be checked before installation or deployment.</div>');
}

function buildContractorAccessArtifact(){
return artifactShell("Scenario: Contractor Access Request", "Identity Verification", "This is a fake contractor access request. It shows why staff should verify a person's identity and authorisation before allowing access to facilities or systems.",
'<div class="supply-chain"><div class="supply-row"><strong>Visitor</strong><span>External maintenance contractor</span></div><div class="supply-row"><strong>Request</strong><span>Urgent access to operations control system</span></div><div class="supply-row"><strong>Verification</strong><span class="permission-badge">No approved booking found</span></div><div class="supply-row"><strong>Required action</strong><span>Pause and confirm with an authorised contact</span></div></div>'
+'<div class="warning-line">Red flag: urgency and a convincing story do not replace identity checks or visitor procedures.</div>');
}

function buildPayrollArtifact(){
return artifactShell("Scenario: Payroll Change Request", "Identity Verification", "This is a fake payroll change request. It shows how attackers may try to redirect salary payments by impersonating an employee.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>From</strong><span>employee.payroll-update@personalmail.com</span></div>'
+'<div class="email-row"><strong>Subject</strong><span>Change my salary account before payroll closes</span></div>'
+'<div class="email-message">Please update my salary to the attached bank details today. I cannot use the normal portal right now.</div>'
+'<div class="warning-line">Required action: verify identity through approved payroll procedure before making changes.</div>'
+'</div></div>');
}

function buildRemoteAccessArtifact(department){
let system = department === "finance" ? "Banking Portal" : department === "operations" ? "Scheduling System" : "Sensitive System";
return artifactShell("Scenario: Remote Access Risk", "Insecure Connection", "This is a simple remote-working risk diagram. It shows how using an unsafe connection can expose access to sensitive systems.",
'<div class="diagram"><div class="diagram-node">Public Wi-Fi</div><div class="diagram-arrow">--></div><div class="diagram-node">No Required VPN</div><div class="diagram-arrow">--></div><div class="diagram-node">' + system + '</div></div>'
+'<div class="warning-line">Risk: sensitive work should use approved devices, MFA and secure remote access such as VPN where required.</div>');
}

function buildFileShareArtifact(){
return artifactShell("Scenario: External File Share", "Data Protection", "This is a fake file-sharing example. It shows how sensitive documents can be exposed if the wrong people or permissions are selected.",
'<div class="file-share"><div class="file-row"><strong>salary_export.xlsx</strong><span class="permission-badge">External recipient</span></div><div class="file-row"><strong>employee-addresses.csv</strong><span class="permission-badge">Edit access</span></div><div class="file-row"><strong>board-financials.pdf</strong><span class="permission-badge">Link forwarding allowed</span></div></div>'
+'<div class="warning-line">Potential breach: check recipients, permissions and data classification before sharing.</div>');
}

function buildHRDataBreachArtifact(){
return artifactShell("Scenario: HR Spreadsheet Sent to Wrong Recipient", "Data Protection", "This is a fake email example. It shows how a recipient mistake can expose sensitive employee information.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>To</strong><span>wrong.recipient@externalmail.com</span></div>'
+'<div class="email-row"><strong>Attachment</strong><span>employee-records.xlsx</span></div>'
+'<div class="email-row"><strong>Contains</strong><span>Employee names, salaries, addresses and bank details</span></div>'
+'<div class="warning-line">Potential personal data breach: report the mistake immediately and follow the approved data breach process.</div>'
+'</div></div>');
}

function buildHRWrongManagerArtifact(){
return artifactShell("Scenario: Employee File Sent to Wrong Manager", "Internal Data Exposure", "This is a fake internal sharing example. It shows how autocomplete can send sensitive employee information to the wrong person.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>To</strong><span>wrong.manager@company.local</span></div>'
+'<div class="email-row"><strong>Attachment</strong><span>employee-review-records.xlsx</span></div>'
+'<div class="email-row"><strong>Contains</strong><span>Names, addresses, absence notes and performance comments</span></div>'
+'<div class="warning-line">Internal data exposure: report the mistake and reduce access immediately.</div>'
+'</div></div>');
}

function buildHRPublicScreenArtifact(){
return artifactShell("Scenario: HR Records Visible in Public", "Privacy Risk", "This is a simple public-working example. It shows how sensitive employee information can be exposed when a screen is visible to other people.",
'<div class="diagram"><div class="diagram-node">Cafe Workspace</div><div class="diagram-arrow">--></div><div class="diagram-node">HR Spreadsheet Open</div><div class="diagram-arrow">--></div><div class="diagram-node">Sensitive Records Visible</div></div>'
+'<div class="warning-line">Risk: protect screens, devices and files when working away from the office.</div>');
}

function buildHRRansomwareArtifact(){
return artifactShell("Scenario: Malicious CV Attachment", "Ransomware Risk", "This is a fake recruitment email example. It shows how an unsafe CV attachment can infect an HR device and lock files.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>From</strong><span>applicant@personalmail.com</span></div>'
+'<div class="email-row"><strong>Attachment</strong><span>candidate-cv.docm</span></div>'
+'<div class="email-row"><strong>Risk</strong><span>Malicious attachment may run malware</span></div>'
+'<div class="warning-line">Required action: report suspicious attachments and follow the approved malware response process.</div>'
+'</div></div>');
}

function buildHRCloudStorageArtifact(){
return artifactShell("Scenario: HR Cloud Folder Permissions", "Cloud Storage Risk", "This is a fake cloud-storage sharing screen. It shows how sensitive HR files can be exposed when folder permissions are too broad.",
'<div class="file-share"><div class="file-row"><strong>employee-records/</strong><span class="permission-badge">Anyone with link</span></div><div class="file-row"><strong>absence-records.xlsx</strong><span class="permission-badge">External viewing enabled</span></div><div class="file-row"><strong>salary-review-notes.docx</strong><span class="permission-badge">External viewing enabled</span></div></div>'
+'<div class="warning-line">Risk: review cloud folder permissions and restrict access to authorised HR staff.</div>');
}

function buildFinanceSpreadsheetShareArtifact(){
return artifactShell("Scenario: Finance Spreadsheet Shared Externally", "Data Protection", "This is a fake sharing example. It shows how autocomplete can expose salary information to an external recipient.",
'<div class="email-window"><div class="email-toolbar"><span class="email-dot"></span><span class="email-dot"></span><span class="email-dot"></span></div><div class="email-content">'
+'<div class="email-row"><strong>To</strong><span>external.recipient@outside-company.com</span></div>'
+'<div class="email-row"><strong>Attachment</strong><span>employee-salary-report.xlsx</span></div>'
+'<div class="email-row"><strong>Contains</strong><span>Employee salary information</span></div>'
+'<div class="warning-line">Potential breach: check recipients carefully and report accidental sharing immediately.</div>'
+'</div></div>');
}

function buildOperationsCloudFolderArtifact(){
return artifactShell("Scenario: Operational Cloud Folder Exposed", "Permission Risk", "This is a fake cloud folder example. It shows how a link-sharing setting can expose internal operational information.",
'<div class="file-share"><div class="file-row"><strong>operational-reports/</strong><span class="permission-badge">Anyone with link</span></div><div class="file-row"><strong>supplier-contacts.xlsx</strong><span class="permission-badge">External viewing enabled</span></div><div class="file-row"><strong>internal-service-notes.docx</strong><span class="permission-badge">External viewing enabled</span></div></div>'
+'<div class="warning-line">Risk: review cloud permissions and restrict access to authorised users.</div>');
}

function buildDelayedIncidentArtifact(){
return artifactShell("Scenario: Cyber Incident Report Delayed", "Escalation Required", "This is a fake incident timeline. It shows how delay can give attackers more time to disrupt services.",
'<div class="terminal-box"><div>09:10 unusual system behaviour noticed</div><div>09:35 issue assumed to be a normal outage</div><div class="bad">13:20 cyber concern finally reported</div><div class="warn">Impact: delayed escalation increased the time available for disruption</div></div>');
}

function buildFinanceAccessArtifact(){
return artifactShell("Scenario: Finance Access Misuse", "Insider Threat", "This is a fake access log. It shows suspicious activity by a finance employee before leaving the organisation.",
'<div class="terminal-box"><div>16:42 supplier payment records opened</div><div>16:49 bulk export: supplier-payment-records.csv</div><div class="bad">16:56 unauthorised changes attempted before final working day</div><div class="warn">Control triggered: review access and remove leaver permissions promptly</div></div>');
}

function buildITAccessArtifact(){
return artifactShell("Scenario: Privileged IT Access Misuse", "Access Abuse", "This is a fake privileged access log. It shows activity outside an IT employee's approved role.",
'<div class="terminal-box"><div>22:14 privileged account opened confidential records</div><div>22:16 bulk export: confidential-records.csv</div><div class="bad">22:18 access outside approved role and normal working pattern</div><div class="warn">Control triggered: privileged user review required</div></div>');
}

function buildWannaCryArtifact(){
return artifactShell("Scenario: WannaCry Ransomware Outage", "Ransomware Response", "This panel represents the disruption caused when ransomware spreads across vulnerable systems.",
'<div class="siem-panel"><div class="siem-grid"><div class="siem-stat"><strong>SYSTEM STATUS</strong>Services disrupted</div><div class="siem-stat"><strong>SPREAD</strong>Multiple devices</div><div class="siem-stat"><strong>RESPONSE</strong>Contain and recover</div></div><div class="siem-alert">Ransomware activity detected across vulnerable systems. Isolate affected devices, report the incident and begin approved recovery procedures.</div></div>');
}

function buildColonialPipelineArtifact(){
return artifactShell("Scenario: Colonial Pipeline Operational Disruption", "Business Continuity", "This panel represents how ransomware affecting business systems can lead to precautionary shutdowns and serious operational disruption.",
'<div class="siem-panel"><div class="siem-grid"><div class="siem-stat"><strong>BUSINESS SYSTEMS</strong>Ransomware incident</div><div class="siem-stat"><strong>OPERATIONS</strong>Precautionary shutdown</div><div class="siem-stat"><strong>RESPONSE</strong>Continuity plan active</div></div><div class="siem-alert">Operational control systems were disconnected as a precaution. Teams must protect safety, report quickly and follow continuity procedures.</div></div>');
}

function buildSolarWindsArtifact(){
return artifactShell("Scenario: Compromised Supplier Software Update", "Supply Chain Risk", "This panel represents a trusted supplier update that has been compromised upstream before reaching customers.",
'<div class="supply-chain"><div class="supply-row"><strong>Update package</strong><span>trusted-monitoring-update.exe</span></div><div class="supply-row"><strong>Source</strong><span>Approved supplier update channel</span></div><div class="supply-row"><strong>Status</strong><span class="permission-badge">Trusted update compromised upstream</span></div><div class="supply-row"><strong>Risk note</strong><span>Malicious code introduced through supplier software</span></div></div>'
+'<div class="warning-line">Supply chain lesson: trusted suppliers still need monitoring, layered controls and incident response planning.</div>');
}

function buildIncidentArtifact(department){
return artifactShell("Scenario: Incident Report", "Report Required", "This is a fake incident report summary. It shows the type of information staff should pass on when reporting a cyber concern.",
'<div class="file-share"><div class="file-row"><strong>Department</strong><span>' + department.toUpperCase() + '</span></div><div class="file-row"><strong>Incident type</strong><span>Suspicious cyber event</span></div><div class="file-row"><strong>Priority</strong><span class="permission-badge">Needs triage</span></div></div>');
}

