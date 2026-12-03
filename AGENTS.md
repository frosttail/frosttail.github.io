# Frosttail Portfolio — Agent Instructions

## Project boundary

- This is Chanwut's personal portfolio repository, not an Optiwise company project.
- Work only within this repository: `/home/chanwut/workspace/optiwise/playground/frosttail.github.io`.
- Do not access, invoke, inspect, or modify Heap. Do not run `./heap` or any Heap command, use Heap paths such as `/var/www/...`, or interact with Heap containers, services, or mounts.
- Do not run commands in, modify, install dependencies for, or change Git state in any other project or repository.
- Project commands such as dependency installation, development servers, builds, formatters, and checks must run directly from this repository's `site/` directory when applicable. Never route them through Heap.
- Other projects may be inspected only as read-only examples when relevant. Do not copy or expose private, company-owned, customer, or otherwise restricted code or data.

## Repository and release safety

- Keep all generated files and edits inside this repository or `/tmp`.
- Do not read secrets or credentials, including `.env*`, `secrets/`, `.ssh/`, `.aws/`, `.config/gcloud/`, `.kube/config`, `*.pem`, `*.key`, or `*.p12` files.
- Preserve original user assets when creating derivatives.
- Do not push, deploy, force-push, rewrite Git history, or delete important data without explicit authorization.
- Before reporting completion, run the relevant checks for changes made and report any checks that could not be run.
