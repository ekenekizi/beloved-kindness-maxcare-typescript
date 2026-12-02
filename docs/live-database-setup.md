# Prepare the live donation database

Keep the existing `beloved_payload_dev` database and all its test records.
This step prepares an empty database only; it does not enable live payments.

## Create an empty database in Neon

1. Open the existing Neon project and select its existing branch.
   A branch called `production` can still contain your old test database;
   the database name and connection string determine which database is used.
2. Under **Postgres database > Databases**, select **Add database**.
3. Name it `beloved_donations_live`, select your existing database owner,
   and choose **Create**. Create a database rather than copying test tables.
4. Open **SQL Editor** and explicitly select `beloved_donations_live`
   in the database dropdown. Run:

```sql
SELECT current_database();
```

The result must be `beloved_donations_live` before continuing.

## Create the table

Copy all of `database/donations.sql` into the SQL Editor and run it once
against the new database. It creates the donation table, constraints, and
unique indexes needed by initialization, retries, verification, and webhooks.
It contains no donor records and does not delete or modify existing tables.

The SQL deliberately fails if `donations` already exists instead of concealing
an unexpected database/schema. If there is an error, stop and inspect it;
do not drop a table to make the script work.

Verify the result:

```sql
SELECT current_database() AS database_name,
       COUNT(*) AS donation_count
FROM public.donations;
```

Expected: `beloved_donations_live` and `0`.

## Keep the connection private until the release

Use Neon's **Connect** dialog with the new database selected when you need
its connection string. Treat the entire URL as a secret; it includes a password.
Do not paste it into chat, screenshots, committed files, or a NEXT_PUBLIC variable.

Leave the current local and Vercel `DATABASE_URL` values unchanged for now.
During the coordinated live release, Vercel Production will receive this new
URL together with the matching live mode, secret key, and final HTTPS APP_URL.
Local development and previews must continue using the test database/test keys.
Switching only the database now would put new test records into the live database.

These databases have separate tables and records but share their branch's compute
and roles. This is data separation, not a separate credential/security boundary.

Neon console reference: https://neon.com/docs/manage/databases
