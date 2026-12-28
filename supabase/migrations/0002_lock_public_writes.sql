-- Public writes (RSVP / wishes) go through server API routes using the service role,
-- so honeypot + rate limit cannot be bypassed with the public anon key.
drop policy "rsvps anon insert" on rsvps;
drop policy "wishes anon insert" on wishes;

-- Guest list is private (names + personalised slugs). Looked up server-side only.
drop policy "guests public read" on guests;
