export const checkImageURL = (url: string) => {
    if (!url) return false;
    else {
        const hasImagePattern = /\.(png|jpg|jpeg|gif|svg|bmp|webp)/i.test(url);
        const hasImagePath = /images\?/i.test(url) || /image\//i.test(url);
        const isRemotiveLogo = /remotive\.com\/job\/\d+\/logo/i.test(url);
        return hasImagePattern || hasImagePath || isRemotiveLogo;
    }
};

export const getCompanyLogoURL = (jobId: number, companyLogo: string) => {
    // If companyLogo is already a full URL, return it
    if (companyLogo && (companyLogo.startsWith('http://') || companyLogo.startsWith('https://'))) {
        return companyLogo;
    }

    // If companyLogo is a relative path or just the logo identifier, construct the full URL
    if (companyLogo) {
        return `https://remotive.com/job/${jobId}/logo`;
    }

    // Return default logo if no company logo available
    return "https://t4.ftcdn.net/jpg/05/05/61/73/360_F_505617309_NN1CW7diNmGXJfMicpY9eXHKV4sqzO5H.jpg";
};

// Function to strip HTML tags from text
export const stripHtmlTags = (html: string): string => {
    return html.replace(/<[^>]*>/g, "");
};

// Function to format date
export const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};