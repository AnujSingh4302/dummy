# Data import and content governance

Before adding questions:
1. Record the original exam, year, paper, subject/topic and official source URL.
2. Verify the question text against the official paper.
3. Verify each answer against an official answer key where one exists; otherwise label it as independently reviewed, not official.
4. Store the paper, source URL, explanation provenance, reviewer and review date in the source dataset you maintain. Only mark an entry verified when this review metadata is complete.
5. Do not import scraped proprietary coaching content without permission.

The app accepts question JSON / CSV from the Admin content screen. Use the supplied templates, including `paper`, `sourceUrl`, `verifiedBy` and `reviewedAt`; verified entries need all of these fields plus exam, year and subject. Keep a separate master copy of the dataset and export the browser backup after each import.
