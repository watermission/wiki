---
title: "Replacing a Luminate wrapper image"
categories: ["SOPs"]
tags: ["Web"]
created: 2021-02-16
updated: 2021-02-16
---

Upload an image and update the Luminate page wrapper.

[Open the original in SharePoint](https://watermission.sharepoint.com/sites/MCTeam/_layouts/15/Doc.aspx?sourcedoc=%7B2E279B94-7129-4566-935B-48EEA36240C4%7D&file=Luminate%20Wrapper%20SOP%20-%20Aug%202020.docx&action=default&mobileredirect=true). Check the original for approval status, embedded links, tables and screenshots.

## Source document

Replacing the Image on a Luminate Wrapper

## Step 1: Start Building Page Wrapper

Go to Content – Page Builder

Search for “reus\_header\_September2020”

Click Copy

Rename it as “reus\_header\_PROJECT” (whatever your project is) and click Finish.

Still in Page Builder, search for your new “reus\_header\_PROJECT”

Click Manage

Archive all the versions except for “JNY\_September2020 \_Header”

Click Copy Version (to create a copy of “JNY\_ September2020 \_Header”)

Rename the version something consistent (I use “JNY\_PROJECT\_Header”)

For the Page Title, type what you want people to see on the tab in their browser (doesn’t show up because the wrapper gets put into the donation page.

Pause and leave this page open.

## Step 2: Image Upload

Before uploading your image, make sure it’s cropped to 1400x900 in Photoshop

Ensure the focal point of image falls into the center box when being cropped

Safe file as “PROJECT\_1400x900”

Hover over Library — Open Image Library in new tab

Select Upload Image

Upload image to Image Library

Search for “PROJECT\_1400x900”

Click Edit

Copy URL “../images/content/pagebuilder/PROJECT\_1400x900.jpg”

## Step 3: Continue Building Page Wrapper

Go back to Page Builder where you left off at Step 1.11

At the bottom of the first page (Identify Version), click Next

On the next page (Select Page Layout and Add Content), click the small Add Content button

When you hover over the page, a large gray box will appear. Click anywhere in that box to edit the content.

A WYSIWYG window will open. Click in the top right to Use Plain Text Editor.

Scroll to the bottom of this SOP “Appendix” and copy the code to be pasted into the WYSIWYG.

Scroll to the very bottom and the code and replace the URL image (../images/content/pagebuilder/PROJECT\_1400x900.jpg) with the URL of your new image. Do not worry about editing anything else.

Click Save and then Apply.

Back on the page with the big gray box, click the Finish button

On the next page (Approve and Publish), click Publish Now.

## Step 4: Finish Building Page Wrapper

Go to Setup – Page Wrapper Editor

Search “JNY\_ September 2020 Page Wrapper” and click Duplicate

Rename your wrapper something consistent (“JNY\_PROJECT Page Wrapper”)

Click Copy

Still in Page Editor, search for your new page wrapper

Click Manage Versions

Copy “Hurricane Dorian Header V1” and title it something recognizable (like “PROJECT Header”)

Click Edit on your new PROJECT\_Header

Click 4. HTML Body on the side navigation

Click in the top right to Use Plain Text Editor.

In the code, replace reus\_header\_September2020 with your new page builder (reus\_header\_PROJECT) found in Step 1.4

Click Next and Preview Page Wrapper (If menu shows up above the header image, something went wrong. Go back to Step 3.6 and re-do.)

Publish Page Wrapper button

Step 5:

Go to Fundraising – Donation Management

Select “All Donation Forms” and search for corresponding appeal e.g. “2020 September Sustainer Letter”

Find each donation form created for appeal e.g. “Print” or “Digital”

Click Edit

Select Design Donor Screens

Scroll down to “Customize Look and Feel”

Go to the dropdown menu and find the page wrapper you made “JNY\_September 2020 Page Wrapper” and click Finish not Save

Preview your new page wrapper (If menu still shows up above the header image, something is still wrong. Try to go back to Step 3.6 and re-do, but if it’s not working reach out to Acadia.)

Appendix

From Step 3.6 — Necessary code for wrapper edits on first section:

<header role="main">

<div class="search-box">

<div class="container">

<form role="search" method="get" class="parent search-form" action="https://watermission.org">

<p class="grid-10 search-box-wrap">

<input type="search" class="search-field" placeholder="Search &#8230;" value="" name="s" title="Search for:" />

</p>

<p class="grid-2 center search-submit-wrap">

<input type="submit" class="search-submit button--white" value="Search" />

</p>

</form>

</div>

</div>

<div class="container">

<div class="grid-12">

[[S51:reus\_header\_donate]]

[[S51:reus\_nav\_main]]

<span class="hide show-xl right header-hamburger">Menu</span> <a href="https://watermission.org" class="left header-logo">

<style>

.logo-image {

background-image: url(../wp-content/uploads/2015/09/logo-75.png);

background-repeat: no-repeat;

background-size: 100% auto;

background-position: center;

width: 150px;

height: 45px;

transition: background-image 0.2s;

}

</style>

<span class="logo-image"></span></a> </div>

</div>

</header>

<section id="hero" class="focuspoint"

data-focus-x="0.04"

data-focus-y="-0.04"

data-image-w=""

data-image-h="">

<img src="../images/content/pagebuilder/GivingTuesdayNow\_FinalCover1.jpg" border="0" alt="Dorian\_Wrapper\_1400x900.jpg"  border="0"  />

<h1 class="hero-page\_title"></h1>

</section>
