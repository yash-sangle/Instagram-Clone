// --- DUMMY MODE (no backend) ---

export const getBasicInfo = async (data) => {
    return null;
};

export const linkedUsers = async () => {
    return [];
};

export const getMessages = async (userName) => {
    return [];
};

export const sendMessage = async (userName, text) => {
    return { success: true };
};
