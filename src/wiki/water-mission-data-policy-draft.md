---
title: "Water Mission CRM and Related Systems Data Policy"
categories: ["Data Governance"]
tags: ["CRM", "Virtuous", "Data Policy", "Approved"]
created: 2026-10-14
updated: 2026-12-29
---

Approved version 1.0. This policy covers the CRM-agnostic data framework and Virtuous CRM standards. Appendix B tracks decisions and follow-up work.

| Field | Value |
| --- | --- |
| Policy Owner | Vice President, Information Technology (Jared Hamilton), with Angela Smith as Policy Co-Owner |
| Policy Approver | Proposed initial approval: Data Policy Committee (October 15, 2026); material revisions require Committee approval. Final executive approval subject to organizational governance. |
| Last Updated | 10/14/2026 |
| Applies To | Water Mission teams and departments that collect, manage, interact with, import, export, analyze, or report on constituent data. |
| Primary Focus | Section II - Virtuous CRM Data Standards |
| Review Status | Approved (version 1.0) |

## SECTION I: DATA POLICY FRAMEWORK

CRM-Agnostic Foundation

### 1 Introduction

#### 1.1 Purpose

The purpose of this Data Policy is to establish consistent standards for the collection, management, use, integration, reporting, and stewardship of Water Mission constituent data.

This policy supports accurate donor engagement, reliable reporting, responsible data governance, financial alignment, and consistent operational practices regardless of the CRM or supporting technology platform in use.

#### 1.2 Scope

This policy applies to all Water Mission teams and departments that collect, manage, interact with, analyze, import, export, or report on constituent data. This includes, but is not limited to:

- Partnership Operations
- Investor Partnerships
- Global Partnerships
- Marketing
- Partner Services and Administration
- Finance
- Information Technology
- Volunteer Management
- Events and Walk for Water teams

This policy applies to constituent records, contact information, relationship data, communication preferences, fundraising data, gift and revenue records, volunteer data, campaign structures, reporting definitions, integrations, and related system configuration.

**This policy is NOT intended to address/assign recurring tasks performed by specific departments, but instead to GUIDE DATA STANDARDS when those tasks are performed, regardless of who they are performed by.**

#### 1.3 Policy Structure

- Section I: Data Policy Framework - CRM-agnostic principles that should remain stable across platforms.
- Section II: CRM Data Standards - system-specific standards for Virtuous CRM and connected platforms.

Section II is expected to evolve as implementation decisions are finalized, additional systems are integrated, and operating standards mature. **System-specific decisions must be documented before implementation whenever possible**.

### 2 Governance and Ownership

Water Mission data is an organizational asset. Data governance requires shared responsibility across departments, with clear ownership for systems, business processes, data definitions, and quality standards.

#### 2.1 Governance Principles

- Data must be accurate, complete, consistent, and fit for its intended use.
- **Each data domain must have a defined business owner**.
- System configuration decisions must be documented before implementation.
- Changes that affect cross-departmental reporting, integrations, automation, or constituent experience must be reviewed by the appropriate system owner and Data Policy Committee.
- Data policies must balance organizational reporting needs, donor experience, compliance, donor privacy and staff usability.

The Data Policy Committee will meet every two weeks for an initial four-month implementation period beginning October 2026; the committee will then reassess its cadence. Material policy, cross-departmental data-standard, configuration, and schema changes require committee review, except the narrowly defined new-tag process in Section II, 1.8. Urgent matters may be handled at ad hoc meetings.

#### 2.2 Roles and Responsibilities

| Role / Group | Responsibility |
| --- | --- |
| Policy Owner | Vice President, IT (Jared Hamilton). Executive owner and sponsor of this organizational data policy. |
| Policy Co-Owner | Angela Smith, Senior Director, Development Operations & Strategic Initiatives. Business co-owner and committee sponsor. |
| Policy Approver | Data Policy Committee. Reviews and approves material changes to policy and governed data standards; executive owner/co-owner retain appropriate oversight. |
| Partnership Operations | Owns operational CRM data standards, query and mailing-list criteria, approved base queries, contact automations, and data-quality standards; is not the required executor of every query or mailing list. |
| IT | Supports system integrations, technical workflows, access, security, automation governance, and data movement between systems. |
| Marketing | Owns Marketing communications strategy, email list categories, campaign communication practices, and Marketing-specific communications; shared data standards and operational query governance remain with Partnership Operations. |
| IT or Partnership Administration | Owns accounting alignment, NetSuite mapping, project/fund structure, revenue reporting requirements, and financial reconciliation standards. |
| Departmental Data Users | Responsible for entering, maintaining, and using data according to approved standards. |

#### 2.3 Access and Governance

Access to organizational data and systems will be granted based on an individual's assigned responsibilities, legitimate business needs, and the principle of least privilege. Access permissions must be appropriate to the sensitivity of the data and the potential impact of actions performed within the system.

IT, in coordination with appropriate Data Domain Owners and P&C leadership, are responsible for establishing and approving access requirements. Access to sensitive information, including financial transactions, donor records, personally identifiable information, and administrative system functions, must be appropriately restricted.

Specific user roles, permission levels, and approval requirements will be documented in system-specific Access Control Matrices or Standard Operating Procedures (SOPs), rather than maintained within this policy.

Access permissions must be reviewed anually and updated promptly when an employee's responsibilities change or their employment ends. Elevated privileges and permissions to modify material financial or donor information must be subject to additional controls and oversight.

All access must comply with organizational security standards, confidentiality requirements, and applicable data protection obligations.

### 3 Data Domains and Core Definitions

Water Mission constituent data includes the following major domains:

