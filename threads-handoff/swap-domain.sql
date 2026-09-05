UPDATE drafts SET body = replace(body, 'playorbit.pages.dev', 'quirky.gg'),
                  source_url = replace(source_url, 'playorbit.pages.dev', 'quirky.gg'),
                  updated_at = CURRENT_TIMESTAMP
WHERE generation_detail LIKE 'orbit-handoff%';
