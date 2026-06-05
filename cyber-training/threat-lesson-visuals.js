function threatImage(path, alt, label){
return '<figure class="threat-image-card"><img src="../assets/' + path + '" alt="' + alt + '"><figcaption>' + label + '</figcaption></figure>';
}

function getRoleLessonImage(department, moduleId){
if(department === "it" && moduleId === "patch_vulnerability"){
return '<figure class="lesson-topic-image"><img src="../assets/patchmanagement.png" alt="Illustration representing patch management and vulnerability security"></figure>';
}
if(department === "it" && moduleId === "network_monitoring"){
return '<figure class="lesson-topic-image"><img src="../assets/networksecurity.png" alt="Illustration representing network security and monitoring"></figure>';
}
if(department === "it" && moduleId === "cloud_misconfiguration"){
return '<figure class="lesson-topic-image"><img src="../assets/cloudsecurity.png" alt="Illustration representing cloud security and misconfiguration risks"></figure>';
}
if(department === "it" && moduleId === "malware_endpoint"){
return '<figure class="lesson-topic-image"><img src="../assets/malwareanalysis.png" alt="Illustration representing malware analysis and endpoint security"></figure>';
}
if(department === "it" && moduleId === "insider_access"){
return '<figure class="lesson-topic-image"><img src="../assets/insiderthreat.png" alt="Illustration representing insider threats and access abuse"></figure>';
}
if(department === "it" && moduleId === "backup_recovery"){
return '<figure class="lesson-topic-image"><img src="../assets/databackuprecovery.png" alt="Illustration representing backup, recovery and business continuity"></figure>';
}
if(department === "operations" && moduleId === "supplier_fraud"){
return '<figure class="lesson-topic-image"><img src="../assets/businessemailfraud.png" alt="Illustration representing business email and supplier fraud"></figure>';
}
if(department === "operations" && moduleId === "operational_systems"){
return '<figure class="lesson-topic-image"><img src="../assets/operationalsystemssecurity.png" alt="Illustration representing secure use of operational systems"></figure>';
}
if(department === "operations" && moduleId === "supply_chain"){
return '<figure class="lesson-topic-image"><img src="../assets/supplychain.png" alt="Illustration representing supply chain cybersecurity"></figure>';
}
if(department === "finance" && moduleId === "bec"){
return '<figure class="lesson-topic-image"><img src="../assets/businessemailcompromise.png" alt="Illustration representing business email compromise"></figure>';
}
if(department === "finance" && moduleId === "invoice_payment_fraud"){
return '<figure class="lesson-topic-image"><img src="../assets/invoice-paymentfraud.png" alt="Illustration representing invoice and payment fraud"></figure>';
}
if(department === "finance" && moduleId === "payroll_security"){
return '<figure class="lesson-topic-image"><img src="../assets/payrollsecurity.png" alt="Illustration representing payroll security and employee data protection"></figure>';
}
if(department === "finance" && moduleId === "financial_data_gdpr"){
return '<figure class="lesson-topic-image"><img src="../assets/financialsecurity.png" alt="Illustration representing secure handling of financial data"></figure>';
}
if(department === "finance" && moduleId === "insider_threats"){
return '<figure class="lesson-topic-image"><img src="../assets/insiderthreat.png" alt="Illustration representing insider threats in finance"></figure>';
}
if((department === "hr" || department === "operations") && moduleId === "social_engineering"){
return '<figure class="lesson-topic-image"><img src="../assets/social-engineering.png" alt="Illustration showing a social engineering attack"></figure>';
}
if((department === "hr" && moduleId === "gdpr") || (department === "finance" && moduleId === "financial_data_gdpr")){
return '<figure class="lesson-topic-image"><img src="../assets/data-protection.png" alt="Illustration representing data protection and secure handling of information"></figure>';
}
if((department === "hr" || department === "finance") && moduleId === "passwords"
|| department === "it" && moduleId === "pam_passwords"
|| department === "operations" && moduleId === "passwords_access"){
return '<figure class="lesson-topic-image"><img src="../assets/password-security.png" alt="Illustration representing password and account security"></figure>';
}
if(department === "hr" && moduleId === "software"){
return '<figure class="lesson-topic-image"><img src="../assets/hrsoftware-cloud.png" alt="Illustration representing secure use of HR software and cloud platforms"></figure>';
}
if(department === "hr" && moduleId === "employee_data"){
return '<figure class="lesson-topic-image"><img src="../assets/handlingemployeedata.png" alt="Illustration representing secure handling of employee data"></figure>';
}
if(moduleId === "ransomware" || moduleId === "ransomware_response" || moduleId === "ransomware_continuity"){
return '<figure class="lesson-topic-image"><img src="../assets/ransomwareawareness.png" alt="Illustration representing ransomware awareness and response"></figure>';
}
if(moduleId === "remote_working" || moduleId === "remote_device"){
return '<figure class="lesson-topic-image"><img src="../assets/remoteworking.png" alt="Illustration representing secure remote working"></figure>';
}
if(moduleId === "incident_reporting"){
return '<figure class="lesson-topic-image"><img src="../assets/incidentreporting.png" alt="Illustration representing cyber incident reporting"></figure>';
}
if(moduleId === "phishing" || moduleId === "phishing_attachments" || moduleId === "phishing_disruption" || moduleId === "privileged_phishing"){
return '<figure class="lesson-topic-image"><img src="../assets/phishingemail.png" alt="Illustration representing phishing and suspicious emails"></figure>';
}
return "";
}

