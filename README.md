# Invoices API

The invoice listing behind the accounts screen, and the month-end statements the accounts team
sends out.

## Customers report missing invoices from page 3 onward

Support ticket #4821. A customer with 45 invoices opens the list at 10 per page, newest first.
Pages 1 and 2 are right. Page 3 starts at INV-0015, so INV-0016 to INV-0025 are not on any page.
Other accounts with more than two pages see the same kind of gap.

Expected: every invoice is on exactly one page.

## What to send back

About 30-45 minutes. Open a pull request on your copy of this repository, as you would at work, with
a short description of what you changed and anything you noticed along the way.

## Running it

Node 22.

```
npm ci
npm test
```

`npm start` serves a sample book of 45 invoices on port 8080, for example
`/invoices?page=3&per_page=10`.

The listing is `listInvoices` in `src/invoices.ts`; the statements are built in
`src/billing/export.ts`.
