const hrTrainingData = {
common_threats: {
title: "Common Cyber Threats",
moduleTitle: "Common Cyber Threats",
sections: [
["What is a Cyber Threat?", "A cyber threat is anything that could deliberately harm digital systems, steal information or interrupt normal work. Threats can target individual employees, online accounts, company devices, servers or entire networks. Attackers may want money, confidential data, access to systems or the ability to disrupt an organisation."],
["Phishing and Social Engineering", "Phishing is a form of social engineering. Attackers send convincing emails, text messages or fake login pages to trick people into revealing passwords, opening unsafe files or approving requests. Warning signs include unusual sender addresses, unexpected links, pressure to act quickly and requests to bypass normal procedures."],
["Malware, Ransomware and Spyware", "Malware is software designed to cause harm. A virus can infect files or devices. Ransomware can lock files or systems and demand payment. Spyware can secretly monitor activity or steal information. Malware may arrive through attachments, unsafe downloads, malicious links or unknown USB devices."],
["Password and Account Attacks", "Attackers may try password guessing, brute-force attacks or credential stuffing. A brute-force attack repeatedly tries different passwords. Credential stuffing uses passwords leaked from another website. Strong unique passwords, password managers and multi-factor authentication make accounts harder to compromise."],
["Denial-of-Service Attacks", "A denial-of-service attack aims to make an online service unavailable. A distributed denial-of-service attack, often called DDoS, sends large amounts of traffic from many devices at once. Legitimate users may be unable to access websites, portals or business systems."],
["Man-in-the-Middle Attacks", "In a man-in-the-middle attack, often called MitM, an attacker intercepts communication between two parties. This can happen on unsafe networks or through fake login pages. The attacker may read information, steal login details or manipulate what is being sent."],
["Zero-Day Exploits", "A zero-day exploit targets a software vulnerability before a fix is available or before organisations have had time to apply one. Staff should still install approved updates promptly, use supported software and report unusual behaviour because security teams may need to apply other protective controls."],
["Recognising and Reporting Warning Signs", "Warning signs can include unexpected pop-ups, unusual login alerts, repeated MFA prompts, slow devices, files that no longer open, unfamiliar software, suspicious attachments or unavailable services. Employees should stop, avoid further interaction and report the facts quickly through the approved process."]
],
pointsTitle: "Key Defensive Actions",
points: ["Treat unexpected links, attachments and USB devices carefully.", "Use unique passwords and MFA.", "Use approved secure connections and systems.", "Keep software updated and follow security guidance.", "Report unusual device behaviour, login prompts or service outages quickly."],
quiz: [["What is malware?", "Malicious software designed to damage, disrupt or steal data", "A secure backup", "A normal update"], ["What does a DDoS attack do?", "Floods a service with traffic so users cannot access it", "Creates strong passwords", "Encrypts a personal email"], ["What is a man-in-the-middle attack?", "Intercepting communication between two parties", "A planned software update", "A secure login"], ["What is a zero-day exploit?", "An attack using a vulnerability before a patch is available", "A completed backup", "A password manager"], ["What is spyware?", "Malware that secretly monitors activity or steals information", "A firewall rule", "An approved HR form"], ["What reduces brute-force risk?", "Strong unique passwords and MFA", "Reusing one short password", "Sharing login details"], ["Which is a common warning sign of phishing?", "Pressure to click an unexpected link quickly", "A planned meeting invite", "An approved internal form"], ["What can ransomware do?", "Lock files or systems and demand payment", "Improve account security", "Verify a sender address"], ["What is credential stuffing?", "Trying passwords leaked from another website", "Installing an approved update", "Backing up files securely"], ["What should you do after repeated unexpected MFA prompts?", "Deny the prompts and report them", "Approve every prompt", "Share the code by email"], ["Which connection is safer for company work?", "An approved secure network or VPN", "Unknown public Wi-Fi without protection", "Any network with a familiar name"], ["Why should suspicious activity be reported quickly?", "To help contain and investigate possible threats", "To hide the problem", "To avoid security checks"]],
},
social_engineering: {
title: "Social Engineering",
moduleTitle: "Social Engineering Awareness",
caseTitle: "Scenario: Impersonation Request to HR",
scenario: "An attacker impersonates an employee and pressures HR to change payroll details.",
sections: [
["What is Social Engineering?", "Social engineering is when attackers manipulate people into revealing information or taking unsafe actions. HR staff may be targeted because they handle employee records, identity documents, payroll changes and personal information."],
["Common HR Tactics", "Attackers may pretend to be employees, managers, recruiters, contractors or senior staff. They often use urgency, authority or emotional pressure to bypass normal HR procedures."]
],
pointsTitle: "How HR Should Respond",
points: ["Verify sensitive requests using approved procedures.", "Do not change payroll or employee records based only on email.", "Be cautious of urgent or confidential requests.", "Use trusted contact details already on record.", "Report suspicious requests quickly."],
quiz: [["What is social engineering?", "Manipulating people into unsafe actions", "A firewall setting", "A normal HR meeting"], ["Why is HR targeted?", "HR handles sensitive employee information", "HR never uses email", "HR data is always public"], ["What should HR verify?", "Requests to change sensitive records", "Only lunch bookings", "Public notices"], ["Which is a warning sign?", "Urgent pressure to bypass procedures", "A scheduled review", "An approved HR form"], ["How should HR confirm identity?", "Using trusted internal records", "By replying to a suspicious email", "By asking for a password"], ["What should suspicious requests be?", "Reported quickly", "Hidden", "Approved immediately"]],
caseText: "A person claiming to be an employee emails HR asking for their salary to be paid into a new bank account before payroll closes. The message sounds urgent and says the change is confidential.",
caseBox: "The HR officer checks the request through the approved employee record and confirms it is fraudulent. No payroll change is made.",
caseLessons: ["Urgency can be used to pressure unsafe action.", "Payroll changes need approved verification.", "Trusted records are safer than email replies.", "HR staff should feel able to challenge unusual requests.", "Reporting helps protect other teams."],
caseQuiz: [["Who did the attacker impersonate?", "An employee", "A public visitor", "A printer"], ["What did they try to change?", "Payroll bank details", "Office wallpaper", "A public poster"], ["Why was it suspicious?", "It bypassed approved procedures", "It used a verified HR form", "It came through an approved portal"], ["How should HR verify it?", "Using official employee records", "By replying to the email only", "By asking social media"], ["What should happen to the request?", "Report and block the change", "Approve it quickly", "Forward it to everyone"], ["What is the key lesson?", "Verify sensitive HR changes", "Trust urgent emails", "Avoid reporting"]]
},
gdpr: {
title: "Data Protection and GDPR Awareness",
moduleTitle: "Data Protection and GDPR Awareness",
caseTitle: "Scenario: HR Data Breach",
scenario: "Employee records are accidentally sent to the wrong recipient.",
sections: [
["HR Data Responsibilities", "HR teams handle personal and sometimes sensitive data, including addresses, salary information, absence records, contracts and identity documents. This information must be handled lawfully, fairly and securely."],
["Data Protection Risks", "Mistakes such as sending files to the wrong person, using personal email, oversharing documents or keeping unnecessary records can create privacy and compliance risks."]
],
pointsTitle: "Secure Data Handling",
points: ["Check recipients before sending HR files.", "Use approved HR systems and secure storage.", "Share only the information needed.", "Report suspected data breaches immediately.", "Apply access controls to employee records."],
quiz: [["What type of data does HR handle?", "Personal and sensitive employee information", "Only public posters", "Weather reports"], ["What does data minimisation mean?", "Only using the data needed", "Collecting everything possible", "Keeping records forever"], ["What should HR check before sending files?", "Recipients and permissions", "Keyboard colour", "Lunch plans"], ["Where should HR files be stored?", "Approved company systems", "Personal email", "Public folders"], ["What should a suspected breach be?", "Reported immediately", "Hidden", "Ignored"], ["Why use access controls?", "To limit who can view sensitive data", "To share data with everyone", "To remove passwords"]],
caseText: "A human resources administrator sends a spreadsheet containing employee names, salaries, addresses and bank details to the wrong email address by mistake.",
caseBox: "This may be a personal data breach. HR should report it immediately, reduce further exposure and follow the organisation's data breach process.",
caseLessons: ["Autocomplete mistakes can cause data breaches.", "Salary and bank details are highly sensitive.", "Breaches should be reported quickly.", "Access-controlled links may be safer than attachments.", "Recipient checks are a simple but important control."],
caseQuiz: [["What was sent to the wrong person?", "A sensitive employee spreadsheet", "A public newsletter", "An empty file"], ["Why was this serious?", "It exposed personal and financial data", "It changed a logo", "It improved security"], ["What should HR do first?", "Report the incident immediately", "Hide the mistake", "Forward it again"], ["How can sharing be safer?", "Use approved systems with access controls", "Use personal email", "Post files publicly"], ["What principle limits sharing?", "Data minimisation", "Unlimited access", "No checking"], ["What is the key lesson?", "Protect HR data carefully", "All HR data is public", "Never report mistakes"]]
},
passwords: {
title: "Password and Authentication Security",
moduleTitle: "Password and Authentication Security",
caseTitle: "Scenario: Compromised HR Account",
scenario: "A human resources account is accessed after password reuse.",
sections: [
["Why HR Accounts Matter", "HR accounts may provide access to employee records, recruitment systems, payroll data and confidential documents. Weak or reused passwords increase the chance of account compromise."],
["MFA and Login Alerts", "MFA adds protection, but users must not approve unexpected prompts. Suspicious login alerts and repeated MFA requests should be reported quickly."]
],
pointsTitle: "Authentication Controls",
points: ["Use unique strong passwords or passphrases.", "Enable MFA on HR systems.", "Do not approve unexpected MFA prompts.", "Use an approved password manager.", "Report suspicious login activity."],
quiz: [["Why is password reuse risky?", "One leak can expose other accounts", "It improves security", "It blocks attackers"], ["What does MFA add?", "An extra login verification step", "A shared password list", "A payroll form"], ["What should unexpected MFA prompts be?", "Denied and reported", "Approved quickly", "Ignored"], ["What password should HR systems use?", "A unique strong password", "The same password everywhere", "A team password"], ["What is credential stuffing?", "Trying leaked passwords on other systems", "Backing up files", "Approving payroll"], ["What should suspicious logins be?", "Reported quickly", "Hidden", "Posted publicly"]],
caseText: "A human resources employee reuses the same password for a personal shopping account and a work HR system. After the shopping site is breached, attackers try the same password at work.",
caseBox: "The attacker gains access to the HR account and attempts to view employee records. Strong unique passwords and MFA would reduce the risk.",
caseLessons: ["Password reuse can expose HR systems.", "HR accounts are valuable to attackers.", "MFA helps but does not replace good passwords.", "Suspicious logins need fast reporting.", "Password managers support safer habits."],
caseQuiz: [["What caused the risk?", "Password reuse", "A normal policy update", "A meeting invite"], ["What did attackers try?", "Logging in with leaked credentials", "Printing a poster", "Changing the office lights"], ["What system was at risk?", "A human resources system", "A public website", "A cafeteria menu"], ["What helps protect login?", "Unique passwords and MFA", "Shared passwords", "No alerts"], ["What should suspicious login activity trigger?", "Report and secure the account", "Ignore it", "Approve prompts"], ["What is the key lesson?", "Protect HR accounts with strong authentication", "Reuse passwords for speed", "Send passwords by email"]]
},
software: {
title: "Safe Use of HR Software and Cloud Platforms",
moduleTitle: "Safe Use of HR Software and Cloud Platforms",
caseTitle: "Scenario: HR Cloud Folder Shared Too Widely",
scenario: "An HR cloud folder exposes sensitive employee records because its sharing permissions are too broad.",
sections: [
["Cloud HR Systems", "HR teams often use Microsoft 365, payroll platforms, recruitment systems and shared document storage. These platforms hold sensitive employee information and must be accessed safely."],
["Cloud Storage Permissions", "Shared folders and documents should only be accessible to authorised people who need the information for their role. HR staff should review recipients, link settings and external access before sharing files."]
],
pointsTitle: "Safe Cloud Storage",
points: ["Use approved cloud platforms for HR files.", "Share folders only with authorised people.", "Check link settings before granting access.", "Remove external access when it is not needed.", "Report accidental exposure quickly."],
quiz: [["Why must HR cloud storage be protected?", "It can contain sensitive employee data", "It is always public", "It cannot be misconfigured"], ["What should be checked before sharing a folder?", "Recipients and link permissions", "The folder colour", "The weather"], ["Who should access HR folders?", "Authorised people with a genuine need", "Anyone with the link", "All external contacts"], ["What should happen to unnecessary external access?", "It should be removed", "It should remain forever", "It should be shared more widely"], ["Where should HR files be stored?", "Approved cloud platforms", "Personal email", "Public folders"], ["What should accidental exposure be?", "Reported quickly", "Hidden", "Ignored"]],
caseText: "A human resources employee uploads absence records and salary-review notes to an approved cloud folder. While sharing the folder internally, they accidentally select an anyone-with-the-link setting that allows external viewing.",
caseBox: "The folder permissions are too broad. HR should restrict access immediately, report the exposure and check whether anyone unauthorised viewed or downloaded the files.",
caseLessons: ["Approved platforms still need secure settings.", "Anyone-with-the-link access can expose sensitive files.", "External access should only be enabled when necessary.", "Permissions should be reviewed before sharing.", "Accidental exposure should be reported quickly."],
caseQuiz: [["What was stored in the folder?", "Sensitive HR records", "A public newsletter", "A lunch menu"], ["What setting caused the risk?", "Anyone with the link", "Authorised HR staff only", "No external access"], ["Why was this serious?", "External people could view employee data", "The folder colour changed", "The files became easier to print"], ["What should HR do first?", "Restrict access and report the exposure", "Leave the link active", "Share the link more widely"], ["How can this be prevented?", "Review permissions before sharing", "Use public folders", "Skip access checks"], ["What is the key lesson?", "Approved cloud storage still needs careful permissions", "All cloud folders should be public", "External access never needs reviewing"]]
},
ransomware: {
title: "Ransomware Awareness",
moduleTitle: "Ransomware Awareness",
caseTitle: "Scenario: Ransomware in HR",
scenario: "A malicious CV attachment locks HR files.",
sections: [
["Ransomware Risks for HR", "HR staff often receive attachments such as CVs, forms and policy documents. Malicious files can install ransomware that locks files or disrupts access to HR systems."],
["Immediate Response", "If ransomware is suspected, staff should report it immediately and avoid trying to fix the issue alone. Fast action helps contain spread."]
],
pointsTitle: "Ransomware Response",
points: ["Be careful with unexpected attachments.", "Do not enable macros in untrusted files.", "Report locked files or ransom notes immediately.", "Do not contact attackers yourself.", "Backups support recovery."],
quiz: [["What does ransomware do?", "Locks files or systems and demands payment", "Creates stronger passwords", "Approves leave"], ["Which HR file can be risky?", "An unexpected CV attachment", "A verified policy", "An approved form"], ["What should you avoid enabling?", "Macros in untrusted files", "MFA", "Backups"], ["What should ransomware signs be?", "Reported immediately", "Hidden", "Ignored"], ["Who should contact attackers?", "No individual staff member", "Everyone", "The HR assistant"], ["Why are backups important?", "They support recovery", "They make phishing safe", "They replace reporting"]],
caseText: "A human resources assistant opens a CV attachment from an applicant. The attachment contains malware and HR files become encrypted.",
caseBox: "The assistant notices files will not open and filenames have changed. They report the issue immediately instead of trying to fix it alone.",
caseLessons: ["Recruitment attachments can be risky.", "Ransomware can disrupt HR services.", "Fast reporting supports containment.", "Backups help recovery.", "Staff should not contact attackers themselves."],
caseQuiz: [["What file caused the issue?", "A malicious CV attachment", "A verified payslip", "A meeting note"], ["What happened to HR files?", "They became encrypted", "They became safer", "They were printed"], ["What should the assistant do?", "Report immediately", "Forward the file", "Pay personally"], ["Why is this serious?", "HR may lose access to employee records", "It changes colours", "It improves payroll"], ["What helps recovery?", "Backups", "Ignoring alerts", "Shared passwords"], ["What is the key lesson?", "Handle attachments carefully and report ransomware fast", "Open all CVs without checks", "Avoid backups"]]
},
remote_working: {
title: "Remote Working Security",
moduleTitle: "Remote Working Security",
caseTitle: "Scenario: HR Files Exposed in Public",
scenario: "HR data is exposed while working in a public place.",
sections: [
["Remote HR Work", "HR staff may access employee records, payroll files and recruitment documents away from the office. Remote work creates extra risks around networks, devices and visible screens."],
["Protecting Devices and Data", "Staff should use approved devices, secure access, screen locking and private workspaces when handling sensitive HR information remotely."]
],
pointsTitle: "Remote Working Controls",
points: ["Use approved company devices and systems.", "Lock screens when stepping away.", "Avoid viewing sensitive HR data in public.", "Use VPN where required.", "Report lost devices quickly."],
quiz: [["What is risky in public places?", "Other people may see sensitive HR data", "Screens become encrypted", "Files become public automatically"], ["What should remote staff use?", "Approved company systems", "Personal email", "Public folders"], ["What should you do before stepping away?", "Lock the screen", "Leave files open", "Share the laptop"], ["Why avoid public Wi-Fi for HR work?", "Sensitive activity may be exposed", "It replaces MFA", "It is always safer"], ["What should lost devices be?", "Reported quickly", "Hidden", "Ignored"], ["Where should HR files be stored?", "Approved systems", "Personal devices", "Shared public computers"]],
caseText: "A human resources employee works from a cafe and opens a spreadsheet containing employee contact details, sickness records and payroll notes.",
caseBox: "Nearby customers may be able to see the screen. Even without sending the file externally, confidential HR data may have been exposed.",
caseLessons: ["Screens can expose sensitive data.", "Public places are risky for confidential HR work.", "Approved systems are safer than personal storage.", "Lost or exposed devices should be reported.", "Remote workers must protect files and screens."],
caseQuiz: [["Where did the exposure happen?", "In a cafe", "In a locked HR office", "In a secure server room"], ["What was visible?", "Sensitive HR data", "A public poster", "An empty page"], ["Why is this serious?", "Unauthorised people may see employee information", "It improves security", "It updates payroll"], ["What should staff protect?", "Screens, devices and files", "Only wallpaper", "Nothing"], ["Where should HR files be stored?", "Approved company systems", "Personal email", "Public folders"], ["What is the key lesson?", "Protect HR data when working remotely", "Public places are always safe", "Ignore visible screens"]]
},
incident_reporting: {
title: "Incident Reporting Procedures",
moduleTitle: "Incident Reporting Procedures",
caseTitle: "Scenario: Suspicious Payroll Email Reported",
scenario: "HR receives a suspicious payroll change request and reports it quickly.",
sections: [
["Why Reporting Matters", "HR staff may notice suspicious emails, unusual payroll requests, accidental data sharing, missing records or account alerts. Early reporting helps stop issues before they spread."],
["Escalation Process", "Reports should go through approved internal routes with clear facts about what happened. Staff should not hide mistakes or investigate risky files alone."]
],
pointsTitle: "What HR Should Report",
points: ["Suspicious payroll or employee record requests.", "Unexpected MFA prompts or login alerts.", "Accidental sharing of HR data.", "Ransomware signs or locked files.", "Lost devices containing HR data."],
quiz: [["Why report incidents quickly?", "To reduce impact and support response", "To hide mistakes", "To remove evidence"], ["What should be reported?", "Suspicious HR security concerns", "Only confirmed disasters", "Nothing"], ["What should reports include?", "Clear facts", "Passwords", "Guesses only"], ["What should staff avoid?", "Hiding mistakes", "Using approved routes", "Calling security"], ["Who should handle suspicious files?", "Approved IT or security teams", "Every employee", "External strangers"], ["What is escalation for?", "Getting the right people involved", "Sharing passwords", "Avoiding reports"]],
caseText: "A human resources officer receives an urgent email asking to change payroll bank details. The sender address looks slightly unusual and the request bypasses the normal process.",
caseBox: "The HR officer reports the message through the approved incident process and verifies the request using trusted contact details. The request is confirmed as fraudulent.",
caseLessons: ["Suspicious requests should be reported.", "Reporting helps protect payroll.", "Normal procedures should not be bypassed.", "Clear facts help investigation.", "Fast escalation reduces risk."],
caseQuiz: [["What was requested?", "A payroll bank detail change", "A normal meeting", "A public poster"], ["What was suspicious?", "The sender address and urgency", "An approved form", "A normal payslip"], ["What did HR do?", "Reported and verified it", "Approved it", "Ignored it"], ["Why use trusted contacts?", "To avoid replying to attackers", "To speed fraud", "To share passwords"], ["What did reporting prevent?", "A fraudulent change", "A secure backup", "A policy update"], ["What is the key lesson?", "Report suspicious HR incidents quickly", "Hide concerns", "Trust urgent emails"]]
},
phishing: {
title: "Phishing and Email Scams",
moduleTitle: "Phishing and Email Scams",
caseTitle: "Scenario: Fake HR Policy Email",
scenario: "A fake HR policy email leads to a credential-stealing login page.",
sections: [
["Phishing Against HR", "HR teams receive messages from employees, applicants, managers and suppliers, making phishing harder to spot. Attackers may disguise emails as policies, CVs, payroll queries or benefit updates."],
["Recognising Scams", "Warning signs include unusual sender addresses, urgent pressure, suspicious links, unexpected attachments and requests that bypass normal procedures."]
],
pointsTitle: "Email Safety",
points: ["Check sender addresses and links.", "Use official portals for HR documents.", "Do not enter credentials through suspicious links.", "Report phishing emails.", "Be careful with unexpected attachments."],
quiz: [["What is phishing?", "A fake message designed to trick people", "A normal HR meeting", "A backup process"], ["Why are HR teams targeted?", "They receive many external and internal messages", "They never use email", "Their data is public"], ["What is a warning sign?", "Urgent pressure to click a link", "A verified internal portal", "A scheduled update"], ["What can fake login pages steal?", "Credentials and MFA codes", "Only colours", "Nothing"], ["Where should policies be accessed?", "Official HR portals", "Random email links", "Unknown websites"], ["What should phishing emails be?", "Reported", "Answered with passwords", "Forwarded to everyone"]],
caseText: "A human resources employee receives an email saying all staff must read a new workplace policy. The link leads to a fake login page asking for email, password and MFA code.",
caseBox: "The employee notices the sender address is slightly different from the real company domain and reports the email instead of logging in.",
caseLessons: ["Fake policy emails can steal credentials.", "Sender addresses should be checked.", "Official portals are safer than email links.", "MFA codes should not be shared.", "Phishing should be reported quickly."],
caseQuiz: [["What was the email about?", "A fake workplace policy", "A normal meeting", "A lunch booking"], ["What did the link lead to?", "A fake login page", "An approved portal", "A blank page"], ["What was suspicious?", "The sender address was slightly different", "It had words", "It arrived during work"], ["What could be stolen?", "Email, password and MFA code", "Only a logo", "Nothing"], ["What should the employee do?", "Report and use the official portal", "Enter details", "Forward it"], ["What is the key lesson?", "Verify HR email links before logging in", "Trust urgent links", "Share MFA codes"]]
},
employee_data: {
title: "Secure Handling of Employee Data",
moduleTitle: "Secure Handling of Employee Data",
caseTitle: "Scenario: Employee Data Sent to Wrong Manager",
scenario: "Sensitive employee data is sent to the wrong internal recipient.",
sections: [
["Employee Data Sensitivity", "Employee records can include addresses, absence notes, performance comments, right-to-work documents and payroll information. Mishandling this data can harm privacy and trust."],
["Safe Sharing", "HR should check recipients, use approved systems, apply permissions and only share data with people who have a legitimate need."]
],
pointsTitle: "Handling Rules",
points: ["Check recipients before sending.", "Share only what is needed.", "Use access-controlled systems.", "Remove access when no longer needed.", "Report accidental exposure."],
quiz: [["What data can HR records contain?", "Sensitive personal employee information", "Only public adverts", "Weather reports"], ["Who should receive HR data?", "Authorised people with a need", "Anyone who asks", "All suppliers"], ["What should be checked before sharing?", "Recipients and permissions", "Screen brightness", "Lunch plans"], ["Why classify data?", "To understand sensitivity", "To change font colour", "To remove controls"], ["What should accidental exposure be?", "Reported quickly", "Hidden", "Repeated"], ["What does least privilege mean?", "Only giving access needed", "Giving everyone access", "No passwords"]],
caseText: "A human resources coordinator prepares a spreadsheet containing employee names, addresses, absence notes and performance comments, then selects the wrong manager from autocomplete.",
caseBox: "The file is sent to someone who does not need access. HR should report it, remove access if possible and follow the incident process.",
caseLessons: ["Autocomplete can cause data exposure.", "Internal sharing mistakes still matter.", "Access should be limited to need-to-know.", "Reports should happen quickly.", "Sensitive HR files need careful handling."],
caseQuiz: [["What was shared?", "A sensitive employee spreadsheet", "A public poster", "An empty form"], ["Who received it?", "The wrong manager", "An approved recipient", "No one"], ["Why was this serious?", "It exposed confidential employee data", "It changed a colour", "It improved access"], ["What should happen first?", "Report and reduce exposure", "Hide the mistake", "Forward it again"], ["How can HR reduce risk?", "Check recipients and permissions", "Use public folders", "Share everything"], ["What is the key lesson?", "Handle employee data carefully", "All HR files are public", "Never review access"]]
}
};
