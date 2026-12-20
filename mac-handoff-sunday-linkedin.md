# Paste into a Claude Code session on your Mac (Workspace folder)

Goal: get everything the Sunday LinkedIn task depends on into the private GitHub repo JustinTSmith/skills, so it can run as a cloud scheduled task. Don't change, disable or rerun the Mac scheduled task. Don't post anything anywhere.

1. Report on today's run (Sun Dec 20) of the scheduled task `sunday-linkedin-repurpose`: did it run and finish, did the summary open with the before/after usage table (give the numbers) or say usage was unreachable, did subagents run or stay blocked, did /banana make images. Give the summary file path.

2. In ~/Workspace/skills: run `git status` and `git log origin/main..HEAD --oneline`. Commit any uncommitted changes under repurpose/, post-scorer/, post-writer/, banana/ and repurpose-*/ (show me the diff stat first). Confirm the no-polls change (commit 09dfc2a) and the "Step 2b" anchor-take section in repurpose/SKILL.md are included.

3. Add these to the same repo, in one commit:
   - `scheduled/sunday-linkedin-repurpose.md`: a copy of ~/.claude/scheduled-tasks/sunday-linkedin-repurpose/SKILL.md
   - `vendor/linkedin-marketing/`: a copy of ~/Workspace/vendor/linkedin-marketing without its .git folder (keep the edited guides: humanizer routing, no polls)
   - `voice/`: the about-me.md and voice.md files that post-writer and the bundle read (find where they live and tell me the original paths)
   - Don't add ~/Workspace/linkedin-data/ (scraped data stays out of git) or any file containing a token or key. Run `grep -rIl -E "apify_api|sk-ant|token=" ` on what you're adding first, and stop if anything matches.

4. Push to origin main with `git push`. If the push is rejected, stop and tell me why. Don't force-push.

5. Tell me whether linkedin-marketing-js.zip (in ~/Workspace/vendor/dist/) was ever uploaded as a Claude plugin. It isn't among the plugins synced to cloud sessions.

6. Reply with: the commit SHA(s), the list of files added, the original voice file paths, and the answers to steps 1 and 5.
