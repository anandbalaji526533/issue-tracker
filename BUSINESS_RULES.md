**# Business Rules

## 1. User Roles

-   The first registered user is assigned the admin role.
-   Subsequent registered users receive the member role.
-   Only admins can access admin-only operations.
-   Users must log in to access protected resources.

## 2. Projects

-   Only authenticated users can access projects.
-   Project visibility is restricted to project members and authorized
    admins.
-   Project admins can add and remove project members.
-   A user must be a project member to create or access its issues.
-   Only global admins can delete projects.
-   Projects containing issues cannot be deleted.

## 3. Issues

-   Every issue belongs to a project.
-   Issue numbers must be unique within their project.
-   Issue titles cannot be blank.
-   Priority must be low, medium, or high.
-   An assignee must be a member of the same project.
-   Issues can be assigned or unassigned.
-   Only global admins or the issue creator can delete an issue.
-   Only closed issues can be deleted.
-   Deleting an issue also deletes its associated comments.

## 4. Issue Workflow

Allowed workflow:

-   Open → In Progress
-   In Progress → In Review
-   In Review → Done
-   Only Done issues can be closed.
-   Direct transitions from Open, In Progress, or In Review to Closed
    are not allowed.
-   Only the assignee, project admin, or global admin can change issue
    status.
-   Only closed issues can be reopened.
-   Reopening changes the status to Open.
-   Closed issues cannot be edited.

## 5. Comments

-   Only project members can comment on issues.
-   Comments cannot contain blank text.
-   Only the comment creator can edit or delete their comments.
-   Global admins and other project members cannot edit or delete
    comments created by someone else.
-   Closed issues do not accept new comments.
-   Comments cannot be edited on closed issues.
-   Existing comments can be deleted even when the issue is closed.