| Data Domain | Description | Business Owner |
| --- | --- | --- |
| Constituent Data | Contact, household, organization, foundation, individual, demographic, and identifying data. | Director, Partnership Administration |
| Relationship Data | Relationships between individuals, organizations, households, foundations, staff, portfolio managers, and other entities. | Director, Partnership Administration |
| Communication Data | Communication preferences, email lists, opt-ins, opt-outs, subscriptions, marketing audiences, and message classifications. | Director, Marketing |
| Fundraising Data | Campaigns, communications, segments, events, and fundraising activity. | Director, Marketing |
| Gift and Revenue Data | Gifts, payments, pledges, recurring gifts, payment methods, projects, designations, gift coding, donor attribution, passthrough credits, batch data, acknowledgement records, and accounting-aligned fields. | Director, Partner Administration |
| Volunteer Data | Volunteer profiles, initiatives, opportunities, check-ins, service hours, and volunteer reporting data. | Director, Walk Program (Walk and Charleston volunteer data); other programs subject to documented owner assignment. |
| Integration Data | Data moving between Virtuous CRM+, NetSuite, Raise, Virtuous Volunteer, NeonOne, Momentum, and other connected systems. | Manager, Partner Operations |
| Reporting and Analytics Data | Standardized definitions, reports, dashboards, KPIs, and organizational performance metrics. | To be confirmed following role/organizational approval (Appendix B, #61). |

### 4 Constituent Data Principles

Water Mission uses a structured classification system to organize constituents and support accurate reporting, engagement, and stewardship.

#### 4.1 Data Integrity Principles

- Duplicate records should be minimized and resolved through defined processes.
- Constituent records must be created using verifiable data sources.
- Records must contain sufficient information to uniquely identify and communicate with the individual or organization.
- Contact data must be entered in standardized formats to support communication, deduplication, segmentation, and reporting.
- Changes that materially affect contact identity, tax receipting, relationships, or communication preferences must be handled with care and documented when appropriate.

Contact edit authority is governed by an approved role-based SOP, training, and user permissions. Until the SOP and training are adopted, requests for constituent record additions or changes must continue through the existing Smartsheet/Partner Services intake process. After implementation, trained, authorized departmental staff may make routine Contact and Individual updates within the approved scope. Users must not assume that a broad system permission authorizes every available change; merge, complex household restructuring, and material historical or gift attribution changes remain restricted or require escalation.

#### 4.2 Required Data

At minimum, new constituent records must contain enough information to uniquely identify the constituent and support appropriate communication. Minimum required fields by system are defined in Section II (1.5). Existing legacy records are not automatically required to meet all newly adopted creation requirements; corrections are handled through approved cleanup and retention processes.

### 5 Fundraising Structure Principles

Water Mission uses structured fundraising data to ensure consistent reporting, attribution, forecasting, and financial alignment.

- Campaigns
- Communications
- Segments
- Projects / Funds
- Revenue Types
- Departments
- Gift Types
- Batch Names and Batch Types

Each gift should be traceable to the appropriate constituent when known, gift type, campaign and segment structure, project/fund, accounting codes where applicable, and receipting/acknowledgment process.

### 6 Communication Governance

Water Mission is committed to honoring constituent communication preferences across all channels.

#### 6.1 Core Principles

- Consent must be explicitly captured and honored where required.
- Opt-out requests must be enforced across applicable systems.
- Marketing messages must respect email list subscription preferences.
- Transactional messages may be sent when they directly relate to a supporter action or required receipt/confirmation.
- Communication data must remain synchronized across platforms where integrations exist.
- Email list and subscription category changes must be governed to avoid fragmentation and confusion.

Partnership Operations governs mailing-list selection standards and shared query criteria. Recurring mailing lists should use Partnership Operations-approved base queries containing mandatory exclusions, including applicable opt-outs, with further audience filters added through nested queries. The base-query approach will become mandatory as those queries and associated SOPs are approved and deployed; until then, existing approved processes remain in effect. List execution may be delegated to trained staff.

### 7 Gift and Revenue Principles

Water Mission maintains accurate, auditable, and transparent gift records.

#### 7.1 Core Principles

- All gifts must be attributable to the appropriate constituent whenever the donor's identity is known.
- All gifts must be attributable to a project/fund unless otherwise governed by approved exception logic.
- Financial data (Gift Type, Gift Amount, Gift Date, Revenue Type, Project) must align with accounting systems.
- Revenue records must support audit, reconciliation, compliance, receipting, and donor stewardship requirements.
- Gift coding must be consistent across manual entry, imported gifts, online giving, recurring gifts, event gifts, stock gifts, non-cash gifts, and third-party giving.

### 8 Data Quality and Integrity

#### 8.1 Principles

- Data must be accurate, complete, consistent, and timely.
- Regular validation and cleanup processes must be in place.
- **All users** share responsibility for data quality.
- Data quality rules should be documented and communicated to users.
- System changes should be tested before implementation when they affect imports, exports, automations, integrations, donor communications, financial data, or reporting.

#### 8.2 Governance

- Data quality reviews will occur on a recurring basis.
- Data issues will be tracked and resolved through defined processes.
- Recurring issues should be addressed through training, system configuration, automation, or improved SOPs.

### 9 Integration Governance

#### 9.1 Principles

- Each data element must have a defined system of record where possible.
- Data synchronization must follow documented rules.
- Conflicts must be resolved based on predefined ownership.
- Integration workflows must be documented, tested, and monitored.
- Production workflows must not be modified without appropriate review.
- Data imports and transformations must include reconciliation where appropriate.

### 10 Reporting and Analytics

#### 10.1 Principles

- Reports must be based on standardized definitions.
- KPIs must be consistently defined across departments.
- Access to reports must be governed by role.
- Official reports and definition queries must be clearly identified as authoritative. Any copies or modified versions must be clearly labeled as such to distinguish them from the official versions.
- **Departmental reports must not redefine organization-wide metrics unless clearly identified as local or working reports.**
- Reports used for official organizational reporting or decision-making must be appropriately validated for accuracy, completeness, and consistency with approved data definitions. The individual or department responsible for producing the report is accountable for ensuring appropriate validation before distribution or use.
- Reports must clearly disclose material assumptions, source, exclusions, data limitations, or known discrepancies that could affect the interpretation of results.

### 11 Data Lifecycle Management

#### 11.1 Retention

Data will be retained in accordance with legal and organizational standards.

#### 11.2 Archiving

Archived records are governed by a documented retention and approval process. A Contact must not be archived if any giving, event participation, volunteering, or other documented engagement occurred within the preceding 15 years. Exceeding 15 years without recorded activity creates potential eligibility for review; it does not authorize automatic archiving. Any proposed archiving project must receive Data Policy Committee approval in advance, with Partnership Operations and IT participating in the review. The annual review process, reporting effects, data retention requirements, and detailed selection criteria remain open for approval (Appendix B).

### 12 Privacy and Compliance

Water Mission will manage constituent data in a manner that respects privacy, donor intent, donor confidentiality, organizational policies, and applicable legal requirements. Donor and constituent information is confidential and must be accessed only by personnel authorized for a legitimate Water Mission business purpose. Staff may use and share information only for approved organizational activities, through approved channels and consistent with communication preferences, donor restrictions, and applicable confidentiality requirements. Staff are accountable for protecting data from unauthorized access, disclosure, export, or redistribution and for promptly reporting suspected misuse or exposure through established organizational procedures. This policy complements, rather than replaces, Water Mission privacy, information security, and personnel policies.

## SECTION II: CRM DATA STANDARDS

System-Specific Standards - Virtuous CRM

### 1 Constituent Data Standards

#### 1.1 Contact Definition

In Virtuous, a Household Contact represents a household giving relationship; Organization and Foundation Contacts represent the relevant legal entity. A Contact may be a Household, Organization, or Foundation. This Contact classification does not, by itself, determine gift receipting or donor attribution.

Every Contact must contain at least one Individual. Every Individual must belong to a Contact. For Organization and Foundation Contacts, associated Individuals must be real people with a documented connection to the entity; placeholder or fictitious Individuals are not permitted.

Unless two individuals in a household require separate tax statements, individuals in the same household should be maintained under one Household Contact with primary and secondary individuals.

#### 1.2 Approved Contact Types

- Household
- Organization
- Foundation

Custom sub-types under Organization or Foundation will not be used at this time. Additional segmentation that historically existed as constituent codes or categories will be handled through tags or other approved fields rather than Contact sub-types.

#### 1.3 Constituent Classification Tags (Legacy Constituent Codes)

Legacy constituent codes are now represented as tags using the CC: prefix.

| Example Tag | Purpose |
| --- | --- |
| CC:Friend | Legacy constituent code segmentation. |
| CC:Staff | Legacy constituent code segmentation. |
| CC:Church | Legacy constituent code segmentation. |
| CC:Volunteer | Legacy constituent code segmentation. |
| CC:Board Member | Legacy constituent code segmentation. |

Legacy constituent codes should not be recreated as Virtuous Contact sub-types.

#### 1.4 Household Contact Name Settings

| Name Field | Standard |
| --- | --- |
| Name Format | First Name, Last Name, Suffix |
| Informal Name Format | First Names Only |
| Formal Name Format | Title, First Name, Last Name, Suffix |
| Alternate Name Format | Formal name without Title |

The naming formats above apply to Household Contacts. The formal name is used for addressee / mail-to purposes, the informal name is used for salutations, and the alternate name may be used when title is inappropriate or should be excluded. Organization and Foundation naming standards are defined in Section 2.

#### 1.5 Required Fields for Record Creation

##### 1.5.1 Household Contacts

- First Name
- Last Name
- At least one of:
  - Home Email or Work Email
  - Mobile Phone or Home Phone
  - Mailing address when needed for mail, receipting, or donor stewardship
- Contact Type = Household
- Source or origin data when created through import or integration
- NS Subsidiary = Water Mission : USA
- Appropriate “CC:______” Tag
- Email list subscription data when applicable

Where a gift arrives without sufficient reliable donor information to confidently attribute it to a specific Contact, Gift Processing will use the existing “Anonymous, Anonymous” Household Contact and record any available donor-identifying information in the gift notes. A name alone is not sufficient justification for creating a new Individual under that household. If the true donor is later verified, Gift Processing will follow the approved gift adjustment and attribution process. Event registration identity and grouping are governed separately by event/import procedures.

##### 1.5.2 Organization Contacts

- Organization Name
- Contact Type = Organization
- At least one real associated Individual; placeholder Individuals such as Default Contact should be avoided when possible. Otherwise, First Name: “Default” Last Name: “Contact” is acceptable; however, Addressee should be set to ‘Contact Name’ and Salutation should be set to “Friends”
- NS Subsidiary = Water Mission : USA
- Primary Individual / point of contact designated when known; Secondary Individual may be designated as appropriate
- Each associated Individual's organizational role or connection documented
- Work email, work phone, and other person-specific work contact information stored on the associated Individual when available
- Mailing address when available
- When an associated Individual also has a separate Household Contact because of a personal/direct giving relationship, a relationship links that Household Contact to the Organization Contact
- Applicable organization tags, including “CC:_____” tags

##### 1.5.3 Foundation Contacts

- Foundation Name
- Contact Type = Foundation
- At least one real associated Individual; placeholder Individuals such as Default Contact should be avoided when possible. Otherwise, First Name: “Default” Last Name: “Contact” is acceptable; however, Addressee should be set to ‘Contact Name’ and Salutation should be set to “Friends”
- NS Subsidiary = Water Mission : USA
- Primary Individual / point of contact designated when known; Secondary Individual may be designated as appropriate
- Each associated Individual role or connection to the Foundation documented
- Work email, work phone, and other person-specific work contact information stored on the associated Individual when available
- Mailing address when available
- When an associated Individual also has a separate Household Contact because of a personal/direct giving relationship, a relationship links that Household Contact to the Foundation Contact
- Applicable foundation tags, including CC: tags

#### 1.6 Custom Fields

Custom Fields may be applied to the Contact or Individual depending on the field type and business need.

Custom Fields should be used when a single current value is needed, historical tracking is not required, and the value does not require multiple rows or repeated entries.

Custom Fields should not be used when values change regularly and history must be retained, multiple values must be tracked over time, or a relationship or custom collection would better represent the data.

New Custom Fields, or changes to existing Custom Fields, must be reviewed and approved by the Data Policy Committee before implementation

#### 1.7 Custom Collections

Custom Collections should be used when multiple rows, historical tracking, or grouped fields are required.

| Collection | Object | Fields / Notes |
| --- | --- | --- |
| Relationship Manager | Contact | Beginning Date, End Date, RM Name, RM Type. Used to track relationship manager assignment history. |

No Individual Custom Collections are currently approved.

#### 1.8 Contact Tags

Tags are flexible segmentation tools applied at the Contact level. Tags may be added, changed, or removed manually or by automation. Tags do not track history or dates. They are easily query-able and can span a wide variety of attributions. **However, they should not be used when another data point will provide the same attribution**. A list of approved tag prefixes and tags, can be found in Appendix A1 and Appendix A2 respectively.

Tags are cross-domain metadata and may describe constituent, relationship, communication, fundraising, or operational information. They are not assigned to a single exclusive data domain. Events continue to be treated within Fundraising Data for the purposes of the domain inventory.

The Data Policy Committee governs tag creation, naming, modification, deletion, and tag prefixes. For a NEW tag only, the requester may email the committee with its proposed name, purpose, intended use, affected workflows, and a stated response deadline suited to the business need. If no committee member raises an objection or requests discussion by that deadline, the tag may be created to avoid blocking approved work. Every such addition must be reported at the next committee meeting for review and inclusion in the governed tag inventory. Renaming or deleting an existing tag, adding a new tag prefix, or changing the meaning of an existing tag requires advance committee approval; silence is not approval for those changes. Existing tags may be assigned to records by authorized staff under approved processes.

#### 1.9 Matching and Deduplication

Duplicate records should be minimized through consistent data entry, careful import logic, and defined review processes.

- Name + email
- Name + phone
- Name + mailing address
- Organization name + address
- Foundation name + address
- Legacy ID / external system ID
- Virtuous ID when available

When duplicate records are identified, users must follow the approved deduplication procedure and escalate potential merges. Only authorized Partnership Operations and Partner Services/Administration personnel may perform Contact or Individual merges. Broad Contact edit access does not grant merge authority. Final quantitative matching thresholds, case-by-case review criteria, and merge SOP details are tracked in Appendix B.

### 2 Organization and Foundation Contact Management

#### 2.1 Core Contact Structure

Organization and Foundation Contacts represent the legal entity, not merely a tax classification. Each must contain one or more real Individuals who have an actual connection to the entity. Placeholder or fictitious Individuals, including Friend of Water Mission, must not be created solely to satisfy the Virtuous Contact structure requirement.

Individuals should be maintained under the Organization or Foundation Contact in their organizational capacity, with their role or connection and applicable work contact information documented on the Individual.

#### 2.2 Individuals Without a Separate Personal Contact

An Individual associated with an Organization or Foundation who has not personally given to Water Mission and does not otherwise require a separate Contact should remain only as an Individual under the Organization or Foundation Contact. A separate Household Contact should not be created solely because the person is a point of contact, employee, board member, volunteer, advisor, or other representative of the entity.

The Individual's organizational role or connection should be recorded, along with available work contact information such as work email, work phone, or work address.

#### 2.3 Individuals Who Also Have a Personal Giving Relationship

When an Individual associated with an Organization or Foundation also has a direct personal giving relationship with Water Mission and therefore has a separate Household Contact, the person may exist as an Individual under both Contacts to represent the two distinct capacities.

A relationship should link the person's separate Household Contact to the Organization or Foundation Contact using the appropriate approved role. This relationship should be visible from both Contacts. Work contact information should remain with the Individual in the organizational capacity, while personal contact information should remain with the personal Household Contact as appropriate.

#### 2.4 Primary and Secondary Individuals

When known, the current primary point of contact should be designated as the Primary Individual on the Organization or Foundation Contact. A Secondary Individual may be designated when appropriate. Additional staff or associated people may remain under the Contact without being designated Primary or Secondary.

Primary and Secondary designations identify the current principal organizational contacts; they do not determine whether the person has a separate personal giving identity.

#### 2.5 Organization and Foundation Naming Standards

| Name Field | Standard |
| --- | --- |
| Contact Name | Organization / Foundation Name |
| Informal Name | Current Primary Individual's preferred salutation name, when an individual salutation is appropriate |
| Formal Name | Leave blank unless required for a specific approved business need |
| Alternate Name | Leave blank unless required for a specific approved business need |
| Preferred Addressee | Organization / Foundation Name |
| Preferred Salutation | Informal Name when an individual salutation is appropriate |

The Organization or Foundation name should remain the preferred addressee for envelope and mail-to purposes. Formal Name and Alternate Name should remain blank unless a specific approved need requires them.

#### 2.6 Contact Information

Work email, work phone, and other contact information that belongs to a specific organizational Individual should be stored on that Individual using the applicable work type. A phone number or email marked primary for an Individual is primary for that Individual and does not automatically become the primary phone or email for the Organization or Foundation.

A placeholder Individual should not be created to hold general organization-level contact information.

#### 2.7 Roles and Relationships

For Individuals who exist only under the Organization or Foundation Contact, the person's role or connection to the entity should be documented on the Individual. Examples may include professor, accountant/bookkeeper, executive assistant, representative, owner/president/CEO, treasurer/CFO, board member/chairman, administrator, volunteer, or another documented organizational role.

A separate Contact relationship is required when the same person also has a separate Household Contact. The relationship should use the appropriate approved role and connect the personal Contact to the Organization or Foundation Contact.

#### 2.8 Changing or Removing Organizational Individuals

When an associated Individual leaves the Organization or Foundation and does not have a separate personal Contact, remove that Individual from the Organization or Foundation Contact. Add a POC Description note documenting the change, including the departure and any interim point of contact or relevant next step.

After a Primary Individual is removed, designate the appropriate remaining Individual as Primary and update the Secondary designation when applicable. If the departing person has a separate personal Household Contact, do not delete the personal Contact solely because the organizational role ended; update the organizational connection or relationship instead.

### 3 Household and Relationship Management

#### 3.1 Household Contacts

Household Contacts should represent individuals or family units where the household is the taxable giving entity. When two individuals give together and do not require separate tax statements, they should generally remain under a single Household Contact. When two individuals require separate tax statements, separate Household Contacts may be created.

#### 3.2 Individuals

Individuals are the people who make up a Contact. An Individual may legitimately be represented under more than one Contact when the person serves in distinct capacities, such as under an Organization or Foundation Contact for a work role and under a Household Contact for personal giving. Individual-level data includes:

- Phone numbers
- Email addresses
- Social media accounts
- Birthdays
- Event registration data
- Individual custom fields
- Other personal contact details

#### 3.3 Relationship Rules

Relationships should be used to represent meaningful connections when a separate Contact record exists. For a person who exists only as an Individual under an Organization or Foundation Contact, the organizational role should be maintained on that Individual rather than creating an unnecessary Household Contact. Relationship types are mutually exclusive. An Individual cannot have multiple relationship types with the same person.

Relationship data should be maintained carefully because it affects engagement strategy, organization POC management, passthrough giving, volunteer connections, and relationship management.

### 4 Fundraising Configuration

Water Mission uses two related Campaign / Communication / Segment strategies in Virtuous CRM: the standard fundraising strategy used for most campaigns and a separate Walk for Water strategy designed for event fundraising and Walk revenue attribution.

#### 4.1 Standard Campaign / Communication / Segment Strategy

The standard strategy applies to fundraising activity that is not governed by the Walk for Water setup process. Campaigns provide the top-level fundraising structure, Communications identify the method or channel used to reach supporters, and Segments provide the most specific attribution used for engagement, giving, and reporting.

##### 4.1.1 Standard Campaigns

Campaigns are used to track, at the top level, how gifts come into the CRM. Every Campaign must have at least one Communication and one Segment. Campaign names must be unique.

FYyy:Campaign Focus:Department:Revenue Type:Optional NS Project ID

| Component | Description |
| --- | --- |
| FYyy | Fiscal year when the gift is expected to be received or when the event occurs. |
| Campaign Focus | Stable campaign focus name. |
| Department | Department code responsible for the campaign. |
| Revenue Type | Revenue type used for reporting and NetSuite translation. |
| Optional NS Project ID | Optional NetSuite project identifier when needed. |

Example:

FY26:General Unsolicited:MK:GU:

For campaigns that repeat year over year, the Campaign Focus portion should remain consistent each year whenever possible.

The Thirst Quencher campaign is the only exception. It is considered a perpetual campaign that is named FYALL:Thirst Quencher:MK:TQ

##### 4.1.2 Standard Communications

Communications live under Campaigns and represent specific methods used to reach donors, constituents, and the general public. Because Communications are viewed in the context of the parent Campaign, Communication names should be simple, short, and direct.

[Descriptive Name of Communication] [Number]

Examples include Email 1, Email 2, Social Media 1, Direct Mail 1, White Mail, Raise, Phone, Contact Page, Get Updates Footer, and Prayer Ripples Page.

##### 4.1.3 Standard Segments

Segments are foundational to CRM data operations and reporting. Segment Names should be human-readable and should not use colon delimiters. Segment Codes must be unique and should identify the associated Campaign, Communication, and audience or deliverable as needed.

| Context | Segment Name | Segment Code |
| --- | --- | --- |
| General Unsolicited Web | FY26 General Unsolicited Website One-Time Form | FY26GUWOTF |

Standard Segment Codes should not be forced into the Walk for Water code structure. Walk-specific Segments follow the separate strategy in Section 4.2.

#### 4.2 Walk for Water Campaign / Communication / Segment Strategy

Walk for Water fundraising uses a dedicated setup strategy because each Walk must support event-level reporting while distinguishing Walk type, donation versus sponsorship revenue, and online/default versus offline transaction paths. The Walk Setup process is the operational source for the exact Campaign, Communication, Segment Name, and Segment Code values used for each event.

##### 4.2.1 Walk Campaigns

Each Walk is established as one Virtuous Campaign. Walk for Water campaign naming must strictly follow the Walk Setup structure:

FYyy:WFW [Location or Partner Name]:MK:[Revenue Type Helper]:[Optional Project Code]

| Revenue Type Helper | Meaning |
| --- | --- |
| CW | Community Walk |
| PW | Partner Walk |
| SEW | Special Event Walk |

Examples:

- FY26:WFW Charleston:MK:SEW
- FY26:WFW Greenville:MK:CW
- FY26:WFW Georg Fischer:MK:PW

##### 4.2.2 Walk Communications

Each Walk Campaign is configured with one primary Virtuous Communication for Walk fundraising. The current Walk Setup standard uses Channel = Event and Communication Type = Appeal. The Communication Step is set to In Progress during setup, and the applicable Walk Project/Fund is assigned to the Communication.

The Communication Name must use the value generated by the approved Walk Setup process. A current NeonOne-based example is FY26:Charleston WFW:NeonOne.

##### 4.2.3 Walk Segments

Each Walk Communication must contain four Segments so revenue can be attributed across two dimensions: donation versus sponsorship and online/default versus offline processing. The four required Walk Segment categories are:

| Segment Category | Purpose |
| --- | --- |
| Donation (base/default) | Donation revenue processed through the primary Walk transaction path. |
| Sponsor | Sponsorship revenue processed through the primary Walk transaction path. |
| Offline Donation | Donation revenue received or processed outside the primary online Walk transaction path. |
| Offline Sponsor | Sponsorship revenue received or processed outside the primary online Walk transaction path. |

The approved Walk Setup currently generates a Segment Name and Segment Code for each of these four categories: Segment Name / Segment Code, Segment Name (Sponsor) / Segment Code (Sponsor), Segment Name Offline Donation / Segment Code Offline Donation, and Segment Name Offline Sponsor / Segment Code Offline Sponsor.

Walk Segment Names and Segment Codes must remain separate from the standard fundraising examples in Section 4.1. The exact Walk values should be taken from the approved Walk Setup process rather than manually reconstructed.

##### 4.2.4 Walk Gift Attribution

Walk gifts must be assigned to the Segment that reflects both the nature of the revenue and the transaction path. Sponsorship revenue must not be attributed to a donation Segment, and offline revenue must not be attributed to the corresponding online/default Segment. This distinction supports accurate sponsor reporting, donation reporting, event fundraising analysis, and reconciliation.

#### 4.3 Projects / Funds

Projects identify the intended use of funds donated to Water Mission. Project-related fields include Project Name, Project Code, External Accounting Code, Location, Restriction Class, and Program.

The External Accounting Code aligns with NetSuite Fund ID and is controlled by Finance. All other project related fields must align with NS as well. Project Code may be a shortened version of the Project Name and may equal the External Accounting Code.

#### 4.4 Attribution Rules

Gifts should be attributed using the approved Campaign, Communication, Segment, Project/Fund, Gift Type, Batch Name, and Batch Type structure. Segment Code is a critical field because it identifies the specific fundraising source and attribution path used for reporting and reconciliation. For Walk for Water, Section 4.2 controls when the Donation, Sponsor, Offline Donation, or Offline Sponsor Segment is used.

### 5 Event Management Standards

#### 5.1 Event Creation

Events in Virtuous should mirror events created in third-party event management or registration platforms when applicable.

#### 5.2 Event Naming

Virtuous Event names should follow the Walk Setup fiscal-year naming structure, even for events that are not Walk for Water events.

FYyy Location Event Name

Example: FY26 Charleston Walk for Water

#### 5.3 Required Event Fields

- Event Type
- Start Date / End Date
- Time Zone
- Address
- Tracking Information tied to the registration landing page

Tracking Information only allows one Campaign Communication, so the selected Campaign Communication must be chosen carefully.

#### 5.4 Optional Event Fields

- Description
- Special Instructions
- Tables
- Meals

Description should be used when the event name does not clearly identify the event purpose. Special Instructions may be used for internal understanding.

#### 5.5 Event IDs

When importing or mapping event participation data, Event ID must match the actual Virtuous Event ID number. If the Event ID does not match the Virtuous Event ID, imports may fail or produce unclear errors.

#### 5.6 Event Participation

When a person participated in a Walk, they must be classified as either Captain or Participant. A person should not be both Captain and Participant for the same Walk. If participation is known but captain status is unclear, default to Participant.

Additional attendee classifications may include Adult, Child, and Youth. When multiple classifications apply, values should be separated by \| with no spaces.

Adult\|Participant

### 6 Communication Configuration

#### 6.1 Message Classification

Every message must be classified as either Transactional or Marketing.

#### 6.2 Transactional Messages

Transactional messages respond to a specific supporter action and may deliver regardless of opt-out status.

- Donation receipts
- Recurring gift confirmations
- Failed payment alerts
- Event registration confirmations
- Pledge reminders
- Form confirmation emails

Giving-related transactional messages are primarily managed in Virtuous Raise. Lead and subscription form confirmations may be managed in CRM+ Submission settings.

#### 6.3 Marketing Messages

Marketing messages promote campaigns, share impact, solicit engagement, or cultivate supporter relationships. Marketing messages must respect opt-out preferences and require an Email List as part of audience definition.

- Fundraising appeals
- Newsletters
- Impact reports
- SMS campaigns
- Automated cultivation sequences
- Event invitations

#### 6.4 Email Lists

Email Lists are Water Mission primary audience management tool for marketing messages in Virtuous CRM+. Email Lists are opt-in subscription categories that supporters may manage through Raise Donor Portal or Raise Forms.

Only the Director of Marketing may create, modify, or retire Email Lists.

#### 6.5 Approved Email Lists

- Disaster Response
- Events
- Newsletters
- Opportunities
- Prayer Ripples
- Thirst Quencher
- Walk for Water

#### 6.6 Email List Enrollment

Water Mission does not automatically enroll donors to email lists. In general, donors select their lists of interest when making their gift, typically the Opportunities list. For registrations and donors to the Walk for Water via NeonOne, users who opt into email are subscribed to the following lists: Disaster Response, Events, Newsletters, Opportunities, and Walk for Water.

Prayer Ripples is self-selected only through the subscription form on watermission.org. Thirst Quencher applies to current, lapsed, and former monthly donors until the terminology changes at the end of the current fiscal year.

#### 6.7 Unsubscribe and Preference Management

All marketing emails must include appropriate unsubscribe and preference management links. Where possible, list-specific unsubscribe options should be used to reduce unnecessary global unsubscribes. At least once per fiscal year, each active Email List should receive a communication with a clear preference update prompt.

### 7 Gift Processing Standards

#### 7.1 Purpose

Gift processing standards ensure accurate coding, acknowledgment, reconciliation, reporting, and audit support.

#### 7.2 Required Gift Coding Information

- Constituent Name
- Constituent contact information if new
- Gift Type and associated payment data
- Gift Date
- Gift Amount
- Segment Code
- Batch Name
- Batch Date
- IRA Custodian name when applicable
- Stock information when applicable
- Passthrough Credit Name when applicable
- Tribute information when applicable

#### 7.3 Required Gift Custom Fields

The following custom fields are required where applicable:

- Batch Date
- Gift Note
- Name on Check
- Name on Card
- Check Date

#### 7.4 Required Gift Custom Fields

Once a gift has been recorded in the CRM, changes to material gift information must be appropriately authorized, documented, and auditable to protect financial accuracy, donor intent, and organizational reporting integrity.

Material gift information includes, but is not limited to, gift amounts, gift dates, project designations, campaign attribution, donor or constituent attribution, gift type, payment information, and any other fields that affect financial reporting, donor recognition, restrictions, or fundraising performance.

Routine administrative corrections that do not affect financial reporting, donor intent, gift restrictions, or fundraising attribution may be completed by authorized staff without additional approval, consistent with established procedures.

No employee may independently modify material gift information solely to change fundraising credit, departmental performance, or reported financial results without appropriate review and authorization by the Director, Partnership Administration.

When a proposed change to gift attribution, campaign designation, or project allocation affects multiple departments or creates uncertainty regarding donor intent or organizational reporting, the change must be escalated to the Sr. Director of Operations and, when appropriate, the COO or CFO for resolution. Changes should be based on documented donor intent, established attribution policies, and organizational reporting standards rather than individual or departmental preferences.

#### 7.5 Batch Type

Water Mission uses the term Batch Type to classify gift processing batches to assist with the accounting reconciliation process. The final list of approved Batch Types requires further review from Partner Services and should not be treated as finalized.

#### 7.6 Batch Naming

Batch names must support reconciliation, source identification, and gift-date tracking. Batch names are based on the gift dates contained in the batch, not the date the batch is processed.

For NeonOne to Virtuous imports, batch naming should follow the defined import-output structure:

- Credit/Debit Card gifts: MMDDYY-NO
- PayPal gifts: MMDDYY-NOP

The Batch field in each import worksheet should match the destination worksheet name. For example, Credit rows on 042826-NO should have Batch = 042826-NO, and PayPal rows on 042826-NOP should have Batch = 042826-NOP.

#### 7.7 Accepted Gift Types

Gift Type mapping should follow approved import and processing rules. Known mappings include:

| Source Payment Type | Standard Virtuous Gift Type |
| --- | --- |
| Credit Card / Debit Card / Online Credit Card | Credit |
| PayPal / PayPal Partner / Venmo | PayPal |
| Bank / ACH / WT | Electronic Funds Transfer |
| Barter Dollars |  |
| Stock | Stock |
| Gift in Kind (GIK) | Non-Cash (Goods or Services) |
| Check | Check |
| Cash | Cash |

Bank and ACH may appear as source-system payment terminology, but both should be standardized in Virtuous using the Gift Type Electronic Funds Transfer.

#### 7.8 Gift Receipting

Water Mission shall maintain accurate and complete gift records to support donor receipting, financial reconciliation, and compliance with applicable charitable contribution acknowledgment requirements.

Official charitable contribution receipts must reflect the legal donor, gift amount, gift date, and other required information as recorded in the approved system of record. Recognition credits, passthrough credits, and other relationship-based attributions shall not independently establish eligibility to receive a charitable tax acknowledgment.

Responsibility for gift receipting, including oversight of receipt accuracy, compliance, and correction procedures, shall reside with the designated Partnership Administration function.

Changes to gift records that affect previously issued receipts must follow established authorization and correction procedures. The CRM must maintain sufficient documentation and history to identify receipts issued and any subsequent corrections or reissuances.

Detailed procedures for generating, reviewing, distributing, correcting, and retaining gift receipts shall be maintained in the approved Gift Processing and Receipting SOP.

#### 7.9 Passthrough Giving / Soft Credits

Passthrough giving should be used when recognition or credit for a gift must be associated with contacts other than the legal donor. Virtuous has updated passthrough giving functionality so passthrough credit may now be assigned up to 100 records per gift. The original donor must remain the donor of record, and passthrough credits must not result in duplicate revenue recognition or tax receipting.

Passthrough giving may include Donor Advised Funds, Third Party Giving, Business Owner scenarios, and other approved use cases.

Passthrough credits must be supported by sufficient documentation demonstrating that the gift represents the credited constituent's own giving, even though the contribution was made through another entity. Passthrough credit should not be assigned solely because an individual is affiliated with the legal donor or influenced, facilitated, or helped secure the gift.

Detailed procedures for assigning, modifying, or removing passthrough credits will be maintained in the Gift Processing SOP.

### 8 Recurring Gift Standards

#### 8.1 Definition and Platform

Virtuous Raise is Water Mission's online giving platform for both one-time gifts and recurring monthly gifts.

Only monthly donors are classified under the current Thirst Quencher structure. At the end of the current fiscal year, recurring gifts will stop being referred to as Thirst Quencher Gifts and will be called Recurring Gifts.

Contacts who give recurring gifts will receive the applicable recurring gift status tags defined in Section 8.2. Recurring Gifts are defined as recurring, scheduled transactions through Water Mission’s online giving platform.

#### 8.2 Recurring Gift Classifications

| Classification Tag | Definition |
| --- | --- |
| Current TQ | Active monthly giving subscription. |
| Lapsed TQ | Subscription inactive due to failed payment method. |
| Former TQ | Subscription cancelled voluntarily and not reactivated. |

#### 8.3 Thirst Quencher Email List

Current, lapsed, and former monthly donors remain on the Thirst Quencher Email List regardless of current subscription status, until list naming or structure is revised. Subscription status is identified by tag in CRM+ and governs which communications each supporter receives.

#### 8.4 Recurring Gift Coding

Recurring gift coding is changing at the end of the current fiscal year, 09/30/2026.

After 09/30/2026, recurring gifts should be coded to the exact Campaign Segment where the recurring gift originally came in. The gift should still be set up and tracked as a recurring gift, but campaign and segment attribution should remain tied to the original acquisition segment until that campaign and segment are no longer active. The recurring gift will then default to the FYALL:Thirst Quencer campaign..

This approach allows Water Mission to track recurring gift activity and status while also preserving campaign segment performance reporting.

#### 8.5 Recurring Gift Analytics

Recurring gift reporting should support the following analytics:

- Number of Contacts with each recurring gift status tag: Current TQ, Lapsed TQ, or Former TQ
- When recurring gifts begin for each Contact
- Changes made to recurring gift amount
- Recurring giving projections

### 9 Query Standards

#### 9.1 Purpose

Queries are shared across teams and used for receipting, automation, marketing, data management, reporting, cleanup, and operational workflows. Query names must make queries findable, reusable, and understandable without requiring users to open the query.

#### 9.2 Query Naming Principle

Queries should answer: What group of records does this return, and how is it used? Queries should not be named the same as automations.

#### 9.3 Query Prefixes

| Prefix | Meaning |
| --- | --- |
| ATM: | Automation |
| Temp: | Temporary query that will be deleted |
| Test: | Temporary testing query, usually private |
| MKT: | Used for marketing tools such as mass email or SMS |

Additional prefixes may be approved later.

#### 9.4 General Query Naming Structure

[Use Prefix]:[Process Area]: [Purpose / Action] [Target]

- MKT:WFW: FY26 Charleston Participants
- MKT:EOY: FY26 Appeal Audience
- Temp:Dedup: June Cleanup
- Test:GiftImport: NeonOne Registration Review

#### 9.5 Portfolio Automation Query Naming

ATM:Port: [Action] [FirstInitialLastName] [(Object Type)]

- ATM:Port: Add to BBostic (Contact)
- ATM:Port: Add to BBostic (Collection)
- ATM:Port: Remove from BBostic (Contact)
- ATM:Port: Remove from BBostic (Collection)

The query name must align with the actual query criteria. When copying a query, users must update both the query name and underlying Relationship Manager criteria.

#### 9.6 Query Descriptions

Every saved query should include a description documenting criteria, assumptions, intended use, related automation/campaign/report if applicable, and owner or requesting department when applicable.

#### 9.7 Query Sharing

Sharing level is governed by Virtuous permissions and does not need to be reflected in the query name. Official organization-wide definition queries should be saved where appropriate users can access them and should be clearly marked as authoritative.

#### 9.8 Temporary and Test Queries

Temporary queries should use the Temp: prefix and should be deleted when no longer needed. Testing queries should use the Test: prefix and should usually remain private unless team visibility is needed.

### 10 Automation Standards

#### 10.1 Purpose

Automations may update data, trigger communications, assign tags, support workflows, or move records through defined processes. Because automations can affect data integrity and constituent experience, they require stronger governance than standard queries.

#### 10.2 Automation Creation Authority

At this time, only the following groups or roles may create automations:

- Partnership Operations
- Partnership Administration?
- IT
- Director of Marketing

Other staff may request automations, but they should not create, activate, or materially modify automations without approval from one of the approved groups or roles.

#### 10.3 Automation Naming Principle

Automation names should answer: What workflow is this, and where should I find it alphabetically?

Automation names should not match query names, even when the automation depends on those queries. Automation names should begin with the workflow area so related automations sort together alphabetically in Virtuous.

#### 10.4 Portfolio Automation Naming

Port:[FirstInitialLastName]'s Portfolio Management

- Port:BBostic's Portfolio Management
- Port:HFleming's Portfolio Management
- Port:KPack's Portfolio Management
- Port:LBlanchard's Portfolio Management

The FirstInitialLastName format aligns with Water Mission email and internal user naming conventions.

#### 10.5 Portfolio Automation Requirements

- Portfolio is created and named properly.
- Required tag is created properly, unless the Relationship Manager is excluded from tag creation.
- Four supporting queries are created: Add to Contact, Add to Collection, Remove from Contact, Remove from Collection.
- One automation is created.
- Automation contains two steps: Step 1 Remove and Step 2 Add.
- Removal logic should run before add logic.

#### 10.6 Automation Descriptions

Each automation should include a description documenting purpose, owner or requesting department, related queries, trigger logic, action steps, expected outcome, and any exclusions or special handling.

For portfolio automations, the description should include: Based on Custom Collection Relationship Manager.

#### 10.7 Automated Communication Workflows and Triggers

Marketing workflows and CRM+ automations must be reviewed and approved by the Director of Marketing before activation.

- Be tied to an approved communication strategy.
- Respect email list and opt-out rules.
- Avoid overlapping workflow enrollment unless intentional and documented.
- Be audited at least annually.
- Use transactional messaging only where appropriate and clearly distinguished from marketing messages.

#### 10.8 VTS Integrations Requiring API Connection

VTS integrations requiring an API connection will be initiated by Partnership Operations and implemented by IT.

### 11 AI-Assisted Donor Engagement — Virtuous Momentum

#### 11.1 Purpose and Scope

Virtuous Momentum is Water Mission’s approved AI-assisted donor engagement platform for use by Investor Partnerships in the cultivation and stewardship of Major and Mid-Level donors. Momentum is intended to increase the capacity of relationship managers to provide timely, personalized, and intentional donor engagement while maintaining Virtuous CRM+ as the authoritative constituent system of record.

Momentum may support donor prioritization, individualized engagement planning, AI-assisted email drafting, suggested follow-up activity, call preparation, stewardship reminders, and related relationship-management workflows. Virtuous describes Momentum as specifically designed to support major- and mid-level donor engagement through AI-assisted planning and outreach.

#### 11.2 Portfolio Assignment and Organization Groups

Virtuous CRM+ Organization Groups will serve as the authoritative source for Investor Partnerships portfolio assignments used by Momentum.

Contacts assigned to an Investor Partnerships Organization Group may be synchronized to the corresponding fundraiser’s Momentum portfolio. Portfolio membership should therefore be created, modified, or removed in Virtuous CRM+ rather than independently maintained in Momentum.

Organization Groups are the approved Virtuous structure for defining which Contacts are assigned to a specific user or donor-management portfolio. Virtuous also uses Organization Groups to inform its native portfolio functionality.

The business rules governing assignment to and removal from Investor Partnerships Organization Groups must be documented. Where automation is used to maintain Organization Group membership, the applicable query criteria and workflow logic must follow approved CRM automation standards.

#### 11.3 System of Record

Virtuous CRM+ remains the system of record for constituent identity, Contact information, portfolio assignment, giving history, relationships, and other approved donor data.

Momentum may consume CRM data in order to provide prioritization, donor intelligence, engagement recommendations, and personalized outreach assistance. Momentum should not be used to establish a competing or independently maintained source of truth for portfolio membership or constituent data.

Material data corrections identified through Momentum should be made in Virtuous CRM+ whenever the corresponding field is governed by Virtuous as the system of record.

#### 11.4 AI-Assisted Recommendations and Human Review

Momentum-generated donor plans, recommendations, priorities, email drafts, call scripts, and suggested next actions are decision-support tools. Investor Partnerships staff remain responsible for determining the appropriate engagement strategy for each donor.

All AI-generated donor-facing content must be reviewed by an authorized Water Mission staff member before it is sent. Staff are responsible for confirming accuracy, appropriateness, tone, donor context, and alignment with Water Mission communication standards.

Virtuous states that Momentum can be trained using fundraiser writing samples to draft personalized communications and that the fundraiser edits and approves generated emails rather than Momentum sending them automatically.

#### 11.5 Activity and CRM Synchronization

Where supported by the approved integration, donor engagement activity completed through Momentum should be synchronized back to Virtuous CRM+ to preserve a complete relationship history.

This may include emails, meetings, calls, notes, or other supported engagement activity. Virtuous describes automatic CRM logging of emails, meetings, and calls as a core Momentum capability.

Synced activity should follow Water Mission standards for Contact notes, activity history, relationship management, and reporting. Duplicate activity records should be avoided where the same interaction may also be logged by another integration or workflow.

#### 11.6 Donor Intelligence and AI Data Use

Momentum may use giving history, donor behavior, portfolio information, external signals, and available donor intelligence to assist with engagement prioritization and planning. Virtuous states that Momentum can use giving history, behavioral information, external signals, and wealth/capacity data when generating recommendations and donor plans.

AI-generated scores, recommendations, wealth indicators, or suggested next actions should be treated as decision-support information rather than verified constituent facts unless the underlying data has been independently confirmed.

Staff should not overwrite verified constituent information solely because an AI-generated recommendation or external data source conflicts with information already documented in Virtuous.

### 12 Volunteer Data Standards

#### 12.1 Virtuous Volunteer Structure

Virtuous Volunteer / VOMO will be used to align with Water Mission's volunteer program. Historical Volunteer Local data is saved externally, but overall hours from Raisers Edge have been imported to individual volunteer records.

#### 12.2 Initiative Structure

Initiatives are high-level categories of volunteer activities. Initiatives may be public, private, or unlisted depending on audience and intended visibility.

Representative examples include Walk for Water, HQ Administration, HQ Production and Facilities, Charleston Advocates, and Group Volunteers.

#### 12.3 Opportunity Structure

Most opportunities are specific, time-bound, and location-specific volunteer programs within an Initiative. They may have assigned opportunity owners and published dates. There are also Anytime opportunities that are not time-bound and may allow for location variation.

Representative examples include Headquarters Production, Tour Guide, New Donor Packet Preparation, Walk Committee, and local Walk for Water Volunteer opportunities such as Charlotte Walk for Water Volunteer, Greenville Walk for Water Volunteer, and Beaufort County Walk for Water Volunteer.

#### 12.4 Group Structure

Volunteer group structure should align with Initiatives and operational teams. Groups may represent active volunteer communities, internal volunteer categories, or nested subgroups.

Representative examples include CHS Advocates, Production Volunteers, Walk Committees, Administration Volunteers, and nested groups such as Church Engagement Committee, Tour Guides, Education Initiative, Tabling and Community Booth Leaders, and Walk Committee.

#### 12.5 Volunteer Check-In

Volunteers may check in using the volunteer mobile app, or configured kiosk stations. Current representative check-in stations include Kiosk #2 Front Desk and Kiosk #1 Production Area.

Current check-in settings include displaying check-in 2 hours before the serving date begins and displaying check-out 2 hours after the serving date finishes. Walk-up registration for Opportunities is allowed and the registration form is shown. New volunteers are required to complete their profile during check-in if not previously completed. This includes completion of emergency contacts and the liability waiver.

#### 12.6 Volunteer Reporting

Volunteer reporting must support total number of volunteers annually, total volunteer hours annually, and volunteer activity reporting for Form 990,

### 13 Integration Standards

#### 13.1 Approved Systems and Ownership

Water Mission CRM ecosystem includes Virtuous CRM and connected systems such as:

- Virtuous CRM+
- Virtuous Raise
- Virtuous Volunteer / VOMO
- Virtuous Momentum
- NetSuite
- NeonOne
- GoodWorld\*
- Smartsheet

\*GoodWorld will be sunset by the end of Water Mission current fiscal year.

System ownership and data ownership should be documented for each integration.

#### 13.2 Data Flow

Each integration must document source system, destination system, directionality, frequency, fields included, transformation logic, system of record, conflict resolution rules, reconciliation process, and error handling.

#### 13.3 Conflict Resolution

When data conflicts across systems, resolution should follow the defined system of record for the field. If no system of record has been defined, the conflict should be escalated to the appropriate business owner, system owner, or data governance lead.

#### 13.4 Import / Export Standards

Data imports and exports should follow documented templates and transformation rules. Files should use UTF-8 CSV format when required for import. Transformation scripts should preserve row alignment, protect IDs, and avoid assumptions where source data is ambiguous.

### 14 Reporting Standards

#### 14.1 Standard Reports

Standard reports should be based on approved definitions and should not be duplicated without review. Reports should clearly identify purpose, owner, audience, data source, filters, definitions, refresh frequency, and access level.

#### 14.2 Definition Queries

Official organization-wide definition queries should be clearly marked and governed so teams do not create conflicting versions of core metrics.

- First Time Donor
- Do Not Mail Exclusion
- Email Receipt Eligible
- Major Donor Portfolio
- Disaster Response Cultivation

#### 14.3 KPI Governance

Enterprise KPIs must be consistently defined across departments. Department-specific metrics should not conflict with enterprise definitions.

### 15 Legacy Data and Migration

#### 15.1 RE NXT to Virtuous Mapping

Legacy RE NXT data should be mapped to Virtuous according to approved migration standards.

- Constituent identity
- Legacy IDs
- Gift history
- Campaign and appeal history where applicable
- Origination codes / segments
- Communication preferences
- Relationship Manager history
- Relevant tags
- Required accounting fields

#### 15.2 Legacy Gift ID

Legacy Gift ID may be retained for historical tracking during migration and should not be used for new gift records going forward unless specifically required by an approved import or audit process.

#### 15.3 Legacy Origination Codes

Historical origination codes should be transformed into Virtuous OriginSegment values where required. Cleaned OriginSegment values should remove spaces, remove special characters, preserve meaningful code text, and end with REHIST when used for historical RE origination code mapping.

#### 15.4 Legacy Constituent Codes

Legacy constituent codes should become CC: tags rather than Contact sub-types.

- CC:Friend
- CC:Staff
- CC:Church

### 16 SOP References

This policy should link to detailed SOPs as they are finalized.

- Gift Entry SOP
- Record Creation SOP
- Deduplication SOP
- Organization Contact / POC SOP
- Portfolio Automation SOP
- Query Creation SOP
- Automation Request and Approval SOP
- Walk Setup SOP
- NeonOne Transaction Import SOP
- NeonOne Registration Import SOP
- GoodWorld Import SOP
- Recurring Gift SOP
- Email List Management SOP
- Marketing Message Build and Approval SOP
- Volunteer Import and Setup SOP
- NetSuite Reconciliation SOP

## Appendix A: Approved Prefixes

### A.1 Approved Tag Prefixes

| Prefix | Use |
| --- | --- |
| CC: | Legacy constituent code tags |
| IP: | Investor Partnerships tags |
| GP: | Global Partnerships tags |
| CH: | Church tiering / dividing church relationships into tiers |

Additional tag prefixes require approval.

### A.2 Approved Tags

| Name | Group | Description |
| --- | --- | --- |
| 2025 Annual Report | Groups | Temporary tag identifying recipients of the 2025 Annual Report based on a mailing list run from historical data in Raiser's Edge, before the migration to CRM+. |
| 2027 Charleston Walk Radius | Groups | Static Tag used to identify those who live within 25 miles of RiverFront Park |
| Benevity | Groups | Gives through Benevity Community Impact Fund |
| CC:Board Member | Imported Tags | Board Member |
| CC:Church | Imported Tags | Church |
| CC:Church-Group/Association | Imported Tags | Church-Group/Association |
| CC:Contractors/Consultants | Imported Tags | Contractors/Consultants |
| CC:Corp Foundation | Imported Tags | Corp Foundation |
| CC:Corp/Business | Imported Tags | Corp/Business |
| CC:Donor Advised Fund | Imported Tags | Donor Advised Fund |
| CC:Education:K-12 | Imported Tags | Education:K-12 |
| CC:Education:Postsecondary | Imported Tags | Education:Postsecondary |
| CC:Elected Official | Imported Tags | Elected Official |
| CC:ERP Customer | Imported Tags | ERP Customer |
| CC:Estate | Imported Tags | Estate |
| CC:Friend | Imported Tags | Friend |
| CC:Intergov Org/Gov/Banks | Imported Tags | Intergov Org/Gov/Banks |
| CC:Living Trust | Imported Tags | Living Trust |
| CC:Nonprofit/Non-Gov Org | Imported Tags | Nonprofit/Non-Gov Org |
| CC:Private Foundation | Imported Tags | Private Foundation |
| CC:Professional Athlete | Imported Tags | Professional Athlete |
| CC:Public Foundation | Imported Tags | Public Foundation |
| CC:Staff | Imported Tags | Staff |
| CC:Volunteer | Prospect Pipeline | Volunteer |
| CC:Workplace Giving | Imported Tags | Workplace Giving |
| CH:0a | Prospect Pipeline | Church: Potential for Partnership • No known connection yet • Shows potential for future partnership |
| CH:0b | Prospect Pipeline | Church: Just Met • Initial connection • Limited knowledge of Water Mission • No meaningful engagement yet |
| CH:0c | Communication Preferences | Church: Introducing to Church • Discovery conversations occurring • Shared resources or presentation • Exploring fit |
| CH:1 | Prospect Pipeline | Church: Engaged • Participated in at least one activity or made a one-time gift • Walk for Water, HQ Experience, World Water Day, Disaster Response gift, etc. • No ongoing partnership commitment |
| CH:2a | Prospect Pipeline | Church: Partner • Regular giving and/or recurring engagement • Intentional relationship established • Partnership is stable but unchanging • Church sees itself as a Water Mission partner |
| CH:2b | Communication Preferences | Church: Sustaining Partner • Consistent support and engagement • Faithful partnership over time • Demonstrates long-term commitment to the mission |
| CH:3 | Prospect Pipeline | Church: Strategic Partner • Significant engagement and influence • Multiple partnership expressions • Strong leadership relationships • Giving at high capacity |
| CH:4a | Prospect Pipeline | Church: Lapsed Partner • Lost connection • Opportunity to reconnect |
| CH:4b | Communication Preferences | Church: Lapsed Partner • Lost connection • Not interested in reconnecting or not able to reconnect |
| Church Size: Large 500-1,499 | Prospect Pipeline | 500–1,499 attendees • Dedicated missions budget • Missions pastor or director often present • Strong potential for strategic partnerships |
| Church Size: Medium 100-499 | Prospect Pipeline | 100–499 attendees • Often have missions committees • May support multiple ministries • Good candidates for Walks, Water Sundays, and annual partnerships |
| Church Size: Mega \>1,500 | Prospect Pipeline | 1,500+ attendees • Multiple staff devoted to outreach/missions • Significant partnership potential • May support country programs, disaster response, and large mobilization efforts |
| Church Size: Small \<100 | Prospect Pipeline | Under 100 attendees • Typically volunteer-led missions • Limited budget • Strong relational opportunities |
| Current TQ | Imported Tags | Current TQ |
| Current TQ 3rd Party | Imported Tags | Current TQ 3rd Party |
| Current TQ Church | Imported Tags | Current TQ Church |
| Current TQ Spouse | Imported Tags | Current TQ Spouse |
| David Inman | Imported Tags | David Inman |
| Deirdre Martin | Imported Tags | Deirdre Martin |
| Do not call | Communication Preferences | Do not call |
| Do Not Mail | Imported Tags | Do Not Mail |
| Do Not Mail Ack Letters | Imported Tags | Do Not Mail Ack Letters |
| Do Not Mail Newsletters | Imported Tags | Do Not Mail Newsletters |
| Do Not Mail Reports | Imported Tags | Do Not Mail Reports |
| Do Not Mail Solicitations (Q1) | Imported Tags | Do Not Mail Solicitations (Q1) |
| Do Not Mail Solicitations (Q2-Q4) | Imported Tags | Do Not Mail Solicitations (Q2-Q4) |
| DR Donor: 2024 Hurricane_Helene | Imported Tags | DR Donor: 2024 Hurricane_Helene |
| DR Donor: 2025 Myanmar Thailand Earthquake | Imported Tags | DR Donor: 2025 Myanmar Thailand Earthquake |
| Educators Think Tank-General | Imported Tags | Educators Think Tank-General |
| Educators Think Tank-Grant | Imported Tags | Educators Think Tank-Grant |
| First-time Donor | Prospect Pipeline | First-time Donor |
| Former TQ | Imported Tags | Former TQ |
| Former TQ 3rd Party | Imported Tags | Former TQ 3rd Party |
| Former TQ Church | Imported Tags | Former TQ Church |
| Former TQ Spouse | Imported Tags | Former TQ Spouse |
| Friend of G3 or G4 | Imported Tags | Friend of G3 or G4 |
| FY26_Walk_by_Faith_Service_Attendee | Imported Tags | FY26_Walk_by_Faith_Service_Attendee |
| George Greene | Imported Tags | George Greene |
| GP:Chris Ramsey | Imported Tags | Chris Ramsey |
| GP:Grace Hilliard | Imported Tags | Grace Hilliard |
| GP:Grace Humbles | Imported Tags | Grace Humbles |
| GP:Jennifer Aintablian | Imported Tags | Jennifer Aintablian |
| GP:Kyle Fiechter | Imported Tags | Kyle Fiechter |
| GP:Mandy Goksu | Imported Tags | Mandy Goksu |
| Gregg Dinino | Imported Tags | Gregg Dinino |
| Heather Fleming | Imported Tags | Heather Fleming |
| Influencer | Prospect Pipeline | Influencer |
| Investment Fund | Imported Tags | Investment Fund |
| IP:Bailey Coffman | Groups | Bailey Coffman |
| IP:Barbara Rivers | Groups | Barbara Rivers |
| IP:Becky York | Groups | Becky York |
| IP:Bobbi Kirby | Groups | Bobbi Kirby |
| IP:Bradley Herschend | Groups | Bradley Herschend |
| IP:Christopher Benczkowski | Groups | Christopher Benczkowski |
| IP:Garrett Williams | Groups | Garrett Williams |
| IP:Ken Garber | Groups | Ken Garber |
| IP:Kimberly Wolfe | Groups | Kimberly Wolfe |
| IP:Laurelle Gallant | Groups | Laurelle Gallant |
| IP:Madison Webb | Groups | Madison Webb |
| IP:Marie Reny | Groups | Church Outreach Manager - Marie Reny |
| IP:Mary Howell | Imported Tags | IP:Mary Howell |
| IP:Mary Snyder | Groups | Mary Snyder |
| IP:Meredith Haltiwanger | Groups | Meredith Haltiwanger |
| IP:Mike Doty (Sample) | Groups | Mikes Sample IP Tag |
| IP:Parker Toney | Groups | Parker Toney |
| IP:Sally Han | Groups | Sally Han |
| IP:Scott Linebrink | Groups | Scott Linebrink |
| IP:Sean Daudelin | Groups | Sean Daudelin |
| Krista Pack | Imported Tags | Krista Pack |
| Lapsed Donor | Prospect Pipeline | A system tag that will track Lapsed Donors in Virtuous. |
| Lapsed TQ | Imported Tags | Lapsed TQ |
| Large Giver | Prospect Pipeline | Large Giver |
| Major | Prospect Pipeline | Partners with a Partnership Director assigned |
| Mid-Level | Prospect Pipeline | Partners with a Partnerships Manager assigned. |
| New Contact | Prospect Pipeline | New Contact |
| New Donor Welcome Series | Workflow | A Tag used in the New Donor Welcome Series workflow template to identify donors currently enrolled in the workflow. Use this Tag to exclude these donors from other communications, if desired. |
| Newsletter Only | Communication Preferences | Newsletter Only |
| No direct mail | Communication Preferences | No direct mail |
| No email | Communication Preferences | No email |
| No Faith Based Communication | Imported Tags | No Faith Based Communication |
| No Valid Address | Imported Tags | No Valid Address |
| No Valid Address NCOA 08/25/2026 | Imported Tags | No Valid Address NCOA 08/25/2026 |
| Nondonor | Prospect Pipeline | Nondonor |
| Operation Round-Up | Imported Tags | Operation Round-Up |
| Peer to Peer Fundraiser | Prospect Pipeline | Peer to Peer Fundraiser |
| Planned Giver | Prospect Pipeline | Planned Giver |
| Potential Influencer | Prospect Pipeline | Potential Influencer |
| Potential Large Giver | Prospect Pipeline | Potential Large Giver |
| Potential Peer to Peer Fundraiser | Prospect Pipeline | Potential Peer to Peer Fundraiser |
| Potential Planned Giver | Prospect Pipeline | Potential Planned Giver |
| Potential Recurring Giver | Prospect Pipeline | Potential Recurring Giver |
| Potential Volunteer | Prospect Pipeline | Potential Volunteer |
| Prelapsed Donor | Prospect Pipeline | A system tag that will track Prelapsed Donors in Virtuous. |
| President's Club | Groups | President's Club |
| Pro Athlete:MLB | Imported Tags | Pro Athlete:MLB |
| Rebekah Lachance | Imported Tags | Rebekah Lachance |
| Recurring Giver | Prospect Pipeline | Recurring Giver |
| Restricted Project | Imported Tags | Restricted Project |
| Sadie Foote | Imported Tags | Sadie Foote |
| Seth Womble | Imported Tags | Seth Womble |
| Strategic Partner | Imported Tags | Strategic Partner |
| Sustaining Donor | Prospect Pipeline | Sustaining Donor |
| T0 | Prospect Pipeline | Tier 0 Prospect |
| T01 | Prospect Pipeline | Tier 1 Prospect |
| T02 | Prospect Pipeline | Tier 2 Prospect |
| T03 | Prospect Pipeline | Tier 3 Prospect |
| T04 | Prospect Pipeline | Tier 4 Prospect |
| T05 | Prospect Pipeline | Tier 5 Prospect |
| T06 | Prospect Pipeline | Tier 6 Prospect |
| T07 | Prospect Pipeline | Tier 7 Prospect |
| T08 | Prospect Pipeline | Tier 8 Prospect |
| T09 | Prospect Pipeline | Tier 9 Prospect |
| T10 | Prospect Pipeline | Tier 10 Prospect |
| T11 | Prospect Pipeline | Tier 11 Prospect |
| T12 | Prospect Pipeline | Tier 12 Prospect |
| TAG Planned Giving Potential - Gen Estate Planning | Imported Tags | TAG Planned Giving Potential - Gen Estate Planning |
| TAG Planned Giving Potential - Gift Annuity | Imported Tags | TAG Planned Giving Potential - Gift Annuity |
| TAG Planned Giving Potential - Gifts of Assets | Imported Tags | TAG Planned Giving Potential - Gifts of Assets |
| TAG Planned Giving Potential - IRA Rollover | Imported Tags | TAG Planned Giving Potential - IRA Rollover |
| TAG Planned Giving Potential - Planning for Famili | Imported Tags | TAG Planned Giving Potential - Planning for Famili |
| TAG Planned Giving Potential - Planning for Women | Imported Tags | TAG Planned Giving Potential - Planning for Women |
| TQ Failed ACH Mandate | Imported Tags | Identifies donors with a failed ACH mande on Goodworld. |
| TQ Failed Credit Card | Imported Tags | Contacts with recurring gifts on Goodworld that failed to migrate to Raise on 3 August 2026, largely due to expired or replaced cards that were still honored by the card issuer until they were moved to a online giving platform and Stripe instance. |
| Vision Trip Interest | Imported Tags | Vision Trip Interest |
| WM included in will | Imported Tags | WM included in will |
| YYYY - Walk By Faith | Imported Tags | YYYY - Walk By Faith |

Additional tags require approval.

### A.3 Approved Query Prefixes

| Prefix | Use |
| --- | --- |
| ATM: | Automation queries |
| Temp: | Temporary queries to be deleted |
| Test: | Testing queries, usually private |
| MKT: | Marketing-related queries for mass email or SMS |

Additional query prefixes require approval.

## Appendix B: Outstanding Decisions and Implementation Follow-Ups

Approval of the policy does not imply approval of the items below. Priority and participants are proposed planning guidance, not committee decisions. Source IDs refer to the October 11 open-decisions review register. Items whose policy direction has already been adopted are omitted unless implementation or a distinct subsidiary decision remains open.

| ID | Timing | Remaining decision or action | Policy reference | In Discussion: |
| --- | --- | --- | --- | --- |
| 70 | Oct 15 | How should Organization or Foundation Contacts be created when no Individual contact is known, such as when a company sends a check without a contact name? | 1.5.2–1.5.3; 2.1 | Finalized 11/11/2026 |
| 74 | Oct 15 | Is it accurate to describe Email Lists as “opt-in” subscription categories if new donors, volunteers, and registrants are automatically enrolled? | 6.4–6.6 | Chuck, Bethany, Angela |
| 77 | Oct 15 | Should the gift processing section distinguish receipting from acknowledgements, since they are separate processes in Virtuous? | 7.8 | Lisa |
| 87 | Oct 15 | Should an overall Access and Governance section be added, establishing that access is granted based on assigned responsibilities, legitimate business needs, and the principle of least privilege? | I.2; 11.7 |  |
| 94 | Oct 15 | Clarify whether approval of a Data Policy standard is distinct from approval of changes to system configuration. | I.2 |  |
| 1 | Next | Final required fields by Contact Type and creation method. | 1.5, 1.9 | Further Discussion Need around email lists. See ID74 |
| 2 | Next | Finalize objective matching/merge thresholds and SOP. Only Partnership Operations and Partner Services/Administration may merge. | 1.9 |  |
| 3 | Next | Complete tag governance beyond the agreed expedited procedure for adding tags: prefixes, inventory, documentation and exceptions. | 1.8–1.9 |  |
| 4 | Next | Additional approved tag prefixes. | App. A.1 |  |
| 5 | Next | Process for creating an Organization or Foundation Contact when no real associated Individual is known. | 2.1, 2.8 | See ID70 |
| 6 | Next | Storage of general organization/foundation phone or email that does not belong to a specific Individual. | 2.6, 2.8 |  |
| 7 | Next | Naming and salutation behavior when no active point of contact is known. | 2.5, 2.8 | See ID70 |
| 10 | Next | Precedence between Marketing Campaigns and IP/GP relationship management campaigns. | 4.4, 7.9 |  |
| 15 | Next | Tribute handling and whether tributes should be designated or handled as passthrough gifts. | 7.9 |  |
| 16 | Next | Partner Services review of approved Batch Types, definitions, and required handling rules. | 7.4–7.5 |  |
| 17 | Next | Final acknowledgement process fields and automation standards. | 7.8 |  |
| 24 | Next | Final recurring gift lifecycle automation rules. | 8.5 |  |
| 25 | Next | Final criteria and SOP for Current, Lapsed, and Former status updates. | 8.2, 8.5 |  |
| 28 | Next | Final standard for organization-wide definition queries. | 9.7–9.8, 14.2 |  |
| 30 | Next | Query owner and review cadence. | 9.6–9.8 |  |
| 32 | Next | Full automation request/approval process. | 10.2, 10.8 |  |
| 34 | Next | Whether additional staff roles may create limited automations. | 10.2, 10.8 |  |
| 35 | Next | Automation owner and documentation requirements. | 10.6–10.8 |  |
| 40 | Next | System of record definitions by data domain/data element. | 13.1–13.3 |  |
| 41 | Next | Full integration inventory. | 13.1 |  |
| 42 | Next | Sync directionality and conflict resolution rules by system. | 13.2–13.3 |  |
| 43 | Next | Error handling and reconciliation standards. | 13.2–13.4 |  |
| 48 | Next | Access governance for reporting. | 14.1–14.3 |  |
| 49 | Next | Detailed retention schedule by data type. | I.11.1 |  |
| 50 | Next | Inactive record archive criteria. | I.11.2 |  |
| 58 | Next | Draft and approve a routine Contact maintenance/creation SOP, permission scope and staff training; current Smartsheet intake remains in effect. | I.2.2; I.4 |  |
| 61 | Next | Who should be the Business Owner for Reporting and Analytics Data under the current organizational structure? | I.3 |  |
| 63 | Next | Determine annual archiving review procedure, retention/reporting impacts and candidate criteria beyond the agreed 15-year protection and committee approval requirement. | I.4.2, I.11.2; 1.5 |  |
| 72 | Next | How will changes to organizational Individuals and relationships be monitored, and who is responsible for maintaining them? Should this be the assigned Relationship Manager? | 2.8 |  |
| 75 | Next | Does Partner Services need to validate Batch Date accuracy and naming standards based on changes in Virtuous? | 7.4–7.5 |  |
| 76 | Next | Should the policy refer specifically to Virtuous Gift Types, and do the listed values reflect current system configuration? | 7.6 |  |
| 78 | Next | Define appropriate passthrough/soft-credit vs relationship and influenced giving; assess Virtuous peer-to-peer/influenced capability and gift acknowledgment implications. | 7.9 |  |
| 80 | Next | Should Current, Lapsed, and Former recurring gift classifications include time-bound definitions? How many missed payments trigger a status change? | 8.2, 8.5 |  |
| 84 | Next | How are official organization-wide definition queries marked as authoritative? | 9.7 |  |
| 85 | Next | If automations include Walk workflows, should the Walk team also be included in the approval process? | 10.7 |  |
| 86 | Next | Is Virtuous Momentum exclusively used by Investor Partnerships, or should the scope include other approved users? | 11.1, 11.7 |  |
| 88 | Next | Where will integration documentation, including system ownership, data flows, and related standards, be maintained? | 13 |  |
| 89 | Next | How are official organization-wide definition queries marked so they can be distinguished from other queries? | 14.2 |  |
| 90 | Next | Where will the Data Policy and supporting SOPs be maintained so users can access the approved versions? | 16 |  |
| 93 | Next | How will the Data Policy be made available to the division, and what is the timeline for finalizing referenced policies and procedures? | 16 |  |
| 95 | Next | Define whether exceptions to approved data standards must be documented, reviewed, and approved. | I.2, I.8 |  |
| 96 | Next | Determine whether certain official reports require independent second-person validation beyond the current producer-accountability rule. | I.10 |  |
| 97 | Next | Consider escalation requirements when significant data integrity issues are identified. | I.8–9 |  |
| 98 | Next | Consider whether additional historical tracking is required when changes are made to material constituent or relationship data. | I.4, I.8; 1.6–1.9 |  |
| 8 | Later | Disaster Response campaign coding rules. | 4.4, 7.9 |  |
| 9 | Later | IP/GP proposal campaign coding rules. | 4.4, 7.9 |  |
| 11 | Later | Unsolicited gift campaign structure. | 4.4, 7.9 |  |
| 12 | Later | Global Water Center campaign/reporting approach. | 4.4 |  |
| 13 | Later | Planned gift recording approach. | 4.4, 7.9 |  |
| 14 | Later | Equipping sales handling in CRM. | 4.4, 7.9 |  |
| 18 | Later | Final required versus optional event participant fields. | 5.6 |  |
| 19 | Later | Event tag standards. | 5.6 |  |
| 20 | Later | Event expiration or archive rules. | 5.6 |  |
| 21 | Later | Final non-Walk event naming examples. | 5.2 |  |
| 22 | Later | Final post-FY26 naming transition from Thirst Quencher to Recurring Gift. | 8.1, 8.5 |  |
| 23 | Later | Final recurring gift status tag names, if later renamed. | 8.2, 8.5 |  |
| 26 | Later | Recurring giving projection methodology. | 8.5 |  |
| 27 | Later | Additional query prefixes. | 9.3, 9.8 |  |
| 29 | Later | Query retirement process. | 9.8 |  |
| 31 | Later | Final automation naming standards for non-portfolio Virtuous automations. | 10.3–10.8 |  |
| 33 | Later | Automation audit schedule and owner. | 10.7–10.8 |  |
| 36 | Later | Required volunteer forms. | 12.5–12.6 |  |
| 37 | Later | Required volunteer certifications. | 12.6 |  |
| 38 | Later | Background check rules beyond Advocates. | 12.6 |  |
| 39 | Later | Volunteer import and account setup SOP. | 12.1, 12.6 |  |
| 44 | Later | GoodWorld sunset plan and final transition date. | 13.1 |  |
| 45 | Later | Enterprise KPI definitions. | 14.3 |  |
| 46 | Later | Required standard report list. | 14.1 |  |
| 47 | Later | Report naming standards. | 14.1 |  |
| 51 | Later | Full RE NXT-to-Virtuous mapping standards. | 15.1–15.4 |  |
| 52 | Later | Data cleanup thresholds and historical data retention rules. | 15.1–15.4 |  |
| 71 | Later | Should the preferred addressee include both the Primary Individual's formal name and the Organization or Foundation Contact name? Is that possible in Virtuous? | 2.5 |  |
| 73 | Later | Should standard Marketing/Communication Segments be included in the Walk for Water campaign structure if they are standard for every Walk? | 4.2 |  |
| 79 | Later | Should the Recurring Gift definition clarify the distinction between recurring online subscriptions and monthly check donations that are no longer classified as recurring donors? | 8.1 |  |
| 81 | Later | Are recurring donor status tags still being used, and how will they change with the transition from Thirst Quencher terminology? | 8.2–8.5 |  |
| 82 | Later | Should ANL: be added as a prefix for queries used regularly for individual analysis but not considered official organizational queries? | 9.3 |  |
| 83 | Later | Should Momentum be added to the approved query naming standards or prefixes? | 9.3 |  |
| 91 | Later | Are Thirst Quencher tags deprecated? Should temporary tags be included in the approved tag inventory? | App. A.2 |  |
| 92 | Later | Should the final hierarchy chart be included as an appendix to the policy? | Appendix |  |

**Historical planning note.** Recommended order: at the October 15 committee meeting, approve the foundational policy and consider only a short list of decisions that are feasible within remaining time (IDs 70, 74, 77, 87 and 94). Schedule detailed configuration and SOP work at subsequent biweekly meetings. In particular, reporting ownership (ID 61) remains conditional on the proposed organizational/job-description changes.

## Appendix C: Revision History

| Version | Date | Author | Summary of Changes |
| --- | --- | --- | --- |
| 0.1 | [TBD] | [TBD] | Initial working draft based on Data Policy Framework and Virtuous implementation architecture. |
| 0.2 | [TBD] | [TBD] | Applied review updates for tags, campaigns, segments, gift processing, recurring gifts, automation, volunteer structure, integrations, and legacy migration. |
| 0.3 | 09/15/2026 | Partnership Operations | Aligned Organization and Foundation Contact setup standards with the approved operating process; removed placeholder-individual model and clarified Primary/Secondary Individuals, personal-giving relationships, work contact information, and point-of-contact transitions. |
| 0.4 (draft) | 2026-10-14 | Partnership Operations — meeting-derived draft | Integrated agreed Oct. 13 policy decisions; consolidated remaining open decisions into Appendix B; recorded participant/priority planning in a separate discussion register. Not yet committee approved. |
