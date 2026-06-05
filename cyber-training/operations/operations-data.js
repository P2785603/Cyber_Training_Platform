const operationsTrainingData = {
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
quiz: [["What is malware?", "Malicious software designed to damage, disrupt or steal data", "A secure backup", "A normal update"], ["What does a DDoS attack do?", "Floods a service with traffic so users cannot access it", "Creates strong passwords", "Encrypts a personal email"], ["What is a man-in-the-middle attack?", "Intercepting communication between two parties", "A planned software update", "A secure login"], ["What is a zero-day exploit?", "An attack using a vulnerability before a patch is available", "A completed backup", "A password manager"], ["What is spyware?", "Malware that secretly monitors activity or steals information", "A firewall rule", "An approved delivery"], ["What reduces brute-force risk?", "Strong unique passwords and MFA", "Reusing one short password", "Sharing login details"], ["Which is a common warning sign of phishing?", "Pressure to click an unexpected link quickly", "A planned delivery update", "An approved schedule"], ["What can ransomware do?", "Lock files or systems and demand payment", "Improve account security", "Verify a sender address"], ["What is credential stuffing?", "Trying passwords leaked from another website", "Installing an approved update", "Backing up files securely"], ["What should you do after repeated unexpected MFA prompts?", "Deny the prompts and report them", "Approve every prompt", "Share the code by email"], ["Which connection is safer for company work?", "An approved secure network or VPN", "Unknown public Wi-Fi without protection", "Any network with a familiar name"], ["Why should suspicious activity be reported quickly?", "To help contain and investigate possible threats", "To hide the problem", "To avoid security checks"]],
},
phishing_disruption: {
title: "Phishing and Operational Disruption",
moduleTitle: "Phishing and Operational Disruption",
caseTitle: "Scenario: Malicious Link Disrupts Operations",
scenario: "An operations employee clicks a malicious link causing disruption to internal systems.",
sections: [
["Identifying Phishing Emails", "Operations staff may receive emails about deliveries, schedules, facilities, suppliers or urgent service updates. Attackers use this familiar work language to make suspicious links look believable."],
["Operational Consequences", "A single phishing click can lead to account compromise, malware infection, unavailable systems, delayed deliveries or disruption to internal workflows. Quick reporting reduces the damage."]
],
pointsTitle: "Safe Response",
points: ["Check sender addresses and unexpected links carefully.", "Avoid logging in through links in suspicious emails.", "Report suspicious activity quickly.", "Do not ignore unusual pop-ups, redirects or login prompts.", "Understand that cyber incidents can disrupt real operational work."],
quiz: [["What is phishing?", "A fake message designed to trick people", "A normal delivery schedule", "A backup test"], ["Why are operations staff targeted?", "They rely on emails about systems, suppliers and daily work", "They never use email", "Their work has no systems"], ["What can a malicious link cause?", "Account compromise or operational disruption", "Automatic security improvement", "A safer password"], ["What should suspicious emails be?", "Reported through the correct process", "Forwarded to everyone", "Ignored forever"], ["What is a warning sign?", "Unexpected urgency or a strange link", "A planned internal update", "A known company portal"], ["Why report quickly?", "It helps limit disruption and damage", "It makes attacks stronger", "It replaces all controls"]],
caseText: "An operations employee receives an email claiming that a delivery schedule has changed. The link leads to a fake login page and the employee enters their credentials.",
caseBox: "The attacker uses the stolen account to access internal systems and disrupt operational scheduling. Quick reporting would help IT reset the account and check for wider impact.",
caseLessons: ["Operational emails can be used as phishing lures.", "Fake login pages may look convincing.", "Credential theft can disrupt internal systems.", "Fast reporting helps containment.", "Operations teams should use trusted portals or bookmarks for key systems."],
caseQuiz: [["What was the phishing email about?", "A changed delivery schedule", "A lunch plan", "A public poster"], ["What did the link lead to?", "A fake login page", "An approved backup", "A verified HR policy"], ["What did the attacker steal?", "Login credentials", "Office chairs", "Public weather data"], ["What was affected?", "Operational scheduling", "Only the wallpaper", "Nothing"], ["What should the employee do?", "Report the incident quickly", "Hide the mistake", "Forward the link"], ["What is the key lesson?", "Suspicious links can disrupt operations", "All delivery links are safe", "Reporting is unnecessary"]]
},
supplier_fraud: {
title: "Business Email and Supplier Fraud",
moduleTitle: "Business Email and Supplier Fraud",
caseTitle: "Scenario: Fake Supplier Change Request",
scenario: "A fake supplier email changes delivery or payment details.",
sections: [
["Supplier Verification", "Operations teams often communicate with suppliers, contractors and service providers. Attackers may spoof supplier emails to change delivery locations, contact details, payment instructions or order information."],
["Secure Communication", "Requests that change supplier details should be verified using approved contact methods already on record. Email alone should not be trusted for unusual or high-impact changes."]
],
pointsTitle: "Supplier Fraud Indicators",
points: ["Look for spoofed or lookalike email domains.", "Verify supplier changes through approved procedures.", "Watch for urgent requests to bypass normal checks.", "Confirm unusual delivery or payment changes independently.", "Report suspicious supplier communication."],
quiz: [["What is supplier fraud?", "A fake or altered supplier request", "A normal stock count", "A backup plan"], ["What should happen before changing supplier details?", "The request should be verified", "It should be accepted immediately", "It should be posted publicly"], ["What is email spoofing?", "Making an email appear to come from someone trusted", "A secure password tool", "A stock delivery"], ["Which is a red flag?", "A sudden urgent change to delivery details", "A planned supplier review", "An approved purchase order"], ["Why use approved contact details?", "To avoid replying directly to an attacker", "To remove verification", "To make fraud faster"], ["What should suspicious supplier emails be?", "Reported and checked", "Paid quickly", "Ignored silently"]],
caseText: "An operations coordinator receives an email that appears to come from a regular supplier. It asks for a delivery to be redirected to a new address and says the change is urgent.",
caseBox: "The coordinator notices the sender domain has a small spelling change. They contact the supplier using the number already stored in company records and confirm the request is fraudulent.",
caseLessons: ["Supplier emails can be spoofed.", "Delivery changes can be used for fraud or disruption.", "Urgency should not override checks.", "Approved contact records are safer than reply chains.", "Operational and payment changes should be verified."],
caseQuiz: [["Who did the email pretend to be from?", "A regular supplier", "A public visitor", "A news website"], ["What did it try to change?", "Delivery details", "Screen brightness", "A public poster"], ["What was suspicious?", "The sender domain was slightly different", "It used an approved portal", "It was a normal schedule"], ["How was it verified?", "Using contact details already on record", "By replying only to the email", "By guessing"], ["What could happen if accepted?", "Fraud or operational disruption", "Automatic security", "No risk"], ["What is the key lesson?", "Verify supplier changes before acting", "Trust all urgent supplier emails", "Skip checks for speed"]]
},
ransomware_continuity: {
title: "Ransomware and Business Continuity",
moduleTitle: "Ransomware and Business Continuity",
caseTitle: "Case Study: Colonial Pipeline Ransomware Attack",
scenario: "A ransomware attack on business systems leads to a precautionary shutdown and serious operational disruption.",
sections: [
["Ransomware Behaviour", "Ransomware can lock files, disrupt business systems and make operational tools unavailable. Even when the affected systems are not physical equipment, the wider business impact can be severe."],
["Maintaining Operations", "Business continuity planning helps teams keep essential work moving during disruption. Staff should know immediate response actions, backup routes, manual workarounds and escalation contacts."]
],
pointsTitle: "Continuity Actions",
points: ["Report ransomware signs immediately.", "Do not try to fix infected systems alone.", "Use approved continuity procedures during outages.", "Understand backup and recovery routes.", "Keep communication clear during disruption."],
quiz: [["What does ransomware usually do?", "Locks systems or files and demands payment", "Improves operations", "Approves suppliers"], ["What should staff do if systems lock?", "Report immediately", "Keep clicking", "Send files to everyone"], ["Why are backups important?", "They support recovery", "They make phishing safe", "They replace reporting"], ["What is business continuity for?", "Keeping essential work going during disruption", "Removing all controls", "Hiding incidents"], ["Who should manage incident communication?", "Approved response and escalation teams", "Anyone on social media", "No one"], ["What should infected systems be?", "Left for IT or response teams to handle", "Used normally", "Shared with suppliers"]],
caseText: "The Colonial Pipeline ransomware attack affected business systems and led the company to proactively disconnect certain systems used to monitor and control pipeline functions. This precaution contributed to a temporary halt in pipeline operations and showed how an IT incident can create serious operational and public consequences.",
caseBox: "For an operations team, a ransomware incident may require precautionary shutdowns even when operational control systems are not known to be compromised. Continuity procedures help teams protect safety and continue essential work where possible.",
caseLessons: ["Ransomware affecting business systems can still disrupt critical operations.", "Precautionary shutdowns may be necessary to protect safety.", "Immediate reporting helps containment.", "Continuity plans reduce confusion.", "Operational teams need clear escalation routes."],
caseQuiz: [["Which real-world example is used?", "Colonial Pipeline", "A routine staff meeting", "A printer update"], ["What was reportedly affected first?", "Business systems", "Only a poster", "A lunch booking"], ["Why were certain operational systems disconnected?", "As a precaution to protect pipeline safety", "To remove all backups", "To make reporting slower"], ["Why use continuity plans?", "To keep essential work moving safely", "To hide incidents", "To remove communication"], ["What should staff do first?", "Report ransomware signs and follow approved procedures", "Pay personally", "Restart repeatedly without guidance"], ["What is the key lesson?", "IT incidents can cause serious operational disruption", "Cyber incidents never affect operations", "Reporting can wait"]]
},
passwords_access: {
title: "Passwords and Secure Access",
moduleTitle: "Passwords and Secure Access",
caseTitle: "Scenario: Shared Operations Account Compromised",
scenario: "A shared operations account is compromised due to weak password practices.",
sections: [
["Strong Passwords and MFA", "Operational systems often control schedules, stock, suppliers, facilities or service workflows. Weak passwords make it easier for attackers to access these systems."],
["Avoiding Shared Credentials", "Shared accounts reduce accountability and make compromise harder to contain. Individual accounts, MFA and secure logins help protect operational access."]
],
pointsTitle: "Secure Access Habits",
points: ["Use strong unique passwords.", "Enable MFA where available.", "Avoid shared credentials.", "Do not write passwords in visible places.", "Report suspicious login alerts or unexpected MFA prompts."],
quiz: [["Why are shared accounts risky?", "They reduce accountability and are hard to secure", "They improve monitoring", "They block attackers"], ["What does MFA add?", "An extra login verification step", "A public password list", "A delivery form"], ["What password should be used?", "A strong unique password", "The same password everywhere", "A password shared by the team"], ["What should unexpected MFA prompts be?", "Denied and reported", "Approved quickly", "Ignored"], ["Why use individual accounts?", "Actions can be traced and access can be controlled", "Everyone gets admin access", "Logs disappear"], ["What should suspicious logins be?", "Reported quickly", "Posted publicly", "Hidden"]],
caseText: "A team uses one shared account to access an operational scheduling system. The password is weak and has been reused elsewhere, allowing an attacker to log in and change schedules.",
caseBox: "The incident is harder to investigate because many people use the same login. Individual accounts, MFA and password controls would reduce the risk and improve accountability.",
caseLessons: ["Shared credentials create security and investigation problems.", "Weak password reuse can expose operational systems.", "MFA helps protect logins.", "Individual accounts improve accountability.", "Suspicious login alerts should be acted on quickly."],
caseQuiz: [["What type of account was compromised?", "A shared operations account", "A public website", "A printer label"], ["What made it weak?", "Poor password practices", "Too many backups", "A normal update"], ["What did the attacker change?", "Operational schedules", "The office colour", "A public article"], ["Why was investigation harder?", "Many people used the same login", "There were too many logs", "MFA was too strong"], ["What would reduce risk?", "Individual accounts and MFA", "More shared passwords", "No reporting"], ["What is the key lesson?", "Avoid shared credentials for operational systems", "Share passwords for convenience", "Ignore login alerts"]]
},
operational_systems: {
title: "Secure Use of Operational Systems",
moduleTitle: "Secure Use of Operational Systems",
caseTitle: "Scenario: Operational Data Exposed",
scenario: "An employee accidentally exposes sensitive operational data through incorrect permissions.",
sections: [
["Secure File Sharing", "Operational teams may handle supplier records, schedules, site information, logistics data and service reports. These files should be shared through approved systems with the right permissions."],
["Access Control and Cloud Awareness", "Cloud platforms can make sharing easier, but incorrect permissions may expose data to the wrong people. Staff should review recipients and access levels before sharing."]
],
pointsTitle: "Safe System Use",
points: ["Check permissions before sharing operational files.", "Use approved cloud and collaboration platforms.", "Apply least privilege to shared documents.", "Remove access when it is no longer needed.", "Handle operational information as sensitive when it could disrupt the business."],
quiz: [["What should be checked before sharing files?", "Recipients and permissions", "Keyboard colour", "Lunch plans"], ["Where should sensitive operational files be stored?", "Approved company systems", "Personal email", "Public folders"], ["What does least privilege mean?", "Only giving access needed", "Giving everyone access", "Removing passwords"], ["What can incorrect permissions cause?", "Data exposure", "Automatic protection", "Safer systems"], ["When should access be removed?", "When it is no longer needed", "Never", "Only after a year"], ["Why protect operational information?", "It can affect services, suppliers or business activity", "It is always public", "It cannot be misused"]],
caseText: "An employee creates a cloud folder for operational reports and accidentally allows anyone with the link to view it. The folder includes supplier contact details and internal service information.",
caseBox: "The employee should restrict access, report the exposure and help review whether unauthorised people accessed the files. Future sharing should use approved permission settings.",
caseLessons: ["Cloud sharing permissions must be checked.", "Operational data can be sensitive.", "Access links should not be wider than needed.", "Exposures should be reported quickly.", "Approved platforms help enforce safer controls."],
caseQuiz: [["What was exposed?", "Operational reports and supplier details", "A blank file", "A public flyer"], ["How was it exposed?", "Incorrect cloud permissions", "A normal backup", "A secure login"], ["What should happen first?", "Restrict access and report it", "Share it again", "Hide it"], ["Why is the data sensitive?", "It could affect operations and suppliers", "It is only decoration", "It has no business use"], ["What principle helps sharing?", "Least privilege", "Most privilege", "No access control"], ["What is the key lesson?", "Check permissions on operational systems", "All links are safe", "Public sharing is best"]]
},
social_engineering: {
title: "Social Engineering Awareness",
moduleTitle: "Social Engineering Awareness",
caseTitle: "Scenario: Fake Contractor Access Request",
scenario: "An attacker impersonates a contractor requesting access to facilities or systems.",
sections: [
["Identity Verification", "Attackers may use phone calls, messages or in-person requests to impersonate contractors, suppliers or staff. Operational teams should verify identity before granting access."],
["Physical and Process Controls", "Tailgating, visitor management failures and pressure tactics can lead to unauthorised access. Staff should follow sign-in procedures and challenge unusual requests safely."]
],
pointsTitle: "Social Engineering Defences",
points: ["Verify contractor and visitor identities.", "Do not allow tailgating into restricted areas.", "Be cautious of phone scams and urgent access requests.", "Use visitor management procedures.", "Report suspicious behaviour."],
quiz: [["What is social engineering?", "Manipulating people into unsafe actions", "A secure backup", "A normal calendar"], ["What is tailgating?", "Following someone into a restricted area without approval", "A password manager", "A delivery form"], ["What should contractor requests be?", "Verified before access is granted", "Accepted immediately", "Posted publicly"], ["What is a phone scam warning sign?", "Pressure to bypass normal procedures", "A scheduled call with known staff", "An approved ticket"], ["Why use visitor management?", "To control and record access", "To remove checks", "To share badges"], ["What should suspicious behaviour be?", "Reported", "Ignored", "Encouraged"]],
caseText: "A caller claims to be a contractor who needs urgent access to a facilities system. They say a manager has approved it but cannot provide the normal reference details.",
caseBox: "The operations employee pauses the request, checks internal records and contacts the manager through a trusted channel. The request is confirmed as fraudulent.",
caseLessons: ["Attackers may impersonate contractors.", "Urgency can be used to bypass procedures.", "Identity should be verified through trusted records.", "Visitor and access processes protect both systems and sites.", "Suspicious requests should be reported."],
caseQuiz: [["Who did the attacker impersonate?", "A contractor", "A verified auditor", "A public visitor"], ["What did they request?", "Access to a facilities system", "A lunch booking", "A public poster"], ["What detail was missing?", "Normal reference or verification details", "The office colour", "A weather report"], ["How should it be checked?", "Through trusted internal records", "By trusting the caller", "By posting online"], ["What tactic was used?", "Urgency and impersonation", "Approved MFA", "Scheduled training"], ["What is the key lesson?", "Verify identities before granting access", "Urgent calls are always genuine", "Visitor controls do not matter"]]
},
supply_chain: {
title: "Supply Chain Cybersecurity",
moduleTitle: "Supply Chain Cybersecurity",
caseTitle: "Case Study: SolarWinds Cyberattack",
scenario: "Third-party supplier software introduces malware into the organisation.",
sections: [
["Third-Party Risk Awareness", "Organisations depend on suppliers, software vendors, contractors and external systems. If a trusted supplier is compromised, the impact can spread to customers."],
["Supplier Security Checks", "Operations teams should understand that trust still needs verification. Supplier onboarding, access reviews and secure update processes reduce supply chain cyber risk."]
],
pointsTitle: "Supply Chain Controls",
points: ["Use approved supplier onboarding and review processes.", "Be cautious with unexpected supplier software or updates.", "Limit supplier access to what is needed.", "Verify trust before granting access to systems or data.", "Report unusual supplier activity or system changes."],
quiz: [["What is supply chain cyber risk?", "Risk introduced through suppliers or external systems", "Only a local password reset", "A public lunch menu"], ["Why review suppliers?", "To understand and manage third-party risk", "To remove security checks", "To share passwords"], ["What should supplier access follow?", "Least privilege", "Unlimited access", "No logging"], ["What should unexpected supplier updates be?", "Checked through approved procedures", "Installed without question", "Shared publicly"], ["What can compromised supplier software do?", "Introduce malware or unauthorised access", "Guarantee safety", "Remove monitoring"], ["What should unusual supplier activity be?", "Reported", "Ignored", "Hidden"]],
caseText: "The SolarWinds cyberattack involved compromised trusted software updates that affected multiple organisations. It showed how attackers can abuse supplier trust to reach customers.",
caseBox: "For operations teams, this means supplier systems and updates should be treated carefully. Trusted does not mean unchecked, especially when external tools connect to internal systems.",
caseLessons: ["Supplier trust can be abused by attackers.", "Third-party software can introduce serious risk.", "Supplier access should be limited and reviewed.", "Unusual updates or activity should be investigated.", "Supply chain security needs shared responsibility."],
caseQuiz: [["Which real-world attack is used?", "SolarWinds", "A routine delivery", "A cafeteria update"], ["What was abused?", "Trusted supplier software updates", "A public calendar", "A normal password manager"], ["What can supplier compromise lead to?", "Malware or unauthorised access", "Automatic safety", "No impact"], ["How should supplier access be managed?", "Limited and reviewed", "Unlimited forever", "Unlogged"], ["What should unusual supplier activity trigger?", "Investigation and reporting", "Immediate trust", "No action"], ["What is the key lesson?", "Supply chain trust still needs verification", "All supplier updates are always safe", "Third-party risk does not matter"]]
},
remote_device: {
title: "Remote Working and Device Security",
moduleTitle: "Remote Working and Device Security",
caseTitle: "Scenario: Operations Access on Public Wi-Fi",
scenario: "An operations employee accesses company systems on unsecured public Wi-Fi.",
sections: [
["Safe Remote Access", "Operations staff may need to access schedules, service systems, supplier portals and internal files away from the office. Unsecured networks and unmanaged devices increase risk."],
["Device Security", "VPN usage, screen locking, approved devices and mobile security controls help protect operational information outside normal workplaces."]
],
pointsTitle: "Remote Working Controls",
points: ["Use VPN where required.", "Avoid public Wi-Fi for sensitive operational work.", "Lock devices when stepping away.", "Use approved company devices and apps.", "Report lost devices or suspicious remote access."],
quiz: [["What is risky about public Wi-Fi?", "Sensitive activity may be exposed", "It always protects systems", "It replaces MFA"], ["What should be used where required?", "Company VPN", "Unknown USB drives", "Personal social media"], ["What should staff do before stepping away?", "Lock the device", "Leave systems open", "Share the laptop"], ["Which device is safest?", "Approved protected work device", "Shared public computer", "Unknown device"], ["What protects mobile access?", "Secure apps, MFA and device controls", "Shared passwords", "Open Wi-Fi only"], ["What should lost devices be?", "Reported quickly", "Ignored", "Hidden"]],
caseText: "An operations employee works from a cafe and logs into a scheduling system over public Wi-Fi without using the required VPN.",
caseBox: "The employee should stop the session, reconnect using approved secure access and avoid handling sensitive operational tasks on unsecured networks.",
caseLessons: ["Public Wi-Fi can expose remote work activity.", "VPN and MFA support safer access.", "Screens and devices should be protected in public places.", "Company systems should be accessed from approved devices.", "Lost or suspicious devices should be reported quickly."],
caseQuiz: [["Where did the risky login happen?", "On public Wi-Fi", "Inside a secure office", "In a locked server room"], ["What system was accessed?", "An operational scheduling system", "A public news page", "A cafeteria menu"], ["What should have been used?", "Approved secure access such as VPN", "A shared password", "A public computer"], ["What should be protected in public?", "Screens, devices and files", "Only wallpaper", "Nothing"], ["What should happen after suspicious access?", "Report it quickly", "Ignore it", "Post it online"], ["What is the key lesson?", "Use secure remote access for operational work", "Public Wi-Fi is always safe", "MFA is unnecessary"]]
},
incident_reporting: {
title: "Incident Reporting and Response",
moduleTitle: "Incident Reporting and Response",
caseTitle: "Scenario: Delayed Cyber Incident Report",
scenario: "An operational issue caused by a cyberattack is not reported quickly enough.",
sections: [
["Incident Reporting Procedures", "Operations staff may be the first to notice unusual system behaviour, supplier account changes, missing files or service disruption. Early reporting helps response teams investigate before the impact grows."],
["Escalation and Communication", "Clear escalation processes help the right people make decisions during disruption. Communication should be accurate, timely and handled through approved channels."]
],
pointsTitle: "Reporting Steps",
points: ["Report unusual system behaviour quickly.", "Use approved escalation routes.", "Share clear facts without guessing.", "Do not hide mistakes or delays.", "Follow communication guidance during incidents."],
quiz: [["Why report incidents quickly?", "To reduce impact and support response", "To make attacks stronger", "To avoid all evidence"], ["What should be reported?", "Unusual system behaviour or suspected cyber issues", "Only confirmed disasters", "Nothing"], ["What is escalation for?", "Getting the right people involved", "Hiding problems", "Sharing passwords"], ["How should communication be handled?", "Through approved channels", "Through rumours", "By posting confidential details publicly"], ["What should staff avoid?", "Hiding mistakes or delaying reports", "Using approved forms", "Calling the helpdesk"], ["What should reports include?", "Clear facts about what happened", "Guesses only", "Passwords"]],
caseText: "An operations team notices a system behaving strangely but assumes it is a normal outage. The issue is reported much later, giving attackers more time to disrupt services.",
caseBox: "Rapid reporting would allow IT and response teams to investigate, contain the issue and communicate with affected teams sooner.",
caseLessons: ["Small warning signs can indicate cyber incidents.", "Delays can increase operational impact.", "Escalation routes should be known before incidents.", "Accurate communication helps response teams.", "Staff should report concerns even if they are unsure."],
caseQuiz: [["What caused the operational issue?", "A cyberattack", "A planned lunch", "A normal poster"], ["What went wrong?", "The issue was not reported quickly", "Too many backups were tested", "MFA was used"], ["Why did delay matter?", "Attackers had more time to disrupt services", "It improved recovery", "It removed risk"], ["Who needed to be involved?", "IT and response teams", "Only social media", "No one"], ["What should staff report?", "Concerns even when unsure", "Only perfect evidence", "Nothing unusual"], ["What is the key lesson?", "Rapid reporting reduces operational impact", "Wait before reporting", "Hide suspicious issues"]]
}
};
