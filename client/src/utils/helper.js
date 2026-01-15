// Validation functions
export const validateEmail = (email) => {
    if (!email.trim()) return 'O email é obrigatório';

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return 'Favor informar um email válido';
    return '';
};

export const validatePassword = (password) => {
    if (!password) return 'A senha é obrigatória';
    if (password.length < 8) return 'A senha deve ter pelo menos 8 caracteres.';
    if (!/(?=.*[a-z])/.test(password)) return 'A senha deve conter pelo menos uma letra minúscula.';
    if (!/(?=.*[A-Z])/.test(password)) return 'A senha deve conter pelo menos uma letra maiúscula.';
    if (!/(?=.*\d)/.test(password)) return 'A senha deve conter pelo menos um número.';
    return "";
};

export const validateAvatar = (file) => {
    if (!file) return ""; // avatar opcional

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
        return 'A foto deve ser um arquivo JPG ou PNG.';
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        return 'A foto deve ter menos de 5 MB.';
    }
    return "";
}