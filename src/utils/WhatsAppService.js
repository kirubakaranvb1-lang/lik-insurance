/**
 * WhatsApp Notification Service
 * Handles formatting and sending WhatsApp messages to Admin numbers.
 */

const ADMIN_NUMBERS = ['8870324290', '8610450069'];

export const WhatsAppService = {
    /**
     * Generates a WhatsApp Web link with a pre-filled message
     * @param {string} phone - Target phone number
     * @param {string} message - URL encoded message
     * @returns {string} - WhatsApp API URL
     */
    generateLink: (phone, message) => {
        return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    },

    /**
     * Formats a login notification message
     * @param {object} user - User object containing name and mobile
     * @returns {string} - Formatted message
     */
    formatLoginMessage: (user) => {
        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
        return `🔔 *New Admin LIK Login*\n\n👤 *User:* ${user.name || 'Unknown'}\n📱 *Mobile:* ${user.mobile}\n🕒 *Time:* ${timestamp}\n\nPlease check the Admin Dashboard for details.`;
    },

    /**
     * Simulates sending a notification to all admin numbers
     * In a real app, this would call a backend API.
     * Here, we open a window or return links for manual sending.
     */
    notifyAdmins: (user) => {
        const message = WhatsAppService.formatLoginMessage(user);
        console.log(`[WhatsApp Service] Preparing to notify admins about ${user.name}...`);

        // In a browser environment without backend, we can't truly "auto-send" endlessly.
        // We will return the data so the UI can show "Send" buttons or toast.
        return ADMIN_NUMBERS.map(number => ({
            number,
            link: WhatsAppService.generateLink(number, message)
        }));
    }
};
