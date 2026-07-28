PANDA EXPRESS DAILY TRACKING FORM
Google Apps Script deployment instructions

1. Open Google Sheets and create a blank spreadsheet.
2. Name it: Panda Express Training Responses.
3. In the spreadsheet, open Extensions > Apps Script.
4. Delete the default code in Code.gs.
5. Copy and paste the content from Code.gs included in this package.
6. Click the + beside Files, choose HTML, and name it Index.
7. Copy and paste the content from Index.html.
8. Save the project.
9. In Apps Script, select setupSheet from the function list and click Run.
10. Authorize access when Google requests it.
11. Click Deploy > New deployment.
12. Select type: Web app.
13. Execute as: Me.
14. Who has access:
    - Anyone with the link, if your organization permits it; or
    - Anyone in your Panda organization.
15. Click Deploy and copy the generated script.google.com link.

The responses will be stored automatically in the Training Responses tab.

To share it by email:
- Paste the generated web-app URL into Gmail.
- Gmail will display a blue preview card similar to “GL Daily Tracking Form.”
