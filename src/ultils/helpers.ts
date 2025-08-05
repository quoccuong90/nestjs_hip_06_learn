export class Helpers {
    static makeSlugFromString = (text: string): string => {
        return text
            .toLowerCase()
            .trim()
            .normalize("NFD") // Tách dấu khỏi ký tự gốc (e.g. é → e + ́)
            .replace(/đ/g, "d") // đ → d
            .replace(/[\u0300-\u036f]/g, "") // Loại bỏ dấu thanh
            .replace(/[^a-z0-9\s-]/g, "") // Loại bỏ ký tự đặc biệt (chỉ giữ chữ, số, khoảng trắng, -)
            .replace(/\s+/g, "-") // Chuyển khoảng trắng thành -
            .replace(/-+/g, "-") // Gộp các dấu - liên tiếp thành 1
            .replace(/^-+|-+$/g, ""); // Xóa dấu - ở đầu hoặc cuối
    }

    private toSeoSlugAdvanced = (input: string): string => {
        const map: Record<string, string> = {
            // tiếng Việt
            à: "a", á: "a", ả: "a", ã: "a", ạ: "a",
            â: "a", ầ: "a", ấ: "a", ẩ: "a", ẫ: "a", ậ: "a",
            ă: "a", ằ: "a", ắ: "a", ẳ: "a", ẵ: "a", ặ: "a",

            è: "e", é: "e", ẻ: "e", ẽ: "e", ẹ: "e",
            ê: "e", ề: "e", ế: "e", ể: "e", ễ: "e", ệ: "e",

            ì: "i", í: "i", ỉ: "i", ĩ: "i", ị: "i",

            ò: "o", ó: "o", ỏ: "o", õ: "o", ọ: "o",
            ô: "o", ồ: "o", ố: "o", ổ: "o", ỗ: "o", ộ: "o",
            ơ: "o", ờ: "o", ớ: "o", ở: "o", ỡ: "o", ợ: "o",

            ù: "u", ú: "u", ủ: "u", ũ: "u", ụ: "u",
            ư: "u", ừ: "u", ứ: "u", ử: "u", ữ: "u", ự: "u",

            ỳ: "y", ý: "y", ỷ: "y", ỹ: "y", ỵ: "y",

            đ: "d",

            // chữ hoa
            À: "a", Á: "a", Ả: "a", Ã: "a", Ạ: "a",
            Â: "a", Ầ: "a", Ấ: "a", Ẩ: "a", Ẫ: "a", Ậ: "a",
            Ă: "a", Ằ: "a", Ắ: "a", Ẳ: "a", Ẵ: "a", Ặ: "a",

            È: "e", É: "e", Ẻ: "e", Ẽ: "e", Ẹ: "e",
            Ê: "e", Ề: "e", Ế: "e", Ể: "e", Ễ: "e", Ệ: "e",

            Ì: "i", Í: "i", Ỉ: "i", Ĩ: "i", Ị: "i",

            Ò: "o", Ó: "o", Ỏ: "o", Õ: "o", Ọ: "o",
            Ô: "o", Ồ: "o", Ố: "o", Ổ: "o", Ỗ: "o", Ộ: "o",
            Ơ: "o", Ờ: "o", Ớ: "o", Ở: "o", Ỡ: "o", Ợ: "o",

            Ù: "u", Ú: "u", Ủ: "u", Ũ: "u", Ụ: "u",
            Ư: "u", Ừ: "u", Ứ: "u", Ử: "u", Ữ: "u", Ự: "u",

            Ỳ: "y", Ý: "y", Ỷ: "y", Ỹ: "y", Ỵ: "y",

            Đ: "d",
        };
        // Thay thế các ký tự đặc biệt theo map
        const slug = input
            .split("")
            .map(char => map[char] ?? char)
            .join("")
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")     // loại ký tự đặc biệt
            .replace(/\s+/g, "-")             // thay khoảng trắng = dấu -
            .replace(/-+/g, "-")              // bỏ dấu - liên tiếp
            .replace(/^-+|-+$/g, "");         // bỏ - đầu/cuối

        return slug;
    }
}