# GitHub Issues (copy each one to GitHub -> Issues -> New issue)

---

## Title: Search users by name

Labels: feature, must

### User story

As a student, I want to search users by name,
so that I can find a person quickly in a long list.

### Acceptance criteria

Given the user list is shown
When I type "ervin" in the search box
Then only users whose name contains "ervin" are shown
And upper and lower case letters do not matter

### Tasks

- [ ] filterUsers() in js/filter.js
- [ ] input listener in main.js
- [ ] tests for filterUsers

---

## Title: Mark users as favorites

Labels: feature, should

### User story

As a student, I want to mark users with a star,
so that I can find my contacts quickly.

### Acceptance criteria

Given the user list is shown
When I click ☆ next to a user
Then it changes to ★
And the user is still a favorite after a reload
And "Favorites only" shows only starred users

### Tasks

- [ ] save favorite ids in localStorage
- [ ] render ★ / ☆ from the state
- [ ] "Favorites only" checkbox

---

## Title: Sort users by name or city

Labels: feature, could

### User story

As a student, I want to sort the list by name or by city,
so that I can see the users in the order I need.

### Acceptance criteria

Given the user list is shown
When I choose "City" in the sort menu
Then the users are ordered by city from A to Z
And when I choose "Name (A-Z)" they are ordered by name
And search and favorites still work after sorting

### Tasks

- [ ] sortUsers() in js/filter.js
- [ ] <select id="sort"> in index.html
- [ ] tests for sortUsers