function roleLessonFlow(title, description, steps){
let boxes = steps.map((step, index) => {
let boxClass = index === steps.length - 1 ? "warning" : index === 0 ? "caution" : "";
return '<div class="visual-box ' + boxClass + '">' + step[0] + '<small>' + step[1] + '</small></div>';
}).join('<span class="visual-arrow danger">&rarr;</span>');

return '<div class="role-lesson-flow"><h3>Visual Example: ' + title + '</h3><div class="visual-flow">' + boxes + '</div><p>' + description + '</p></div>';
}

function getRoleLessonFlow(department, moduleId){
const flows = {
hr: {
social_engineering: ["How Impersonation Can Lead to Payroll Fraud", "The diagram shows why HR must verify sensitive requests through approved procedures before changing employee records.", [["Attacker Impersonates Employee", "A convincing message requests an urgent payroll change."], ["HR Receives Request", "The request appears believable but bypasses normal checks."], ["Salary Redirected", "Money could be sent to the attacker's account."]]],
gdpr: ["How a Data Breach Can Happen", "The diagram shows how one incorrect recipient can expose confidential employee information.", [["Sensitive Employee File", "The document contains personal HR information."], ["Wrong Recipient Selected", "The file is sent without a final recipient check."], ["Personal Data Exposed", "An unauthorised person receives the information."]]],
passwords: ["How Password Reuse Puts an Account at Risk", "The diagram shows how a password leaked elsewhere can be reused against a human resources account.", [["Password Leaked Elsewhere", "A reused password appears in a data breach."], ["Attacker Tries HR Login", "The same password is tested against the HR system."], ["HR Account Accessed", "Sensitive employee records may be exposed."]]],
software: ["How Broad Cloud Permissions Expose HR Files", "The diagram shows why HR staff should review folder permissions before sharing sensitive files.", [["HR Folder Uploaded", "The folder contains sensitive employee information."], ["Anyone-With-Link Enabled", "The sharing setting allows unnecessary external access."], ["HR Records Exposed", "Unauthorised people may view or download the files."]]],
ransomware: ["How a Malicious CV Can Lock HR Files", "The diagram shows how an unsafe attachment can disrupt access to important employee records.", [["Malicious CV Attachment", "A harmful file arrives during recruitment."], ["File Opened", "Malware runs on the HR device."], ["HR Files Encrypted", "Ransomware locks important records."]]],
remote_working: ["How HR Data Can Be Exposed in Public", "The diagram shows why screens, devices and files must be protected when working away from the office.", [["Public Working Area", "Other people may be nearby."], ["Screen Left Visible", "Sensitive employee data can be seen."], ["Confidential Data Exposed", "An unauthorised person may view HR records."]]],
incident_reporting: ["Why Fast Reporting Matters", "The diagram shows how prompt reporting allows a suspicious request to be checked before damage occurs.", [["Suspicious Payroll Request", "An urgent change request arrives."], ["HR Reports Concern", "The issue is escalated through the approved process."], ["Fraud Prevented", "The change is checked before it is processed."]]],
phishing: ["How a Fake HR Email Steals Credentials", "The diagram shows how a convincing policy email can direct a learner to a fake login page.", [["Fake Policy Email", "The sender pressures staff to read an update."], ["Fake Login Page", "The link asks for company credentials."], ["Login Details Stolen", "The attacker captures the information."]]],
employee_data: ["How Incorrect Sharing Exposes Employee Data", "The diagram shows why HR should check recipients and permissions before sending files.", [["Employee Spreadsheet", "The file contains confidential personal data."], ["Incorrect Recipient", "The wrong person is selected."], ["Data Breach", "Sensitive employee information is exposed."]]]
},
finance: {
bec: ["How a Business Email Compromise Attack Works", "The diagram shows how an attacker can imitate a senior employee and pressure finance staff to bypass payment checks.", [["Fake CEO Email", "An attacker requests an urgent transfer."], ["Normal Checks Bypassed", "Pressure is used to avoid approval procedures."], ["Fraudulent Payment", "Company money is sent to the attacker."]]],
invoice_payment_fraud: ["How Supplier Payment Fraud Works", "The diagram shows why changed bank details must be verified independently before payment.", [["Altered Supplier Invoice", "Bank details are changed by an attacker."], ["Payment Details Accepted", "The change is processed without verification."], ["Money Sent to Attacker", "The payment reaches the wrong account."]]],
phishing_attachments: ["How a Malicious Attachment Infects a Device", "The diagram shows why unexpected finance documents and requests to enable content should be treated cautiously.", [["Urgent Tax Attachment", "A harmful spreadsheet arrives by email."], ["Content Enabled", "Malicious code is allowed to run."], ["Finance Device Infected", "The attacker may access files or systems."]]],
payroll_security: ["How Fake Payroll Changes Redirect Salary", "The diagram shows why bank-detail changes must follow approved identity checks.", [["Fake Employee Request", "An attacker requests new bank details."], ["Payroll Record Changed", "The request is accepted without verification."], ["Salary Redirected", "The employee's pay goes to the attacker."]]],
passwords: ["How Reused Passwords Put Finance Accounts at Risk", "The diagram shows why finance accounts need unique passwords and MFA.", [["Password Leaked", "A reused password appears in another breach."], ["Finance Login Attempted", "The attacker tries the leaked credentials."], ["MFA Blocks Access", "A second check helps protect the account."]]],
financial_data_gdpr: ["How Financial Data Can Be Shared Accidentally", "The diagram shows how incorrect sharing permissions can expose personal financial information.", [["Sensitive Spreadsheet", "The file includes confidential finance data."], ["External Access Enabled", "Permissions are too broad."], ["Financial Data Exposed", "Unauthorised people can access the file."]]],
ransomware: ["How a Malicious Macro Can Spread Malware", "The diagram shows how unsafe spreadsheet content can affect finance systems.", [["Spreadsheet Attachment", "A document contains a malicious macro."], ["Macro Enabled", "The harmful code runs."], ["Files Locked or Stolen", "Malware disrupts finance work."]]],
insider_threats: ["How Access Abuse Can Harm Finance Systems", "The diagram shows why privileged activity should be logged and reviewed.", [["Employee Has System Access", "The account can reach sensitive finance records."], ["Access Misused", "Files are exported or records are changed."], ["Fraud or Data Loss", "The organisation may suffer harm."]]],
remote_working: ["How Insecure Wi-Fi Can Expose Finance Work", "The diagram shows why approved secure access should be used for sensitive finance activity.", [["Public Wi-Fi", "The network may not be trustworthy."], ["Banking Portal Accessed", "Sensitive activity takes place over the connection."], ["Information Exposed", "Login details or financial data may be at risk."]]]
},
it: {
privileged_phishing: ["How an Admin Phishing Attack Works", "The diagram shows why privileged accounts need extra protection and careful verification.", [["Spear Phishing Email", "The message targets an IT administrator."], ["Admin Details Entered", "A fake login page captures credentials."], ["Privileged Access Stolen", "The attacker may control important systems."]]],
patch_vulnerability: ["How Missing Patches Create Risk", "The diagram shows why critical vulnerabilities should be prioritised and patched promptly.", [["Known Vulnerability", "A security weakness is identified."], ["Patch Not Applied", "The exposed system remains vulnerable."], ["Server Compromised", "An attacker exploits the weakness."]]],
network_monitoring: ["How Monitoring Helps Detect an Attack", "The diagram shows how suspicious traffic can be identified and investigated.", [["Suspicious Network Traffic", "A device connects to an unusual external host."], ["SIEM Alert Raised", "Monitoring tools highlight the activity."], ["Threat Investigated", "IT isolates and checks the affected system."]]],
ransomware_response: ["How IT Should Contain Ransomware", "The diagram shows why affected systems must be isolated quickly to limit spread.", [["Ransomware Detected", "Files or devices show signs of encryption."], ["Affected Systems Isolated", "Network connections are restricted."], ["Recovery Plan Activated", "Backups and response procedures support restoration."]]],
pam_passwords: ["How Privileged Access Management Reduces Risk", "The diagram shows how separated admin access and MFA reduce the impact of stolen credentials.", [["Admin Access Requested", "A privileged task needs approval."], ["PAM and MFA Check", "Access is verified and limited."], ["Controlled Admin Session", "Activity is authorised and monitored."]]],
cloud_misconfiguration: ["How Cloud Misconfiguration Exposes Data", "The diagram shows why cloud permissions must be reviewed carefully.", [["Sensitive Cloud Storage", "Company information is uploaded."], ["Public Permission Enabled", "Access settings are too broad."], ["Data Exposed Online", "Unauthorised users may access the files."]]],
malware_endpoint: ["How Endpoint Security Supports Investigation", "The diagram shows how an endpoint alert should lead to isolation and evidence preservation.", [["Suspicious File Detected", "EDR identifies unusual behaviour."], ["Device Isolated", "The endpoint is separated from the network."], ["Evidence Investigated", "IT analyses indicators of compromise safely."]]],
insider_access: ["How Privileged Access Abuse Is Detected", "The diagram shows why logging and access reviews are essential for elevated accounts.", [["Elevated Account Used", "A privileged user accesses sensitive systems."], ["Unusual Activity Logged", "Monitoring records an unexpected export or login."], ["Access Abuse Investigated", "The account and activity are reviewed."]]],
backup_recovery: ["How Backups Support Recovery", "The diagram shows why backups should be tested before an incident occurs.", [["Cyberattack Causes Outage", "Important systems become unavailable."], ["Verified Backup Selected", "Teams check that recovery data is usable."], ["Systems Restored Safely", "Services return through the recovery plan."]]]
},
operations: {
phishing_disruption: ["How a Phishing Link Can Disrupt Operations", "The diagram shows how one unsafe login link can affect business activity.", [["Fake Delivery Update", "A message asks the learner to sign in urgently."], ["Credentials Stolen", "The attacker captures the login details."], ["Operations Disrupted", "Internal scheduling or services may be affected."]]],
supplier_fraud: ["How Fake Supplier Requests Create Risk", "The diagram shows why supplier changes must be confirmed using trusted contact details.", [["Fake Supplier Email", "A message requests changed details."], ["Change Not Verified", "Normal supplier checks are skipped."], ["Fraud or Disruption", "Payments or deliveries may be affected."]]],
ransomware_continuity: ["How Ransomware Affects Business Continuity", "The diagram shows why continuity plans and backups matter during an outage.", [["Ransomware Attack", "Operational systems become unavailable."], ["Continuity Plan Activated", "Teams maintain essential work safely."], ["Systems Recovered", "Verified backups support restoration."]]],
passwords_access: ["Why Shared Accounts Are Risky", "The diagram shows how shared credentials make access harder to control and investigate.", [["Shared Account Used", "Several employees rely on one login."], ["Password Compromised", "An attacker obtains the shared details."], ["Unauthorised Access", "Activity is difficult to trace to one person."]]],
operational_systems: ["How Incorrect Permissions Expose Operational Data", "The diagram shows why access settings should match each person's role.", [["Operational File Shared", "Sensitive information is uploaded."], ["Permission Set Too Broadly", "Unnecessary users receive access."], ["Data Exposed", "Operational information may be viewed or changed."]]],
social_engineering: ["How Contractor Impersonation Can Bypass Checks", "The diagram shows why facilities and system access requests need identity verification.", [["Attacker Pretends to Be Contractor", "A convincing story creates urgency."], ["Access Requested", "The attacker asks to enter a facility or system."], ["Unauthorised Access", "Security could be bypassed if checks are skipped."]]],
supply_chain: ["How Supplier Software Can Introduce Risk", "The diagram shows why third-party updates should be verified before installation.", [["Supplier Update Offered", "A software package arrives from an external source."], ["Update Installed Without Checks", "The file is trusted automatically."], ["Malware Introduced", "Operational systems may be compromised."]]],
remote_device: ["How Public Wi-Fi Puts Remote Access at Risk", "The diagram shows why approved secure connections are needed when working remotely.", [["Unsecured Public Wi-Fi", "The learner connects outside the workplace."], ["Company System Accessed", "Operational credentials are used."], ["Information Exposed", "Sensitive access may be intercepted."]]],
incident_reporting: ["Why Operational Incidents Must Be Reported Quickly", "The diagram shows how delays can allow cyber disruption to grow.", [["Cyber Issue Detected", "Systems behave unusually or become unavailable."], ["Reporting Delayed", "The issue is not escalated promptly."], ["Disruption Grows", "Containment and recovery may become harder."]]]
}
};
let departmentFlows = flows[department] || {};
let flow = departmentFlows[moduleId];
return flow ? roleLessonFlow(flow[0], flow[1], flow[2]) : "";
}

