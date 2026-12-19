-- Run in the Supabase SQL editor. The site already uses blog_posts.updated_at for dateModified and
-- the sitemap, but updated_at was bulk-set on 12 July 2026 and the admin panel changes it on every save.

-- STEP 1 (run once): updated_at now moves only when the visible text or cover image really changes.
-- It moves by itself, including for edits made here or in the table editor.
create or replace function public.set_blog_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (new.title, new.excerpt, new.content, new.cover_image)
     is distinct from (old.title, old.excerpt, old.content, old.cover_image) then
    new.updated_at := now();
  else
    new.updated_at := old.updated_at;
  end if;
  return new;
end;
$$;

drop trigger if exists blog_posts_content_updated_at on public.blog_posts;
create trigger blog_posts_content_updated_at
  before update on public.blog_posts
  for each row execute function public.set_blog_content_updated_at();

-- STEP 2: the kids guide. Replaces the certification claim; updated_at becomes today by itself.
update public.blog_posts
set content = replace(
  content,
  'OSD Apparels manufactures GOTS-available, OEKO-TEX certified children''s apparel with full safety compliance.',
  'OSD Apparels makes custom kidswear in its own factory in Faisalabad. Third-party lab testing can be arranged on request at the buyer''s cost.'
)
where slug = 'kids-clothing-manufacturing-guide'
  and content like '%OEKO-TEX certified children''s apparel with full safety compliance.%';

-- STEP 3: the "sourcing agent" post. New heading, summary and body, written for your own factory.
update public.blog_posts
set
  title = 'How to Choose a Clothing Manufacturer in Pakistan',
  excerpt = 'What to look for in a clothing manufacturer in Pakistan: what to check first, red flags, and questions to ask before you place an order.',
  content = $post$The right manufacturer can be the difference between a smooth first order and a costly, drawn-out mistake. Here's how to evaluate one properly before you commit.

## Factory, Agent or Trading Company?

Ask who will actually make your garments. A factory cuts and sews your order itself. An agent or trading company places it with another factory and adds a commission or margin. Either can work, but you should know which one you are dealing with, because it affects the price, the quality checks and who answers when something goes wrong.

## Red Flags to Watch For

Be careful if a supplier has no address you can check, or won't say where your order will be made.

Be careful if there is no clear quality control process. "We'll check it" is not a process. Ask which stages are inspected and against what standard, for example AQL 2.5.

Be careful if you are pushed to pay 100% upfront, or to start bulk production without approving a sample first.

## Questions to Ask Before Committing

Ask which products the factory makes itself, what its daily capacity is, and what the minimum order is per style.

Ask what a sample costs, how changes are handled, and how long bulk production takes after you approve it.

Ask which shipping terms are quoted, such as FOB, CIF or DDP, and which costs are left out.

Ask what test reports or certificates your market needs, and who arranges and pays for them.

## Check the Factory Yourself

Ask for a video call from the production floor, recent photos of similar garments, or a visit. A factory that makes your product every day can show you the machines, the fabric and work in progress.

## What Good Looks Like

A reliable manufacturer gives you a written quote, a sample to approve, a realistic production time, quality checks during and after production, and one contact who answers for the whole order.

OSD Apparels makes clothing in its own factory in Faisalabad, with 278+ stitching machines and capacity for around 2,000 pieces a day. The minimum order is 30 pieces per style, and bulk production takes 3–4 weeks after you approve a paid sample.

Looking for a clothing manufacturer in Pakistan? Request a Quote with your design, quantity and delivery country.$post$
where slug = 'choose-apparel-sourcing-agent-pakistan';

-- STEP 4: check. Only the two posts above should show today's date.
select slug, title, published_at, updated_at
from public.blog_posts
where published
order by updated_at desc, slug;
