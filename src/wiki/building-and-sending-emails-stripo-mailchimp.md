---
title: "Building and sending emails with Stripo and Mailchimp"
categories: ["SOPs"]
tags: ["Email", "Stripo", "Mailchimp"]
created: 2026-12-28
updated: 2026-12-28
---

This SOP outlines the process for building, exporting, reviewing, and scheduling emails using Stripo and Mailchimp. The project manager is Rachel Ginther, Project Manager, Marketing.

## Tools required

- Stripo
- Mailchimp
- LastPass for login credentials

## Procedure

### 1. Log in to Stripo

Access Stripo using credentials stored in LastPass.

### 2. Duplicate an existing email

It is best practice to build from an existing email to maintain formatting consistency. Click an email in the thumbnail view to access the Duplicate feature in the right-click menu. Rename the email to follow the naming convention used for previous emails in that series.

#### Recurring emails such as Prayer Ripples

Duplicate the most recent email from that series.

#### Monthly appeals

Navigate to the Monthly Appeals folder and duplicate a previous campaign.

#### One-off emails

Review previously sent emails and duplicate one that best matches the desired layout and structure.

### 3. Update email content in Stripo

After duplicating, replace all text, images, and links with updated content. Keep formatting consistent with brand standards. Use Tahoma rather than Calibri as the email font.

### 4. Update UTM codes for all links

Under the Subject and Title fields in Stripo, next to the Global Settings area, enter UTM parameters that Stripo will automatically append to all email links.

- **Campaign source:** Typically `virtuous`, or the email platform used to send the email.
- **Campaign medium:** `email`.
- **Campaign name:** Begin with `wm_` to identify the campaign as originating within Water Mission. Follow with a unique identifying name, with words separated by hyphens. The general format is `[YEAR]-[CAMPAIGN]-[DELIVERABLE]`, for example `2026-august-back-to-school-email-2`.
- **Campaign content and campaign term:** Leave blank.
- **Custom UTM parameter:** Set the name to `segmentCode` and paste the corresponding Segment Code from Virtuous CRM+ as its value.

### 5. Export email from Stripo

Under Preview, send yourself a test email and review every link destination. Click Export, select HTML, and copy the full HTML code.

### 6. Replicate a campaign in Mailchimp

Locate a previous campaign and click Replicate. This keeps audience segments preselected and campaign settings consistent. File the new email in the appropriate folder.

### 7. Update campaign settings

Within the replicated campaign, update the subject line and preview text, then set the send date and time.

### 8. Import the email design

Click Edit Design to open the content editor. Paste the HTML code from Stripo into the editor, then click Save. The design should update automatically.

### 9. Review and test

Enter Preview mode and test all links. Confirm the URLs are correct, UTM parameters are functioning properly, and formatting looks correct on desktop and mobile.

### 10. Send test emails for approval

Send a test email to the appropriate reviewers. Reviewer lists may vary by project.

- **Prayer Ripples:** Chuck, Rebekah
- **Monthly appeal:** Chuck, Fleur, Rebekah

### 11. Final approval and scheduling

Incorporate requested edits. Schedule the email for delivery after final approval is received.

## Best practices

- Duplicate an existing email rather than starting from scratch.
- Maintain consistency within recurring email series.
- Keep UTM naming consistent across campaigns.
- Test every link before sending.
- Confirm the correct reviewers for each campaign.
- Do not schedule until final approval is received.
- File emails in the appropriate folders.