function getThreatLessonVisual(sectionTitle){
const visuals = {
"Phishing and Social Engineering": `
<div class="lesson-visual">
${threatImage("phishing.png", "Illustration showing a phishing attack", "Phishing and social engineering")}
<h3>Visual Example: How a Phishing Attack Works</h3>
<div class="visual-flow">
<div class="visual-box caution">Fake Email<small>An attacker sends a convincing message that creates urgency.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Unsafe Link or Attachment<small>The learner is pressured to click, download or sign in.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Details Stolen<small>The attacker may capture a password or install malware.</small></div>
</div>
<p>The image and diagram show the attacker's route from a believable message to a harmful outcome. The safest response is to stop, check the sender and report the message.</p>
</div>`,
"Malware, Ransomware and Spyware": `
<div class="lesson-visual">
<div class="threat-image-row">
${threatImage("malware.png", "Illustration representing malware", "Malware")}
${threatImage("ransomware.png", "Illustration representing ransomware", "Ransomware")}
${threatImage("spyware.png", "Illustration representing spyware", "Spyware")}
</div>
<h3>Visual Example: How Malware Reaches a Device</h3>
<div class="visual-flow">
<div class="visual-stack">
<div class="visual-box caution">Email Attachment</div>
<div class="visual-box caution">Unsafe Download</div>
<div class="visual-box caution">Unknown USB Device</div>
</div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Infected Device<small>Malicious software runs on the computer.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-stack">
<div class="visual-box warning">Files Locked<small>Ransomware</small></div>
<div class="visual-box warning">Activity Monitored<small>Spyware</small></div>
</div>
</div>
<p>The images and diagram show common ways malware can enter a computer. Ransomware can lock files, while spyware can secretly monitor activity or steal information.</p>
</div>`,
"Password and Account Attacks": `
<div class="lesson-visual">
${threatImage("password.png", "Illustration showing password and account security", "Password and account attacks")}
<h3>Visual Example: Protecting an Account</h3>
<div class="visual-flow">
<div class="visual-box warning">Repeated Password Attempts<small>An attacker guesses passwords or tries leaked login details.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box caution">Login Attempt</div>
<span class="visual-arrow">&rarr;</span>
<div class="visual-box safe">MFA Check<small>A second verification step helps block the attacker.</small></div>
</div>
<p>The image and diagram show why a password alone may not be enough. Unique passwords and multi-factor authentication provide extra protection if login details are guessed or leaked.</p>
</div>`,
"Denial-of-Service Attacks": `
<div class="lesson-visual">
${threatImage("ddos.png", "Illustration showing a distributed denial-of-service attack", "Distributed denial-of-service attack")}
<h3>Visual Example: How a DDoS Attack Disrupts a Service</h3>
<div class="visual-flow">
<div class="traffic-grid">
<div class="traffic-source">Device 1</div><div class="traffic-source">Device 2</div><div class="traffic-source">Device 3</div>
<div class="traffic-source">Device 4</div><div class="traffic-source">Device 5</div><div class="traffic-source">Device 6</div>
</div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Overloaded Server<small>Too many requests arrive at the same time.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="blocked-route">Legitimate users cannot access the service</div>
</div>
<p>The image and diagram show many devices flooding one server with traffic. The server becomes overloaded, so genuine users may be unable to reach the website or business system.</p>
</div>`,
"Man-in-the-Middle Attacks": `
<div class="lesson-visual">
${threatImage("mitm.png", "Illustration showing an attacker intercepting communication in a man-in-the-middle attack", "Man-in-the-middle attack")}
<h3>Visual Example: How a Man-in-the-Middle Attack Works</h3>
<div class="mitm-route">
<div class="visual-box safe">Learner's Device<small>The learner thinks the connection is direct.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Attacker Intercepts Data<small>The attacker may read or change information in transit.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box safe">Company Website<small>The request is forwarded to the real service.</small></div>
</div>
<div class="route-note"><strong>Important:</strong> The learner may not realise that an attacker is sitting between their device and the real website.</div>
<p>The image and diagram show the attacker secretly intercepting communication before passing it onwards. Using trusted websites, secure connections and approved networks helps reduce this risk.</p>
</div>`,
"Zero-Day Exploits": `
<div class="lesson-visual">
${threatImage("zeroday.png", "Illustration representing an unknown software vulnerability before a patch is available", "Zero-day exploit")}
<h3>Visual Example: Responding to a Zero-Day Exploit</h3>
<div class="visual-flow">
<div class="visual-box caution">Unknown Software Weakness<small>A vulnerability exists before a fix is available.</small></div>
<span class="visual-arrow danger">&rarr;</span>
<div class="visual-box warning">Attacker Exploits Weakness<small>The organisation may need temporary protective controls.</small></div>
<span class="visual-arrow">&rarr;</span>
<div class="visual-box safe">Security Patch Applied<small>The approved fix should be installed promptly when released.</small></div>
</div>
<p>The image and diagram show the difficult period between discovering a vulnerability and applying a security patch. Staff should report unusual behaviour and keep approved software updated.</p>
</div>`
};
return visuals[sectionTitle] || "";
}
