import { getUsers } from "./api.js"
import { getPosts } from "./posts.js"
import { filterUsers, sortUsers } from "./filter.js"
import { KEYS, load, save, saveCache, loadCache } from "./storage.js"
import { renderUsers, showMessage } from "./ui.js"

const state = {
    users: [],
    favs: load(KEYS.favs, []),
    search: "",
    favOnly: false,
    sort: "name",
    openId: null,
    posts: null
}

const visibleUsers = () => sortUsers(filterUsers(state.users, state), state.sort)

const render = () => renderUsers(visibleUsers(), state.favs, state.openId, state.posts)

document.getElementById("search").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase()
    render()
})

document.getElementById("favOnly").addEventListener("change", (e) => {
    state.favOnly = e.target.checked
    render()
})

document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value
    render()
})

async function showPosts(id) {
    if (state.openId === id) {
        state.openId = null
        state.posts = null
        render()
        return
    }

    const cached = load(KEYS.posts(id), null)
    if (cached) {
        state.openId = id
        state.posts = cached
        render()
        return
    }

    showMessage("Loading posts...")
    try {
        const posts = await getPosts(id)
        save(KEYS.posts(id), posts)
        state.openId = id
        state.posts = posts
        render()
    } catch (err) {
        showMessage(err.message, true)
    }
}

document.getElementById("list").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-id]")
    if (!li) return
    const id = Number(li.dataset.id)

    if (e.target.matches(".fav")) {
        state.favs = state.favs.includes(id)
            ? state.favs.filter((f) => f !== id)
            : [...state.favs, id]
        save(KEYS.favs, state.favs)
        render()
    }

    if (e.target.matches(".name")) {
        showPosts(id)
    }
})

const refreshBtn = document.getElementById("refresh")

async function loadUsers(force = false) {
    const cached = force ? null : loadCache(KEYS.users)
    if (cached) {
        state.users = cached
        render()
        showMessage(`${cached.length} users (from cache)`)
        return
    }

    showMessage("Loading...")
    refreshBtn.disabled = true
    try {
        state.users = await getUsers()
        saveCache(KEYS.users, state.users)
        render()
    } catch (err) {
        showMessage(err.message, true)
    } finally {
        refreshBtn.disabled = false
    }
}

refreshBtn.addEventListener("click", () => loadUsers(true))

loadUsers()
