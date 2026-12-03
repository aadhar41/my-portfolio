# Database (MongoDB Atlas, database name: portfolio)

## projects
title (required), slug (required, unique), summary (required), description, technologies [String],
category (professional or independent), company, period, imageUrl, liveUrl, sourceUrl,
featured (Boolean), displayOrder (Number), createdAt, updatedAt.

## experiences
company (required), role (required), startDate (required), endDate (null means present),
location, summary, achievements [String], displayOrder, createdAt, updatedAt.

## Rules
- The seed script deletes and recreates data. Never run it against production after editing content.
- Use a database user limited to this database.
