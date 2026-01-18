import * as z from "zod";

export const step1Schema = z.object({
  firstName: z.string().min(1, "Vui lòng nhập tên của bạn"),
  lastName: z.string().min(1, "Vui lòng nhập họ của bạn"),
  age: z.coerce
    .number({ invalid_type_error: "Tuổi phải là một con số" })
    .min(18, "Bạn phải đủ 18 tuổi trở lên để tiếp tục"),
  email: z
    .string()
    .min(1, "Email không được để trống")
    .email("Email không đúng định dạng"),
});

export const step2Schema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
});
