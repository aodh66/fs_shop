import * as yup from "yup";

// ! Model
// {
//   image: url OR site path under /public (e.g. /product-images/candle.jpg),
//   title: string,
//   description?: string,
//   price: number,
//   quantity: number
// }

// Absolute http(s) URLs, or root-relative paths served from /public
const imagePathOrUrl = yup
  .string()
  .trim()
  .min(1)
  .max(300)
  .test(
    "image-path-or-url",
    "image must be a URL or a public path like /product-images/name.jpg",
    (value) => {
      if (!value) return false;
      if (value.startsWith("/") && !value.startsWith("//") && !value.includes("://")) {
        return /^\/[A-Za-z0-9._\-\/]+$/.test(value);
      }
      try {
        const u = new URL(value);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    }
  );

const addProductSchema = yup
  .object({
    image: imagePathOrUrl.required(),
    title: yup.string().trim().max(100).required(),
    description: yup.string().trim().max(20000).optional(),
    price: yup.number().integer().positive().max(50000).required(),
    quantity: yup.number().integer().positive().max(5000).required(),
  })
  .required();

const updateProductSchema = yup
  .object({
    image: imagePathOrUrl.optional(),
    title: yup.string().trim().min(1).max(100).optional(),
    description: yup.string().trim().max(20000).optional(),
    price: yup.number().integer().positive().max(50000).optional(),
    quantity: yup.number().integer().positive().max(5000).optional(),
  })
  .required();

export {
  addProductSchema,
  updateProductSchema
};