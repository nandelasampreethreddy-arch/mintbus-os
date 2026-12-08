# MINTBUG OS Management Portal

A cloud-deployable Next.js + Supabase starter for the 23-person GentixScience roster supplied by the project owner.

## Included
- All 23 real names, employee IDs (GTX-01 through GTX-23), and designations transcribed from the supplied team chart.
- Role-aware workspaces: Founder, HOD, and Member.
- Founder roster visibility across the company; HOD roster visibility limited to mapped departments; member workspace limited to their own account.
- Employee-ID + password sign-in backed by Supabase Auth.
- Light/dark theme toggle and password-change settings.
- Private chat: members can initiate chats only with the Founder, HODs, Recruitment & Contact HOD (GTX-08), and Project Manager (GTX-05). HODs can reply to members mapped to their HOD teams. Founder can access all chat threads and initiate chats with any employee.
- Supabase schema, Row Level Security policies, and roster seed data.

## DOB data imported from the supplied ID-card text
DOBs were added only where the supplied text matched a person on the 23-member team chart: GTX-01, GTX-05, GTX-06, GTX-07, GTX-08, GTX-12, GTX-16, GTX-17, GTX-19, GTX-20, and GTX-22. DOBs not supplied or not clearly matched remain blank. The two Ashwin Gop employee-ID entries were not used to create a second roster member; the chart contains one Ashwin entry and no DOB was supplied for him. Additional names not present on the team chart were excluded.

## Important data limitations
The source team chart does not include DOB, weekly hours, technical skill lists, past projects for most members, personal email addresses, or passwords. Those fields are intentionally not fabricated. Team suggestions are provisional and should be confirmed by the HOD. No AI-generated task plan is automatically approved.

## 1. Requirements
- Node.js 20+
- A Supabase project
- A Vercel account (or another Next.js host)

## 2. Configure Supabase
1. Create a Supabase project.
2. Open the Supabase SQL Editor and run `supabase/schema.sql`.
3. Run `supabase/seed.sql` to insert the 23 roster records. All accounts start inactive.
4. In Supabase Authentication, create an Auth user for each employee using a verified email address and a temporary password. Do not use employee IDs as passwords.
5. For each roster row, set `auth_user_id`, `auth_email`, and `active=true`. Keep the Founder account inactive until the Founder Auth user is linked and verified.
6. Review the RLS policies in Supabase before loading any personal information.

## 3. Environment variables
Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never prefix with `NEXT_PUBLIC_`)
- `NEXT_PUBLIC_APP_URL`

## 4. Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## 5. Deploy to cloud
1. Push this project to a private GitHub repository.
2. Import the repository into Vercel.
3. Add the environment variables above in Vercel Project Settings.
4. Deploy and set the production URL in Supabase Auth URL configuration.
5. Test each role with separate accounts before inviting the full team.

## 6. Access rules
- Founder: company-wide member and chat access.
- HOD: their mapped department roster, their own conversations, and conversations with members in their authorized teams.
- Member: own profile/tasks and new chat conversations only with authorized management contacts.
- Admin designations in the source chart do not grant Founder-level access. Only GTX-01 is configured as Founder.

## 7. Before production launch
This is a deployable starter, not a fully audited production service. Configure password reset email delivery, MFA, rate limiting, audit-log writes, task submission and HOD approval workflows, profile-edit permissions, backups, and a security review. The source chart does not establish employee DOBs or weekly availability, so collect those directly from each employee before generating realistic personalized three-week plans.
