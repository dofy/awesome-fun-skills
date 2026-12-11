# AGENTS.md

Rules for agents (scheduled jobs and chat sessions) that edit this repository. Read
`contributing.md` first. It sets what belongs in the list and the entry format.

## Sync before you edit

Daily jobs push from other clones, so this checkout can be many commits behind `origin/main`.

1. Run `git fetch origin` and `git status -sb`.
2. If the branch is behind, run `git pull --rebase origin main` before you read or change
   any README.
3. If the working tree has changes, run `git diff` and compare them with `origin/main`.
   Changes that are already on the remote are not the user's work in progress.

For SSH, use `GIT_SSH_COMMAND="ssh -o BatchMode=yes -o ConnectTimeout=8"` so that a host key
prompt cannot hang the job.

## Editing the lists

- Change `README.md` and `README.zh-CN.md` together. Both files must have the same sections
  and the same entries in the same order.
- Put each entry in its section in alphabetical order, and use the format
  `- [name](link) - Description.`
- Only add an install command (`npx skills add ...` or `claude plugin install ...`) when the
  project's own README states it. Never invent one. Put the command in an indented `bash`
  block, with a blank line before and after it.
- If you add, rename or remove a section, update the Contents list in both files.
- Do not add archived repositories, repositories with no commit in the last 12 months, or
  projects that are not skills (desktop apps, plain MCP servers, API wrappers).
- Do not add a repository with fewer than 30 stars. The only exception is a project that is
  still clearly maintained and substantial on its own merits — many commits over time, a real
  skill file, and supporting material such as references, examples, evals or tests. Say why in
  the commit message when you use the exception.
- Commit only the changes for your task. Keep other local changes as they are.

## Counts in the READMEs

The summary line above the Contents list and the number after each Contents link are generated.
Do not edit them by hand. After you add or remove an entry or a section, run:

```bash
node scripts/update-stats.mjs
```

It recounts both files, rewrites the numbers and the date, and fails if the two files disagree.
Include its changes in the same commit as the entry. `node scripts/update-stats.mjs --check`
reports whether the numbers are current without writing anything. The date it writes is the day
the count was taken, in Asia/Shanghai.

## When a push is rejected

`! [rejected] main -> main (fetch first)` or `non-fast-forward` means the remote has commits
that this clone does not have. It is not a permission problem.

```bash
git pull --rebase origin main
# resolve conflicts, then
git add README.md README.zh-CN.md
GIT_EDITOR=true git rebase --continue
git push
```

Never run `git push --force`. It deletes the commits on the remote.

## Resolving README conflicts

- Keep the side that changed the structure (sections or ordering). Then insert the other
  side's new entries into the correct sections, in alphabetical order.
- Apply the same resolution to both language files.
- Look outside the conflict markers too. A resolved hunk can leave behind an install block
  whose entry line was removed.
- Check these before you continue the rebase:

```bash
# no conflict markers
grep -c '^<<<<<<<\|^>>>>>>>' README.md README.zh-CN.md
# no duplicate entries
grep -o '^- \[[^]]*\](http[^)]*)' README.md | sort | uniq -d
# no entry lost from either side (both commands must print nothing)
entries() { grep -o '^- \[[^]]*\](http[^)]*)' | sort -u; }
comm -23 <(git show origin/main:README.md | entries) <(entries < README.md)
comm -23 <(git show <your-commit>:README.md | entries) <(entries < README.md)
```

Run the same checks for `README.zh-CN.md`.

## When you cannot push

If the push fails because of the environment (for example `Host key verification failed`
in a sandbox), run `git fetch origin` first and check whether the branches have diverged.
Then give the user the full command. When the branches have diverged, that command is
`git pull --rebase origin main && git push`, not only `git push`.
