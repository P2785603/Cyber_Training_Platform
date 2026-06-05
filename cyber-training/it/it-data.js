const itTrainingData = {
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
quiz: [["What is malware?", "Malicious software designed to damage, disrupt or steal data", "A secure backup", "A normal update"], ["What does a DDoS attack do?", "Floods a service with traffic so users cannot access it", "Creates strong passwords", "Encrypts a personal email"], ["What is a man-in-the-middle attack?", "Intercepting communication between two parties", "A planned software update", "A secure login"], ["What is a zero-day exploit?", "An attack using a vulnerability before a patch is available", "A completed backup", "A password manager"], ["What is spyware?", "Malware that secretly monitors activity or steals information", "A firewall rule", "An approved ticket"], ["What reduces brute-force risk?", "Strong unique passwords and MFA", "Reusing one short password", "Sharing login details"], ["Which is a common warning sign of phishing?", "Pressure to click an unexpected link quickly", "A planned maintenance ticket", "An approved update"], ["What can ransomware do?", "Lock files or systems and demand payment", "Improve account security", "Verify a sender address"], ["What is credential stuffing?", "Trying passwords leaked from another website", "Installing an approved update", "Backing up files securely"], ["What should you do after repeated unexpected MFA prompts?", "Deny the prompts and report them", "Approve every prompt", "Share the code by email"], ["Which connection is safer for company work?", "An approved secure network or VPN", "Unknown public Wi-Fi without protection", "Any network with a familiar name"], ["Why should suspicious activity be reported quickly?", "To help contain and investigate possible threats", "To hide the problem", "To avoid security checks"]],
},
privileged_phishing: {
title: "Phishing and Privileged Account Attacks",
moduleTitle: "Phishing and Privileged Account Attacks",
caseTitle: "Scenario: IT Admin Credential Attack",
scenario: "An attacker sends a spear phishing email targeting IT administrator credentials.",
sections: [
["Spear Phishing Against IT", "Attackers often target IT staff with believable messages about tickets, remote access tools, password resets or urgent system issues. A successful attack can give access to accounts that manage many other users."],
["Privileged Account Protection", "Administrator accounts should be protected with MFA, conditional access, strong monitoring and separate admin identities. Unexpected MFA prompts, suspicious login locations and unusual admin actions should be investigated quickly."]
],
pointsTitle: "Defensive Controls",
points: ["Check links and sender addresses before using admin credentials.", "Use separate accounts for normal work and privileged administration.", "Deny and report unexpected MFA prompts.", "Monitor privileged sign-ins and risky admin actions.", "Protect administrator accounts with strong MFA and least privilege."],
quiz: [["Why are IT admin accounts targeted?", "They can control systems and users", "They only access public pages", "They cannot change anything"], ["What is spear phishing?", "A targeted phishing attack tailored to a person or role", "A normal backup", "A firewall cable"], ["What should unexpected MFA prompts be?", "Denied and reported", "Approved quickly", "Ignored forever"], ["Why separate admin accounts?", "To reduce risk if a normal account is compromised", "To remove MFA", "To share passwords"], ["What should privileged sign-ins be?", "Monitored for unusual activity", "Hidden from logs", "Posted publicly"], ["Which control protects admin access?", "MFA and least privilege", "Shared administrator passwords", "No login alerts"]],
caseText: "An IT administrator receives an email that appears to come from the helpdesk platform. It claims a critical ticket is waiting and asks the administrator to sign in through a link.",
caseBox: "The login page is fake and designed to capture administrator credentials. A real defence would include checking the URL, using bookmarks for admin portals, denying unexpected MFA prompts and reporting the attempt.",
caseLessons: ["Admin credentials need stronger protection than normal user accounts.", "Spear phishing often uses believable technical language.", "MFA prompts can be abused if users approve them without checking.", "Privileged activity should be logged and reviewed.", "Separate admin accounts reduce the blast radius of compromise."],
caseQuiz: [["Who was targeted?", "An IT administrator", "A public visitor", "A printer"], ["What was the fake email about?", "A critical helpdesk ticket", "A lunch menu", "A holiday photo"], ["What was the attacker trying to steal?", "Administrator credentials", "Office keys only", "Public news"], ["What should the administrator check?", "The URL and source of the request", "Only the logo colour", "The weather"], ["What should happen to unexpected MFA prompts?", "Deny and report them", "Approve them", "Forward them to everyone"], ["What is the key lesson?", "Protect privileged accounts from targeted phishing", "Use admin accounts for everything", "Trust all ticket emails"]]
},
patch_vulnerability: {
title: "Patch Management and Vulnerability Security",
moduleTitle: "Patch Management and Vulnerability Security",
caseTitle: "Case Study: Equifax Data Breach",
scenario: "A critical server is compromised due to an unpatched vulnerability.",
sections: [
["Vulnerability Management", "IT teams must track software versions, known vulnerabilities and remediation deadlines. CVEs help identify publicly known weaknesses, but teams still need asset inventories and risk prioritisation to decide what to fix first."],
["Patch Scheduling", "Patches should be tested, scheduled and applied quickly according to risk. Internet-facing systems, exploited vulnerabilities and critical servers normally need faster action than low-risk internal systems."]
],
pointsTitle: "Patch Priorities",
points: ["Maintain an accurate asset inventory.", "Track CVEs and vendor security advisories.", "Prioritise critical, exploited and internet-facing vulnerabilities.", "Test and schedule patches to reduce downtime.", "Verify that patches were applied successfully."],
quiz: [["What is a CVE?", "A publicly tracked vulnerability identifier", "A backup password", "A meeting room"], ["Why prioritise critical patches?", "They may fix weaknesses attackers can exploit", "They make systems public", "They remove monitoring"], ["What helps patch planning?", "An accurate asset inventory", "Guessing server names", "Ignoring old software"], ["Which systems usually need urgent patching?", "Internet-facing critical systems", "Unused posters", "Public brochures"], ["What should happen after patching?", "Verify the fix applied successfully", "Delete all logs", "Disable backups"], ["Why schedule patches?", "To reduce risk while managing service impact", "To avoid updates forever", "To share admin passwords"]],
caseText: "The Equifax breach publicly showed how failure to patch a known vulnerability can lead to major data exposure. A vulnerable application component remained unpatched after a fix was available.",
caseBox: "For IT teams, this kind of incident highlights the need for asset visibility, ownership, patch tracking, escalation and verification that critical fixes have actually been applied.",
caseLessons: ["Known critical vulnerabilities need clear ownership.", "Patching must be tracked through to completion.", "Asset inventories help teams know what is exposed.", "Risk prioritisation prevents dangerous delays.", "Verification is as important as issuing a patch instruction."],
caseQuiz: [["Which real-world breach is used here?", "Equifax", "A routine password reset", "A planned office move"], ["What was the core issue?", "A known vulnerability was not patched", "The server was too colourful", "Backups were too frequent"], ["What helps find affected systems?", "Asset inventory", "Lunch rota", "Wallpaper settings"], ["What should happen to critical fixes?", "They should be tracked and verified", "They should be ignored", "They should be hidden"], ["Why prioritise internet-facing systems?", "They are easier for attackers to reach", "They are always harmless", "They need no monitoring"], ["What is the key lesson?", "Patch management needs ownership and verification", "Never update servers", "CVEs are not relevant"]]
},
network_monitoring: {
title: "Network Security and Monitoring",
moduleTitle: "Network Security and Monitoring",
caseTitle: "Scenario: Command-and-Control Traffic",
scenario: "Suspicious traffic is detected communicating with command-and-control servers.",
sections: [
["Network Defence", "Firewalls, IDS, IPS and segmentation help control and inspect traffic. These controls reduce unauthorised access and can limit movement if a system is compromised."],
["Monitoring and SIEM Awareness", "Logs from firewalls, endpoints, servers and identity systems can feed into a SIEM. Analysts use alerts, patterns and severity indicators to investigate suspicious activity."]
],
pointsTitle: "Monitoring Signals",
points: ["Review unusual outbound connections.", "Use IDS and IPS alerts to support investigation.", "Segment networks to limit attacker movement.", "Correlate firewall, endpoint and identity logs.", "Escalate high-severity alerts quickly."],
quiz: [["What can a firewall do?", "Control network traffic based on rules", "Approve payroll", "Replace all passwords"], ["What does IDS help with?", "Detecting suspicious activity", "Making invoices", "Changing screen brightness"], ["Why use segmentation?", "To limit movement between systems", "To expose every server", "To remove access controls"], ["What can SIEM collect?", "Security logs and alerts", "Only lunch orders", "Keyboard colours"], ["What is command-and-control traffic?", "Communication between malware and attacker systems", "A normal HR policy", "A backup label"], ["What should high-severity alerts be?", "Investigated and escalated quickly", "Ignored", "Deleted before review"]],
caseText: "A monitoring dashboard flags repeated outbound connections from an internal workstation to a suspicious external host. The traffic pattern matches known command-and-control behaviour.",
caseBox: "The IT team reviews firewall and endpoint logs, isolates the workstation from the network, checks for other affected systems and begins incident response procedures.",
caseLessons: ["Outbound traffic can reveal compromised systems.", "SIEM alerts need timely investigation.", "Network segmentation can reduce spread.", "Endpoint and firewall logs are stronger together.", "Containment should happen before deeper recovery work."],
caseQuiz: [["What was detected?", "Suspicious outbound traffic", "A normal calendar invite", "A printer toner alert"], ["What did it communicate with?", "Possible command-and-control infrastructure", "An approved training portal", "A desk phone"], ["What should IT do first?", "Investigate and contain the affected system", "Ignore the alert", "Share credentials"], ["Which logs help investigation?", "Firewall and endpoint logs", "Wallpaper files", "Cafeteria menus"], ["Why is segmentation useful?", "It limits spread from compromised systems", "It removes all monitoring", "It makes attacks faster"], ["What is the key lesson?", "Monitor suspicious traffic and respond quickly", "All outbound traffic is safe", "Alerts never matter"]]
},
ransomware_response: {
title: "Ransomware Defence and Incident Response",
moduleTitle: "Ransomware Defence and Incident Response",
caseTitle: "Case Study: WannaCry Ransomware Attack",
scenario: "Ransomware spreads through the internal network.",
sections: [
["Containment and Isolation", "When ransomware is suspected, IT teams should isolate affected systems, preserve evidence where possible and stop further spread. Clear escalation routes reduce delays during high-pressure incidents."],
["Incident Response Lifecycle", "Incident response includes preparation, identification, containment, eradication, recovery and lessons learned. Recovery depends on tested backups, clean rebuilds and careful validation."]
],
pointsTitle: "Response Actions",
points: ["Isolate affected endpoints or network segments.", "Preserve logs and evidence for investigation.", "Use tested backups for recovery.", "Coordinate containment and communication through the incident plan.", "Review lessons learned after recovery."],
quiz: [["What is a first response to ransomware spread?", "Contain and isolate affected systems", "Approve all prompts", "Disable every log"], ["Why preserve logs?", "They help investigation and lessons learned", "They slow the mouse", "They replace backups"], ["What supports recovery?", "Tested backups", "Shared passwords", "Public Wi-Fi"], ["What are incident response phases for?", "Organising response from detection to recovery", "Avoiding all reporting", "Deleting evidence"], ["Why test backups?", "To make sure recovery will work", "To make phishing safe", "To remove patches"], ["What should happen after recovery?", "Lessons learned review", "No review", "Delete procedures"]],
caseText: "The WannaCry ransomware attack in 2017 spread rapidly across vulnerable systems and disrupted many organisations. It demonstrated how patching, segmentation and backups all matter during ransomware defence.",
caseBox: "In an IT environment, a similar incident would require fast isolation, vulnerability checks, clean restoration, stakeholder updates and careful monitoring for reinfection.",
caseLessons: ["Ransomware response must be rehearsed before an incident.", "Patching reduces exposure to known wormable threats.", "Segmentation can limit spread.", "Backups must be tested and protected.", "Recovery should include validation before services return."],
caseQuiz: [["Which attack is the real-world example?", "WannaCry", "A normal update", "A printer queue"], ["What did ransomware do?", "Encrypted systems and disrupted services", "Improved backups", "Created safer passwords"], ["What helps limit spread?", "Segmentation and isolation", "Shared admin accounts", "Ignoring alerts"], ["What supports recovery?", "Tested backups", "Personal email"], ["What should IT check before restoring service?", "Systems are clean and stable", "Only the logo", "Nothing"], ["What is the key lesson?", "Prepare, contain and recover using tested plans", "Pay immediately without process", "Avoid incident response"]]
},
pam_passwords: {
title: "Secure Passwords and Privileged Access Management",
moduleTitle: "Secure Passwords and Privileged Access Management",
caseTitle: "Scenario: Weak Administrator Password Reuse",
scenario: "An administrator account is compromised through weak password reuse.",
sections: [
["Privileged Access Management", "PAM focuses on controlling, monitoring and securing elevated access. Privileged accounts should be limited, approved, logged and reviewed."],
["Strong Authentication", "Admin passwords should be unique, long and stored safely in an approved password manager. MFA, account separation and least privilege reduce the damage from credential attacks."]
],
pointsTitle: "PAM Principles",
points: ["Use unique passwords for privileged accounts.", "Store secrets in approved password managers or vaults.", "Apply MFA to administrator access.", "Separate day-to-day accounts from admin accounts.", "Review and remove unnecessary privileged access."],
quiz: [["What is PAM for?", "Managing and protecting privileged access", "Creating public posters", "Removing MFA"], ["Why avoid password reuse?", "One leak can expose other systems", "It makes accounts safer", "It improves monitoring"], ["What does least privilege mean?", "Only giving access needed for the role", "Giving everyone admin rights", "Removing all passwords"], ["Why separate admin accounts?", "To reduce risk from everyday compromise", "To make sharing easier", "To disable logs"], ["Where should privileged secrets be stored?", "Approved password manager or vault", "Plain text files", "Public notes"], ["What should privileged access be?", "Logged and reviewed", "Hidden from monitoring", "Shared widely"]],
caseText: "An administrator reused a weak password across a personal service and an internal admin account. After the personal service was breached, attackers tried the same password and accessed a privileged system.",
caseBox: "A stronger setup would use unique vaulted passwords, MFA, account separation, alerting for unusual sign-ins and fast password rotation after suspected exposure.",
caseLessons: ["Privileged passwords must be unique.", "Password managers support safer administration.", "MFA reduces but does not remove credential risk.", "Admin actions should be logged.", "Access reviews reduce unnecessary privilege."],
caseQuiz: [["What caused the compromise?", "Weak password reuse", "A normal backup", "A clean update"], ["What account was affected?", "An administrator account", "A public noticeboard", "A printer label"], ["What would reduce the risk?", "Unique vaulted passwords and MFA", "Shared passwords", "No monitoring"], ["Why log admin actions?", "To detect and investigate misuse", "To remove evidence", "To approve phishing"], ["What should happen to unnecessary admin rights?", "They should be removed", "They should stay forever", "They should be posted"], ["What is the key lesson?", "Privileged access needs stronger controls", "Reuse passwords for speed", "Disable MFA"]]
},
cloud_misconfiguration: {
title: "Cloud Security and Misconfiguration Risks",
moduleTitle: "Cloud Security and Misconfiguration Risks",
caseTitle: "Scenario: Public Cloud Storage Exposure",
scenario: "Misconfigured cloud storage exposes sensitive company data publicly.",
sections: [
["Cloud Permissions", "Cloud platforms are powerful but easy to misconfigure. Public storage, overly broad roles and weak identity controls can expose data or infrastructure."],
["Shared Responsibility", "Cloud providers secure the underlying platform, while customers must configure access, identities, data protection and monitoring correctly."]
],
pointsTitle: "Cloud Security Checks",
points: ["Review storage permissions before publishing data.", "Use least privilege for cloud roles.", "Enable logging and alerts for risky changes.", "Understand shared responsibility for each service.", "Use secure configuration baselines and regular reviews."],
quiz: [["What is a cloud misconfiguration?", "An unsafe setting such as public sensitive storage", "A normal desktop icon", "A lunch booking"], ["Who has cloud security responsibilities?", "Both provider and customer", "Only attackers", "Nobody"], ["What should cloud roles follow?", "Least privilege", "Most privilege", "No review"], ["Why enable cloud logging?", "To detect risky changes and access", "To hide actions", "To replace MFA"], ["What can public storage expose?", "Sensitive company data", "Only keyboard colours", "Nothing"], ["What helps prevent misconfiguration?", "Secure baselines and regular reviews", "Guessing permissions", "Shared admin keys"]],
caseText: "A cloud storage bucket is accidentally set to public, exposing sensitive company files. Similar cloud misconfiguration incidents have affected organisations using major cloud platforms, including Amazon Web Services.",
caseBox: "IT should remove public access, review logs, rotate exposed secrets if needed, notify the correct internal teams and improve configuration controls.",
caseLessons: ["Cloud defaults and permissions must be checked carefully.", "Public exposure can happen without malware.", "Logs help determine what was accessed.", "Access keys and secrets may need rotation.", "Configuration reviews reduce repeat incidents."],
caseQuiz: [["What was misconfigured?", "Cloud storage permissions", "A desk calendar", "A printer tray"], ["What was exposed?", "Sensitive company data", "Only public posters", "A blank page"], ["What should IT do first?", "Remove public access and investigate", "Ignore it", "Make more folders public"], ["Why review logs?", "To understand access and impact", "To delete evidence", "To change colours"], ["What model explains cloud duties?", "Shared responsibility model", "Lunch rota", "No responsibility model"], ["What is the key lesson?", "Secure cloud configurations must be reviewed", "Cloud storage is always private", "Permissions do not matter"]]
},
malware_endpoint: {
title: "Malware Analysis and Endpoint Security",
moduleTitle: "Malware Analysis and Endpoint Security",
caseTitle: "Scenario: Suspicious Executable on Workstation",
scenario: "A suspicious executable is detected on an employee workstation.",
sections: [
["Endpoint Defence", "Antivirus and EDR tools help detect malware, suspicious behaviour and indicators of compromise. Alerts should be triaged based on severity, affected asset and observed behaviour."],
["Safe Malware Handling", "Suspicious files should not be opened casually. IT should isolate the endpoint, collect safe evidence, use approved sandboxing processes and avoid spreading the file."]
],
pointsTitle: "Investigation Steps",
points: ["Isolate endpoints showing malware behaviour.", "Review EDR alerts and indicators of compromise.", "Handle suspicious files through approved sandboxing processes.", "Do not run unknown executables on production systems.", "Document findings and containment actions."],
quiz: [["What does EDR help detect?", "Suspicious endpoint behaviour", "Meeting room bookings", "Payroll approvals"], ["What is an indicator of compromise?", "Evidence a system may be affected by an attack", "A normal icon", "A calendar invite"], ["How should unknown executables be handled?", "Safely through approved investigation tools", "Run on every server", "Email to all staff"], ["Why isolate an endpoint?", "To stop possible spread or attacker access", "To improve lunch ordering", "To remove all logs"], ["What is sandbox awareness?", "Understanding safe isolated analysis environments", "Using public Wi-Fi", "Sharing passwords"], ["What should findings be?", "Documented for response and improvement", "Hidden", "Deleted immediately"]],
caseText: "An endpoint alert reports that an employee downloaded and launched an unknown executable. The file attempts to contact a suspicious domain and create persistence.",
caseBox: "IT isolates the workstation, checks EDR telemetry, collects indicators of compromise and searches for the same file or behaviour across other endpoints.",
caseLessons: ["EDR alerts should be investigated quickly.", "Unknown executables can create persistence.", "Isolation limits spread.", "Indicators of compromise help find related activity.", "Malware should only be handled using approved safe processes."],
caseQuiz: [["What was detected?", "A suspicious executable", "A normal payslip", "A keyboard shortcut"], ["What did it try to contact?", "A suspicious domain", "A verified HR portal", "A local printer"], ["What should IT do to the workstation?", "Isolate it for investigation", "Ignore it", "Send the file to staff"], ["What helps find related activity?", "Indicators of compromise", "Wall colour", "Meeting notes"], ["Why use approved tools?", "To handle malware safely", "To make malware public", "To skip containment"], ["What is the key lesson?", "Investigate endpoint malware safely and quickly", "Run unknown files to see what happens", "Disable EDR"]]
},
insider_access: {
title: "Insider Threats and Access Abuse",
moduleTitle: "Insider Threats and Access Abuse",
caseTitle: "Scenario: Privileged Access Misuse",
scenario: "An IT employee abuses elevated privileges to access confidential systems.",
sections: [
["Privileged User Monitoring", "IT staff may hold access to sensitive systems, logs, accounts and infrastructure. Monitoring helps identify unusual access, large exports and activity outside normal duties."],
["Separation of Duties", "No single person should have unchecked control over critical systems. Access reviews, approval workflows and logging reduce the chance of abuse going unnoticed."]
],
pointsTitle: "Access Abuse Controls",
points: ["Monitor privileged user activity.", "Use separation of duties for sensitive administration.", "Review access regularly.", "Log access to confidential systems.", "Remove or adjust permissions when roles change."],
quiz: [["What is an insider threat?", "Misuse of legitimate access", "Only external spam", "A routine backup"], ["Why monitor privileged users?", "To detect unusual or unauthorised activity", "To remove accountability", "To share passwords"], ["What is separation of duties?", "Splitting sensitive responsibilities between people", "Giving one person every permission", "Removing all approvals"], ["Why are access reviews useful?", "They find unnecessary permissions", "They delete all evidence", "They approve every request"], ["What should confidential system access be?", "Logged and reviewed", "Unrecorded", "Public"], ["What should happen when roles change?", "Permissions should be updated", "Old access should remain forever", "Passwords should be shared"]],
caseText: "A privileged IT employee accesses confidential systems unrelated to their role and exports sensitive records. Monitoring identifies the unusual access pattern.",
caseBox: "The organisation suspends the access, preserves logs, investigates the activity and reviews whether the account had more privilege than necessary.",
caseLessons: ["Privileged access requires oversight.", "Logs are essential for insider investigations.", "Least privilege reduces opportunity for misuse.", "Access reviews should happen regularly.", "Separation of duties reduces unchecked control."],
caseQuiz: [["Who misused access?", "A privileged IT employee", "A public visitor", "A weather app"], ["What was suspicious?", "Access to confidential systems outside their role", "A normal password reset", "A scheduled backup"], ["What detected the issue?", "Monitoring and logs", "No controls", "A poster"], ["What should happen to access?", "Suspend or adjust it during investigation", "Expand it", "Share it"], ["Why review permissions?", "To remove excessive access", "To hide misuse", "To avoid accountability"], ["What is the key lesson?", "Privileged access must be monitored and reviewed", "Trust all admin activity without logs", "Disable reviews"]]
},
backup_recovery: {
title: "Backup, Recovery and Business Continuity",
moduleTitle: "Backup, Recovery and Business Continuity",
caseTitle: "Scenario: Major Outage After Cyberattack",
scenario: "The organisation suffers a major outage after a cyberattack.",
sections: [
["Backup Strategies", "Backups should be regular, protected, versioned and tested. Offline or immutable backups can reduce the risk of attackers deleting or encrypting recovery data."],
["Business Continuity", "Disaster recovery plans define how systems are restored, who makes decisions and which services return first. Business continuity planning keeps critical work moving during disruption."]
],
pointsTitle: "Recovery Planning",
points: ["Use regular, protected backups for critical systems.", "Test restoration processes before a crisis.", "Define recovery time and recovery point objectives.", "Prioritise critical services during disaster recovery.", "Review business continuity plans after exercises and incidents."],
quiz: [["Why test backups?", "To confirm data can be restored", "To make phishing safe", "To remove passwords"], ["What is disaster recovery for?", "Restoring systems after serious disruption", "Approving lunch menus", "Replacing MFA"], ["What are critical services?", "Systems the organisation needs most urgently", "Only wallpaper", "Unused files"], ["What can immutable backups protect against?", "Backup tampering or encryption", "Normal meetings", "Screen brightness"], ["What does business continuity support?", "Keeping essential work running during disruption", "Deleting all plans", "Ignoring outages"], ["What should happen after recovery exercises?", "Review and improve plans", "Forget the results", "Remove backups"]],
caseText: "A cyberattack disrupts several key systems and the organisation cannot operate normally. IT must restore services while supporting business continuity decisions.",
caseBox: "The team uses recovery priorities, tested backups and clear communication to restore the most critical services first, then reviews the incident to improve resilience.",
caseLessons: ["Backups only matter if restoration works.", "Recovery priorities should be known before an outage.", "Business continuity plans reduce operational confusion.", "Protected backups reduce ransomware impact.", "Exercises expose gaps before real incidents."],
caseQuiz: [["What happened to the organisation?", "A major outage after a cyberattack", "A normal meeting", "A planned lunch"], ["What helped recovery?", "Tested backups and recovery priorities", "Shared passwords", "No documentation"], ["What should be restored first?", "Critical services", "Unused files", "Decorations"], ["Why protect backups?", "Attackers may try to delete or encrypt them", "They are always public", "They replace all patches"], ["What does business continuity help with?", "Keeping essential work going", "Stopping all communication", "Avoiding planning"], ["What is the key lesson?", "Recovery needs tested backups and clear plans", "Backups do not need testing", "Outages need no coordination"]]
}
};
