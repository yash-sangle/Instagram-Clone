// --- DUMMY MODE (no backend) ---
const DUMMY_USER = {
    _id: "dummy001",
    name: "Demo User",
    userName: "demo",
    email: "demo@example.com",
    gender: "male",
    privateAccount: false,
    ppLink: "",
    bio: "Just a demo account 👋",
    followersId: [],
    followingId: [],
    messagingUsers: [],
    followingRequest: []
};

const DUMMY_CREDENTIALS = { userName: "demo", password: "demo123" };

export async function loginUser(data) {
    if (
        data.userName === DUMMY_CREDENTIALS.userName &&
        data.password === DUMMY_CREDENTIALS.password
    ) {
        localStorage.setItem("isLoggedIn", "true");
        return { success: true };
    }
    return { response: { data: { message: "Invalid username or password." } } };
}

export const getLoginStatus = async () => {
    return localStorage.getItem("isLoggedIn") === "true";
};

export const getUserProfile = async () => {
    return DUMMY_USER;
};

export const logoutUser = async () => {
    localStorage.removeItem("isLoggedIn");
};

export const getItemWithExpiry = (key) => {
    const itemString = localStorage.getItem(key);
    if (!itemString) return null;
    const item = JSON.parse(itemString);
    const now = new Date();
    if (now.getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
    }
    return item.value;
};

export async function searchUser(userName) {
    // Return empty results in dummy mode
    return [];
}

